import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Eye, EyeOff, Mic } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", trimester: "1" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen hero-gradient flex flex-col">
      {/* Logo */}
      <div className="flex flex-col items-center pt-12 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-3 shadow-health">
          <Heart size={32} className="text-primary-foreground" fill="white" />
        </div>
        <h1 className="font-heading font-black text-foreground text-2xl">MamaCare AI</h1>
        <p className="text-muted-foreground text-sm mt-1">Your pregnancy companion</p>
      </div>

      {/* Form Card */}
      <div className="flex-1 bg-card rounded-t-3xl px-6 pt-8 pb-10 shadow-lg">
        {/* Tabs */}
        <div className="flex bg-muted rounded-2xl p-1 mb-6">
          {["Login", "Sign Up"].map((tab, i) => (
            <button
              key={tab}
              onClick={() => setIsSignup(i === 1)}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                (isSignup ? i === 1 : i === 0)
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignup && (
            <div>
              <label className="text-foreground font-semibold text-sm mb-1.5 block">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
              />
            </div>
          )}

          <div>
            <label className="text-foreground font-semibold text-sm mb-1.5 block">Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
            />
          </div>

          <div>
            <label className="text-foreground font-semibold text-sm mb-1.5 block">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 pr-12 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {isSignup && (
            <div>
              <label className="text-foreground font-semibold text-sm mb-1.5 block">Trimester</label>
              <select
                value={form.trimester}
                onChange={e => setForm({ ...form, trimester: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
              >
                <option value="1">1st Trimester (Weeks 1–12)</option>
                <option value="2">2nd Trimester (Weeks 13–26)</option>
                <option value="3">3rd Trimester (Weeks 27–40)</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn-primary-lg w-full mt-2">
            <Heart size={20} fill="white" />
            {isSignup ? "Create Account" : "Login to MamaCare"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-border" />
          <span className="text-muted-foreground text-xs font-semibold">or continue with</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Voice login hint */}
        <button className="w-full flex items-center justify-center gap-3 bg-primary-soft border border-primary/20 rounded-2xl py-3.5 text-primary font-bold">
          <Mic size={20} />
          Voice Login (Coming Soon)
        </button>

        <p className="text-center text-muted-foreground text-sm mt-5">
          {isSignup ? "Already have an account? " : "New to MamaCare? "}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-primary font-bold"
          >
            {isSignup ? "Login" : "Sign Up Free"}
          </button>
        </p>
      </div>
    </div>
  );
}
