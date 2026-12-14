def chatbot_response(message):
    message = message.lower().strip()
    message = message.replace("'", "").replace("’", "")

    responses = {
        "hi": "Hello! Nice to meet you.",
        "hii": "Hey! How are you?",
        "hiii": "Hey there! What's up?",
        "hello": "Hello! How is your day?",
        "hey": "Hey! Nice to see you.",
        "how are you": "I'm doing great! Thanks for asking.",
        "i am fine": "That's wonderful! Keep smiling.",
        "im fine": "That's wonderful! Keep smiling.",
        "i am happy": "That's amazing! Keep smiling.",
        "i am sad": "I'm sorry to hear that. Hope things get better.",
        "what is your name": "I'm PyBot, your friendly chatbot.",
        "who are you": "I'm PyBot, created using Python.",
        "what is python": "Python is a popular programming language.",
        "tell me a joke": "Why do programmers prefer dark mode? Because light attracts bugs!",
        "thank you": "You're welcome!",
        "thanks": "No problem!",
        "bye": "Goodbye! Have a wonderful day.",
        "goodbye": "See you soon!"
    }

    return responses.get(
        message,
        "Sorry, I don't understand that. Tell me something else!"
    )


def start_chatbot():
    print("=" * 40)
    print("          PYBOT CHATBOT")
    print("=" * 40)
    print("Bot: Hello! Welcome to PyBot.")
    print("Bot: Type 'bye' to exit.")

    while True:
        try:
            message = input("\nYou: ").strip()

            if not message:
                print("Bot: Please enter a message.")
                continue

            response = chatbot_response(message)
            print("Bot:", response)

            if message.lower().strip() in ["bye", "goodbye"]:
                break

        except (EOFError, KeyboardInterrupt):
            print("\nBot: Goodbye!")
            break


if __name__ == "__main__":
    start_chatbot()