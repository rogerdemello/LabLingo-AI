from flask import Blueprint, jsonify, request, current_app
import logging

logger = logging.getLogger(__name__)

# Cache for generated term definitions (in-memory)
term_cache = {}

# Try to import AI features
try:
    from app.ai_explainer_ollama import get_generator
    AI_AVAILABLE = True
except ImportError:
    AI_AVAILABLE = False
    logger.warning("AI features not available - requests not installed")

main_bp = Blueprint('main', __name__)

@main_bp.route('/api/search')
def search():
    """Search endpoint - uses LLM to define any term"""
    query = request.args.get('q', '').strip()
    
    if not query:
        return jsonify({'error': 'Query parameter "q" is required'}), 400
    
    # Always use AI when available
    if AI_AVAILABLE and current_app.config.get('USE_AI_GENERATION', False):
        try:
            logger.info(f"🤖 Generating definition for: '{query}'")
            generator = get_generator()
            
            # Generate definition
            ai_explanation = generator.generate_explanation(
                query,
                context="",
                difficulty="intermediate",
                max_tokens=60  # Short and fast
            )
            
            if ai_explanation and len(ai_explanation) > 10:
                result = {
                    'id': query.lower().replace(' ', '-'),
                    'name': query.title(),
                    'category': 'Science',
                    'definition': ai_explanation,
                    'simple_explanation': ai_explanation,
                    'ai_generated': True
                }
                logger.info(f"✓ Generated {len(ai_explanation)} chars for: {query}")
                return jsonify({
                    'query': query,
                    'results': [result],
                    'count': 1,
                    'ai_generated': True
                })
            else:
                logger.warning(f"✗ Generation failed or empty for: {query}")
        except Exception as e:
            logger.error(f"✗ AI error for '{query}': {e}")
    
    # Fallback: no results
    return jsonify({
        'query': query,
        'results': [],
        'count': 0,
        'ai_generated': False,
        'error': 'AI not available or generation failed'
    })

@main_bp.route('/api/term/<term_id>')
def get_term(term_id):
    """Get detailed information about a specific term - generate with AI"""
    # Check cache first
    if term_id in term_cache:
        logger.info(f"✓ Returning cached definition for: {term_id}")
        return jsonify(term_cache[term_id])
    
    # Always use AI to generate term details
    use_ai = request.args.get('ai', 'true').lower() == 'true'
    difficulty = request.args.get('difficulty', 'intermediate')
    
    if use_ai and AI_AVAILABLE and current_app.config.get('USE_AI_GENERATION', False):
        try:
            logger.info(f"🤖 Generating details for term: '{term_id}'")
            generator = get_generator()
            term_name = term_id.replace('-', ' ')
            
            # Generate formal definition
            definition_prompt = f"Define '{term_name}' in one clear sentence."
            ai_definition = generator._generate_with_prompt(definition_prompt, max_tokens=80)
            
            # Generate simple explanation
            simple_prompt = f"Explain '{term_name}' in simple everyday language that anyone can understand."
            simple_explanation = generator._generate_with_prompt(simple_prompt, max_tokens=100)
            
            if ai_definition and len(ai_definition) > 10:
                term = {
                    'id': term_id,
                    'name': term_name.title(),
                    'category': 'Science',
                    'definition': ai_definition,
                    'simple_explanation': simple_explanation or ai_definition,
                    'ai_generated': True
                }
                # Cache the result
                term_cache[term_id] = term
                logger.info(f"✓ Generated and cached details for: {term_id}")
                return jsonify(term)
        except Exception as e:
            logger.error(f"✗ AI error for term '{term_id}': {e}")
    
    # If AI generation fails or is not available
    return jsonify({'error': 'Term not found'}), 404

@main_bp.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({'error': 'Resource not found'}), 404

@main_bp.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({'error': 'Internal server error'}), 500
