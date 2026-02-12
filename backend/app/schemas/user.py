from pydantic import BaseModel, EmailStr, Field
from pydantic import ConfigDict
from uuid import UUID
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=72)

class UserResponse(BaseModel):
    id: UUID
    email: EmailStr
    role: str

    model_config = ConfigDict(from_attributes=True)
