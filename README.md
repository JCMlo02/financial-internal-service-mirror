# Portfolio Backend Project: GraphQL + Python + MySQL

## Overview

This project is a production-inspired backend monorepo, designed to showcase modern backend engineering skills. It mirrors the architecture of a real-world backend I worked on previously at Ally Bank, including polyglot services and database best practices.

The goal was to build a serverless-ready, scalable, and maintainable system in a solo project, demonstrating end-to-end backend design.

---

## Architecture

```
              ┌───────────────┐
              │   Client /    │
              │ GraphQL Query │
              └───────┬───────┘
                      │
                      ▼
             ┌───────────────────┐
             │  Node.js GraphQL  │
             │       Yoga        │
             │ Resolver Layer    │
             └───────┬───────────┬────┐
                     │           │    │
          (reads)    │           │    │ (mutations/business logic)
            direct   │           │    ▼
                     ▼           │ ┌───────────────┐
             ┌───────────────────┐ │ Python API     │
             │      MySQL DB     │ │    Lambda      │
             │ - Tables          │ │ - Mutations    │
             │ - Migrations      │ │ - Biz Logic    │
             │ - Seed Data       │ └───────┬───────┘
             └───────────────────┘         │
                     ▲                     │
                     └──────────reads──────┘
```

---

## Key Features

- **Node.js GraphQL (Yoga)** as the entry point for queries, with JWT-based authentication.
- **Direct MySQL reads for GraphQL queries** to optimize read-heavy requests.
- **Python API Lambda** for mutations and business logic, keeping write concerns separate from read paths, also with JWT-based authentication (This issues it)
- **MySQL database** with tables, relationships, migrations, and seed data to demonstrate DB best practices.

---

## Why This Architecture

This setup mirrors a production backend I worked on at Ally Bank:

- Separates read-heavy queries (direct MySQL via GraphQL) from business-logic-heavy mutations (Python Lambda).
- Uses JWT authentication for secure access.
- Shows end-to-end backend system design, including database migrations, API layering, and serverless readiness.

It demonstrates the skills that hiring managers look for in backend engineers:

- Multi-language backend design (Node.js + Python)
- Database design and management (MySQL + migrations + seeds)
- Serverless architecture readiness
- Authentication and security (JWT)

---

## How to Run Locally

1. Start MySQL (via Docker or local installation).
2. Run the Python API Lambda for mutations.
3. Run the Node.js GraphQL Yoga server (reads go directly to MySQL).
4. Query GraphQL locally with JWT-authenticated requests.

---

This project demonstrates backend engineering skills in a production-inspired, portfolio-ready environment.
