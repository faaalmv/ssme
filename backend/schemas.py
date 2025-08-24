# backend/schemas.py
from pydantic import BaseModel

class EmpleadoSchema(BaseModel):
    # Nombres de atributo en minúsculas para coincidir con el modelo
    rud: int
    nombre: str
    categoria: str
    adscripcion: str

    class Config:
        from_attributes = True