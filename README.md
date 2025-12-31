# LabLingo

**GitHub Repository**: [github.com/rogerdemello/LabLingo-AI](https://github.com/rogerdemello/LabLingo-AI)

> **science, simplified** — An AI-powered scientific dictionary that defines any term using local LLM technology

## 🧬 What is LabLingo?

LabLingo is a modern web application that uses AI to provide instant definitions for any scientific term. Simply search for a word, and the AI generates a clear, accurate definition on the fly. No pre-loaded database, no limitations—just pure AI-powered knowledge.

## ✨ Features

- **AI-Powered Definitions**: Uses Ollama (llama3.2) to generate definitions for any scientific term
- **Instant Search**: Type any word and get an AI-generated definition in seconds
- **Clean UI**: Modern, elegant interface built with React and TailwindCSS
- **Caching**: Definitions are cached so you get instant results on repeated searches
- **Local & Free**: Runs completely offline using local LLM—no API keys or internet required

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 16+
- Ollama installed ([download here](https://ollama.ai))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rogerdemello/LabLingo-AI.git
   cd LabLingo-AI
   ```

   Or download and extract the ZIP file, then `cd` into the folder.

2. **Install Ollama and the model**
   ```bash
   # Install Ollama from https://ollama.ai
   ollama pull llama3.2
   ```

3. **Backend Setup**
   ```bash
   # Install Python dependencies
   pip install -r requirements.txt
   
   # Start Flask server
   export USE_AI=true  # Windows: set USE_AI=true
   python run.py
   ```
   Backend runs on **http://localhost:5000**

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on **http://localhost:3000**

5. **Open your browser**
   Navigate to **http://localhost:3000** and start searching!

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Fast build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Smooth animations
- **React Router** - Navigation
- **Axios** - API requests

### Backend
- **Flask 3.0** - Python web framework
- **Ollama** - Local LLM server
- **llama3.2** - Language model (1.3GB)

## 📖 How It Works

1. User searches for a term (e.g., "photosynthesis")
2. Frontend sends request to Flask backend
3. Backend calls Ollama API to generate definition
4. AI generates a clear, accurate definition
5. Definition is cached and returned to user
6. Subsequent searches for the same term return instantly from cache

## 🎯 Usage

### Search for any term
- Type any scientific word in the search bar
- Get instant AI-generated definitions
- Click on a result to see full details

### Term Details
- View complete definition
- Search for another term directly from the detail page

## ⚙️ Configuration

Environment variables (optional):
```bash
USE_AI=true              # Enable AI generation
AI_MODEL=llama3.2        # Ollama model to use
OLLAMA_URL=http://localhost:11434  # Ollama server URL
```

## 🔧 Development

### Backend Development
```bash
# With hot reload
export FLASK_DEBUG=1
python run.py
```

### Frontend Development
```bash
cd frontend
npm run dev  # Runs with hot reload
```

## 📝 Project Structure

```
LabLingo/
├── app/
│   ├── __init__.py              # Flask app initialization
│   ├── routes.py                # API endpoints
│   ├── ai_explainer_ollama.py   # Ollama integration
│   └── utils.py                 # Utility functions
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/              # Page components
│   │   └── App.jsx             # Main app
│   └── package.json
├── config.py                    # Flask configuration
├── run.py                      # Flask entry point
└── requirements.txt            # Python dependencies
```

## 🐛 Troubleshooting

### AI not working?
1. Check Ollama is running: `ollama --version`
2. Verify model is downloaded: `ollama list` (should show llama3.2)
3. Test Ollama: `curl http://localhost:11434/api/version`

### Slow responses?
- First generation takes 5-10 seconds (LLM processing time)
- Subsequent requests are instant (cached)
- Consider using a smaller model for faster responses

### Port conflicts?
- Backend default: 5000 (change in run.py)
- Frontend default: 3000 (change in vite.config.js)

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Credits

- Powered by [Ollama](https://ollama.ai)
- UI inspired by modern design principles
- Made for understanding, not for perfection

---

*"made for science class, but y'know... it works"*
