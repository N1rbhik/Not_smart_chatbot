// script.js
document.addEventListener('DOMContentLoaded', function() {
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');

    // Add welcome message
    addMessage('Hello! I am your chatbot. How can I help you today?', 'bot');

    // Function to add messages to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(sender + '-message');
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to get bot response
    function getBotResponse(userText) {
        userText = userText.toLowerCase();
        
        if (userText.includes('hello') || userText.includes('hi')) {
            return "Hello there! How can I assist you?";
        } else if (userText.includes('how are you')) {
            return "I'm just a bot, but I'm functioning perfectly! Thanks for asking.";
        } else if (userText.includes('what is your name')) {
            return "I'm a simple chatbot created to assist you.";
        } else if (userText.includes('time')) {
            return "The current time is: " + new Date().toLocaleTimeString();
        } else if (userText.includes('bye') || userText.includes('goodbye')) {
            return "Goodbye! Feel free to come back if you have more questions.";
        } else {
            const responses = [
                "That's interesting. Tell me more!",
                "I understand. How else can I help?",
                "Thanks for sharing that with me.",
                "I see. Is there anything specific you'd like to know?",
                "Got it. What else would you like to discuss?"
            ];
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }

    // Send message function
    function sendMessage() {
        const message = userInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            userInput.value = '';
            
            // Simulate bot thinking
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, 'bot');
            }, 500);
        }
    }

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
