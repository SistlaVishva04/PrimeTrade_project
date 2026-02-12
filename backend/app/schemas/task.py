from pydantic import BaseModel, ConfigDict
from typing import Optional
from uuid import UUID

class TaskCreate(BaseModel):
    title: str
    description: str

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None

class TaskResponse(BaseModel):
    id: UUID
    title: str
    description: str
    owner_email: str | None = None

    model_config = ConfigDict(from_attributes=True)
