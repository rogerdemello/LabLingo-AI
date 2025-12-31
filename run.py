from app import create_app
import os

# Get configuration from environment variable
config_name = os.getenv('FLASK_CONFIG', 'development')

# Create the application
app = create_app(config_name)

if __name__ == '__main__':
    # Get port from environment variable or use default
    port = int(os.getenv('PORT', 5000))
    
    # Run the application
    app.run(
        host='0.0.0.0',
        port=port,
        debug=app.config['DEBUG']
    )
