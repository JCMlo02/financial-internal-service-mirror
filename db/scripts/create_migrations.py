import mysql.connector
from dotenv import load_dotenv
import os
from pathlib import Path

# -------------------------------------------------
# Load environment variables
# -------------------------------------------------
BASE_DIR = Path(__file__).parent
load_dotenv(BASE_DIR / ".env")

DB_HOST = os.getenv("DB_HOST")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_NAME = os.getenv("DB_NAME")

# -------------------------------------------------
# Step 1: Connect to MySQL (no DB yet)
# -------------------------------------------------
conn = mysql.connector.connect(
    host=DB_HOST,
    user=DB_USER,
    password=DB_PASSWORD
)
cursor = conn.cursor()

cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME};")
print(f"Database '{DB_NAME}' ensured.")

cursor.close()
conn.close()

# -------------------------------------------------
# Step 2: Connect to the specific database
# -------------------------------------------------
conn = mysql.connector.connect(
    host=DB_HOST,
    user=DB_USER,
    password=DB_PASSWORD,
    database=DB_NAME
)
cursor = conn.cursor()

# -------------------------------------------------
# Step 3: Run migration files
# -------------------------------------------------
migrations_path = BASE_DIR.parent / "migrations"
print(str(migrations_path))
for migration_file in sorted(migrations_path.glob("*.sql")):
    print(f"Running migration: {migration_file.name}")
    with open(migration_file, "r") as f:
        sql = f.read()
        for statement in sql.split(";"):
            if statement.strip():
                cursor.execute(statement)

conn.commit()
print("Migrations completed.")

# -------------------------------------------------
# Step 4: Run seed file
# -------------------------------------------------
seed_file = BASE_DIR.parent / "seed" / "seed.sql"
print(str(seed_file))
if seed_file.exists():
    print("Inserting seed data...")
    with open(seed_file, "r") as f:
        sql = f.read()
        for statement in sql.split(";"):
            if statement.strip():
                cursor.execute(statement)
    conn.commit()
    print("Seed data inserted.")
else:
    print("No seed file found. Skipping seeding.")

# -------------------------------------------------
# Cleanup
# -------------------------------------------------
cursor.close()
conn.close()
print("Database setup complete.")
