# AI Grader Flask API

This is the Flask backend API for the AI Grader project, which leverages Google Gemini API to automatically score student answers against reference answers.

## Features

- Uses Google Gemini Pro to evaluate and score answers.
- Provides two endpoints:
  - `GET /` - Returns a JSON message confirming the API is running.
  - `POST /evaluate` - Accepts JSON input with `question`, `studentAnswer`, and `keyAnswer`, and returns a score and feedback.
- CORS enabled for communication with a Node.js backend.
- Loads environment variables from `.env` file.

## Setup

1. Create a `.env` file in the `ai-engine` directory with your Gemini API key:

```
GEMINI_API_KEY=your_gemini_api_key_here
AI_ENGINE_PORT=8000
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the Flask app:

```bash
python app.py
```

The API will be available at `http://localhost:8000`.

## API Usage

### GET /

Check if the API is running.

**Request:**

```bash
curl http://localhost:8000/
```

**Response:**

```json
{
  "message": "AI Grader API is running"
}
```

### POST /evaluate

Evaluate and score a student's answer.

**Request:**

```bash
curl -X POST http://localhost:8000/evaluate \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is photosynthesis?",
    "studentAnswer": "Photosynthesis is the process by which plants make food using sunlight.",
    "keyAnswer": "Photosynthesis is the process by which green plants use sunlight to synthesize foods from carbon dioxide and water."
  }'
```

**Response:**

```json
{
  "score": 8.5,
  "feedback": "Strong understanding, but missing some details about carbon dioxide and water."
}
```

## Notes

- Ensure your Gemini API key is valid and has sufficient quota.
- The `/evaluate` endpoint expects JSON input with the exact field names: `question`, `studentAnswer`, and `keyAnswer`.
- The scoring is on a scale from 0 to 10.
