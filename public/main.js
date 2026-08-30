const chatLog = document.getElementById("chat-log");
const userInput = document.getElementById("user-input");

function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  // Remove welcome message on first message
  const welcomeMessage = document.querySelector(".welcome-message");
  if (welcomeMessage) {
    welcomeMessage.remove();
  }

  // Display user's message
  displayMessage("user", message);

  // Call OpenAI API to get chatbot's response
  getChatbotResponse(message);

  // Clear user input
  userInput.value = "";
  userInput.focus();
}

function displayMessage(sender, message) {
  const messageElement = document.createElement("div");
  messageElement.classList.add("message", sender);

  // Wrap the message in a <p> tag
  const messageParagraph = document.createElement("p");
  messageParagraph.innerText = message;

  // Append the <p> tag to the message element
  messageElement.appendChild(messageParagraph);
  chatLog.appendChild(messageElement);

  // Auto-scroll to bottom
  chatLog.scrollTop = chatLog.scrollHeight;
}

function getChatbotResponse(userMessage) {
  // Make a request to your server with the user's message
  fetch("/getChatbotResponse", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userMessage }),
  })
    .then((response) => response.json())
    .then((data) => {
      // Display chatbot's response
      displayMessage("chatbot", data.chatbotResponse);
    })
    .catch((error) => {
      console.error("Error:", error);
      displayMessage(
        "chatbot",
        "Sorry, there was an error processing your message.",
      );
    });
}

// Allow Enter key to send messages
userInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
