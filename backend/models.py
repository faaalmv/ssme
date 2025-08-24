# backend/models.py
from sqlalchemy import Column, Integer, Text
from database import Base

class Empleado(Base):
    __tablename__ = "empleados"

    # Mapeo exacto a los nombres de columna de tu captura de pantalla
    rud = Column("rud", Integer, primary_key=True)
    nombre = Column("nombre", Text)
    categoria = Column("categoria", Text)
    adscripcion = Column("adscripcion", Text)
    area = Column("area", Text)
    turno = Column("turno", Text)
    dias = Column("dias", Text)
    horario = Column("horario", Text)
    horas_laborables = Column("horas_laborables", Text)
    descansos = Column("descansos", Text)