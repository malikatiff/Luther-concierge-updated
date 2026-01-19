
let recognition = null;

export function startListening(onResult) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    const transcript =
      event.results[event.results.length - 1][0].transcript;
    onResult(transcript.trim());
  };

  recognition.start();
}

export function stopListening() {
  recognition?.stop();
}

export function speak(text, onEnd) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 0.9;
  utterance.lang = "en-US";
  utterance.onend = () => onEnd && onEnd();
  speechSynthesis.speak(utterance);
}
