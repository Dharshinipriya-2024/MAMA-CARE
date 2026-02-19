import { useState, useRef, useEffect } from "react";
import Layout from "@/components/Layout";
import { Mic, MicOff, Send, Volume2, Bot, User } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  time: string;
}

const quickQuestions = [
  "Is it safe to travel in 2nd trimester?",
  "What foods should I avoid?",
  "When should I call my doctor?",
  "How to reduce back pain?",
  "Normal baby movements?",
];

const aiResponses: Record<string, string> = {
  default: "I'm your AI pregnancy assistant. I can help you with nutrition, exercises, symptoms, and general pregnancy guidance. However, I'm not a doctor — always consult your healthcare provider for medical advice. How can I help you today? 💕",
  travel: "Traveling in the 2nd trimester (weeks 13-26) is generally the safest time. ✈️\n\n• Short trips are usually fine\n• Wear your seatbelt properly — below the belly\n• Take breaks every 1-2 hours to stretch\n• Stay hydrated and avoid airline meals if possible\n• Consult your doctor before any long-distance travel\n\n⚠️ Always check with your OB-GYN before traveling!",
  foods: "Foods to AVOID during pregnancy: 🍽️\n\n❌ Raw or undercooked meat/fish\n❌ High-mercury fish (shark, swordfish)\n❌ Unpasteurized dairy products\n❌ Raw eggs\n❌ Alcohol & excessive caffeine (>200mg/day)\n❌ Papaya, pineapple (in large amounts)\n❌ Processed/junk food\n\n✅ Focus on fresh fruits, vegetables, whole grains, lean proteins, and dairy!",
};

function getAIResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("travel")) return aiResponses.travel;
  if (lower.includes("food") || lower.includes("avoid") || lower.includes("eat")) return aiResponses.foods;
  if (lower.includes("back") || lower.includes("pain")) return "Back pain is very common during pregnancy! Here are safe ways to manage it:\n\n🧘 Prenatal yoga and stretching\n💆 Pregnancy massage\n🪑 Good posture — use a lumbar pillow\n🛏 Sleep on your left side with a pillow between knees\n🚶 Short, gentle walks\n🛁 Warm (not hot) bath\n\n⚠️ If pain is severe or sudden, please contact your doctor immediately!";
  if (lower.includes("doctor") || lower.includes("call") || lower.includes("emergency")) return "Call your doctor immediately if you experience: 🚨\n\n🔴 Heavy bleeding\n🔴 Severe abdominal pain\n🔴 No fetal movement for 12+ hours\n🔴 Severe headache or vision changes\n🔴 High fever (>101°F)\n🔴 Severe vomiting\n🔴 Signs of preeclampsia\n\nFor our emergency button, go to the Emergency page. Your doctor's number is saved there!";
  if (lower.includes("movement") || lower.includes("kick")) return "Baby movements are important indicators of health! 👶\n\n• You'll feel first movements (quickening) around 16-25 weeks\n• By week 28, try 'kick counting' — 10 movements in 2 hours\n• Movements may slow near due date (but should still occur)\n• Baby is most active after meals and at night\n\n⚠️ If you notice significantly reduced movements, contact your doctor immediately!";
  return aiResponses.default;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: aiResponses.default,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState("English");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text?: string) => {
    const content = text || input.trim();
    if (!content) return;
    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      content,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: getAIResponse(content),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "Tamil" ? "ta-IN" : language === "Hindi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListen = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Voice recognition not supported in this browser.");
      return;
    }
    if (isListening) {
      setIsListening(false);
      return;
    }
    setIsListening(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === "Tamil" ? "ta-IN" : language === "Hindi" ? "hi-IN" : "en-IN";
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-132px)]">
        {/* Language Bar */}
        <div className="px-4 pt-3 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-xs font-semibold">Language:</span>
            {["English", "Tamil", "Hindi"].map(lang => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all ${
                  language === lang
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Quick questions */}
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {quickQuestions.map(q => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="shrink-0 text-xs bg-primary-soft text-primary font-semibold px-3 py-2 rounded-xl border border-primary/20 max-w-[160px] text-left leading-tight"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
              <div className={`max-w-[85%] flex gap-2 items-end ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${
                  msg.role === "assistant" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}>
                  {msg.role === "assistant" ? <Bot size={16} /> : <User size={16} />}
                </div>
                <div>
                  <div className={`rounded-3xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-card border border-border text-foreground rounded-bl-sm"
                  }`} style={{ boxShadow: "var(--shadow-sm)" }}>
                    <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
                  </div>
                  <div className={`flex items-center gap-2 mt-1 ${msg.role === "user" ? "justify-end" : ""}`}>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                    {msg.role === "assistant" && (
                      <button onClick={() => speak(msg.content)} className="text-primary">
                        <Volume2 size={12} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-4 pb-3 pt-2 border-t border-border bg-card">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleListen}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                isListening
                  ? "bg-destructive text-destructive-foreground animate-pulse"
                  : "bg-primary-soft text-primary"
              }`}
            >
              {isListening ? <MicOff size={22} /> : <Mic size={22} />}
            </button>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder={`Ask in ${language}...`}
              className="flex-1 bg-muted border border-border rounded-2xl px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            />
            <button
              onClick={() => sendMessage()}
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-primary text-primary-foreground active:scale-90 transition-all shadow-health"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-center text-muted-foreground text-xs mt-2">⚠️ AI guidance only. Always consult your doctor.</p>
        </div>
      </div>
    </Layout>
  );
}
