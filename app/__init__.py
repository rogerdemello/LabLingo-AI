from flask import Flask
from flask_cors import CORS
import os
import json

def create_app(config_name='development'):
    """Application factory pattern"""
    # Get the base directory (project root)
    base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    
    # Create Flask app (removed template/static folder since we use React)
    app = Flask(__name__)
    
    # Enable CORS for React frontend
    CORS(app)
    
    # Load configuration
    from config import config
    app.config.from_object(config[config_name])
    
    # Register blueprints
    from app.routes import main_bp
    app.register_blueprint(main_bp)
    
    # Load database on startup
    load_database(app)
    
    return app

def load_database(app):
    """Load the scientific terms database"""
    db_path = app.config['DATABASE_PATH']
    if os.path.exists(db_path):
        with open(db_path, 'r', encoding='utf-8') as f:
            app.terms_db = json.load(f)
    else:
        app.terms_db = {"terms": [], "categories": []}
