
from sqlalchemy.orm import Session
import models

def get_all_empleados(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Empleado).offset(skip).limit(limit).all()
