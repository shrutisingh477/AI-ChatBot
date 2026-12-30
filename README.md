# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

🤖 AI ChatBot 

A modern AI-powered chatbot built with React and Vite, integrated with Google's Gemini AI API. Get instant intelligent responses to any question with a beautiful, responsive interface.

ChatBot Demo React Vite

✨ Features

🧠 AI-Powered - Integrated with Google Gemini 2.0 Flash API

💬 Conversational Interface - Natural chat experience

🎨 Modern UI/UX - Beautiful gradient design with smooth animations

📱 Responsive Design - Works perfectly on all devices

🟣 Floating Widget - Non-intrusive corner chatbot

📝 Text Formatting - Supports markdown-like formatting (bold, bullets, lists)

⚡ Fast Performance - Built with Vite for lightning-fast development

🔒 Secure - Environment variables for API key protection

🚀 Quick Start

Prerequisites

Node.js 16+

npm or yarn

Google Gemini API Key

⚙️ Configuration

Customizing the Bot

Welcome Message: Edit the welcome text in App.jsx

Styling: Modify colors and layout in index.css

AI Responses: Adjust API parameters in the generateBotResponse function

API Configuration

// In App.jsx - generateBotResponse function

generationConfig: {

  temperature: 0.7,     // Creativity (0-1)
  topK: 40,            // Response variety
  topP: 0.95,          // Response precision
  maxOutputTokens: 1024 // Response length
}

🎯 Usage

Click the purple chat button in the bottom-right corner

Type your question in the input field

Press Enter or click send to get AI responses

Close by clicking the X or chat button again

🔧 Development

Available Scripts

npm run dev - Start development server

npm run build - Build for production

npm run preview - Preview production build

npm run lint - Run ESLint

Key Dependencies

React 18+ - UI framework

Vite - Build tool and dev server

Axios - HTTP client for API calls

Google Gemini API - AI responses

🐛 Troubleshooting

Common Issues

API Key Error: Make sure your .env file has the correct VITE_GEMINI_API_KEY

Build Fails: Run npm install to ensure all dependencies are installed

Chatbot Not Responding: Check browser console for API errors


Made with ❤️ using React + Vite + Gemini AI
