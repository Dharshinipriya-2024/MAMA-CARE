import Layout from "@/components/Layout";
import { Droplets, Apple, Star, AlertCircle } from "lucide-react";

const trimester2Diet = [
  { meal: "Breakfast", items: ["Idli with sambar", "1 glass warm milk", "Banana"], time: "7:00 AM", icon: "🌅" },
  { meal: "Mid-Morning", items: ["Nuts & seeds mix", "Fresh fruit juice", "Water 500ml"], time: "10:00 AM", icon: "🌿" },
  { meal: "Lunch", items: ["Brown rice", "Dal + veggies", "Curd", "Salad"], time: "1:00 PM", icon: "☀️" },
  { meal: "Evening Snack", items: ["Roasted chana", "Green tea", "Fruit"], time: "4:00 PM", icon: "🌤️" },
  { meal: "Dinner", items: ["Roti + sabzi", "Lentil soup", "Warm milk"], time: "7:30 PM", icon: "🌙" },
];

const vitamins = [
  { name: "Folic Acid", dose: "400 mcg", time: "Morning", taken: true, color: "bg-primary-soft text-primary" },
  { name: "Iron", dose: "27 mg", time: "Afternoon", taken: true, color: "bg-secondary-soft text-secondary" },
  { name: "Calcium", dose: "1000 mg", time: "Evening", taken: false, color: "bg-accent-soft text-accent" },
  { name: "Vitamin D", dose: "600 IU", time: "Morning", taken: true, color: "bg-primary-soft text-primary" },
];

const wellness = [
  { title: "Stress Management", desc: "Practice 5-minute deep breathing", icon: "🧘", done: false },
  { title: "Sleep Guidance", desc: "Sleep on left side, 8-9 hours recommended", icon: "💤", done: true },
  { title: "Hydration Goal", desc: "8 glasses of water today", icon: "💧", done: false },
  { title: "Prenatal Meditation", desc: "10-min guided session", icon: "🌸", done: false },
];

export default function Nutrition() {
  return (
    <Layout>
      <div className="px-4 pt-4 space-y-5">
        {/* Banner */}
        <div className="rounded-3xl p-5" style={{ background: "var(--gradient-green)" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/80 text-sm font-semibold">2nd Trimester • Week 22</p>
              <h2 className="font-heading font-black text-white text-xl mt-1">Nutrition &amp; Wellness</h2>
              <p className="text-white/80 text-sm mt-1">Personalized for your health profile</p>
            </div>
            <Apple size={40} className="text-white/80 animate-float" />
          </div>
          <div className="flex gap-3 mt-4">
            {[
              { label: "Calories", val: "2,200", unit: "kcal" },
              { label: "Protein", val: "75g", unit: "daily" },
              { label: "Water", val: "2.5L", unit: "goal" },
            ].map(({ label, val, unit }) => (
              <div key={label} className="flex-1 bg-white/20 rounded-2xl p-3 text-center">
                <p className="text-white font-black text-base">{val}</p>
                <p className="text-white/70 text-xs">{unit}</p>
                <p className="text-white/80 text-xs font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Alert */}
        <div className="flex items-center gap-3 bg-accent-soft border border-accent/30 rounded-2xl p-3">
          <AlertCircle size={20} className="text-accent shrink-0" />
          <p className="text-foreground text-xs font-semibold">
            <span className="font-black">AI Tip:</span> Your iron levels need attention. Include spinach, dates & pomegranate in your diet.
          </p>
        </div>

        {/* Meal Plan */}
        <div>
          <h3 className="section-title mb-3">Today's Meal Plan 🍱</h3>
          <div className="flex flex-col gap-3">
            {trimester2Diet.map(({ meal, items, time, icon }) => (
              <div key={meal} className="card-health">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{icon}</span>
                  <div>
                    <p className="font-heading font-bold text-foreground text-sm">{meal}</p>
                    <p className="text-muted-foreground text-xs">{time}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map(item => (
                    <span key={item} className="text-xs bg-muted text-foreground px-2.5 py-1 rounded-full font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vitamins */}
        <div>
          <h3 className="section-title mb-3">Vitamins & Supplements 💊</h3>
          <div className="grid grid-cols-2 gap-3">
            {vitamins.map(({ name, dose, time, taken, color }) => (
              <div key={name} className={`card-health ${taken ? "" : "border-2 border-dashed border-primary/40"}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${color}`}>{time}</span>
                  {taken && <Star size={14} className="text-accent" fill="hsl(38 90% 60%)" />}
                </div>
                <p className="font-heading font-bold text-foreground text-sm">{name}</p>
                <p className="text-muted-foreground text-xs">{dose}</p>
                <p className={`text-xs font-bold mt-1 ${taken ? "text-secondary" : "text-primary"}`}>
                  {taken ? "✓ Taken" : "⏰ Pending"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Hydration */}
        <div className="card-health">
          <div className="flex items-center gap-2 mb-3">
            <Droplets size={20} className="text-primary" />
            <h3 className="font-heading font-bold text-foreground">Hydration Tracker</h3>
          </div>
          <div className="flex gap-2 mb-3">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-8 rounded-xl transition-all ${
                  i < 5 ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <p className="text-muted-foreground text-xs text-center">5/8 glasses • 1.25L of 2L daily goal</p>
        </div>

        {/* Mental Wellness */}
        <div>
          <h3 className="section-title mb-3">Mental Wellness 🌸</h3>
          <div className="flex flex-col gap-2">
            {wellness.map(({ title, desc, icon, done }) => (
              <div key={title} className={`card-health flex items-center gap-3 ${done ? "opacity-70" : ""}`}>
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                  <p className="font-bold text-foreground text-sm">{title}</p>
                  <p className="text-muted-foreground text-xs">{desc}</p>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${done ? "bg-secondary-soft text-secondary" : "bg-primary-soft text-primary"}`}>
                  {done ? "Done ✓" : "Start"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
