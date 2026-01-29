from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os
from dotenv import load_dotenv
import jwt
from datetime import datetime, timedelta

# Load environment variables
load_dotenv()

JWT_SECRET = os.getenv("JWT_SECRET")
CLIENT_KEY = os.getenv("CLIENT_KEY")
CLIENT_SECRET = os.getenv("CLIENT_SECRET")

router = APIRouter()

# Request body
class TokenRequest(BaseModel):
    client_key: str
    client_secret: str

@router.post("/token")
def get_token(body: TokenRequest):
    if body.client_key != CLIENT_KEY or body.client_secret != CLIENT_SECRET:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    payload = {
        "exp": datetime.utcnow() + timedelta(hours=1)
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm="HS256")

    return {"access_token": token, "token_type": "bearer"}
