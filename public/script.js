// script.js

const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

let conversation = [];

function addMessage(role, text, isTemporary = false) {
  const msg = document.createElement("div");
  msg.className = role === "user" ? "user-message" : "bot-message";

  if (role === "model") {
    // Render sebagai HTML agar bisa menampilkan list
    msg.innerHTML = text;
  } else {
    msg.textContent = text;
  }

  if (isTemporary) {
    msg.dataset.temporary = "true";
  }

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const userMessage = input.value.trim();
  if (!userMessage) return;

  addMessage("user", userMessage);
  conversation.push({ role: "user", text: userMessage });

  const thinkingMsg = addMessage("model", "Thinking...", true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversation }),
    });

    if (!response.ok) {
      throw new Error("Failed to get response from server.");
    }

    const data = await response.json();
    const result = data.result;

    if (result) {
      thinkingMsg.remove();
      addMessage("model", result);
      conversation.push({ role: "model", text: result });
    } else {
      thinkingMsg.textContent = "Sorry, no response received.";
    }
  } catch (err) {
    console.error(err);
    thinkingMsg.textContent = err.message || "Failed to get response from server.";
  } finally {
    input.value = "";
  }
});
