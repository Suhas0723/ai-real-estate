import os

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "dev")

    # Accept either env var name (so you don't get stuck)
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL") or os.getenv("DATABASE_URI")

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    if not SQLALCHEMY_DATABASE_URI:
        raise RuntimeError("Set DATABASE_URL (or DATABASE_URI) in backend/.env")
