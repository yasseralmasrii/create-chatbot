# DevBot 🤖

A lightweight web chatbot that answers software development questions in real time, powered by Google's Gemini API. Built with a vanilla JS frontend and a Flask backend for a fast, dependency-light setup.

![DevBot preview](public/chat.jpeg)

## Features

- **Real-time chat UI** with smooth message animations and auto-scroll
- **Purple gradient design** with distinct, accessible bubbles for user and bot messages
- **Typing indicator** (animated dots) while waiting on the AI's response
- **Markdown rendering** bot replies with `**bold**` or bullet points render as real formatting, not raw symbols
- **Enter-to-send** support and responsive layout down to mobile
- **Clean architecture** a single Flask route handles chat requests; the Gemini API call is isolated in its own module
- **Graceful error handling** with automatic retries on transient errors and fallback messages if the API call fails

## Tech Stack

| Layer      | Tools                                       |
| ---------- | -------------------------------------------- |
| Frontend   | HTML5, CSS3, vanilla JavaScript              |
| Backend    | Python 3.9, Flask, Requests, python-dotenv   |
| AI Model   | Google Gemini (`gemini-3.6-flash`)           |

## Project Structure

```
create-chatbot/
├── server.py              # Flask backend server
├── gemini_api.py          # Gemini API wrapper class
├── requirements.txt       # Python dependencies
├── .gitignore              # Excludes .env, caches, etc. from git
├── LICENSE                 # MIT license
├── .env                   # Environment variables (API key, not committed)
└── public/
    ├── index.html         # HTML structure
    ├── style.css           # Styling
    ├── main.js             # Frontend logic
    └── chat.jpeg           # Logo image
```

## How It Works

1. The user types a message and hits Enter or clicks **Send**.
2. JavaScript displays the message, shows a typing indicator, and sends it to the Flask backend via `fetch`.
3. Flask forwards the message to Gemini through `GeminiAPI.generate_response()`, retrying automatically if the service is briefly overloaded.
4. The generated reply is returned as JSON, rendered from Markdown into HTML, and displayed in the chat log.

## Getting Started

### Prerequisites

- Python 3.9+
- A Gemini API key ([free tier available via Google AI Studio](https://aistudio.google.com/))

### Installation

```bash
git clone https://github.com/<your-username>/create-chatbot.git
cd create-chatbot
pip install -r requirements.txt
```

### Configuration

Create a `.env` file in the project root (this file is git-ignored and never committed):

```
GEMINI_API_KEY=your-api-key-here
```

> **Note:** Google renames and retires Gemini models fairly often. If you hit a 404, run
> `curl "https://generativelanguage.googleapis.com/v1beta/models?key=YOUR_KEY"` to see which
> model your key currently supports, and update the model name in `gemini_api.py` accordingly.

### Run

```bash
python3 server.py
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Known Limitations

- Free-tier Gemini keys may occasionally return a 503 (service overloaded) under load, the backend retries automatically, but repeated failures fall back to an error message.
- No persistent chat history; state resets on page reload.
- Model availability varies by account, see the note above if you hit a 404.

## License

MIT — feel free to fork and build on this.