import Layout from "@/components/Layout";
import { useNavigate } from "react-router-dom";
import { Heart, Calendar, AlertTriangle, Mic, Baby, Droplets, Activity, Weight } from "lucide-react";

const healthMetrics = [
  { icon: Activity, label: "Blood Pressure", value: "118/76", unit: "mmHg", status: "normal", color: "bg-secondary-soft text-secondary" },
  { icon: Heart, label: "Heart Rate", value: "82", unit: "bpm", status: "normal", color: "bg-primary-soft text-primary" },
  { icon: Weight, label: "Weight", value: "68", unit: "kg", status: "normal", color: "bg-accent-soft text-accent" },
  { icon: Droplets, label: "Sugar Level", value: "95", unit: "mg/dL", status: "normal", color: "bg-secondary-soft text-secondary" },
];

const upcomingAppts = [
  { title: "Ultrasound Scan", date: "Feb 22, 2026", time: "10:30 AM", type: "scan", icon: "🔬" },
  { title: "Dr. Priya Sharma", date: "Feb 26, 2026", time: "2:00 PM", type: "doctor", icon: "👩‍⚕️" },
];

const quickActions = [
  { label: "Appointments", icon: "📅", path: "/appointments", color: "bg-primary-soft" },
  { label: "Nutrition", icon: "🥗", path: "/nutrition", color: "bg-secondary-soft" },
  { label: "Exercise", icon: "🧘", path: "/exercise", color: "bg-accent-soft" },
  { label: "AI Chat", icon: "🤖", path: "/chat", color: "bg-primary-soft" },
  { label: "Community", icon: "👥", path: "/community", color: "bg-secondary-soft" },
  { label: "Emergency", icon: "🚨", path: "/emergency", color: "bg-red-50" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const week = 22;
  const trimester = 2;
  const daysLeft = 126;

  return (
    <Layout title="Dashboard">
      <div className="px-4 pt-4 space-y-5">
        {/* Welcome Banner */}
        <div className="rounded-3xl p-5" style={{ background: "var(--gradient-hero)" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-semibold">Good Morning! 🌸</p>
              <h2 className="font-heading font-black text-foreground text-xl mt-0.5">Priya Devi</h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="trimester-badge bg-primary text-primary-foreground text-xs">
                  2nd Trimester
                </span>
                <span className="trimester-badge bg-secondary text-secondary-foreground text-xs">
                  Week {week}
                </span>
              </div>
            </div>
            <div className="text-center bg-white rounded-2xl px-4 py-3 shadow-sm">
              <p className="text-muted-foreground text-xs font-semibold">Days Left</p>
              <p className="font-heading font-black text-primary text-2xl">{daysLeft}</p>
              <Baby size={16} className="text-primary mx-auto mt-0.5" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
              <span className="font-semibold">Pregnancy Progress</span>
              <span className="font-bold text-primary">Week {week}/40</span>
            </div>
            <div className="bg-white/60 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all"
                style={{ width: `${(week/40)*100}%`, background: "var(--gradient-primary)" }}
              />
            </div>
          </div>
        </div>

        {/* Voice Assistant */}
        <div className="card-health flex items-center gap-4">
          <button className="voice-btn shrink-0" onClick={() => navigate("/chat")}>
            <Mic size={26} />
          </button>
          <div className="flex-1">
            <h3 className="font-heading font-bold text-foreground text-base">Speak to AI</h3>
            <p className="text-muted-foreground text-sm">Ask anything in Tamil, Hindi, or English</p>
          </div>
          <button
            onClick={() => navigate("/chat")}
            className="bg-primary text-primary-foreground rounded-xl px-3 py-2 text-xs font-bold"
          >
            Open
          </button>
        </div>

        {/* Health Metrics */}
        <div>
          <h3 className="section-title mb-3">Today's Health 💊</h3>
          <div className="grid grid-cols-2 gap-3">
            {healthMetrics.map(({ icon: Icon, label, value, unit, status, color }) => (
              <div key={label} className="card-health">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${color}`}>
                  <Icon size={18} />
                </div>
                <p className="text-muted-foreground text-xs font-medium">{label}</p>
                <p className="font-heading font-black text-foreground text-xl leading-tight">{value}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-muted-foreground text-xs">{unit}</p>
                  <span className="text-xs font-bold text-secondary bg-secondary-soft px-2 py-0.5 rounded-full">
                    {status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="section-title">Upcoming 📅</h3>
            <button onClick={() => navigate("/appointments")} className="text-primary text-sm font-bold">See All</button>
          </div>
          <div className="flex flex-col gap-2">
            {upcomingAppts.map(({ title, date, time, icon }) => (
              <div key={title} className="card-health flex items-center gap-3">
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                  <p className="font-bold text-foreground text-sm">{title}</p>
                  <p className="text-muted-foreground text-xs">{date} • {time}</p>
                </div>
                <span className="text-xs bg-primary-soft text-primary font-bold px-2 py-1 rounded-lg">
                  <Calendar size={12} className="inline mr-1" />
                  Set
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="section-title mb-3">Quick Access 🚀</h3>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map(({ label, icon, path, color }) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className={`card-health ${color} border-0 flex flex-col items-center gap-2 py-4 active:scale-95 transition-all`}
              >
                <span className="text-2xl">{icon}</span>
                <span className="text-xs font-bold text-foreground">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="pb-2">
          <button
            onClick={() => navigate("/emergency")}
            className="w-full rounded-3xl p-4 flex items-center gap-4 active:scale-95 transition-all"
            style={{ background: "linear-gradient(135deg, hsl(0 90% 48% / 0.1) 0%, hsl(0 90% 48% / 0.05) 100%)", border: "2px solid hsl(0 90% 48% / 0.3)" }}
          >
            <AlertTriangle size={28} className="text-emergency shrink-0" />
            <div className="text-left">
              <p className="font-heading font-bold text-foreground text-base">Emergency Alert</p>
              <p className="text-muted-foreground text-xs">One tap to call your doctor</p>
            </div>
            <span className="ml-auto text-emergency font-black text-lg">→</span>
          </button>
        </div>
      </div>
    </Layout>
  );
}
