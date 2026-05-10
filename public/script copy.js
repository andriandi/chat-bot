const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

//simpan percakapan agar bisa dikirim ke backend
let conversation =[]
function addMessage(role, text, isTemporary = false){
  const msg =document.createElement("div")
  msg.className = role === "user" ? "user-message" : "bot-message"
  msg.textContent =text

  if (isTemporary){
    msg.dataset.temporary = "true"
  }

  chatBox.appendChild(msg)
  chatBox.scrollTop = chatBox.scrollHeight; //autoscrool
  return msg;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  // Simulasi dummy balasan bot (placeholder)
  setTimeout(() => {
    appendMessage('bot', 'Gemini is thinking... (this is dummy response)');
  }, 1000);
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
