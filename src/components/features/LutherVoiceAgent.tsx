
import { useEffect, useState } from "react";
import { speak, startListening, stopListening } from "@/lib/voiceService";
import { lutherSystemPrompt } from "@/lib/lutherAI";

export default function LutherVoiceAgent() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    speak(
      "Good evening. I’m Luther. How may I assist you today with your transportation or concierge needs?",
      () => startListening(handleUserSpeech)
    );
  }, []);

  function handleUserSpeech(text) {
    stopListening();
    setHistory(prev => [...prev, text]);

    fetch("/api/luther", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: lutherSystemPrompt,
        history: [...history, text]
      })
    })
      .then(res => res.json())
      .then(data => {
        speak(data.reply, () => startListening(handleUserSpeech));
      });
  }

  return null;
}
