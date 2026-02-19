import { useState } from "react";
import Layout from "@/components/Layout";
import { Volume2, Globe, Bell, Shield, ChevronRight, Moon, Smartphone } from "lucide-react";

const languages = [
  { code: "en", label: "English", native: "English", flag: "🇬🇧" },
  { code: "ta", label: "Tamil", native: "தமிழ்", flag: "🇮🇳" },
  { code: "hi", label: "Hindi", native: "हिंदी", flag: "🇮🇳" },
];

export default function Settings() {
  const [language, setLanguage] = useState("en");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [notifs, setNotifs] = useState({
    appointments: true,
    exercises: true,
    hydration: false,
    community: true,
    emergency: true,
  });
  const [darkMode, setDarkMode] = useState(false);

  const toggleNotif = (key: keyof typeof notifs) => {
    setNotifs({ ...notifs, [key]: !notifs[key] });
  };

  return (
    <Layout>
      <div className="px-4 pt-4 space-y-5">
        {/* Profile */}
        <div className="card-health flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-black text-2xl shadow-health">
            P
          </div>
          <div className="flex-1">
            <h2 className="font-heading font-bold text-foreground text-lg">Priya Devi</h2>
            <p className="text-muted-foreground text-sm">priya.devi@email.com</p>
            <div className="flex gap-2 mt-1.5">
              <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-bold">2nd Trimester</span>
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-bold">Week 22</span>
            </div>
          </div>
          <button className="text-primary">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Health Profile */}
        <div>
          <h3 className="section-title mb-3">Health Profile 🩺</h3>
          <div className="card-health">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Blood Pressure", val: "118/76 mmHg" },
                { label: "Sugar Level", val: "95 mg/dL" },
                { label: "Weight", val: "68 kg" },
                { label: "BMI", val: "24.2" },
                { label: "Due Date", val: "June 24, 2026" },
                { label: "Risk Level", val: "Low Risk ✓" },
              ].map(({ label, val }) => (
                <div key={label}>
                  <p className="text-muted-foreground text-xs font-semibold">{label}</p>
                  <p className="font-bold text-foreground text-sm">{val}</p>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full bg-primary-soft text-primary rounded-xl py-2.5 font-bold text-sm">
              Update Health Data
            </button>
          </div>
        </div>

        {/* Language */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Globe size={20} className="text-primary" />
            <h3 className="section-title">Language</h3>
          </div>
          <div className="flex gap-2">
            {languages.map(({ code, label, native, flag }) => (
              <button
                key={code}
                onClick={() => setLanguage(code)}
                className={`flex-1 py-3 px-2 rounded-2xl text-center transition-all border-2 ${
                  language === code
                    ? "border-primary bg-primary-soft"
                    : "border-border bg-card"
                }`}
              >
                <span className="text-xl block mb-1">{flag}</span>
                <p className="text-xs font-black text-foreground">{native}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Voice Settings */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Volume2 size={20} className="text-primary" />
            <h3 className="section-title">Voice & Accessibility</h3>
          </div>
          <div className="card-health">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-bold text-foreground text-sm">Voice Assistant</p>
                <p className="text-muted-foreground text-xs">AI speaks responses aloud</p>
              </div>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`w-14 h-7 rounded-full transition-all relative ${voiceEnabled ? "bg-primary" : "bg-muted"}`}
              >
                <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${voiceEnabled ? "right-0.5" : "left-0.5"}`} />
              </button>
            </div>
            <div className="border-t border-border" />
            <div className="pt-3">
              <p className="font-bold text-foreground text-sm mb-2">Voice Speed</p>
              <div className="flex gap-2">
                {["Slow", "Normal", "Fast"].map(speed => (
                  <button
                    key={speed}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${speed === "Normal" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                  >
                    {speed}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Bell size={20} className="text-primary" />
            <h3 className="section-title">Notifications</h3>
          </div>
          <div className="card-health flex flex-col divide-y divide-border">
            {Object.entries(notifs).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-bold text-foreground text-sm capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                  <p className="text-muted-foreground text-xs">
                    {key === "appointments" ? "Appointment & scan reminders" :
                     key === "exercises" ? "Daily exercise reminders" :
                     key === "hydration" ? "Water & vitamin reminders" :
                     key === "community" ? "New posts & replies" :
                     "Emergency alerts"}
                  </p>
                </div>
                <button
                  onClick={() => toggleNotif(key as keyof typeof notifs)}
                  className={`w-14 h-7 rounded-full transition-all relative shrink-0 ${value ? "bg-primary" : "bg-muted"}`}
                >
                  <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${value ? "right-0.5" : "left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Display */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Moon size={20} className="text-primary" />
            <h3 className="section-title">Display</h3>
          </div>
          <div className="card-health flex items-center justify-between">
            <div>
              <p className="font-bold text-foreground text-sm">Dark Mode</p>
              <p className="text-muted-foreground text-xs">Easier on eyes at night</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-14 h-7 rounded-full transition-all relative ${darkMode ? "bg-primary" : "bg-muted"}`}
            >
              <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${darkMode ? "right-0.5" : "left-0.5"}`} />
            </button>
          </div>
        </div>

        {/* Privacy */}
        <div className="pb-2">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={20} className="text-primary" />
            <h3 className="section-title">Privacy & Security</h3>
          </div>
          <div className="flex flex-col gap-2">
            {[
              { label: "Privacy Policy", icon: "📄" },
              { label: "Data Export", icon: "📤" },
              { label: "Delete Account", icon: "🗑️" },
              { label: "App Version 1.0.0", icon: "📱" },
            ].map(({ label, icon }) => (
              <button key={label} className="card-health flex items-center gap-3 text-left active:scale-98 transition-all">
                <span className="text-xl">{icon}</span>
                <span className="flex-1 font-semibold text-foreground text-sm">{label}</span>
                <ChevronRight size={16} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
