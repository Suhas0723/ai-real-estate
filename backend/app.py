from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
from config import Config
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

from routes import api


db = SQLAlchemy()
migrate = Migrate()
def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Allow React dev server to call Flask
    CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173"]}})

    db.init_app(app)
    migrate.init_app(app, db)

    app.register_blueprint(api)
    return app

app = create_app()

if __name__ == "__main__":
    app.run(port=5000)
