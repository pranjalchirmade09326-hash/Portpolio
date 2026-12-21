import os
from pathlib import Path
from dotenv import load_dotenv

# Load root .env.local (Neon CLI output) and backend/.env
ROOT_ENV_LOCAL = Path(__file__).resolve().parent.parent.parent / ".env.local"
BACKEND_ENV = Path(__file__).resolve().parent.parent / ".env"
if ROOT_ENV_LOCAL.exists():
    load_dotenv(ROOT_ENV_LOCAL)
if BACKEND_ENV.exists():
    load_dotenv(BACKEND_ENV, override=True)

try:
    import psycopg2
    from psycopg2 import pool as pg_pool
except ImportError:
    psycopg2 = None
    pg_pool = None

_pool = None
_is_connected = False


def init_db():
    """Initialize Neon PostgreSQL connection pool with graceful JSON fallback."""
    global _pool, _is_connected

    if pg_pool is None:
        _is_connected = False
        print("⚠️ [Postgres Notice] psycopg2-binary not installed. Using local JSON backup mode.")
        return

    database_url = os.getenv("DATABASE_URL") or os.getenv("DATABASE_URL_UNPOOLED")
    if not database_url:
        _is_connected = False
        print("⚠️ [Postgres Notice] DATABASE_URL not set. Using local JSON backup mode.")
        return

    try:
        _pool = pg_pool.ThreadedConnectionPool(
            minconn=1,
            maxconn=10,
            dsn=database_url,
            connect_timeout=10,
        )
        conn = _pool.getconn()
        with conn.cursor() as cur:
            cur.execute("SELECT 1;")
        _pool.putconn(conn)
        _is_connected = True
        print("✅ [Neon PostgreSQL] Connected successfully via pooled DATABASE_URL")
    except Exception as err:
        _pool = None
        _is_connected = False
        print(f"⚠️ [Postgres Notice] Could not connect to Neon PostgreSQL ({err}). Using local JSON backup mode.")


def get_connection():
    """Return a pooled PostgreSQL connection if available."""
    if _pool is not None and _is_connected:
        return _pool.getconn()
    return None


def put_connection(conn):
    """Return a connection back to the pool."""
    if _pool is not None and conn is not None:
        _pool.putconn(conn)


def is_db_connected() -> bool:
    return _is_connected
