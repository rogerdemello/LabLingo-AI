import os

class Config:
    """Base configuration"""
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    DEBUG = False
    TESTING = False
    DATABASE_PATH = os.path.join(os.path.dirname(__file__), 'data', 'terms_database.json')
    
    # AI settings - Ollama for free local LLM
    USE_AI_GENERATION = os.environ.get('USE_AI', 'false').lower() == 'true'
    AI_MODEL = os.environ.get('AI_MODEL', 'llama3.2')
    OLLAMA_URL = os.environ.get('OLLAMA_URL', 'http://localhost:11434')
    FALLBACK_TO_STATIC = True  # use static definitions if AI fails
    
    # Check if AI dependencies are available (just needs requests now!)
    try:
        import requests
        AI_AVAILABLE = True
    except ImportError:
        AI_AVAILABLE = False
        USE_AI_GENERATION = False

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False

class TestingConfig(Config):
    """Testing configuration"""
    TESTING = True

# Configuration dictionary
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}
