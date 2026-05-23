from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()
app = Flask(__name__)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()

        
        if not data or "message" not in data:
            return jsonify({"error": "Message is required"}), 400

        user_message = data.get("message").strip()
        if not user_message:
            return jsonify({"error": "Message cannot be empty"}), 400

     
        history = data.get("history", [])  

        messages = history + [{"role": "user", "content": user_message}]

        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile", 
            messages=messages
        )

        reply = completion.choices[0].message.content

        return jsonify({"reply": reply})

    except Exception as e:
        
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=False) 