import express from 'express';
import cors from 'cors'; // 1. Import the package
import setupChatRoute from './setupChatRoute.js';
import User from './routes/User.js'
const app = express();
const PORT =  3000;
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// 2. Enable CORS (Allows requests from any origin by default)
app.use(cors());

// This line allows your app to read JSON bodies in POST requests
app.use(express.json());

// Register your Gemini chat route
setupChatRoute(app);
app.use('/',User);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
