from passlib.hash import pbkdf2_sha256
from jose import jwt
from datetime import datetime, timedelta
from jose import JWTError
from fastapi import Depends, HTTPException, Header
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer
from database.db import get_db
from models.user import User



import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from backend/.env
ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=ENV_PATH)

SECRET_KEY = os.getenv("JWT_SECRET_KEY")

if not SECRET_KEY:
    raise RuntimeError("JWT_SECRET_KEY is not configured!")

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def hash_password(password):

    return pbkdf2_sha256.hash(password)


def verify_password(plain_password,hashed_password):

    return pbkdf2_sha256.verify(
        plain_password,
        hashed_password
    )
    


def create_access_token(data):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update(
        {"exp": expire}
    )

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )
    
def verify_token(token):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        email = payload.get("sub")

        return email

    except JWTError:

        return None
    
def get_current_user(

    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)

):

    email = verify_token(token)

    if not email:

        raise HTTPException(

            status_code=401,

            detail="Invalid token"

        )

    user = db.query(User).filter(

        User.email == email

    ).first()

    if not user:

        raise HTTPException(

            status_code=404,

            detail="User not found"

        )

    return user