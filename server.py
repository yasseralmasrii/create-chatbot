try:
    from flask import Flask, request, jsonify, send_from_directory  # type: ignore[import-not-found]
except ModuleNotFoundError as exc:
    raise RuntimeError("Missing dependency: Flask. Install it with 'pip install flask'.") from exc

import os
from gemini_api import GeminiAPI
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder='public')
port = int(os.environ.get('PORT', 3000))

@app.route('/')
def index():
    return send_from_directory('public', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('public', path)

@app.route('/getChatbotResponse', methods=['POST'])
def get_chatbot_response():
    data = request.get_json()
    user_message = data.get('userMessage')
    
    # Use OpenAI API to generate a response
    chatbot_response = GeminiAPI.generate_response(user_message)
    
    # Send the response back to the client
    return jsonify({'chatbotResponse': chatbot_response})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=port, debug=True)
