import os
import time
import requests

# Run: curl "https://generativelanguage.googleapis.com/v1beta/models?key=YOUR_KEY"
# and pick a model where supportedGenerationMethods includes "generateContent".
# Model names get renamed/retired often, so don't assume this one stays valid.
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent"


class GeminiAPI:
    """Drop-in replacement for OpenAIAPI. Same method signature, different backend."""

    @staticmethod
    def generate_response(user_message):
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            return "Error: GEMINI_API_KEY is not set in your .env file."

        headers = {
            "Content-Type": "application/json",
        }

        params = {
            "key": api_key,
        }

        payload = {
            "contents": [
                {"parts": [{"text": user_message}]}
            ],
            "generationConfig": {
                "maxOutputTokens": 800
            }
        }

        try:
            response = None
            for attempt in range(3):
                response = requests.post(GEMINI_API_URL, headers=headers, params=params, json=payload, timeout=30)
                if response.status_code != 503:
                    break
                time.sleep(2)
            response.raise_for_status()
            data = response.json()
            return data["candidates"][0]["content"]["parts"][0]["text"].strip()
        except requests.exceptions.RequestException as e:
            print(f"Gemini API error: {e}")
            return "Sorry, I'm having trouble reaching the AI service right now."
        except (KeyError, IndexError) as e:
            print(f"Unexpected Gemini response shape: {e}")
            return "Sorry, I got an unexpected response from the AI service."