let history = [];

// ✅ Enter key support
document.getElementById("user-input").addEventListener("keydown", function(e) {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

async function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();


    if (!message) return;

    let chatBox = document.getElementById("chat-box");

   
    appendMessage(chatBox, "You", message);
    input.value = "";

  
    let loadingEl = appendMessage(chatBox, "AI", "Typing...");

    try {
        let response = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: message,
                history: history  
            })
        });

     
        if (!response.ok) throw new Error("Server error: " + response.status);

        let data = await response.json();

        
        loadingEl.remove();
        appendMessage(chatBox, "AI", data.reply);

       
        history.push({ role: "user", content: message });
        history.push({ role: "assistant", content: data.reply });

    } catch (error) {
        loadingEl.remove();
        appendMessage(chatBox, "AI", "❌ Error: " + error.message);
    }
}


function appendMessage(chatBox, sender, text) {
    let p = document.createElement("p");
    let b = document.createElement("b");
    b.textContent = sender + ": ";
    p.appendChild(b);
    p.appendChild(document.createTextNode(text));
    chatBox.appendChild(p);

    chatBox.scrollTop = chatBox.scrollHeight;

    return p;
}