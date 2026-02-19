import { useState } from "react";
import Layout from "@/components/Layout";
import { Video, Mic, MicOff, VideoOff, Phone, MessageCircle, Send } from "lucide-react";

const doctors = [
  { id: 1, name: "Dr. Priya Sharma", specialty: "OB-GYN", rating: 4.9, status: "online", avatar: "👩‍⚕️", nextSlot: "Today, 2:00 PM", appt: true },
  { id: 2, name: "Dr. Ravi Kumar", specialty: "Gynecologist", rating: 4.8, status: "busy", avatar: "👨‍⚕️", nextSlot: "Tomorrow, 10:00 AM", appt: false },
  { id: 3, name: "Dr. Meena Nair", specialty: "Maternal Medicine", rating: 4.9, status: "online", avatar: "👩‍⚕️", nextSlot: "Today, 4:30 PM", appt: false },
];

interface ChatMsg { from: "me" | "doc"; text: string; time: string; }

export default function VideoConsult() {
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMsg[]>([
    { from: "doc", text: "Hello Priya! How are you feeling today? Ready for our consultation.", time: "2:00 PM" },
    { from: "me", text: "Hi Doctor! I've been having some back pain and wanted to discuss.", time: "2:01 PM" },
    { from: "doc", text: "Of course! I can see your health records. Let's discuss your concerns.", time: "2:01 PM" },
  ]);
  const [selectedDoc, setSelectedDoc] = useState(doctors[0]);

  const sendMsg = () => {
    if (!chatMsg.trim()) return;
    setChatHistory([...chatHistory, { from: "me", text: chatMsg, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    setChatMsg("");
  };

  if (inCall) {
    return (
      <Layout>
        <div className="flex flex-col h-[calc(100vh-132px)]">
          {/* Video Area */}
          <div className="flex-1 relative bg-foreground rounded-b-3xl overflow-hidden mx-4 mt-4">
            {/* Doctor video placeholder */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-foreground/80 to-foreground">
              <div className="text-center">
                <span className="text-8xl block mb-4">{selectedDoc.avatar}</span>
                <p className="text-white font-heading font-bold text-xl">{selectedDoc.name}</p>
                <p className="text-white/60 text-sm">{selectedDoc.specialty}</p>
                {!camOn && <p className="text-white/40 text-xs mt-2">Your camera is off</p>}
              </div>
            </div>

            {/* Self video (small) */}
            <div className="absolute bottom-3 right-3 w-20 h-28 bg-foreground/60 rounded-2xl border-2 border-white/20 flex items-center justify-center">
              {camOn ? (
                <span className="text-3xl">🤱</span>
              ) : (
                <VideoOff size={20} className="text-white/50" />
              )}
            </div>

            {/* Call info */}
            <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm rounded-2xl px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <p className="text-white text-xs font-semibold">Connected • 04:32</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="px-4 py-3 flex items-center justify-center gap-4">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${micOn ? "bg-muted text-foreground" : "bg-destructive text-white"}`}
            >
              {micOn ? <Mic size={24} /> : <MicOff size={24} />}
            </button>
            <button
              onClick={() => setInCall(false)}
              className="w-16 h-16 rounded-full flex items-center justify-center transition-all"
              style={{ background: "var(--gradient-emergency)" }}
            >
              <Phone size={26} className="text-white rotate-135" />
            </button>
            <button
              onClick={() => setCamOn(!camOn)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${camOn ? "bg-muted text-foreground" : "bg-destructive text-white"}`}
            >
              {camOn ? <Video size={24} /> : <VideoOff size={24} />}
            </button>
          </div>

          {/* Chat during call */}
          <div className="px-4 pb-3 flex-1 overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-2 mb-2">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[75%] rounded-2xl px-3 py-2 text-xs ${msg.from === "me" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={chatMsg}
                onChange={e => setChatMsg(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMsg()}
                placeholder="Message doctor..."
                className="flex-1 bg-muted border border-border rounded-2xl px-3 py-2.5 text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button onClick={sendMsg} className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-4 pt-4 space-y-5">
        {/* Banner */}
        <div className="rounded-3xl p-5" style={{ background: "var(--gradient-primary)" }}>
          <Video size={36} className="text-white mb-2" />
          <h2 className="font-heading font-black text-white text-xl">Doctor Video Call</h2>
          <p className="text-white/80 text-sm mt-1">Secure consultation from home</p>
          <div className="flex gap-2 mt-3">
            {["🔒 Encrypted", "📱 HD Video", "💬 In-call Chat"].map(f => (
              <span key={f} className="text-xs bg-white/20 text-white px-2 py-1 rounded-full font-semibold">{f}</span>
            ))}
          </div>
        </div>

        {/* Upcoming */}
        <div className="card-health bg-primary-soft border-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
            <p className="font-bold text-foreground text-sm">Your Appointment</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-heading font-black text-foreground text-base">Dr. Priya Sharma</p>
              <p className="text-muted-foreground text-xs">Today, 2:00 PM • OB-GYN</p>
            </div>
            <button
              onClick={() => { setSelectedDoc(doctors[0]); setInCall(true); }}
              className="bg-primary text-primary-foreground rounded-2xl px-4 py-2.5 font-bold text-sm flex items-center gap-1.5 shadow-health"
            >
              <Video size={16} />
              Join
            </button>
          </div>
        </div>

        {/* Doctors List */}
        <div>
          <h3 className="section-title mb-3">Available Doctors</h3>
          <div className="flex flex-col gap-3">
            {doctors.map(doc => (
              <div key={doc.id} className="card-health">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <span className="text-3xl">{doc.avatar}</span>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${doc.status === "online" ? "bg-secondary" : "bg-accent"}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-heading font-bold text-foreground text-sm">{doc.name}</p>
                    <p className="text-muted-foreground text-xs">{doc.specialty} • ⭐ {doc.rating}</p>
                    <p className="text-xs font-semibold mt-0.5">
                      <span className={doc.status === "online" ? "text-secondary" : "text-accent"}>
                        {doc.status === "online" ? "● Online" : "● Busy"}
                      </span>
                      <span className="text-muted-foreground"> • Next: {doc.nextSlot}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => { setSelectedDoc(doc); setInCall(doc.status === "online"); }}
                    className={`px-3 py-2 rounded-xl font-bold text-xs ${
                      doc.appt ? "bg-primary text-primary-foreground" :
                      doc.status === "online" ? "bg-secondary-soft text-secondary border border-secondary/30" :
                      "bg-muted text-muted-foreground"
                    }`}
                  >
                    {doc.appt ? "Join Now" : doc.status === "online" ? "Book" : "Schedule"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="pb-2">
          <div className="card-health">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle size={18} className="text-primary" />
              <h3 className="font-heading font-bold text-foreground text-sm">Consultation Tips</h3>
            </div>
            <ul className="space-y-2">
              {[
                "Find a quiet, well-lit room before joining",
                "Keep your health records and medication list ready",
                "Write down your questions beforehand",
                "Have a family member present if needed",
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="text-primary font-black">{i + 1}.</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
