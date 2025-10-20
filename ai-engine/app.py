import os
import re
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is not set")
genai.configure(api_key=GEMINI_API_KEY)

@app.route('/evaluate', methods=['POST'])
def evaluate():
    data = request.get_json()
    question = data.get('question', '')
    student_answer = data.get('studentAnswer', '')
    key_answer = data.get('keyAnswer', '')
    
    # Validate input
    if not question or not student_answer or not key_answer:
        return jsonify({"score": 0, "feedback": "Missing required fields: question, studentAnswer, or keyAnswer"}), 400
    
    try:
        # Use Gemini 2.5 Flash
        model = genai.GenerativeModel("gemini-2.5-flash")
        prompt = f"""
        Question: {question}
        
        Reference Answer: {key_answer}
        
        Student Answer: {student_answer}
        
        Evaluate the student's answer based on the reference answer. Provide a score out of 10 and brief feedback.
        
        Respond in strict JSON format: {{"score": number, "feedback": "string"}}
        """
        
        response = model.generate_content(prompt, request_options={"timeout": 120})
        result_text = response.text.strip()

        # Remove markdown code blocks if present
        if result_text.startswith('```json'):
            result_text = result_text[7:]
        if result_text.endswith('```'):
            result_text = result_text[:-3]
        result_text = result_text.strip()

        # Parse JSON response
        try:
            result = json.loads(result_text)
        except json.JSONDecodeError:
            # Fallback: extract JSON using regex
            json_match = re.search(r'\{.*\}', result_text, re.DOTALL)
            if json_match:
                result = json.loads(json_match.group())
            else:
                raise ValueError("Invalid JSON response from Gemini")
        
        score = max(0, min(10, int(result.get('score', 0))))  # Clamp score between 0-10
        feedback = result.get('feedback', 'Evaluation failed')
        
        return jsonify({"score": score, "feedback": feedback})
    except Exception as e:
        print(f"Error in evaluation: {str(e)}")
        return jsonify({"score": 0, "feedback": f"Error in evaluation: {str(e)}"}), 500

if __name__ == '__main__':
    port = int(os.getenv('AI_ENGINE_PORT', 8000))
    app.run(port=port, debug=True)
