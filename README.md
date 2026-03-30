# LMS Backend API

Simple backend REST API for a small LMS.

## How to Install

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file from example:

```bash
cp .env.example .env
```

## How to Run

```bash
npm run dev
```

or

```bash
npm start
```

## Environment Variables

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/lms
JWT_SECRET=change_this_secret
```

## API Endpoints

Auth

1. `POST /auth/login`
2. `POST /auth/register`

Submissions

1. `POST /submissions` (student)
2. `GET /submissions` (student/teacher)
3. `GET /submissions/:id` (student/teacher)
4. `PATCH /submissions/:id/status` (teacher)
5. `POST /submissions/:id/feedback` (teacher)

## Notes

- Students can see only their own submissions.
- Teachers can see all submissions.
- Status cannot go backward.

## Database Schema

User
- id
- email
- password
- role

Submission
- id
- title
- description
- status
- studentId
- createdAt

Feedback
- id
- submissionId
- teacherId
- comment

IntegrationLog
- id
- event
- payload
- createdAt
