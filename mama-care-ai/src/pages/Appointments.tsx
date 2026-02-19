import { useState } from "react";
import Layout from "@/components/Layout";
import { Calendar, Clock, Plus, Bell, Trash2 } from "lucide-react";

interface Appointment {
  id: number;
  title: string;
  type: "scan" | "doctor" | "lab";
  date: string;
  time: string;
  reminder: boolean;
  icon: string;
}

const initialAppts: Appointment[] = [
  { id: 1, title: "Ultrasound Scan (Anomaly)", type: "scan", date: "2026-02-22", time: "10:30", reminder: true, icon: "🔬" },
  { id: 2, title: "Dr. Priya Sharma (OB-GYN)", type: "doctor", date: "2026-02-26", time: "14:00", reminder: true, icon: "👩‍⚕️" },
  { id: 3, title: "Blood Sugar Test", type: "lab", date: "2026-03-05", time: "08:00", reminder: false, icon: "🩸" },
  { id: 4, title: "3rd Trimester Scan", type: "scan", date: "2026-03-15", time: "11:00", reminder: false, icon: "🔬" },
];

const typeColors = {
  scan: "bg-primary-soft text-primary",
  doctor: "bg-secondary-soft text-secondary",
  lab: "bg-accent-soft text-accent",
};

export default function Appointments() {
  const [appts, setAppts] = useState<Appointment[]>(initialAppts);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", type: "doctor", date: "", time: "" });

  const addAppt = () => {
    if (!form.title || !form.date || !form.time) return;
    const newAppt: Appointment = {
      id: Date.now(),
      title: form.title,
      type: form.type as "scan" | "doctor" | "lab",
      date: form.date,
      time: form.time,
      reminder: true,
      icon: form.type === "scan" ? "🔬" : form.type === "doctor" ? "👩‍⚕️" : "🩸",
    };
    setAppts([...appts, newAppt]);
    setForm({ title: "", type: "doctor", date: "", time: "" });
    setShowForm(false);
  };

  const toggleReminder = (id: number) => {
    setAppts(appts.map(a => a.id === id ? { ...a, reminder: !a.reminder } : a));
  };

  const deleteAppt = (id: number) => {
    setAppts(appts.filter(a => a.id !== id));
  };

  const formatDate = (d: string) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  };

  const formatTime = (t: string) => {
    const [h, m] = t.split(":");
    const hour = parseInt(h);
    return `${hour > 12 ? hour - 12 : hour}:${m} ${hour >= 12 ? "PM" : "AM"}`;
  };

  return (
    <Layout>
      <div className="px-4 pt-4 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-black text-foreground text-xl">Appointments</h2>
            <p className="text-muted-foreground text-sm">{appts.length} upcoming scheduled</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-1.5 bg-primary text-primary-foreground rounded-2xl px-4 py-2.5 font-bold text-sm active:scale-95 transition-all shadow-health"
          >
            <Plus size={18} />
            Add New
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="card-health animate-fade-in">
            <h3 className="font-heading font-bold text-foreground mb-4">Schedule Appointment</h3>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Appointment title..."
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <select
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
                className="bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              >
                <option value="doctor">👩‍⚕️ Doctor Visit</option>
                <option value="scan">🔬 Ultrasound Scan</option>
                <option value="lab">🩸 Lab Test</option>
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                  className="bg-muted border border-border rounded-xl px-3 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <input
                  type="time"
                  value={form.time}
                  onChange={e => setForm({ ...form, time: e.target.value })}
                  className="bg-muted border border-border rounded-xl px-3 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={addAppt}
                  className="flex-1 bg-primary text-primary-foreground rounded-xl py-3 font-bold text-sm active:scale-95 transition-all"
                >
                  ✓ Schedule
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-muted text-muted-foreground rounded-xl py-3 font-bold text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Calendar visual */}
        <div className="card-health">
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={20} className="text-primary" />
            <h3 className="font-heading font-bold text-foreground">February 2026</h3>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {["S","M","T","W","T","F","S"].map(d => (
              <div key={d} className="text-xs text-muted-foreground font-bold py-1">{d}</div>
            ))}
            {[...Array(3)].map((_, i) => <div key={`e${i}`} />)}
            {[...Array(28)].map((_, i) => {
              const day = i + 1;
              const hasAppt = [22, 26].includes(day);
              return (
                <div
                  key={day}
                  className={`text-xs py-1.5 rounded-lg font-semibold transition-all ${
                    hasAppt
                      ? "bg-primary text-primary-foreground font-black"
                      : day === 19
                      ? "bg-secondary text-secondary-foreground font-black"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
          <div className="flex gap-3 mt-3 text-xs">
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-secondary"/><span className="text-muted-foreground">Today</span></div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-primary"/><span className="text-muted-foreground">Appointment</span></div>
          </div>
        </div>

        {/* Appointments List */}
        <div>
          <h3 className="section-title mb-3">All Appointments</h3>
          <div className="flex flex-col gap-3">
            {appts.sort((a, b) => a.date.localeCompare(b.date)).map(appt => (
              <div key={appt.id} className="card-health animate-fade-in">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{appt.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground text-sm leading-tight">{appt.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar size={11} />{formatDate(appt.date)}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={11} />{formatTime(appt.time)}
                      </span>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full mt-1.5 inline-block ${typeColors[appt.type]}`}>
                      {appt.type.charAt(0).toUpperCase() + appt.type.slice(1)}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => deleteAppt(appt.id)}
                      className="text-muted-foreground p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                    <button
                      onClick={() => toggleReminder(appt.id)}
                      className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg transition-all ${
                        appt.reminder
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Bell size={11} />
                      {appt.reminder ? "ON" : "OFF"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
