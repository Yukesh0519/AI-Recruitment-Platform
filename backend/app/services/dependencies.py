from fastapi import Depends
from fastapi import HTTPException

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from jose import jwt

security = HTTPBearer()

SECRET_KEY = "SECRET123"

ALGORITHM = "HS256"

# GET CURRENT USER

def get_current_user(

    credentials:
    HTTPAuthorizationCredentials = Depends(
        security
    )
):

    token = credentials.credentials

    try:

        payload = jwt.decode(

            token,

            SECRET_KEY,

            algorithms=[ALGORITHM]
        )

        return payload

    except Exception as e:

        print(e)

        raise HTTPException(

            status_code=401,

            detail="Invalid token"
        )

# CANDIDATE ONLY

def candidate_only(

    current_user = Depends(
        get_current_user
    )
):

    if current_user["role"] != "candidate":

        raise HTTPException(

            status_code=403,

            detail="Candidate access only"
        )

    return current_user

# RECRUITER ONLY

def recruiter_only(

    current_user = Depends(
        get_current_user
    )
):

    if current_user["role"] != "recruiter":

        raise HTTPException(

            status_code=403,

            detail="Recruiter access only"
        )

    return current_user