import os, pyodbc
from dotenv import load_dotenv

load_dotenv()  # loads .env in the same folder

conn = pyodbc.connect(
    f"Driver={{ODBC Driver 17 for SQL Server}};"
    f"Server={os.getenv('DB_SERVER')};"
    f"Database={os.getenv('DB_NAME')};"
    f"Uid={os.getenv('DB_USER')};Pwd={os.getenv('DB_PASSWORD')};"
    "Encrypt=yes;TrustServerCertificate=no;"
)

print("✔ Connected to", conn.getinfo(pyodbc.SQL_SERVER_NAME))
conn.close()
