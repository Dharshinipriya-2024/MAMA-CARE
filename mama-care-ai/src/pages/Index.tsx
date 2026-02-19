import heroImage from "@/assets/hero-pregnancy.jpg";
import { useNavigate } from "react-router-dom";
import { Mic, Heart, Shield, Users, ArrowRight, Star } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Heart size={20} className="text-primary-foreground" fill="white" />
          </div>
          <span className="font-heading font-black text-foreground text-lg">MamaCare AI</span>
        </div>
        <button
          onClick={() => navigate("/login")}
          className="text-primary font-bold text-sm border border-primary rounded-xl px-4 py-2"
        >
          Login
        </button>
      </header>

      {/* Hero */}
      <section className="px-5 pt-4 pb-6">
        <div className="rounded-3xl overflow-hidden relative" style={{ height: "260px" }}>
          <img src={heroImage} alt="Pregnant woman in peaceful setting" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent flex flex-col justify-end p-5">
            <h1 className="text-white font-heading font-black text-2xl leading-tight mb-1">
              Your Safe &amp;<br />Healthy Pregnancy
            </h1>
            <p className="text-white/90 text-sm font-medium">AI-powered care in your language</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-6 flex flex-col gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="btn-primary-lg w-full"
        >
          <Heart size={22} fill="white" />
          Get Started — It's Free
          <ArrowRight size={20} />
        </button>
        <div className="flex items-center gap-2 justify-center">
          <div className="flex -space-x-2">
            {["🧕","👩","👰","🤱"].map((e, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-primary-soft border-2 border-white flex items-center justify-center text-sm">{e}</div>
            ))}
          </div>
          <p className="text-muted-foreground text-xs font-semibold">
            <span className="text-primary font-black">12,000+</span> moms trust us
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-5 pb-6">
        <h2 className="section-title mb-4">Everything You Need 💕</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "🤖", title: "AI Assistant", desc: "Smart pregnancy guidance in Tamil, Hindi & English", color: "bg-primary-soft" },
            { icon: "📅", title: "Reminders", desc: "Never miss a scan or doctor visit", color: "bg-secondary-soft" },
            { icon: "🥗", title: "Nutrition", desc: "Trimester-wise diet & wellness tips", color: "bg-accent-soft" },
            { icon: "🧘", title: "Exercises", desc: "Safe prenatal yoga & breathing", color: "bg-primary-soft" },
            { icon: "👥", title: "Community", desc: "Connect with other moms", color: "bg-secondary-soft" },
            { icon: "🚨", title: "Emergency", desc: "One-tap doctor alert system", color: "bg-accent-soft" },
          ].map(({ icon, title, desc, color }) => (
            <div key={title} className={`card-health ${color} border-0`}>
              <span className="text-3xl mb-2 block">{icon}</span>
              <h3 className="font-heading font-bold text-sm text-foreground">{title}</h3>
              <p className="text-muted-foreground text-xs mt-1 leading-snug">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Voice Feature */}
      <section className="mx-5 mb-6 rounded-3xl p-5" style={{ background: "var(--gradient-hero)" }}>
        <div className="flex items-start gap-4">
          <div className="voice-btn shrink-0 animate-float">
            <Mic size={28} />
          </div>
          <div>
            <h3 className="font-heading font-bold text-foreground text-base">Voice First Design</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Speak in your language. Our AI listens and responds in Tamil, Hindi, or English.
            </p>
            <div className="flex gap-1 mt-2">
              {["EN", "தமிழ்", "हिंदी"].map(l => (
                <span key={l} className="text-xs bg-primary text-primary-foreground rounded-lg px-2 py-0.5 font-bold">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-5 pb-8">
        <div className="card-health">
          <div className="flex gap-1 mb-2">
            {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="hsl(38 90% 60%)" className="text-accent" />)}
          </div>
          <p className="text-foreground text-sm leading-relaxed italic">
            "MamaCare helped me through my second trimester with personalized diet tips and doctor reminders. 
            The Tamil voice feature is amazing!"
          </p>
          <p className="text-muted-foreground text-xs mt-2 font-semibold">— Priya R., Tamil Nadu</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-10">
        <div className="rounded-3xl p-5 text-center" style={{ background: "var(--gradient-primary)" }}>
          <Shield size={32} className="text-white mx-auto mb-2" />
          <h3 className="font-heading font-bold text-white text-lg mb-1">Safe & Private</h3>
          <p className="text-white/80 text-sm">Your health data is encrypted and never shared without your permission.</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 bg-white text-primary font-bold rounded-2xl px-6 py-3 text-sm active:scale-95 transition-all"
          >
            Start Your Journey →
          </button>
        </div>
      </section>
    </div>
  );
}
