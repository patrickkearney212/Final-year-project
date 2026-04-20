import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────
const ServerIcon = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);
const CpuIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
    <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
    <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
    <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
    <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
  </svg>
);
const HardDriveIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
    <line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>
  </svg>
);
const DatabaseIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
  </svg>
);
const NetworkIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/>
    <rect x="9" y="2" width="6" height="6" rx="1"/>
    <path d="M5 16v-4h14v4"/><line x1="12" y1="12" x2="12" y2="8"/>
  </svg>
);
const CalendarIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);
const ClockIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const TimerIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3l-1 2"/><path d="M19 3l1 2"/>
    <path d="M9 1h6"/>
  </svg>
);
const ArrowLeftIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getIcon = (iconType, size = 20) => {
  switch (iconType) {
    case "cpu":       return <CpuIcon size={size} />;
    case "harddrive": return <HardDriveIcon size={size} />;
    case "database":  return <DatabaseIcon size={size} />;
    case "network":   return <NetworkIcon size={size} />;
    default:          return <ServerIcon size={size} />;
  }
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const Card = ({ children, style = {} }) => (
  <div style={{
    background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12,
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)", ...style
  }}>
    {children}
  </div>
);

const CardHeader = ({ children }) => (
  <div style={{ padding: "20px 24px 0" }}>{children}</div>
);

const CardTitle = ({ children, style = {} }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 16, color: "#111827", marginBottom: 4, ...style }}>
    {children}
  </div>
);

const CardDescription = ({ children }) => (
  <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 0" }}>{children}</p>
);

const CardContent = ({ children }) => (
  <div style={{ padding: "16px 24px 24px" }}>{children}</div>
);

const Label = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
    {children}
  </label>
);

const inputStyle = {
  width: "100%", boxSizing: "border-box", padding: "9px 12px",
  border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14,
  color: "#1a1d23", background: "#fff", outline: "none",
  fontFamily: "inherit",
};

const Toast = ({ message, onClose }) => (
  <div style={{
    position: "fixed", bottom: 24, right: 24, zIndex: 999,
    background: "#1a1d23", color: "#fff", borderRadius: 10,
    padding: "12px 20px", fontSize: 14, fontWeight: 500,
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    display: "flex", alignItems: "center", gap: 12,
  }}>
    <span style={{ color: "#4ade80" }}>✓</span> {message}
    <button onClick={onClose} style={{ background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontSize: 16, lineHeight: 1 }}>×</button>
  </div>
);

// ─── Default demo resource (used when no router state is available) ────────────
const demoResource = {
  name: "GPU Compute Node #1",
  description: "High performance GPU node for AI/ML training",
  iconType: "server",
  specs: [
    "4x NVIDIA A100 GPUs (40GB each)",
    "512GB DDR4 RAM",
    "2x AMD EPYC 7763 CPUs",
    "10GbE Network Interface",
  ],
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function BookResource({ resource: propResource, onBack, onConfirm }) {
  const resource = propResource || demoResource;

  const [formData, setFormData] = useState({
    date: "", time: "", duration: "2", durationUnit: "hours",
    projectName: "", requester: "", purpose: "",
  });
  const [toast, setToast] = useState(null);
  const [selectOpen, setSelectOpen] = useState(false);

  const set = (k, v) => setFormData(f => ({ ...f, [k]: v }));

  const durationUnits = ["hours", "days", "weeks", "months"];

  const formatDate = (d) => {
    if (!d) return "(select date)";
    const dt = new Date(d + "T00:00:00");
    return dt.toLocaleDateString("en-IE", { day: "numeric", month: "long", year: "numeric" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToast("Resource booking submitted successfully!");
    if (onConfirm) onConfirm(formData);
    setTimeout(() => setToast(null), 4000);
  };

  const grid2 = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 };

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Header */}
      <header style={{
        background: "#fff", borderBottom: "1px solid #e5e7eb",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ maxWidth: 896, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 16, height: 64 }}>
          <button
            onClick={onBack}
            style={{
              display: "flex", alignItems: "center", gap: 6, background: "none",
              border: "1px solid #e5e7eb", borderRadius: 8, padding: "7px 14px",
              fontSize: 13, cursor: "pointer", color: "#374151", fontFamily: "inherit",
            }}
          >
            <ArrowLeftIcon /> Back to Resources
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: "#2563eb", borderRadius: 8, padding: 8, display: "flex", alignItems: "center" }}>
              <ServerIcon size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, color: "#111827" }}>Book Resource</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>Complete your booking details</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ maxWidth: 896, margin: "0 auto", padding: "32px 24px 64px" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Selected Resource */}
          <Card>
            <CardHeader>
              <CardTitle>
                {getIcon(resource.iconType)} Selected Resource
              </CardTitle>
              <CardDescription>Review the resource you're booking</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ background: "#eff6ff", borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 16, color: "#111827", marginBottom: 4 }}>{resource.name}</div>
                <div style={{ fontSize: 13, color: "#4b5563", marginBottom: 12 }}>{resource.description}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Specifications:</div>
                <ul style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", margin: 0, padding: 0, listStyle: "none" }}>
                  {resource.specs.map((spec, i) => (
                    <li key={i} style={{ fontSize: 13, color: "#4b5563", display: "flex", alignItems: "flex-start", gap: 6 }}>
                      <span style={{ marginTop: 1 }}>•</span> {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Booking Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>
                <CalendarIcon /> Booking Schedule
              </CardTitle>
              <CardDescription>Select date, time, and duration for your booking</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* Row 1: Date + Time */}
                <div style={grid2}>
                  <div>
                    <Label htmlFor="date"><CalendarIcon size={14} /> Date</Label>
                    <input
                      id="date" type="date" style={inputStyle}
                      value={formData.date}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={e => set("date", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="time"><ClockIcon size={14} /> Start Time</Label>
                    <input
                      id="time" type="time" style={inputStyle}
                      value={formData.time}
                      onChange={e => set("time", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Duration + Unit */}
                <div style={grid2}>
                  <div>
                    <Label htmlFor="duration"><TimerIcon size={14} /> Duration</Label>
                    <input
                      id="duration" type="number" min="1" style={inputStyle}
                      value={formData.duration}
                      onChange={e => set("duration", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="durationUnit">Duration Unit</Label>
                    {/* Custom select */}
                    <div style={{ position: "relative" }}>
                      <button
                        type="button"
                        onClick={() => setSelectOpen(o => !o)}
                        style={{
                          ...inputStyle, textAlign: "left", cursor: "pointer",
                          display: "flex", justifyContent: "space-between", alignItems: "center",
                        }}
                      >
                        <span style={{ textTransform: "capitalize" }}>{formData.durationUnit}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                          <polyline points="6 9 12 15 18 9"/>
                        </svg>
                      </button>
                      {selectOpen && (
                        <div style={{
                          position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
                          background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8,
                          boxShadow: "0 4px 16px rgba(0,0,0,0.1)", zIndex: 50, overflow: "hidden",
                        }}>
                          {durationUnits.map(u => (
                            <button
                              key={u} type="button"
                              onClick={() => { set("durationUnit", u); setSelectOpen(false); }}
                              style={{
                                width: "100%", padding: "9px 12px", textAlign: "left",
                                background: formData.durationUnit === u ? "#eff6ff" : "#fff",
                                border: "none", cursor: "pointer", fontSize: 14,
                                color: formData.durationUnit === u ? "#2563eb" : "#374151",
                                fontFamily: "inherit", textTransform: "capitalize",
                              }}
                            >
                              {u.charAt(0).toUpperCase() + u.slice(1)}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Booking summary */}
                <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 8, padding: "12px 16px", fontSize: 13, color: "#374151" }}>
                  <strong>Booking Summary:</strong> Starting on{" "}
                  {formatDate(formData.date)} at {formData.time || "(select time)"} for {formData.duration} {formData.durationUnit}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Information */}
          <Card>
            <CardHeader>
              <CardTitle>
                <DatabaseIcon size={18} /> Project Information
              </CardTitle>
              <CardDescription>Provide details about your project</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={grid2}>
                  <div>
                    <Label htmlFor="projectName">Project Name</Label>
                    <input
                      id="projectName" type="text" style={inputStyle}
                      placeholder="e.g., Deep Learning Model Training"
                      value={formData.projectName}
                      onChange={e => set("projectName", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="requester">Requester Name</Label>
                    <input
                      id="requester" type="text" style={inputStyle}
                      placeholder="Your full name"
                      value={formData.requester}
                      onChange={e => set("requester", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="purpose">Purpose & Requirements</Label>
                  <textarea
                    id="purpose"
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical", minHeight: 100 }}
                    placeholder="Describe the purpose of this booking and any special requirements..."
                    value={formData.purpose}
                    onChange={e => set("purpose", e.target.value)}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div style={{ display: "flex", gap: 12 }}>
            <button
              type="button"
              onClick={onBack}
              style={{
                flex: 1, padding: "11px 0", background: "#fff",
                border: "1px solid #d1d5db", borderRadius: 8,
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                color: "#374151", fontFamily: "inherit",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                flex: 1, padding: "11px 0", background: "#2563eb",
                border: "none", borderRadius: 8,
                fontSize: 14, fontWeight: 700, cursor: "pointer",
                color: "#fff", fontFamily: "inherit",
              }}
            >
              Confirm Booking
            </button>
          </div>

        </form>
      </main>
    </div>
  );
}