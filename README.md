# AI-Based MCQ Generator from Notes

Generate multiple-choice quizzes from your study notes using Google's Gemini API. Paste notes or upload a `.txt` / `.pdf` file, choose a difficulty level and question count, then attempt the quiz and review your answers.

## Overview

Students often spend time turning study material into practice questions. This application automates that process by using AI to create a quiz from the content supplied by the student.

**The generator is designed to use the provided notes as its source**, rather than adding unrelated outside information.

## Features

- **Paste or upload notes:** Enter notes directly or upload a `.txt` or `.pdf` file.
- **PDF text extraction:** Extract readable text from PDF files with PDF.js.
- **Difficulty selection:** Choose Easy, Medium, or Hard.
- **Question count:** Request between 1 and 20 questions.
- **AI-generated MCQs:** Generate questions with four options and one marked correct answer.
- **Quiz attempt mode:** Correct answers remain hidden while the quiz is being attempted.
- **Automatic scoring:** Calculate the score when the quiz is submitted.
- **Answer review:** Compare each selected answer with the correct answer.
- **Restart:** Return to the setup screen to create another quiz.
- **Input and response validation:** Validate user input and check the structure of the AI response.
- **Error handling:** Display useful messages for invalid files, empty or short notes, and AI service failures.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| AI | Google Gemini API |
| File uploads | Multer |
| PDF extraction | `pdfjs-dist` (PDF.js) |
| Configuration | dotenv |
| HTTP requests | Fetch API |

## How It Works

1. The user pastes notes or uploads a text/PDF file.
2. The backend extracts text from an uploaded file and returns it to the browser.
3. The user selects the difficulty and number of questions.
4. The frontend sends the notes and quiz settings to the Express API.
5. The backend validates the request and builds a structured prompt.
6. The Gemini API generates MCQs in JSON format.
7. The backend parses and validates the response before returning the questions.
8. The user attempts the quiz, submits answers, and sees the score and answer review.

## AI Prompting and Response Validation

The prompt builder in `utils/aiPrompt.js` instructs Gemini to:

- Use information from the supplied notes.
- Generate the requested number of questions.
- Follow the selected difficulty level.
- Provide exactly four options for each question.
- Mark one correct option using `correctAnswerIndex`.
- Avoid duplicate or near-duplicate questions.
- Return structured JSON without Markdown formatting.

The backend parses the model response and checks that the questions, options, and answer indexes have the expected data types and structure. It also removes exact duplicate question text before returning the quiz.

> AI-generated questions can still contain mistakes. Review important study material and answers rather than treating generated content as an authoritative source.

## Project Structure

The following reflects the files currently present in this repository:

```text
mcq-generator/
├── css/
│   └── style.css
├── js/
│   └── app.js
├── middleware/
│   ├── controllers/
│   │   └── mcqController.js
│   └── validateRequest.js
├── routes/
│   └── mcqRoutes.js
├── uploads/
├── utils/
│   ├── aiPrompt.js
│   └── fileParser.js
├── index.html
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/yasmin632/mcq-generator.git
cd mcq-generator
```

### 2. Install dependencies

Run this command from the repository root (the folder containing `package.json`):

```bash
npm install
```

### 3. Configure environment variables

Create a file named `.env` in the repository root, alongside `server.js` and `package.json`.

Add:

```env
GEMINI_API_KEY=your_gemini_api_key
AI_MODEL=gemini-3.1-flash-lite
PORT=5000
MAX_FILE_SIZE_BYTES=5242880
```

Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

**Keep your real API key private. Do not commit `.env` or share your key publicly.** The application reads the key on the backend.

### 4. Start the server

```bash
npm start
```

The configured server port defaults to `5000`. When the application starts successfully, open:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check whether the backend is running |
| POST | `/api/upload` | Upload a `.txt` or `.pdf` file and extract its text |
| POST | `/api/generate-quiz` | Generate MCQs from supplied notes |

### Generate quiz request

Example JSON body:

```json
{
  "notes": "Paste at least 50 characters of study notes here...",
  "difficulty": "medium",
  "numQuestions": 5
}
```

The difficulty must be `easy`, `medium`, or `hard`. The question count must be an integer from 1 to 20.

## Using the Application

1. Paste your study notes or upload a `.txt` / `.pdf` file.
2. Select Easy, Medium, or Hard.
3. Choose how many questions to generate (1–20).
4. Select **Generate MCQs**.
5. Answer the questions.
6. Select **Submit Quiz** to calculate your score.
7. Review your selected answers and the correct answers.
8. Select **Generate New Quiz** to start again.

## Validation and Error Handling

The application includes checks for:

- Empty notes and notes shorter than 50 characters.
- Invalid difficulty values.
- Question counts outside the 1–20 range or non-integer values.
- Missing files, empty files, unsupported file extensions, and oversized uploads.
- Invalid or unexpected AI response structures.
- AI service and response parsing failures.

Uploaded files are processed temporarily by the backend and removed after text extraction.

## Testing Notes

The project README previously described manual tests for note input, text/PDF uploads, validation, quiz submission, scoring, answer review, and simulated AI API failures. Re-run these checks against the current version before relying on them as verified test results.

## AI Tools Used During Development

- **Google Gemini API:** Used by the running application to generate MCQs.
- **Claude:** Used as a development assistant for scaffolding, coding support, and debugging.

## Future Improvements

- Save quiz history and learning progress with user accounts.
- Support additional study file formats such as DOCX and PPTX.
- Export quizzes and answer keys as PDF.
- Add timed quiz mode.
- Allow users to regenerate an individual question.
- Add topic tagging for questions generated from longer notes.
- Add automated tests for API routes, validation, and quiz scoring.

## Author

**Yasmin Sanadi**

- GitHub: [@yasmin632](https://github.com/yasmin632)
- LinkedIn: [yasmin-sanadi](https://linkedin.com/in/yasmin-sanadi-b1623b333/)

---

If you find this project useful, feel free to explore the repository and share feedback.
