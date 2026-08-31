import { useState , useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import ChatIcon from './ChatIcon';
import ChatMessage from './ChatMessage';
import Chatform from './Chatform';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

 
 const App = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [showChatbot, setShowChatbot] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
  const chatBodyRef = useRef();

  const generateBotResponse = async (history) => {

    const updateHistory =(text) =>{
      setChatHistory((prev) => [...prev.filter(msg=>msg.text !=="Thinking..."),{role:"model",text}]);
    }
   
   try {
     const recentHistory = history.slice(-6);

    const formattedHistory = recentHistory.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));
 
  const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedHistory,
    });
   
   const botText = response.text?.trim();
    updateHistory(botText);

}
   catch (error) {
    console.error("Error generating bot response:", error);
    setChatHistory((prev) => [
      ...prev.filter((msg) => msg.text !== "Thinking..."),
      {
        role: "model",
        text: "Sorry, something went wrong.",
      },
    ]);
  }finally {
    setIsLoading(false);
  }

  };

  useEffect(() => {
    // Scroll to the bottom of the chat body when new messages are added
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight, 
        behavior: "smooth"
      });
    }
  }, [chatHistory]);

  return (
    
      <>
        {/* Centered welcome message */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        textAlign: 'center',
        fontSize: '2.4rem',
        color: '#6d4fc2',
        fontWeight: 700,
        letterSpacing: '0.5px',
        zIndex: 10,
        pointerEvents: 'none', 
      }}>
        Welcome to the AI ChatBot Demo!<br/>
        Ask anything, get instant answers.
      </div>
      <div className={`container ${showChatbot ? 'show' : ''}`}>
        <button onClick={() => setShowChatbot(!showChatbot)} id="chatbot-toggler">
          <span className="material-symbols-rounded">
            {showChatbot ? 'x' : '🤖'}
          </span>
        </button>
        <div className={`chatbot-popup `}>
          {/* Chatbot Header */}
          <div className="chat-header">
            <div className="header-info">
              <ChatIcon />
              <h3>ChatBot</h3>
              <p>Online</p>
            </div>
            <button 
              onClick={() => setShowChatbot(false)} 
              className="material-symbols-rounded"
            >
              x
            </button>
          </div>
          {/* Chatbot Body */}
          <div ref={chatBodyRef} className="chat-body">
            <div className="message bot-message">
              {/* Messages will appear here */}
              <ChatIcon></ChatIcon>
              <p className="message-text">
                Hey there 🧐 <br /> How can I assist you today?
              </p>
            </div>

            {/* Chat History */}
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>
          {/* Chatbot Footer */}
          <div className="chat-footer">
            <Chatform
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
               setIsLoading={setIsLoading}
               isLoading={isLoading}
            />
          </div>
        </div>
      </div>
      </>
    
  )
}


export default App;




   





