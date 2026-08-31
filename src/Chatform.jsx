import {useRef} from 'react'

const Chatform = ({ chatHistory, setChatHistory, generateBotResponse, setIsLoading , isLoading }) => {
 
    const inputRef = useRef();

const handleFormSubmit = (e) => {
  e.preventDefault();
    if (isLoading) return;
  const userMessage = inputRef.current.value.trim();

  if (!userMessage) return;

  inputRef.current.value = "";

  const updatedHistory = [
    ...chatHistory,
    {
      role: "user",
      text: userMessage,
    },
  ];

  setChatHistory([
    ...updatedHistory,
    {
      role: "model",
      text: "Thinking...",
    },
  ]);
     setIsLoading(true);
  generateBotResponse(updatedHistory);
};
  return (
   
         <form action="#" onSubmit={handleFormSubmit} className="chat-form">
      <input
        type="text"
        className="message-input"
        placeholder="Type your message..."
        ref={inputRef}
      />
      <button type="submit"
  disabled={isLoading}
  className="material-symbols-rounded">➤</button>
    </form>
   
  )
}

export default Chatform