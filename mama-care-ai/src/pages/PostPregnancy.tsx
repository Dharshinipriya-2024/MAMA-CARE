import { useState } from "react";
import Layout from "@/components/Layout";
import { Heart, Baby, Moon } from "lucide-react";

const deliveryTypes = ["C-Section", "Normal Delivery"];

const carePlans = {
  "C-Section": {
    stage: "Week 1 Recovery",
    diet: [
      { title: "High Protein Foods", items: ["Eggs", "Dal", "Paneer", "Fish"], icon: "🍳" },
      { title: "Iron-Rich Foods", items: ["Spinach", "Pomegranate", "Dates"], icon: "🥬" },
      { title: "Avoid", items: ["Spicy food", "Heavy meals", "Carbonated drinks"], icon: "⚠️" },
    ],
    exercises: [
      { title: "Deep Breathing", safe: true, week: "Week 1+", icon: "🌬️" },
      { title: "Ankle Circles", safe: true, week: "Week 1+", icon: "🦶" },
      { title: "Short Walks", safe: true, week: "Week 2+", icon: "🚶‍♀️" },
      { title: "Abdominal Exercises", safe: false, week: "Week 8+", icon: "❌" },
    ],
    wellness: [
      "Clean wound area daily with saline",
      "Avoid lifting anything heavier than baby",
      "Sleep on your back with pillow support",
      "Watch for signs of infection (redness, fever)",
      "Skin-to-skin contact helps breastfeeding",
    ],
    mental: "C-section moms may feel emotional — it's normal. Talk to your partner or doctor. You did amazing! 💕",
  },
  "Normal Delivery": {
    stage: "Week 1 Recovery",
    diet: [
      { title: "Healing Foods", items: ["Warm soups", "Whole grains", "Fruits"], icon: "🥣" },
      { title: "Lactation Foods", items: ["Fenugreek", "Oats", "Nuts", "Milk"], icon: "🤱" },
      { title: "Avoid", items: ["Cold foods", "Raw foods", "Caffeine excess"], icon: "⚠️" },
    ],
    exercises: [
      { title: "Kegel Exercises", safe: true, week: "Day 1+", icon: "💪" },
      { title: "Short Walks", safe: true, week: "Day 3+", icon: "🚶‍♀️" },
      { title: "Pelvic Tilts", safe: true, week: "Week 2+", icon: "🧘" },
      { title: "High Impact Exercise", safe: false, week: "Week 6+", icon: "❌" },
    ],
    wellness: [
      "Rest as much as possible in first week",
      "Use sitz bath for perineal healing",
      "Use ice packs if experiencing swelling",
      "Breastfeed on demand (8-12x/day)",
      "Watch for postpartum depression signs",
    ],
    mental: "You're a hero! Normal delivery recovery is faster but still needs care. Be gentle with yourself. 🌸",
  },
};

const babyTips = [
  { title: "Feeding Schedule", desc: "Feed every 2-3 hours, 8-12 times daily", icon: "🍼" },
  { title: "Sleep Position", desc: "Always put baby on back to sleep (SIDS prevention)", icon: "😴" },
  { title: "Skin Care", desc: "Use mild baby soap, moisturize after bath", icon: "🧴" },
  { title: "Vaccination", desc: "BCG & Polio vaccine within 24 hours of birth", icon: "💉" },
];

export default function PostPregnancy() {
  const [deliveryType, setDeliveryType] = useState<"C-Section" | "Normal Delivery">("C-Section");
  const plan = carePlans[deliveryType];

  return (
    <Layout>
      <div className="px-4 pt-4 space-y-5">
        {/* Banner */}
        <div className="rounded-3xl p-5" style={{ background: "var(--gradient-hero)" }}>
          <div className="flex items-start gap-3">
            <Baby size={36} className="text-primary animate-float shrink-0" />
            <div>
              <p className="text-muted-foreground text-sm font-semibold">Post-Pregnancy Care</p>
              <h2 className="font-heading font-black text-foreground text-xl">Recovery Plan 💕</h2>
              <p className="text-muted-foreground text-sm mt-1">Personalized care for you &amp; baby</p>
            </div>
          </div>
        </div>

        {/* Delivery Type Selector */}
        <div>
          <p className="text-foreground font-bold text-sm mb-2">Your Delivery Type:</p>
          <div className="flex bg-muted rounded-2xl p-1">
            {deliveryTypes.map(type => (
              <button
                key={type}
                onClick={() => setDeliveryType(type as any)}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                  deliveryType === type
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
              >
                {type === "C-Section" ? "🏥 C-Section" : "🌸 Normal"}
              </button>
            ))}
          </div>
        </div>

        {/* Recovery Stage */}
        <div className="card-health bg-primary-soft border-0">
          <div className="flex items-center gap-2 mb-1">
            <Heart size={18} className="text-primary" fill="hsl(347 77% 60%)" />
            <p className="font-heading font-bold text-foreground">Current Stage: {plan.stage}</p>
          </div>
          <p className="text-muted-foreground text-sm">{plan.mental}</p>
        </div>

        {/* Diet */}
        <div>
          <h3 className="section-title mb-3">Recovery Diet 🍱</h3>
          <div className="flex flex-col gap-2">
            {plan.diet.map(({ title, items, icon }) => (
              <div key={title} className="card-health">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{icon}</span>
                  <p className="font-heading font-bold text-foreground text-sm">{title}</p>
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

        {/* Safe Exercises */}
        <div>
          <h3 className="section-title mb-3">Safe Exercises 🧘</h3>
          <div className="grid grid-cols-2 gap-3">
            {plan.exercises.map(({ title, safe, week, icon }) => (
              <div key={title} className={`card-health ${!safe ? "opacity-60" : ""}`}>
                <span className="text-2xl block mb-1">{icon}</span>
                <p className="font-bold text-foreground text-sm">{title}</p>
                <p className={`text-xs font-bold mt-1 ${safe ? "text-secondary" : "text-destructive"}`}>
                  {safe ? `✓ ${week}` : `✗ ${week}`}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Wellness Checklist */}
        <div>
          <h3 className="section-title mb-3">Recovery Checklist ✅</h3>
          <div className="card-health flex flex-col gap-3">
            {plan.wellness.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-black shrink-0">
                  {i + 1}
                </span>
                <p className="text-foreground text-sm leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Baby Care */}
        <div>
          <h3 className="section-title mb-3">Baby Care Tips 👶</h3>
          <div className="flex flex-col gap-2 pb-2">
            {babyTips.map(({ title, desc, icon }) => (
              <div key={title} className="card-health flex items-center gap-3">
                <span className="text-2xl shrink-0">{icon}</span>
                <div>
                  <p className="font-bold text-foreground text-sm">{title}</p>
                  <p className="text-muted-foreground text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sleep Guidance */}
        <div className="pb-2">
          <div className="card-health bg-secondary-soft border-0">
            <div className="flex items-center gap-2 mb-2">
              <Moon size={20} className="text-secondary" />
              <h3 className="font-heading font-bold text-foreground">Sleep Guidance</h3>
            </div>
            <ul className="space-y-1.5">
              {[
                "Sleep when baby sleeps",
                "Keep baby's crib near your bed",
                "Share night duty with partner",
                "Aim for 6-8 hours total (naps count!)",
              ].map((tip, i) => (
                <li key={i} className="text-sm text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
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
