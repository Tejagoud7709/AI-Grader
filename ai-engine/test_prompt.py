import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

question = "What is the capital of France?"
key_answer = "Paris"
student_answer = "Paris is the capital."

prompt = f"""
Question: {question}

Reference Answer: {key_answer}

Student Answer: {student_answer}

Evaluate the student's answer based on the reference answer. Provide a score out of 10 and brief feedback.

Respond in strict JSON format: {{"score": number, "feedback": "string"}}
"""

try:
    response = model.generate_content(prompt, request_options={"timeout": 120})
    print("Success:", response.text)
except Exception as e:
    print("Error:", str(e))
