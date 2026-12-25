from . import database

with database():
    print("[DB Init] PostgreSQL tables ready.")
