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

  // Call Gemini API to get chatbot's response
  getChatbotResponse(message);

  // Clear user input
  userInput.value = "";
  userInput.focus();
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.innerText = text;
  return div.innerHTML;
}

function renderMarkdown(text) {
  let html = escapeHtml(text);

  // Bold: **text**
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  // Italics: *text* or _text_ (after bold is handled, so single asterisks left are italics)
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/_(.+?)_/g, "<em>$1</em>");

  // Turn consecutive "* " or "- " lines into a <ul>
  html = html.replace(/(?:^|\n)([*-] .+(?:\n[*-] .+)*)/g, (match, list) => {
    const items = list
      .split("\n")
      .map((line) => `<li>${line.replace(/^[*-]\s+/, "")}</li>`)
      .join("");
    return `\n<ul>${items}</ul>`;
  });

  // Turn consecutive "1. " lines into an <ol>
  html = html.replace(/(?:^|\n)(\d+\. .+(?:\n\d+\. .+)*)/g, (match, list) => {
    const items = list
      .split("\n")
      .map((line) => `<li>${line.replace(/^\d+\.\s+/, "")}</li>`)
      .join("");
    return `\n<ol>${items}</ol>`;
  });

  // Remaining newlines become line breaks (skip lines right after a list, browsers handle block spacing)
  html = html.replace(/\n/g, "<br>");

  return html;
}

function displayMessage(sender, message) {
  const messageElement = document.createElement("div");
  messageElement.classList.add("message", sender);

  // Wrap the message in a <p> tag
  const messageParagraph = document.createElement("p");

  if (sender === "chatbot") {
    // Chatbot replies often use Markdown (bold, bullets) - render it as HTML.
    messageParagraph.innerHTML = renderMarkdown(message);
  } else {
    // User input stays as plain text - never render it as HTML.
    messageParagraph.innerText = message;
  }

  // Append the <p> tag to the message element
  messageElement.appendChild(messageParagraph);
  chatLog.appendChild(messageElement);

  // Auto-scroll to bottom
  chatLog.scrollTop = chatLog.scrollHeight;

  return messageElement;
}

function showTypingIndicator() {
  const typingElement = document.createElement("div");
  typingElement.classList.add("message", "chatbot", "typing");
  typingElement.id = "typing-indicator";

  const typingParagraph = document.createElement("p");
  typingParagraph.innerHTML = "<span></span><span></span><span></span>";

  typingElement.appendChild(typingParagraph);
  chatLog.appendChild(typingElement);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function hideTypingIndicator() {
  const typingElement = document.getElementById("typing-indicator");
  if (typingElement) {
    typingElement.remove();
  }
}

function getChatbotResponse(userMessage) {
  showTypingIndicator();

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
      hideTypingIndicator();
      // Display chatbot's response
      displayMessage("chatbot", data.chatbotResponse);
    })
    .catch((error) => {
      hideTypingIndicator();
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