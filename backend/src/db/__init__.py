import os
from contextlib import ExitStack, contextmanager
from pathlib import Path
from tempfile import NamedTemporaryFile

from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool

from ..config import database_options


def initialize_schema(pool):
    with pool.connection() as conn:
        conn.execute(Path(__file__).with_name("schema.sql").read_text(encoding="utf-8"))
        # Older installations used VARCHAR(255) for images.
        conn.execute("ALTER TABLE users ALTER COLUMN avatar_url TYPE TEXT, ALTER COLUMN banner_url TYPE TEXT")


@contextmanager
def database():
    options = database_options()
    with ExitStack() as stack:
        ca = os.getenv("DB_SSL_CA")
        if ca:
            cert = stack.enter_context(NamedTemporaryFile(mode="w", suffix=".pem"))
            cert.write(ca.replace("\\n", "\n"))
            cert.flush()
            options.update(sslmode="verify-full", sslrootcert=cert.name)
        pool = stack.enter_context(ConnectionPool(
            kwargs={**options, "row_factory": dict_row}, open=False,
            min_size=1, max_size=10, timeout=10, max_idle=30,
        ))
        initialize_schema(pool)
        yield pool


def one(pool, query, params=()):
    with pool.connection() as conn:
        return conn.execute(query, params).fetchone()


def many(pool, query, params=()):
    with pool.connection() as conn:
        return conn.execute(query, params).fetchall()


def update_balance(pool, user_id, delta):
    return one(pool, """UPDATE users SET balance = balance + %s
                        WHERE id = %s AND balance + %s >= 0 RETURNING id""",
               (delta, user_id, delta)) is not None


def set_reset_token(pool, email, token, expires_at):
    return one(pool, """UPDATE users SET reset_token = %s, reset_token_expires = %s
                        WHERE email = %s RETURNING id""",
               (token, expires_at, email.strip().lower())) is not None
