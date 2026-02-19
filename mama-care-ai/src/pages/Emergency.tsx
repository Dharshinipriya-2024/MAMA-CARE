import { useState } from "react";
import Layout from "@/components/Layout";
import { Phone, MapPin, AlertTriangle, ChevronRight } from "lucide-react";

const instructions = [
  { step: "1", title: "Stay Calm", desc: "Take deep breaths. Panic can make things worse.", icon: "🧘" },
  { step: "2", title: "Call Doctor", desc: "Press the red button below to call your doctor immediately.", icon: "📞" },
  { step: "3", title: "Send Location", desc: "Share your GPS location with the emergency contact.", icon: "📍" },
  { step: "4", title: "Nearest Hospital", desc: "Government Hospital, 3.2 km away — Call 108", icon: "🏥" },
];

const warningSignals = [
  "Heavy bleeding or fluid leakage",
  "Severe abdominal pain or cramping",
  "No fetal movement for 12+ hours",
  "Severe headache with vision changes",
  "High fever above 101°F (38.3°C)",
  "Difficulty breathing or chest pain",
  "Signs of preeclampsia (swelling + BP)",
];

export default function Emergency() {
  const [alertSent, setAlertSent] = useState(false);
  const [locationShared, setLocationShared] = useState(false);

  const handleEmergency = () => {
    setAlertSent(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(() => setLocationShared(true));
    }
  };

  return (
    <Layout showNotif={false}>
      <div className="px-4 pt-4 space-y-5">
        {/* Header Warning */}
        <div className="rounded-3xl p-4 flex items-center gap-3"
          style={{ background: "linear-gradient(135deg, hsl(0 90% 48% / 0.1), hsl(0 90% 48% / 0.05))", border: "2px solid hsl(0 90% 48% / 0.3)" }}>
          <AlertTriangle size={28} className="text-emergency shrink-0" />
          <div>
            <h2 className="font-heading font-bold text-foreground text-lg">Emergency Center</h2>
            <p className="text-muted-foreground text-xs">Use only in genuine emergencies</p>
          </div>
        </div>

        {/* BIG Emergency Button */}
        <div className="flex flex-col items-center py-2">
          {alertSent ? (
            <div className="w-48 h-48 rounded-full bg-secondary flex flex-col items-center justify-center text-secondary-foreground shadow-lg transition-all">
              <span className="text-5xl mb-2">✓</span>
              <p className="font-heading font-black text-xl">Alert Sent!</p>
              <p className="text-sm opacity-80 mt-1">Doctor notified</p>
              {locationShared && <p className="text-xs mt-1 opacity-70">📍 Location shared</p>}
            </div>
          ) : (
            <button
              onClick={handleEmergency}
              className="w-48 h-48 rounded-full flex flex-col items-center justify-center text-white transition-all active:scale-95"
              style={{ background: "var(--gradient-emergency)", boxShadow: "0 8px 40px hsl(0 90% 48% / 0.5), 0 0 0 12px hsl(0 90% 48% / 0.15)" }}
            >
              <Phone size={40} className="mb-2" fill="white" />
              <p className="font-heading font-black text-2xl">SOS</p>
              <p className="text-sm font-semibold opacity-90">TAP TO CALL</p>
            </button>
          )}
          <p className="text-muted-foreground text-sm mt-4 text-center font-semibold max-w-xs">
            {alertSent
              ? "Your doctor and emergency contact have been notified. Stay calm."
              : "Tap the button to alert your doctor and emergency contact"}
          </p>
          {alertSent && (
            <button
              onClick={() => { setAlertSent(false); setLocationShared(false); }}
              className="mt-4 bg-muted text-muted-foreground rounded-2xl px-6 py-2.5 font-bold text-sm"
            >
              Reset Alert
            </button>
          )}
        </div>

        {/* Quick Contacts */}
        <div>
          <h3 className="section-title mb-3">Quick Contacts 📞</h3>
          <div className="flex flex-col gap-2">
            {[
              { name: "Dr. Priya Sharma (OB-GYN)", number: "+91 98765 43210", type: "Doctor", color: "bg-primary" },
              { name: "National Ambulance", number: "108", type: "Ambulance", color: "bg-emergency" },
              { name: "Rajesh (Husband)", number: "+91 87654 32109", type: "Family", color: "bg-secondary" },
              { name: "Govt. District Hospital", number: "0422-123456", type: "Hospital", color: "bg-accent" },
            ].map(({ name, number, type, color }) => (
              <a
                key={name}
                href={`tel:${number}`}
                className="card-health flex items-center gap-3 active:scale-98 transition-all"
              >
                <div className={`w-10 h-10 rounded-full ${color} text-white flex items-center justify-center shrink-0`}>
                  <Phone size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-foreground text-sm">{name}</p>
                  <p className="text-muted-foreground text-xs">{number} • {type}</p>
                </div>
                <ChevronRight size={18} className="text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>

        {/* Location Share */}
        <div className="card-health">
          <div className="flex items-center gap-3 mb-3">
            <MapPin size={20} className="text-primary" />
            <h3 className="font-heading font-bold text-foreground">Share Location</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-3">Send your current location to your emergency contacts.</p>
          <button
            onClick={() => {
              navigator.geolocation?.getCurrentPosition(() => {
                setLocationShared(true);
                alert("Location shared with emergency contacts!");
              });
            }}
            className={`w-full py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 ${
              locationShared ? "bg-secondary-soft text-secondary" : "bg-primary text-primary-foreground"
            }`}
            style={!locationShared ? { background: "var(--gradient-primary)" } : {}}
          >
            <MapPin size={18} />
            {locationShared ? "✓ Location Shared" : "Share My Location"}
          </button>
        </div>

        {/* Emergency Instructions */}
        <div>
          <h3 className="section-title mb-3">What To Do 📋</h3>
          <div className="flex flex-col gap-2">
            {instructions.map(({ step, title, desc, icon }) => (
              <div key={step} className="card-health flex items-center gap-4">
                <span className="text-2xl shrink-0">{icon}</span>
                <div>
                  <p className="font-heading font-bold text-foreground text-sm">{step}. {title}</p>
                  <p className="text-muted-foreground text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Signs */}
        <div className="pb-2">
          <h3 className="section-title mb-3">Warning Signs 🚨</h3>
          <div className="card-health bg-primary-soft border-0">
            {warningSignals.map((signal, i) => (
              <div key={i} className="flex items-start gap-2 py-2 border-b border-primary/10 last:border-0">
                <AlertTriangle size={14} className="text-primary shrink-0 mt-0.5" />
                <p className="text-foreground text-sm">{signal}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
