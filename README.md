# AI Grader: Professional Gemini-Powered Automated Grading System with PDF Upload Support

An advanced AI-powered grading system that automatically evaluates students’ subjective answers using Google Gemini AI, with support for PDF uploads for both student and reference answers. Features professional UI styling and comprehensive error handling.

## Features

- **Student Submission**: Input question and submit answers via text or PDF upload
- **PDF Upload Support**: Extract text from uploaded PDF files for student and reference answers
- **AI Grading Engine**: Uses Google Gemini 2.5 Flash to intelligently compare answers and provide scores (0-10) and detailed feedback
- **Teacher Dashboard**: View graded answers, scores, statistics, and recent submissions
- **Results Visualization**: Professional display of grade summaries with scores and feedback
- **Dual Input Methods**: Support for both text input and PDF file uploads
- **Error Handling**: Comprehensive validation for empty inputs, invalid PDFs, and API errors
- **Professional UI**: Modern, responsive design using React and Tailwind CSS

## Tech Stack

- **Frontend**: React.js with Tailwind CSS for professional styling
- **Backend**: Node.js + Express with Multer for file uploads and PDF parsing
- **Database**: MongoDB
- **AI Engine**: Python Flask with Google Gemini API
- **PDF Processing**: pdf-parse library for text extraction

## Prerequisites

- Node.js (v14 or higher)
- Python (v3.7 or higher)
- MongoDB
- Google Gemini API key

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-grader
```

### 2. Environment Configuration

Create `.env` files in the respective directories:

**ai-engine/.env**
```env
GEMINI_API_KEY=your_gemini_api_key_here
AI_ENGINE_PORT=8000
```

**backend/.env**
```env
MONGODB_URI=mongodb://localhost:27017/aigrader
AI_ENGINE_URL=http://localhost:8000/evaluate
PORT=5000
```

### 3. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### AI Engine
```bash
cd ../ai-engine
pip install -r requirements.txt
```

#### Frontend
```bash
cd ../frontend
npm install
```

### 4. Start MongoDB

Ensure MongoDB is running on your system.

### 5. Seed Database (Optional)

To populate with dummy data:

```bash
cd database
node seed.js
```

### 6. Run the Application

#### Start AI Engine
```bash
cd ai-engine
python app.py
```

#### Start Backend
```bash
cd backend
npm start
```

#### Start Frontend
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- AI Engine: http://localhost:8000

## API Endpoints

- `POST /submit` - Submit student answer for grading
- `GET /evaluate/:id` - Get specific graded submission
- `GET /results` - Get all submissions
- `GET /teacher-dashboard` - Get dashboard statistics

## Example Usage

### Submit Answer (Text)

```json
POST http://localhost:5000/submit
{
  "question": "What is the capital of France?",
  "studentAnswer": "Paris",
  "referenceAnswer": "The capital of France is Paris."
}
```

Response:
```json
{
  "id": "60d5ecb74bbb4c001f8b4567",
  "score": 10,
  "feedback": "Perfect answer!"
}
```

### Submit Answer (PDF Upload)

Use FormData to upload PDFs:

```javascript
const formData = new FormData();
formData.append('question', 'What is the capital of France?');
formData.append('studentAnswerFile', studentPdfFile);  // PDF file
formData.append('referenceAnswerFile', referencePdfFile);  // PDF file

fetch('http://localhost:5000/submit', {
  method: 'POST',
  body: formData
});
```

Response: Same as above, with extracted text processed by AI.

### Get Results

```json
GET http://localhost:5000/results
```

Response: Array of all submissions with scores and feedback.

## Project Structure

```
ai-grader/
├── frontend/          # React frontend
├── backend/           # Node.js Express API
├── ai-engine/         # Python Flask AI grading service
├── database/          # MongoDB models and seed scripts
├── .env               # Environment variables
└── README.md          # This file
```

## Deployment

### Using Docker (Optional)

Create a `Dockerfile` in the root directory:

```dockerfile
FROM node:14

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t ai-grader .
docker run -p 3000:3000 ai-grader
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
