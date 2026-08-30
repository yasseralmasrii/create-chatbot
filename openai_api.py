import os
import requests

class OpenAIAPI:
    @staticmethod
    def generate_response(user_message, conversation_history=None):
        if conversation_history is None:
            conversation_history = []
        
        api_key = os.environ.get('OPENAI_API_KEY')
        print(f"API Key present: {bool(api_key)}")
        print(f"User message: {user_message}")
        endpoint = "https://api.openai.com/v1/chat/completions"
        
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}"
        }
        
        messages = conversation_history + [{"role": "user", "content": user_message}]
        
        payload = {
            "model": "gpt-4o-mini",
            "messages": messages,
            "max_tokens": 150
        }
        
        try:
            response = requests.post(endpoint, headers=headers, json=payload)
            response.raise_for_status()  # Raise exception for bad status codes
            response_data = response.json()
            
            # Log the entire API response for debugging
            print("Full API Response:", response_data)
            
            # Check if choices array is defined and not empty
            if (response_data.get('choices') and 
                len(response_data['choices']) > 0 and 
                response_data['choices'][0].get('message')):
                return response_data['choices'][0]['message']['content']
            else:
                # Handle the case where choices array is undefined or empty
                print("Error: No valid response from OpenAI API")
                print("Response status code:", response.status_code)
                return "Sorry, I couldn't understand that."
        except Exception as e:
            print(f"Error calling OpenAI API: {e}")
            return "Sorry, I couldn't understand that."
