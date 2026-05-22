from app.database.db import engine
from app.database.db import Base

from app.models.user import User
from app.models.resume import Resume

print("Creating tables...")

Base.metadata.create_all(bind=engine)

print("Tables created successfully")