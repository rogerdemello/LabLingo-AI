from fuzzywuzzy import fuzz
from fuzzywuzzy import process
import random

def search_terms(database, query, threshold=70, limit=10):
    """
    fuzzy search through all the terms
    threshold of 70 - balanced for good matches
    """
    terms = database.get('terms', [])
    
    if not terms:
        return []
    
    results = []
    query_lower = query.lower().strip()
    
    for term in terms:
        # Use token_set_ratio for better word matching instead of partial_ratio
        name_score = fuzz.token_set_ratio(query_lower, term['name'].lower())
        definition_score = fuzz.token_set_ratio(query_lower, term.get('definition', '').lower())
        simple_exp_score = fuzz.token_set_ratio(query_lower, term.get('simple_explanation', '').lower())
        category_score = fuzz.token_set_ratio(query_lower, term.get('category', '').lower())
        
        # Check if query is substring of name (exact word match)
        exact_match_bonus = 0
        if query_lower in term['name'].lower():
            exact_match_bonus = 20
        
        # prioritize name matches, then definition and simple explanation
        score = max(
            name_score + exact_match_bonus, 
            definition_score * 0.7,
            simple_exp_score * 0.7,
            category_score * 0.5
        )
        
        if score >= threshold:
            results.append({
                'term': term,
                'score': score
            })
    
    # sort by best matches first
    results.sort(key=lambda x: x['score'], reverse=True)
    
    return [r['term'] for r in results[:limit]]

def get_term_by_id(database, term_id):
    """
    Get a term by its ID
    
    Args:
        database: The terms database
        term_id: The term ID
    
    Returns:
        Term object or None
    """
    terms = database.get('terms', [])
    
    for term in terms:
        if term.get('id') == term_id:
            return term
    
    return None

def get_categories(database):
    """
    Get all unique categories from the database
    
    Args:
        database: The terms database
    
    Returns:
        List of unique categories
    """
    terms = database.get('terms', [])
    categories = set()
    
    for term in terms:
        if 'category' in term:
            categories.add(term['category'])
    
    return sorted(list(categories))

def get_random_term(database):
    """
    Get a random term from the database
    
    Args:
        database: The terms database
    
    Returns:
        Random term object or None
    """
    terms = database.get('terms', [])
    
    if not terms:
        return None
    
    return random.choice(terms)

def normalize_text(text):
    """
    Normalize text for search
    
    Args:
        text: Input text
    
    Returns:
        Normalized text
    """
    return text.lower().strip()

def highlight_match(text, query):
    """
    Highlight matching text
    
    Args:
        text: Text to highlight in
        query: Query to highlight
    
    Returns:
        Text with highlights
    """
    if not query or not text:
        return text
    
    # Simple case-insensitive replacement
    import re
    pattern = re.compile(re.escape(query), re.IGNORECASE)
    return pattern.sub(f'<mark>{query}</mark>', text)
