# Finance API Backend - Database

This folder contains the MySQL database setup for the Finance
API project.

## Contents

-   Migrations
-   Seed data
-   Migration scripts

## Setup

Create a `.env` file in `db/scripts` with:

DB_HOST=localhost DB_USER=app_user DB_PASSWORD=app_password
DB_NAME=finance_db

Activate venv and run:

python create_migrations.py
