import errno
import os
import socket
import sys

import uvicorn

from src import config


def check_local_port(port):
    try:
        with socket.socket() as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            sock.bind(("127.0.0.1", port))
    except OSError as exc:
        if exc.errno != errno.EADDRINUSE:
            raise
        raise SystemExit(
            f"Порт {port} занят. Проверьте http://127.0.0.1:{port}/api/health — "
            "возможно, BeatEx уже запущен."
        ) from None


if __name__ == "__main__":
    port = int(os.getenv("PORT") or 5001)
    if not config.production:
        check_local_port(port)
    reload = "--reload" in sys.argv
    uvicorn.run(
        "src.app:app",
        host="0.0.0.0" if config.production else "127.0.0.1",
        port=port,
        reload=reload,
        reload_dirs=[str(config.ROOT / "src")] if reload else None,
        proxy_headers=False,
    )
