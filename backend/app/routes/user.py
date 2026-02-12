from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.models.user import User
from app.schemas.user import UserResponse
from app.core.dependencies import get_db, get_admin_user

router = APIRouter(prefix="/api/v1/users", tags=["Users"])

@router.get("/", response_model=List[UserResponse])
def get_all_users(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    return db.query(User).all()
