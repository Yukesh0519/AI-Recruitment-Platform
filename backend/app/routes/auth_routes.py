from fastapi import APIRouter
from fastapi import HTTPException

from pydantic import BaseModel

from sqlalchemy.orm import Session

from app.database.db import SessionLocal

from app.models.user import User

from app.services.auth_service import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter()

class RegisterRequest(BaseModel):

    name: str
    email: str
    password: str
    role: str

class LoginRequest(BaseModel):

    email: str
    password: str

@router.post("/register")
def register_user(data: RegisterRequest):

    db: Session = SessionLocal()

    existing_user = db.query(User).filter(

        User.email == data.email

    ).first()

    if existing_user:

        raise HTTPException(

            status_code=400,

            detail="User already exists"
        )

    new_user = User(

        name=data.name,

        email=data.email,

        password=hash_password(
            data.password
        ),

        role=data.role
    )

    db.add(new_user)

    db.commit()

    return {

        "message": "User registered successfully"
    }

@router.post("/login")
def login_user(data: LoginRequest):

    db: Session = SessionLocal()

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:

        raise HTTPException(
            status_code=401,
            detail="Invalid email"
        )

    if not verify_password(
        data.password,
        user.password
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    access_token = create_access_token({

        "user_id": user.id,

        "email": user.email,

        "role": user.role
    })

    return {

        "access_token":
            access_token,

        "token_type":
            "bearer",

        "role":
            user.role
    }