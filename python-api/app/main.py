from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from app.auth import router as auth_router
from app.endpoints.accounts import router as accounts_router
from app.endpoints.transactions import router as transactions_router
from app.endpoints.users import router as users_router
import jwt
import os
import time
import json
from dotenv import load_dotenv

load_dotenv()
JWT_SECRET = os.getenv("JWT_SECRET")

app = FastAPI(title="Personal Finance API (Serverless)")

# JWT Middleware
EXCLUDE_PATHS = ["/auth/token"]  # public route


@app.middleware("http")
async def auth_middleware(request: Request, call_next):
    # Skip auth for public routes
    if request.url.path in EXCLUDE_PATHS:
        return await call_next(request)

    auth_header = request.headers.get("Authorization")

    if not auth_header or not auth_header.startswith("Bearer "):
        return JSONResponse(
            status_code=401,
            content={"detail": "Missing or invalid token"},
        )

    token = auth_header.split(" ")[1]

    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        request.state.user = payload

        exp = payload.get("exp")
        now = int(time.time())

        response = await call_next(request)

        # Only wrap JSON responses
        if "application/json" not in response.headers.get("content-type", ""):
            return response

        original_body = b"".join([chunk async for chunk in response.body_iterator])
        original_data = json.loads(original_body.decode())

        wrapped_response = {
            "token": {
                "type": "Bearer",
                "expires_at": exp,
                "expires_in": max(exp - now, 0) if exp else None,
            },
            "data": original_data,
        }

        return JSONResponse(
            status_code=response.status_code,
            content=wrapped_response,
        )

    except jwt.ExpiredSignatureError:
        return JSONResponse(
            status_code=401,
            content={"detail": "Token expired"},
        )
    except jwt.InvalidTokenError:
        return JSONResponse(
            status_code=401,
            content={"detail": "Invalid token"},
        )

# Include routers
app.include_router(auth_router, prefix="/auth", tags=["Auth"])
app.include_router(accounts_router, prefix="/accounts", tags=["Accounts"])
app.include_router(transactions_router, prefix="/transactions", tags=["Transactions"])
app.include_router(users_router, prefix="/users", tags=["Users"])