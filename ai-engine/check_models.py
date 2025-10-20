import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load API key from .env
load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# List available models that support content generation
for model in genai.list_models():
    if "generateContent" in model.supported_generation_methods:
        print(model.name)
