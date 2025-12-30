# 🚀 Spur AI Support Chatbot

A lightweight AI-powered customer support chat application built as part of the **Spur Founding Engineer Take-Home Assignment**.  
The project demonstrates a real-world chat workflow using **Next.js**, **MongoDB**, and **Google Gemini 2.5 Flash**.

---

## 🔗 Live Demo

👉 **Live App:** https://spur-ai-support-chatbot.vercel.app/  
👉 **GitHub Repo:** https://github.com/Ninad-arakh/spur-Ai-support-chatbot  

---

## ✨ Features

- 💬 Real-time AI chat experience  
- 🧠 Powered by **Google Gemini 2.5 Flash**
- 💾 Persistent chat history using MongoDB  
- ⚡ Streaming AI responses (typing effect)  
- 🧩 Clean and modular architecture  
- 🧠 Context-aware replies using system prompts  
- 🧼 Simple, clean UI focused on usability  

---

## 🧱 Tech Stack

| Layer | Technology |
|------|----------|
| Frontend | Next.js (App Router), React |
| Backend | Next.js API Routes |
| Database | MongoDB |
| AI Model | Google Gemini 2.5 Flash |
| Styling | Tailwind CSS |
| Hosting | Vercel |

---

## 🧠 How It Works

1. User enters a message in the chat UI  
2. Message is sent to the backend API  
3. Message is stored in MongoDB  
4. Context + message is sent to Gemini  
5. AI response is streamed back to the client  
6. Conversation persists across refreshes  

---

## 📁 Project Structure

```

/app
├── api/
│ ├── chat/
│ │ ├── send/route.js
├── chat/
│ └── page.js
/lib
├── db.js
├── gemini.js
├── prompt.js
/models
├── Conversation.js
├── Message.js

```

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key

```

▶️ Running Locally
```
git clone https://github.com/Ninad-arakh/spur-Ai-support-chatbot
cd spur-ai-support-chatbot
npm install
npm run dev
```

Then open:
👉 http://localhost:3000

🧠 Prompt Design

The assistant is guided using a system prompt that defines:

Role: Customer support assistant

Tone: Helpful, polite, concise

Knowledge: Shipping, returns, order help

Behavior: No hallucinations, clear answers

This ensures consistent and reliable responses.

🛡️ Error Handling

Empty messages are blocked

API failures are handled gracefully

Invalid input does not crash the app

Safe fallbacks for model failures

🧪 What This Project Demonstrates

✅ Full-stack engineering skills
✅ Real-world LLM integration
✅ Clean API architecture
✅ Thoughtful UX design
✅ Production-ready structure

🧭 Future Improvements

User authentication & profiles

Conversation history sidebar

Rate limiting & abuse protection

Admin dashboard

Analytics & monitoring

📬 Submission Notes

This project was built as part of the Spur Founding Engineer Take-Home Assignment and demonstrates a complete, production-style AI support system.