import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/ask", async (req, res) => {
  try {
    const { messages } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: messages
    });

    res.json({ reply: completion.choices[0].message.content });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>JARVIS</title>

<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap" rel="stylesheet">

<style>
body {
    margin: 0;
    background: radial-gradient(circle at center, #001018 0%, #000000 70%);
    font-family: 'Orbitron', sans-serif;
    color: #00eaff;
    text-align: center;
    overflow: hidden;
}

h1 {
    margin-top: 40px;
    font-size: 44px;
    letter-spacing: 6px;
    text-shadow: 0 0 20px #00eaff;
}

.core {
    position: relative;
    width: 260px;
    height: 260px;
    margin: 60px auto;
    border-radius: 50%;
    border: 3px solid #00eaff;
    box-shadow: 0 0 25px #00eaff;
    display: flex;
    align-items: center;
    justify-content: center;
}

.core::before {
    content: "";
    position: absolute;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    border: 2px solid #00eaff;
    animation: rotate 6s linear infinite;
}

.core::after {
    content: "";
    position: absolute;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    border: 1px solid #00eaff;
    animation: rotateReverse 4s linear infinite;
}

@keyframes rotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

@keyframes rotateReverse {
    0% { transform: rotate(360deg); }
    100% { transform: rotate(0deg); }
}

button {
    background: transparent;
    border: 2px solid #00eaff;
    color: #00eaff;
    padding: 12px 30px;
    margin: 15px;
    font-size: 16px;
    letter-spacing: 2px;
    border-radius: 40px;
    transition: 0.3s;
}

button:hover {
    background: #00eaff;
    color: black;
    box-shadow: 0 0 20px #00eaff;
}

#output {
    margin-top: 40px;
    padding: 20px;
    font-size: 18px;
    min-height: 120px;
    text-shadow: 0 0 10px #00eaff;
}
</style>
</head>

<body>

<h1>J.A.R.V.I.S</h1>

<div class="core">
    <span>ONLINE</span>
</div>

<button onclick="startListening()">ACTIVATE</button>
<button onclick="clearMemory()">RESET MEMORY</button>

<div id="output"></div>

<script>
function startListening() {
    document.getElementById("output").innerHTML = "Listening...";
}

function clearMemory() {
    document.getElementById("output").innerHTML = "Memory cleared.";
}
</script>

</body>
</html>
