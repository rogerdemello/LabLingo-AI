"""
AI-powered explanation generator using Ollama.
Free, local LLM - no API keys, runs on your machine!
"""

import requests
import logging

logger = logging.getLogger(__name__)

class ExplanationGenerator:
    def __init__(self, model_name="llama3.2", base_url="http://localhost:11434"):
        """
        Initialize Ollama client
        model_name: which model to use (llama3.2, mistral, phi3, etc.)
        base_url: where Ollama is running (default: localhost:11434)
        """
        self.model_name = model_name
        self.base_url = base_url
        self.api_url = f"{base_url}/api/generate"
        self._check_ollama()
    
    def _check_ollama(self):
        """Check if Ollama is running and model is available."""
        try:
            response = requests.get(f"{self.base_url}/api/tags", timeout=2)
            if response.status_code == 200:
                logger.info(f"✓ Connected to Ollama at {self.base_url}")
                models = response.json().get('models', [])
                available = [m['name'] for m in models]
                if not any(self.model_name in m for m in available):
                    logger.warning(f"Model '{self.model_name}' not found. Available: {available}")
                    logger.warning(f"Run: ollama pull {self.model_name}")
            else:
                logger.warning("Ollama not responding properly")
        except requests.exceptions.RequestException as e:
            logger.warning(f"Ollama not running at {self.base_url}")
            logger.warning("Start with: ollama serve")
            logger.warning(f"Install model: ollama pull {self.model_name}")
    
    def _build_prompt(self, term, context="", difficulty="intermediate"):
        """Build a simple, fast prompt."""
        return f"Define '{term}' in one clear sentence."
    
    def _generate_with_prompt(self, prompt, max_tokens=100):
        """Generate text with a custom prompt."""
        try:
            response = requests.post(
                self.api_url,
                json={
                    "model": self.model_name,
                    "prompt": prompt,
                    "stream": False,
                    "options": {
                        "temperature": 0.7,
                        "top_p": 0.9,
                        "num_predict": max_tokens
                    }
                },
                timeout=30
            )
            
            if response.status_code == 200:
                result = response.json()
                return result.get('response', '').strip()
            return None
        except requests.exceptions.RequestException as e:
            logger.error(f"Error generating: {str(e)}")
            return None
    
    def generate_explanation(self, term, context="", difficulty="intermediate", max_tokens=100):
        """Generate an explanation using Ollama."""
        prompt = self._build_prompt(term, context, difficulty)
        
        try:
            response = requests.post(
                self.api_url,
                json={
                    "model": self.model_name,
                    "prompt": prompt,
                    "stream": False,
                    "options": {
                        "temperature": 0.7,
                        "top_p": 0.9,
                        "num_predict": max_tokens
                    }
                },
                timeout=30  # Increased to 30 seconds for LLM generation
            )
            
            if response.status_code == 200:
                result = response.json()
                return result.get('response', '').strip()
            else:
                logger.error(f"Ollama returned status {response.status_code}")
                return None
                
        except requests.exceptions.RequestException as e:
            logger.error(f"Error connecting to Ollama: {str(e)}")
            return None
    
    def enhance_definition(self, term, base_definition):
        """Enhance a basic definition with AI-generated insights."""
        prompt = f"Rewrite this definition of '{term}' to be more accessible and casual (keep it under 2 sentences): {base_definition}"
        
        try:
            response = requests.post(
                self.api_url,
                json={
                    "model": self.model_name,
                    "prompt": prompt,
                    "stream": False,
                    "options": {"temperature": 0.7, "num_predict": 150}
                },
                timeout=20
            )
            
            if response.status_code == 200:
                return response.json().get('response', base_definition).strip()
            return base_definition
        except:
            return base_definition
    
    def generate_examples(self, term, num_examples=3):
        """Generate real-world examples for a term."""
        prompt = f"Give me {num_examples} specific real-world examples of '{term}'. Just list them, one per line, no numbering."
        
        try:
            response = requests.post(
                self.api_url,
                json={
                    "model": self.model_name,
                    "prompt": prompt,
                    "stream": False,
                    "options": {"temperature": 0.8, "num_predict": 200}
                },
                timeout=20
            )
            
            if response.status_code == 200:
                result = response.json().get('response', '').strip()
                # Clean up the response
                examples = [ex.strip('- •123456789.').strip() for ex in result.split('\n') if ex.strip()]
                return [ex for ex in examples if len(ex) > 10][:num_examples]
            return []
        except:
            return []


# Global singleton instance
_generator = None

def get_generator():
    """Get or create the global generator instance."""
    global _generator
    if _generator is None:
        _generator = ExplanationGenerator()
    return _generator
