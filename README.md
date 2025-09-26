# Quiz Backend API 🎯

A simple **Quiz Application Backend** built with **Node.js, Express, and MongoDB (Mongoose)**.  
It supports creating quizzes, adding questions, fetching quizzes, and submitting answers for scoring.  
Unit tests are included with **Jest** for core quiz grading logic.

---

## 🚀 Features

- **Quiz Management**
  - Create a quiz with a title.
  - Add questions to a quiz (single choice, multiple choice, text-based).
  - Validation rules:
    - Single/Multiple choice must have at least one correct option.
    - Text-based answers are limited to **300 characters**.

- **Quiz Taking**
  - Fetch all questions for a quiz (without answers).
  - Submit answers for scoring — API returns `{ score, total }`.

- **Extra Features ✨**
  - List all available quizzes.
  - Jest unit tests for grading logic.

---

## 🛠 Tech Stack

- **Node.js** + **Express** (API framework)
- **MongoDB** + **Mongoose** (database & ODM)
- **Jest** (testing framework)
- **express-validator** (request validation)

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/quiz-backend.git
cd quiz-backend
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Set up environment variables  
Create a `.env` file in the root:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/quizdb
```

### 4️⃣ Run the server
```bash
npm start
```
Server will run at: `http://localhost:5000`

---

## 🧪 Running Tests

```bash
npm test
```

This runs **Jest** test cases under `__tests__/`.  
Tests cover:
- Single choice grading
- Multiple choice grading (exact match required)
- Text-based answers (case-insensitive)

---

## 📖 API Endpoints

### Quiz Management
- `POST /api/quizzes` → Create a quiz
- `GET /api/quizzes` → Get all quizzes
- `POST /api/quizzes/:quizId/questions` → Add a question

### Quiz Taking
- `GET /api/quizzes/:quizId/questions` → Fetch quiz questions (without answers)
- `POST /api/quizzes/:quizId/submit` → Submit answers and get score

---

## ⚙️ Design Choices & Assumptions

- Used **Mongoose** for schema validation & relationships.
- Used `.lean()` for faster reads in services (mocked in tests).
- **Exact match** required for multiple-choice questions.
- **Case-insensitive** matching for text-based answers.
- No authentication implemented (focus on quiz logic).
- Tests use Jest mocks (no real DB required).

---

## 📌 Next Steps (Future Improvements)

- Add authentication & user management.
- Track quiz attempts per user.
- Add timers & quiz deadlines.
- Deploy with Docker + CI/CD.

---

Made with ❤️ by Amitav Pusty
