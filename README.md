# DevBot

A lightweight web chatbot that answers software development questions in real time, powered by OpenAI's GPT-4o-mini. Built with a vanilla JS frontend and a Flask backend for a fast, dependency-light setup.

![DevBot preview](public/chat.jpeg)

## Features

- **Real-time chat UI** with smooth message animations and auto-scroll
- **Purple gradient design** with distinct, accessible bubbles for user and bot messages
- **Enter-to-send** support and responsive layout down to mobile
- **Clean architecture** — a single Flask route handles chat requests; the OpenAI API call is isolated in its own module
- **Graceful error handling** with fallback messages if the API call fails

## Tech Stack

| Layer      | Tools                                      |
| ---------- | ------------------------------------------- |
| Frontend   | HTML5, CSS3, vanilla JavaScript             |
| Backend    | Python 3.9, Flask, Requests, python-dotenv  |
| AI Model   | OpenAI GPT-4o-mini                          |

## Project Structure

```
create-chatbot/
├── server.py              # Flask backend server
├── openai_api.py          # OpenAI API wrapper class
├── requirements.txt       # Python dependencies
├── .env                   # Environment variables (API key)
└── public/
    ├── index.html         # HTML structure
    ├── style.css           # Styling
    ├── main.js             # Frontend logic
    └── chat.jpeg           # Logo image
```

## How It Works

1. The user types a message and hits Enter or clicks **Send**.
2. JavaScript renders the message and sends it to the Flask backend via `fetch`.
3. Flask forwards the message to OpenAI's API through `OpenAIAPI.generate_response()`.
4. The generated reply is returned as JSON and rendered in the chat log.

## Getting Started

### Prerequisites

- Python 3.9+
- An OpenAI API key with available credits

### Installation

```bash
git clone https://github.com/<your-username>/create-chatbot.git
cd create-chatbot
pip install -r requirements.txt
```

### Configuration

Create a `.env` file in the project root:

```
OPENAI_API_KEY=your-api-key-here
```

### Run

```bash
python3 server.py
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Known Limitations

- Requires a funded OpenAI API key — free-tier accounts may hit rate limits.
- No persistent chat history; state resets on page reload.

## License

MIT — feel free to fork and build on this.