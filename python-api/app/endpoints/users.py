from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from dotenv import load_dotenv
from app.db import get_connection
import bcrypt

load_dotenv()
router = APIRouter()


class UserCreate(BaseModel):
    name: str
    email: str
    password: str


class UserUpdate(BaseModel):
    name: str | None = None
    email: str | None = None
    password: str | None = None


@router.post("/create")
async def create_user(user: UserCreate):
    password_bytes = user.password.encode("utf-8")
    hashed = bcrypt.hashpw(password_bytes, bcrypt.gensalt())
    hashed_password = hashed.decode("utf-8")

    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            INSERT INTO users (name, email, hashed_password)
            VALUES (%s, %s, %s)
            """,
            (user.name, str(user.email), hashed_password),
        )
        conn.commit()
        user_id = cursor.lastrowid
        return {"user_id": user_id, "message": "User created successfully"}
    except Exception as e:
        conn.rollback()
        # If you have a UNIQUE constraint on users.email, consider mapping that to 409 here.
        raise HTTPException(status_code=400, detail="Could not create user")
    finally:
        cursor.close()
        conn.close()


@router.patch("/update/{user_id}")
async def update_user(user_id: int, user: UserUpdate):
    # PATCH: only update fields that are provided
    fields = user.model_dump(exclude_unset=True, exclude_none=True)
    if not fields:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    set_clauses: list[str] = []
    values: list[object] = []

    if "name" in fields:
        set_clauses.append("name=%s")
        values.append(fields["name"])

    if "email" in fields:
        set_clauses.append("email=%s")
        values.append(str(fields["email"]))

    if "password" in fields:
        password_bytes = fields["password"].encode("utf-8")
        hashed = bcrypt.hashpw(password_bytes, bcrypt.gensalt())
        hashed_password = hashed.decode("utf-8")
        set_clauses.append("hashed_password=%s")
        values.append(hashed_password)

    values.append(user_id)

    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            f"""
            UPDATE users
            SET {", ".join(set_clauses)}
            WHERE id=%s
            """,
            tuple(values),
        )
        conn.commit()

        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="User not found")

        return {"user_id": user_id, "message": "User updated successfully"}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not update user")
    finally:
        cursor.close()
        conn.close()


@router.delete("/delete/{user_id}")
async def delete_user(user_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("DELETE FROM users WHERE id=%s", (user_id,))
        conn.commit()

        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="User not found")

        return {"user_id": user_id, "message": "User deleted successfully"}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not delete user")
    finally:
        cursor.close()
        conn.close()