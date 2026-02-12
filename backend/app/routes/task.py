from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate, TaskResponse
from app.core.dependencies import get_db, get_current_user
from app.models.user import User

router = APIRouter(prefix="/api/v1/tasks", tags=["Tasks"])


# CREATE
@router.post("/", response_model=TaskResponse)
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    new_task = Task(**task.dict(), owner_id=user.id)
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task


@router.get("/", response_model=List[TaskResponse])
def get_tasks(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    tasks = db.query(Task).all() if user.role == "admin" else \
            db.query(Task).filter(Task.owner_id == user.id).all()

    response = []

    for task in tasks:
        owner = db.query(User).filter(User.id == task.owner_id).first()

        response.append({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "owner_email": owner.email if user.role == "admin" else None
        })

    return response


# READ SINGLE
@router.get("/{task_id}", response_model=TaskResponse)
def get_task(
    task_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    task = db.query(Task).filter(Task.id == task_id).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if user.role != "admin" and task.owner_id != user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return task


# UPDATE
@router.put("/{task_id}", response_model=TaskResponse)
def update_task(
    task_id: str,
    task_data: TaskUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    task = db.query(Task).filter(Task.id == task_id).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if user.role != "admin" and task.owner_id != user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    if task_data.title is not None:
        task.title = task_data.title

    if task_data.description is not None:
        task.description = task_data.description

    db.commit()
    db.refresh(task)

    return task


# DELETE
@router.delete("/{task_id}")
def delete_task(
    task_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    task = db.query(Task).filter(Task.id == task_id).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if user.role != "admin" and task.owner_id != user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(task)
    db.commit()

    return {"message": "Task deleted successfully"}
