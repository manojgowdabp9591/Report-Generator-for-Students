import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown'; // NEW: Import the markdown renderer

function AssignmentDetailPage() {
    const location = useLocation();
    const { title = 'Assignment Detail', course = 'Course' } = location.state || {};

    const [messages, setMessages] = useState([
        { text: "Hello! I'm here to help. Ask me a question to see how I can format responses.", sender: 'ai' }
    ]);
    const [userInput, setUserInput] = useState('');
    const [isTyping, setIsTyping] = useState(false); // NEW: State to track AI typing status

    const chatLogRef = useRef(null); // NEW: Ref for the chat log div

    const handleSendMessage = () => {
        if (userInput.trim() === '') return;

        const newMessages = [...messages, { text: userInput, sender: 'user' }];
        setMessages(newMessages);
        setUserInput('');
        setIsTyping(true); // NEW: Set typing to true

        // MODIFIED: Simulate a more complex AI response with markdown
        setTimeout(() => {
            const aiResponse = `Of course! Here is a breakdown for **"${userInput}"**:

* **Point 1:** This is the first key takeaway.
* **Point 2:** Here is another important detail.

Here is a sample code block:
\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
greet('Student');
\`\`\`
`;
            setMessages([...newMessages, { text: aiResponse, sender: 'ai' }]);
            setIsTyping(false); // NEW: Set typing to false
        }, 2500); // Increased delay to make typing more noticeable
    };

    // MODIFIED: useEffect to auto-scroll to the bottom
    useEffect(() => {
        if (chatLogRef.current) {
            chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    return (
        <main className="main-content">
            <div className="assignment-workspace-header">
                <Link to="/assignments" className="back-link"><i className="fas fa-arrow-left"></i> Back to Assignments</Link>
                <h2 id="assignment-title">{title}</h2>
                <p id="assignment-course" className="card-course">{course}</p>
            </div>
            <div className="chat-container">
                {/* MODIFIED: Added ref to chat-log */}
                <div className="chat-log" id="chat-log" ref={chatLogRef}>
                    {messages.map((msg, index) => (
                        <div key={index} className={msg.sender === 'user' ? 'user-message' : 'ai-message'}>
                            <div className="avatar">
                                <i className={`fas ${msg.sender === 'user' ? 'fa-user' : 'fa-graduation-cap'}`}></i>
                            </div>
                            <div className="message-content">
                                {/* MODIFIED: Use ReactMarkdown to render text */}
                                <ReactMarkdown>{msg.text}</ReactMarkdown>
                            </div>
                        </div>
                    ))}
                    {/* NEW: Conditional rendering for the typing indicator */}
                    {isTyping && (
                        <div className="ai-message">
                            <div className="avatar">
                                <i className="fas fa-graduation-cap"></i>
                            </div>
                            <div className="message-content">
                                <p><em>Typing...</em></p>
                            </div>
                        </div>
                    )}
                </div>
                <div className="chat-input-area">
                    <div className="chat-input-wrapper">
                        <textarea
                            id="user-input"
                            placeholder="Ask a question..."
                            rows="1"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                            disabled={isTyping} // NEW: Disable input while AI is typing
                        ></textarea>
                        <button
                            className="icon-btn"
                            title="Send Message"
                            onClick={handleSendMessage}
                            disabled={isTyping} // NEW: Disable button while AI is typing
                        >
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default AssignmentDetailPage;