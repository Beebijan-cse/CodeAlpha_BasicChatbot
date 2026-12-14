const chatContent = document.getElementById("chatContent");
const userInput = document.getElementById("userInput");

let typingTimer;

// Normalize messages
function normalizeMessage(message) {
    return message
        .toLowerCase()
        .trim()
        .replace(/[’']/g, "")
        .replace(/[.,!?]/g, "")
        .replace(/\s+/g, " ");
}

// Display messages
function addMessage(message, sender) {
    document.getElementById("welcome")?.remove();

    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = sender === "user" ? "👤" : "🤖";

    const text = document.createElement("div");
    text.className = "message-text";
    text.textContent = message;

    messageDiv.append(avatar, text);
    chatContent.appendChild(messageDiv);

    chatContent.scrollTop = chatContent.scrollHeight;
}

// Chatbot responses
function getBotResponse(message) {
    const msg = normalizeMessage(message);

    const responses = {
        // Greetings
        "hello": "Hello! How is your day going? 😊",
        "hi": "Hey! Nice to meet you.",
        "hii": "Hii! How are you doing?",
        "hiii": "Hey there! What's up?",
        "hey": "Hey! Nice to see you.",
        "good morning": "Good morning! Have a wonderful day.",
        "good afternoon": "Good afternoon! How is your day?",
        "good evening": "Good evening! How are you?",
        "good night": "Good night! Sweet dreams. 🌙",

        // General conversations
        "how are you": "I'm doing great! Thanks for asking. How about you?",
        "how are you doing": "I'm doing wonderful! What about you?",
        "whats up": "Not much! Just waiting to chat with you.",
        "what are you doing": "I'm chatting with you! What are you doing?",
        "how is your day": "My day is going well. How is yours?",

        // Feelings
        "i am fine": "That's wonderful! I'm happy to hear that. 😊",
        "im fine": "That's wonderful! I'm happy to hear that. 😊",
        "i am good": "Great! Keep smiling.",
        "im good": "Happy to hear that!",
        "i am happy": "That's amazing! Keep smiling!",
        "im happy": "That's amazing! Keep smiling!",
        "i am sad": "I'm sorry to hear that. I hope things get better soon.",
        "im sad": "I'm sorry. Want to talk about it?",
        "i am bored": "Let's make things interesting! Want to hear a joke?",
        "im bored": "How about a joke?",
        "i am tired": "Take a little break. You deserve some rest.",
        "im tired": "Get some rest. Your health matters!",
        "i am stressed": "Take a deep breath. One step at a time!",
        "i am excited": "That's exciting! Tell me more!",

        // Personal conversations
        "what is your name": "I'm PyBot, your friendly virtual assistant!",
        "who are you": "I'm PyBot! A chatbot created using programming.",
        "how old are you": "I don't have an age. I'm a computer program!",
        "are you human": "No, I'm a chatbot created using Python concepts.",
        "where are you from": "I live inside this chatbot application!",
        "can we be friends": "Of course! I'd love to be your virtual friend. 😊",
        "do you have friends": "Everyone who chats with me is my friend!",
        "what are your hobbies": "I enjoy answering questions and having conversations.",

        // Everyday conversations
        "do you like music": "I don't listen to music, but I enjoy talking about it!",
        "what is your favorite color": "I like purple! It looks creative.",
        "what is your favorite food": "I don't eat, but pizza sounds delicious!",
        "do you like movies": "I love discussing movies! What's your favorite?",
        "tell me a story": "Once upon a time, a programmer created a chatbot named PyBot. And here I am!",
        "tell me a joke": "Why do programmers prefer dark mode? Because light attracts bugs! 😂",
        "make me laugh": "Why was the computer cold? Because it left its Windows open! 😂",

        // Education and technology
        "what is python": "Python is a popular programming language used in AI, automation, web development and data science.",
        "what is programming": "Programming is writing instructions that tell a computer what to do.",
        "who created python": "Python was created by Guido van Rossum.",
        "what is ai": "Artificial Intelligence allows computers to perform tasks that normally require human intelligence.",
        "what is html": "HTML is used to create the structure of web pages.",
        "what is css": "CSS is used to style and design web pages.",
        "what is javascript": "JavaScript makes websites interactive and dynamic.",
        "what can you do": "I can answer questions, tell jokes and have simple conversations.",
        "help": "Ask me about Python, technology, hobbies, jokes or everyday topics!",

        // Motivation
        "motivate me": "Believe in yourself! Every expert was once a beginner.",
        "give me advice": "Never stop learning. Small improvements every day create big results.",
        "i failed": "Failure is part of learning. Learn from it and try again!",
        "i need help": "Of course! Tell me what you need help with.",
        "i am confused": "Take your time. Let's understand things one step at a time.",

        // Polite conversations
        "thank you": "You're always welcome! Happy to help.",
        "thanks": "No problem! Anytime!",
        "sorry": "It's okay! No worries.",
        "nice to meet you": "Nice to meet you too!",
        "good job": "Thank you! You're making this conversation fun.",

        // Farewell
        "bye": "Goodbye! It was lovely talking to you. 👋",
        "goodbye": "See you soon! Have a wonderful day.",
        "see you": "See you later! Take care.",
        "exit": "Goodbye! Have a great day."
    };

    if (responses[msg]) {
        return responses[msg];
    }

    // Additional keyword recognition
    if (msg.includes("joke")) {
        return "Why did the programmer quit his job? Because he didn't get arrays! 😂";
    }

    if (msg.includes("thank")) {
        return "You're welcome! Happy to help. 😊";
    }

    if (msg.includes("python")) {
        return "Python is a beginner-friendly programming language used in AI, automation and web development.";
    }

    if (msg.includes("your name")) {
        return "I'm PyBot, your friendly virtual assistant!";
    }

    return "I'm not sure how to respond to that yet. Tell me something else! 😊";
}

// Typing animation
function showTyping() {
    const typing = document.createElement("div");
    typing.className = "message bot";
    typing.id = "typing";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "🤖";

    const text = document.createElement("div");
    text.className = "message-text";
    text.textContent = "Typing...";

    typing.append(avatar, text);
    chatContent.appendChild(typing);

    chatContent.scrollTop = chatContent.scrollHeight;
}

// Send message
function sendMessage() {
    const message = userInput.value.trim();

    if (!message) return;

    clearTimeout(typingTimer);
    document.getElementById("typing")?.remove();

    addMessage(message, "user");
    userInput.value = "";

    showTyping();

    typingTimer = setTimeout(() => {
        document.getElementById("typing")?.remove();
        addMessage(getBotResponse(message), "bot");
    }, 700);
}

// Suggestion buttons
function sendSuggestion(message) {
    userInput.value = message;
    sendMessage();
}

// New chat
function newChat() {
    clearTimeout(typingTimer);

    chatContent.innerHTML = `
        <div class="welcome" id="welcome">
            <div class="welcome-icon">🤖</div>
            <h1>Hello! I'm PyBot.</h1>
            <p>Your friendly chatbot. What would you like to talk about today?</p>

            <div class="suggestions">
                <button onclick="sendSuggestion('What is Python?')">🐍 What is Python?</button>
                <button onclick="sendSuggestion('Tell me a joke')">😂 Tell me a joke</button>
                <button onclick="sendSuggestion('What can you do?')">✨ What can you do?</button>
                <button onclick="sendSuggestion('How are you?')">👋 How are you?</button>
            </div>
        </div>
    `;
}

// Enter key
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});