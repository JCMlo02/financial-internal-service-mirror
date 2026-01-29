from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
from app.db import get_connection
from enum import Enum

load_dotenv()
router = APIRouter()


class TransactionType(str, Enum):
    debit = "debit"
    credit = "credit"


class TransactionCreate(BaseModel):
    user_id: int
    account_id: int
    type: TransactionType  # debit/credit
    amount: float
    category_id: int | None = None
    description: str | None = None


class TransactionUpdate(BaseModel):
    user_id: int
    transaction_id: int
    type: TransactionType | None = None
    amount: float | None = None
    category_id: int | None = None
    description: str | None = None
    
class TransactionDelete(BaseModel):
    user_id: int
    transaction_id: int


@router.post("/transactions")
async def create_transaction(tx: TransactionCreate):
    if tx.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than 0")

    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "SELECT 1 FROM accounts WHERE id=%s AND user_id=%s",
            (tx.account_id, tx.user_id),
        )
        if cursor.fetchone() is None:
            raise HTTPException(status_code=403, detail="Account does not belong to user")

        cursor.execute(
            """
            INSERT INTO transactions (account_id, type, amount, category_id, description)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (tx.account_id, tx.type.value, tx.amount, tx.category_id, tx.description),
        )

        balance_diff = tx.amount if tx.type == TransactionType.credit else -tx.amount
        cursor.execute(
            "UPDATE accounts SET balance = balance + %s WHERE id = %s",
            (balance_diff, tx.account_id),
        )

        conn.commit()
        return {"status": "success", "transaction": tx.model_dump()}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not create transaction")
    finally:
        cursor.close()
        conn.close()


@router.patch("/transactions")
async def update_transaction(tx: TransactionUpdate):

    fields = tx.model_dump(exclude_unset=True, exclude_none=True)
    if not fields:
        raise HTTPException(status_code=400, detail="No fields provided for update")
    if "amount" in fields and fields["amount"] <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than 0")

    conn = get_connection()
    cursor = conn.cursor()
    try:
        # Fetch old tx and ensure ownership
        cursor.execute(
            """
            SELECT t.amount, t.type, a.id
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE t.id=%s AND a.user_id=%s
            """,
            (tx.transaction_id, tx.user_id),
        )
        result = cursor.fetchone()
        if result is None:
            raise HTTPException(status_code=403, detail="Transaction does not belong to user")

        old_amount, old_type, account_id = result

        new_type = fields.get("type", old_type)
        if isinstance(new_type, TransactionType):
            new_type = new_type.value
        new_amount = fields.get("amount", old_amount)

        # Update transaction (PATCH-style)
        set_clauses: list[str] = []
        values: list[object] = []
        if "type" in fields:
            set_clauses.append("type=%s")
            values.append(fields["type"].value if isinstance(fields["type"], TransactionType) else fields["type"])
        if "amount" in fields:
            set_clauses.append("amount=%s")
            values.append(fields["amount"])
        if "category_id" in fields:
            set_clauses.append("category_id=%s")
            values.append(fields["category_id"])
        if "description" in fields:
            set_clauses.append("description=%s")
            values.append(fields["description"])

        if set_clauses:
            values.append(tx.transaction_id)
            cursor.execute(
                f"""
                UPDATE transactions
                SET {", ".join(set_clauses)}
                WHERE id=%s
                """,
                tuple(values),
            )

        # Adjust account balance based on old vs new net effect
        def calcdiff(tx_type: str, amount: float) -> float:
            if tx_type == "credit":
                return amount
            if tx_type == "debit":
                return -amount
            raise HTTPException(status_code=400, detail="Invalid transaction type")

        balance_diff = calcdiff(new_type, new_amount) - calcdiff(old_type, old_amount)

        cursor.execute(
            "UPDATE accounts SET balance = balance + %s WHERE id = %s",
            (balance_diff, account_id),
        )

        conn.commit()
        return {"status": "success", "transaction": tx.model_dump()}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not update transaction")
    finally:
        cursor.close()
        conn.close()


@router.delete("/transactions")
async def delete_transaction(tx: TransactionDelete):

    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            SELECT t.amount, t.type, a.id
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE t.id=%s AND a.user_id=%s
            """,
            (tx.transaction_id, tx.user_id),
        )
        result = cursor.fetchone()
        if result is None:
            raise HTTPException(status_code=403, detail="Transaction does not belong to user")

        amount, tx_type, account_id = result

        cursor.execute("DELETE FROM transactions WHERE id=%s", (tx.transaction_id,))

        if tx_type == "credit":
            balance_diff = -amount
        elif tx_type == "debit":
            balance_diff = amount
        else:
            raise HTTPException(status_code=400, detail="Invalid transaction type")

        cursor.execute(
            "UPDATE accounts SET balance = balance + %s WHERE id = %s",
            (balance_diff, account_id),
        )

        conn.commit()
        return {"status": "success", "deleted_transaction_id": tx.transaction_id}
    except HTTPException:
        conn.rollback()
        raise
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="Could not delete transaction")
    finally:
        cursor.close()
        conn.close()