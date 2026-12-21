import os
from dotenv import load_dotenv

load_dotenv()

try:
    import mysql.connector
    from mysql.connector import pooling
except ImportError:
    mysql = None
    pooling = None

_pool = None
_is_connected = False


def init_db():
    """Initialize MySQL connection pool with graceful JSON fallback."""
    global _pool, _is_connected

    if pooling is None:
        _is_connected = False
        print("⚠️ [MySQL Notice] mysql-connector-python not installed. Using local JSON backup mode.")
        return

    db_name = os.getenv("DB_NAME", "portfolio_db")
    try:
        _pool = pooling.MySQLConnectionPool(
            pool_name="portfolio_pool",
            pool_size=5,
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", ""),
            database=db_name,
            port=int(os.getenv("DB_PORT", "3306")),
            connection_timeout=3,
        )
        conn = _pool.get_connection()
        conn.close()
        _is_connected = True
        print(f"✅ [MySQL Database] Connected successfully to {db_name}")
    except Exception as err:
        _pool = None
        _is_connected = False
        print(f"⚠️ [MySQL Notice] Could not connect to MySQL ({err}). Using local JSON backup mode.")
        print("💡 Tip: Make sure MySQL is running and DB_PASSWORD in backend/.env is correct.")


def get_connection():
    """Return a pooled MySQL connection if available."""
    if _pool is not None and _is_connected:
        return _pool.get_connection()
    return None


def is_db_connected() -> bool:
    return _is_connected
