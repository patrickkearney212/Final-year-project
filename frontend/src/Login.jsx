import { useState } from "react";

// ─── University of Limerick Logo (SVG recreation) ─────────────────────────────
const ULLogo = () => (
  <svg viewBox="0 0 200 200" width="160" height="160" xmlns="http://www.w3.org/2000/svg">
    {/* Shield/heart shape */}
    <path d="M100 185 C60 160 20 130 20 85 C20 50 45 25 70 25 C82 25 92 30 100 38 C108 30 118 25 130 25 C155 25 180 50 180 85 C180 130 140 160 100 185Z"
      fill="none" stroke="#009A44" strokeWidth="5"/>
    {/* Castle tower */}
    <rect x="72" y="75" width="12" height="50" fill="none" stroke="#009A44" strokeWidth="4"/>
    <rect x="84" y="75" width="12" height="50" fill="none" stroke="#009A44" strokeWidth="4"/>
    <rect x="96" y="75" width="12" height="50" fill="none" stroke="#009A44" strokeWidth="4"/>
    {/* Battlements */}
    <rect x="70" y="65" width="8" height="10" fill="none" stroke="#009A44" strokeWidth="3"/>
    <rect x="82" y="65" width="8" height="10" fill="none" stroke="#009A44" strokeWidth="3"/>
    <rect x="94" y="65" width="8" height="10" fill="none" stroke="#009A44" strokeWidth="3"/>
    <rect x="106" y="65" width="8" height="10" fill="none" stroke="#009A44" strokeWidth="3"/>
    {/* Door */}
    <path d="M88 125 L88 110 Q96 103 104 110 L104 125Z" fill="none" stroke="#009A44" strokeWidth="3"/>
    {/* Water waves */}
    <path d="M45 145 Q60 138 75 145 Q90 152 105 145 Q120 138 135 145 Q150 152 160 145" fill="none" stroke="#009A44" strokeWidth="3.5"/>
    <path d="M50 155 Q65 148 80 155 Q95 162 110 155 Q125 148 150 155" fill="none" stroke="#009A44" strokeWidth="3"/>
    {/* Branch/antler top right */}
    <path d="M120 60 Q135 45 145 35" fill="none" stroke="#009A44" strokeWidth="3.5"/>
    <path d="M130 52 Q142 48 148 42" fill="none" stroke="#009A44" strokeWidth="3"/>
    <path d="M125 57 Q130 50 138 55" fill="none" stroke="#009A44" strokeWidth="3"/>
    {/* Stag head hint */}
    <circle cx="148" cy="32" r="6" fill="none" stroke="#009A44" strokeWidth="3"/>
  </svg>
);

// ─── Graduation Cap Icon ──────────────────────────────────────────────────────
const GradCapIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
  </svg>
);

// ─── Icons ────────────────────────────────────────────────────────────────────
const IdIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
    <rect x="2" y="5" width="20" height="14" rx="2"/>
    <circle cx="8" cy="12" r="2"/>
    <path d="M13 9h5M13 12h5M13 15h3"/>
  </svg>
);
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

// ─── Admin Login Page ─────────────────────────────────────────────────────────
function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ uid: "", username: "", password: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "#f5f6fa", fontFamily: "'DM Sans', 'Segoe UI', sans-serif"
    }}>
      <div style={{
        background: "#fff", borderRadius: 16, padding: "40px 36px", width: 360,
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)"
      }}>
        {/* Icon */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", background: "#1a1d23",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <GradCapIcon />
          </div>
        </div>

        {/* Title */}
        <h2 style={{ textAlign: "center", fontWeight: 700, fontSize: 20, margin: "0 0 6px", color: "#1a1d23" }}>
          University Credentials
        </h2>
        <p style={{ textAlign: "center", fontSize: 13, color: "#6b7280", margin: "0 0 28px" }}>
          Enter your university credentials to access the admin portal
        </p>

        {/* University ID */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
            University ID
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
              <IdIcon />
            </span>
            <input
              placeholder="e.g. UC8123456"
              value={form.uid}
              onChange={e => set("uid", e.target.value)}
              style={{
                width: "100%", boxSizing: "border-box", padding: "10px 12px 10px 38px",
                border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13,
                outline: "none", color: "#1a1d23", background: "#fafafa"
              }}
            />
          </div>
        </div>

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
            Username
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
              <UserIcon />
            </span>
            <input
              placeholder="Your username"
              value={form.username}
              onChange={e => set("username", e.target.value)}
              style={{
                width: "100%", boxSizing: "border-box", padding: "10px 12px 10px 38px",
                border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13,
                outline: "none", color: "#1a1d23", background: "#fafafa"
              }}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: 28 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
            Password
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
              <LockIcon />
            </span>
            <input
              type="password"
              placeholder="Your password"
              value={form.password}
              onChange={e => set("password", e.target.value)}
              style={{
                width: "100%", boxSizing: "border-box", padding: "10px 12px 10px 38px",
                border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13,
                outline: "none", color: "#1a1d23", background: "#fafafa"
              }}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={onLogin}
          style={{
            width: "100%", padding: "12px 0", background: "#1a1d23", color: "#fff",
            border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700,
            cursor: "pointer", letterSpacing: 0.3
          }}
        >
          Continue to Admin Portal
        </button>
      </div>
    </div>
  );
}

// ─── Student Welcome / Login Page ─────────────────────────────────────────────
function StudentLogin({ onLogin }) {
  const [showModal, setShowModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ username: "", password: "", name: "", email: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      if (isCreating) {
        // Register
        const response = await fetch('http://localhost:3000/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name || form.username,
            email: form.email || form.username + '@student.ul.ie',
            password: form.password
          })
        });

        if (!response.ok) throw new Error('Registration failed');
        // Auto-login after registration
        await onLogin(form.email || form.username + '@student.ul.ie', form.password);
      } else {
        // Login
        const email = form.email || form.username;
        await onLogin(email, form.password);
      }
      setShowModal(false);
      setForm({ username: "", password: "", name: "", email: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "flex-start", background: "#fff",
      fontFamily: "'Georgia', 'Times New Roman', serif"
    }}>
      {/* Welcome text */}
      <div style={{ paddingTop: 48, textAlign: "center", width: "100%" }}>
        <h1 style={{ fontWeight: 700, fontSize: 28, margin: "0 0 6px", color: "#1a1d23", fontFamily: "inherit" }}>
          welcome
        </h1>
        <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 28px", fontFamily: "'DM Sans', sans-serif" }}>
          please log in using your college credentials
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 40 }}>
          <button
            onClick={() => { setIsCreating(true); setShowModal(true); }}
            style={{
              padding: "8px 18px", background: "#fff", border: "1px solid #d1d5db",
              borderRadius: 6, fontSize: 13, cursor: "pointer", color: "#374151",
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            create account
          </button>
          <button
            onClick={() => { setIsCreating(false); setShowModal(true); }}
            style={{
              padding: "8px 18px", background: "#1a1d23", border: "none",
              borderRadius: 6, fontSize: 13, cursor: "pointer", color: "#fff",
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            login
          </button>
        </div>
      </div>

      {/* Grid background with logo */}
      <div style={{
        width: "100%", maxWidth: 320, position: "relative",
        backgroundImage: "linear-gradient(#ffcccc 1px, transparent 1px), linear-gradient(90deg, #ffcccc 1px, transparent 1px)",
        backgroundSize: "28px 28px", padding: "40px 0", display: "flex",
        flexDirection: "column", alignItems: "center", borderTop: "1px solid #ffcccc"
      }}>
        <ULLogo />
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 17, color: "#1a1d23", letterSpacing: 1, fontFamily: "'DM Sans', sans-serif" }}>
            UNIVERSITY OF
          </div>
          <div style={{ fontWeight: 900, fontSize: 28, color: "#1a1d23", letterSpacing: 2, fontFamily: "'DM Sans', sans-serif" }}>
            LIMERICK
          </div>
          <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1d23", letterSpacing: 2, fontFamily: "'DM Sans', sans-serif" }}>
            IRELAND
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200
        }}>
          <div style={{
            background: "#fff", borderRadius: 14, padding: "36px 32px", width: 320,
            boxShadow: "0 8px 40px rgba(0,0,0,0.18)", fontFamily: "'DM Sans', sans-serif"
          }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 700, color: "#1a1d23" }}>
              {isCreating ? "Create Account" : "Student Login"}
            </h3>
            <p style={{ margin: "0 0 22px", fontSize: 12, color: "#6b7280" }}>
              {isCreating ? "Register with your college credentials" : "Log in with your college credentials"}
            </p>

            {error && (
              <div style={{ background: "#fee2e2", border: "1px solid #fecaca", borderRadius: 7, padding: 10, marginBottom: 14, color: "#991b1b", fontSize: 12 }}>
                {error}
              </div>
            )}

            {isCreating && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Full Name</label>
                <input placeholder="Your full name" value={form.name} onChange={e => set("name", e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px", border: "1px solid #e5e7eb", borderRadius: 7, fontSize: 13, outline: "none" }} />
              </div>
            )}

            {isCreating && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Email</label>
                <input placeholder="your.email@ul.ie" value={form.email} onChange={e => set("email", e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px", border: "1px solid #e5e7eb", borderRadius: 7, fontSize: 13, outline: "none" }} />
              </div>
            )}

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>
                {isCreating ? "Username" : "Email or Username"}
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }}><UserIcon /></span>
                <input placeholder={isCreating ? "Your username" : "Email or username"} value={form.username} onChange={e => set("username", e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px 9px 34px", border: "1px solid #e5e7eb", borderRadius: 7, fontSize: 13, outline: "none" }} />
              </div>
            </div>

            <div style={{ marginBottom: 22 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Password</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }}><LockIcon /></span>
                <input type="password" placeholder="Your password" value={form.password} onChange={e => set("password", e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px 9px 34px", border: "1px solid #e5e7eb", borderRadius: 7, fontSize: 13, outline: "none" }} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setShowModal(false)}
                style={{ flex: 1, padding: "10px 0", background: "#fff", border: "1px solid #d1d5db", borderRadius: 7, fontSize: 13, cursor: "pointer", color: "#374151" }}>
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={loading}
                style={{ flex: 1, padding: "10px 0", background: loading ? "#d1d5db" : "#1a1d23", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 700, cursor: loading ? "default" : "pointer", color: loading ? "#9ca3af" : "#fff" }}>
                {loading ? "..." : (isCreating ? "Create" : "Login")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function Auth({ onLogin }) {
  const [page, setPage] = useState("student"); // "student" | "admin"

  return (
    <div>
      {/* Toggle for demo purposes */}
      <div style={{
        position: "fixed", top: 12, right: 12, zIndex: 999,
        display: "flex", gap: 6, background: "#fff",
        border: "1px solid #e5e7eb", borderRadius: 8, padding: 4,
        fontFamily: "'DM Sans', sans-serif", boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
      }}>
        <button onClick={() => setPage("student")}
          style={{ padding: "5px 12px", borderRadius: 6, border: "none", fontSize: 12, cursor: "pointer",
            background: page === "student" ? "#1a1d23" : "transparent", color: page === "student" ? "#fff" : "#6b7280" }}>
          Student
        </button>
        <button onClick={() => setPage("admin")}
          style={{ padding: "5px 12px", borderRadius: 6, border: "none", fontSize: 12, cursor: "pointer",
            background: page === "admin" ? "#1a1d23" : "transparent", color: page === "admin" ? "#fff" : "#6b7280" }}>
          Admin
        </button>
      </div>

      {page === "student"
        ? <StudentLogin onLogin={onLogin} />
        : <AdminLogin onLogin={onLogin} />
      }
    </div>
  );
}
