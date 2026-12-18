# SigmaGPT

An AI chat app built with React, Node.js, Express and MongoDB. You type a question, Google's Gemini model answers it, and the chat is saved so you can open it again later.

**Live demo:** https://sigma-gpt-phi-ten.vercel.app

The backend runs on a free server, so the first reply can take up to a minute.

> This demo has no login yet, so every visitor sees the same chat list. Please don't type anything private.

## Features

- Ask a question and get an answer from Gemini
- Save chats in MongoDB and open them again from the sidebar
- Start a new chat or delete an old one
- Formatted answers with highlighted code
- Word-by-word typing effect

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | React, Vite, Context API, React Markdown |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini API |
| Hosting | Vercel for the frontend; the backend is hosted separately |

## API

| Method | Route | What it does |
| --- | --- | --- |
| POST | `/api/chat` | Sends a message and returns the answer |
| GET | `/api/thread` | Lists all chats |
| GET | `/api/thread/:threadId` | Gets the messages of one chat |
| DELETE | `/api/thread/:threadId` | Deletes one chat |

## Run it on your computer

1. Clone the project:

```bash
git clone https://github.com/vishal7499-code/sigma-gpt.git
cd sigma-gpt/Frontend
```

2. Create `Frontend/Backend/.env`:

```
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
```

3. Create `Frontend/.env`:

```
VITE_API_URL=http://localhost:8080
```

4. Start the backend:

```bash
cd Backend
npm install
npm start
```

5. Open a second terminal in the `Frontend` folder and start the frontend:

```bash
npm install
npm run dev
```

## Next steps

- Login, so each user sees only their own chats
- Send earlier messages to Gemini, so it remembers the conversation

## Credits

Based on the SigmaGPT course project by Apna College. I moved it from OpenAI to the Google Gemini API and deployed it with MongoDB Atlas.

**Author:** Vishal Jha – [GitHub](https://github.com/vishal7499-code)
