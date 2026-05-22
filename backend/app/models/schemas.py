from pydantic import BaseModel
from email_validator import validate_email

class UserSignup(BaseModel):

    name: str
    email: str
    password: str
    role: str

class UserLogin(BaseModel):

    email: str
    password: str