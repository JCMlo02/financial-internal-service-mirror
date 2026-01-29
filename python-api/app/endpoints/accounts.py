from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from enum import Enum
from app.db import get_connection

router = APIRouter()

class AccountTypeEnum(str, Enum):
    checking = "checking"
    savings = "savings"
    credit = "credit"
    investment = "investment"

class AccountCreate(BaseModel):
    user_id: int
    type: AccountTypeEnum

class AccountDelete(BaseModel):
    account_id: int
    user_id: int

@router.post("/create")
async def create_account(acct: AccountCreate):
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("SELECT 1 FROM users WHERE id=%s", (acct.user_id,))
        if cursor.fetchone() is None:
            raise HTTPException(status_code=404, detail="User not found")

        cursor.execute(
            """
            INSERT INTO accounts (user_id, account_type, balance)
            VALUES (%s, %s, %s)
            """,
            (acct.user_id, acct.type.value, 0.0),
        )
        conn.commit()
        account_id = cursor.lastrowid
        return {"account_id": account_id, "message": "Account created successfully"}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not create account")
    finally:
        cursor.close()
        conn.close()

@router.delete("/delete")
async def delete_account(acct: AccountDelete):
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "SELECT 1 FROM accounts WHERE id=%s AND user_id=%s",
            (acct.account_id, acct.user_id),
        )
        if cursor.fetchone() is None:
            raise HTTPException(status_code=403, detail="Account does not belong to user")

        cursor.execute("DELETE FROM accounts WHERE id=%s", (acct.account_id,))
        conn.commit()
        return {"message": "Account deleted successfully"}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not delete account")
    finally:
        cursor.close()
        conn.close()