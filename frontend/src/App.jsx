import { useState, useEffect } from "react";
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { resourcesApi, bookingsApi, usersApi } from "./api";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";

const locales = {
  "en-US": enUS,
};

const GradCapIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
  </svg>
);

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

function AdminCalendarPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const pendingResponse = await bookingsApi.getAll(1, 100, "pending");
      const confirmedResponse = await bookingsApi.getAll(1, 100, "confirmed");
      const cancelledResponse = await bookingsApi.getAll(1, 100, "cancelled");

      const allBookings = [
        ...(pendingResponse?.data || []),
        ...(confirmedResponse?.data || []),
        ...(cancelledResponse?.data || []),
      ];

      setBookings(allBookings);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

 const events = bookings.map((booking) => ({
  id: booking.id,
  title: `${booking.resource_name || `Resource ${booking.resource_id}`} — ${booking.user_name || `User ${booking.user_id}`}`,
  start: new Date(booking.start_date),
  end: new Date(booking.end_date),
  resourceId: booking.resource_id,
  status: booking.status,
  booking,
}));

  const eventStyleGetter = (event) => {
    let backgroundColor = "#6b7280";

    if (event.status === "confirmed") backgroundColor = "#16a34a";
    if (event.status === "pending") backgroundColor = "#f59e0b";
    if (event.status === "cancelled") backgroundColor = "#dc2626";

    return {
      style: {
        backgroundColor,
        borderRadius: "6px",
        border: "none",
        color: "#fff",
        fontSize: "12px",
        padding: "2px 6px",
      },
    };
  };

  return (
    <div style={s.page}>
      <div style={s.pageTitle}>Booking Calendar</div>
      <div style={s.pageSub}>View bookings by date in calendar format</div>

      {error && <div style={s.errorState}>Error: {error}</div>}

      {loading ? (
        <div style={s.loadingState}>Loading calendar...</div>
      ) : (
        <div style={{ ...s.panel, height: 700 }}>
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            defaultView="month"
            views={["month", "week", "day", "agenda"]}
            style={{ height: "100%" }}
            eventPropGetter={eventStyleGetter}
            onSelectEvent={(event) => setSelectedEvent(event)}
          />
        </div>
      )}

      {selectedEvent && (
  <div style={{ ...s.panel, marginTop: 20 }}>
    <div style={s.panelTitle}>Booking Details</div>
    <div style={s.panelSub}>Selected calendar entry</div>

    <div style={s.formGroup}>
      <label style={s.label}>Booking ID</label>
      <div style={s.specVal}>{selectedEvent.booking.id}</div>
    </div>

    <div style={s.formGroup}>
      <label style={s.label}>Resource</label>
      <div style={s.specVal}>
        {selectedEvent.booking.resource_name || `Resource ${selectedEvent.booking.resource_id}`}
      </div>
    </div>

    <div style={s.formGroup}>
      <label style={s.label}>Booked By</label>
      <div style={s.specVal}>
        {selectedEvent.booking.user_name || `User ${selectedEvent.booking.user_id}`}
      </div>
    </div>

    <div style={s.formGroup}>
      <label style={s.label}>Status</label>
      <div style={s.specVal}>{selectedEvent.booking.status}</div>
    </div>

    <div style={s.formGroup}>
      <label style={s.label}>Start</label>
      <div style={s.specVal}>
        {new Date(selectedEvent.booking.start_date).toLocaleString()}
      </div>
    </div>

    <div style={s.formGroup}>
      <label style={s.label}>End</label>
      <div style={s.specVal}>
        {new Date(selectedEvent.booking.end_date).toLocaleString()}
      </div>
    </div>
  </div>
)}
    </div>
  );
}
// ─── Icons (inline SVG) ───────────────────────────────────────────────────────
const ServerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);
const CpuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
    <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
    <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
    <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
    <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
  </svg>
);
const StorageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
  </svg>
);
const NetworkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/>
    <line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="12" x2="5" y2="16"/>
    <line x1="12" y1="12" x2="19" y2="16"/>
  </svg>
);
const LogoutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);
const ApproveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────

// ─── Shared styles ────────────────────────────────────────────────────────────
const s = {
  app: { fontFamily: "'DM Sans', 'Segoe UI', sans-serif", minHeight: "100vh", background: "#f5f6fa", color: "#1a1d23" },
  header: { background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 28px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 },
  logoRow: { display: "flex", alignItems: "center", gap: 10 },
  logoBox: { background: "#2563eb", borderRadius: 8, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" },
  logoText: { fontWeight: 700, fontSize: 15, color: "#1a1d23" },
  logoSub: { fontSize: 11, color: "#6b7280", marginTop: 1 },
  headerRight: { display: "flex", alignItems: "center", gap: 12 },
  userLabel: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#374151" },
  logoutBtn: { display: "flex", alignItems: "center", gap: 6, background: "#fff", border: "1px solid #d1d5db", borderRadius: 7, padding: "5px 12px", fontSize: 13, cursor: "pointer", color: "#374151" },
  tabs: { display: "flex", gap: 4, background: "#f3f4f6", borderRadius: 8, padding: 4, width: "fit-content", margin: "24px 28px 0" },
  tab: (active) => ({ padding: "6px 16px", borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: "pointer", border: "none", background: active ? "#fff" : "transparent", color: active ? "#1a1d23" : "#6b7280", display: "flex", alignItems: "center", gap: 6, boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none", transition: "all 0.15s" }),
  page: { padding: "24px 28px 48px" },
  sectionHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 14 },
  sectionTitle: { fontWeight: 700, fontSize: 16 },
  badge: (color) => ({ background: color + "18", color, borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 600 }),
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 },
  grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 24 },
  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16 },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  cardIcon: (color) => ({ background: color + "15", borderRadius: 8, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", color }),
  statusBadge: (status) => ({
    fontSize: 11, fontWeight: 600, borderRadius: 20, padding: "2px 8px",
    background: status === "available" ? "#dcfce7" : "#f3f4f6",
    color: status === "available" ? "#16a34a" : "#6b7280"
  }),
  cardName: { fontWeight: 600, fontSize: 14, marginBottom: 3 },
  cardDesc: { fontSize: 12, color: "#6b7280", marginBottom: 10 },
  specLabel: { fontSize: 11, color: "#9ca3af", marginBottom: 3 },
  specVal: { fontSize: 12, color: "#374151", marginBottom: 8 },
  availRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  bookBtn: (disabled) => ({ width: "100%", padding: "8px 0", borderRadius: 7, border: "none", fontSize: 13, fontWeight: 600, cursor: disabled ? "default" : "pointer", background: disabled ? "#e5e7eb" : "#1a1d23", color: disabled ? "#9ca3af" : "#fff", transition: "opacity 0.15s" }),
  pageTitle: { fontSize: 22, fontWeight: 700, marginBottom: 4 },
  pageSub: { fontSize: 13, color: "#6b7280", marginBottom: 24 },
  panel: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, marginBottom: 20 },
  panelTitle: { fontWeight: 700, fontSize: 15, marginBottom: 4 },
  panelSub: { fontSize: 12, color: "#6b7280", marginBottom: 16 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b7280", padding: "8px 12px", borderBottom: "1px solid #e5e7eb" },
  td: { padding: "12px 12px", fontSize: 13, borderBottom: "1px solid #f3f4f6", verticalAlign: "middle" },
  gpuTag: { background: "#dbeafe", color: "#1d4ed8", borderRadius: 5, padding: "2px 7px", fontSize: 11, fontWeight: 600, marginRight: 4 },
  cpuTag: { background: "#f3e8ff", color: "#7c3aed", borderRadius: 5, padding: "2px 7px", fontSize: 11, fontWeight: 600 },
  actionBtn: { background: "none", border: "1px solid #e5e7eb", borderRadius: 6, width: 28, height: 28, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginRight: 4 },
  formGrid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 },
  formGroup: { display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 },
  label: { fontSize: 12, fontWeight: 600, color: "#374151" },
  input: { border: "1px solid #d1d5db", borderRadius: 7, padding: "8px 12px", fontSize: 13, outline: "none", color: "#1a1d23", background: "#fff" },
  select: { border: "1px solid #d1d5db", borderRadius: 7, padding: "8px 12px", fontSize: 13, outline: "none", color: "#1a1d23", background: "#fff", appearance: "none" },
  textarea: { border: "1px solid #d1d5db", borderRadius: 7, padding: "8px 12px", fontSize: 13, outline: "none", color: "#1a1d23", background: "#fff", resize: "vertical", minHeight: 80 },
  submitBtn: { width: "100%", padding: "12px 0", background: "#1a1d23", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer", letterSpacing: 0.3 },
  emptyState: { textAlign: "center", padding: "40px 0", color: "#9ca3af", fontSize: 13 },
  loadingState: { textAlign: "center", padding: "40px 0", color: "#6b7280", fontSize: 13 },
  errorState: { background: "#fee2e2", border: "1px solid #fecaca", borderRadius: 8, padding: 16, color: "#991b1b", marginBottom: 16 },
  studentBadge: { display: "inline-block", background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600, marginLeft: 8 },
};

// ─── ResourceCard ─────────────────────────────────────────────────────────────
function ResourceCard({ resource, iconColor = "#2563eb", onBook }) {
  const available = resource.status === "available";
  const IconComp =
    resource.type === "storage"
      ? StorageIcon
      : resource.type === "network"
      ? NetworkIcon
      : resource.type === "cpu"
      ? CpuIcon
      : ServerIcon;

  return (
    <div style={s.card}>
      <div style={s.cardTop}>
        <div style={s.cardIcon(iconColor)}><IconComp /></div>
        <span style={s.statusBadge(resource.status)}>
          {available ? "Available" : "Unavailable"}
        </span>
      </div>

      <div style={s.cardName}>{resource.name}</div>
      <div style={s.cardDesc}>{resource.description}</div>

      <div style={s.specLabel}>Location:</div>
      <div style={s.specVal}>{resource.location || "N/A"}</div>

      <div style={s.specLabel}>Documentation:</div>
      <div style={s.specVal}>
        {resource.documentation ? (
          resource.documentation.startsWith("http") ? (
            <a
              href={resource.documentation}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#2563eb", textDecoration: "none" }}
            >
              View Documentation
            </a>
          ) : (
            resource.documentation
          )
        ) : (
          "No documentation available"
        )}
      </div>

      <div style={s.specLabel}>Capacity:</div>
      <div style={s.specVal}>{resource.capacity || 1}</div>

      <div style={s.availRow}>
        <span style={{ fontSize: 12, color: "#6b7280" }}>Resource ID:</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>
          {resource.id}
        </span>
      </div>

      <button
        style={s.bookBtn(!available)}
        disabled={!available}
        onClick={() => onBook(resource)}
      >
        {available ? "Book Resource" : "Currently Unavailable"}
      </button>
    </div>
  );
}

// ─── BookingModal ─────────────────────────────────────────────────────────────
function BookingModal({ resource, userId, onClose, onSuccess }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
const [availability, setAvailability] = useState(null);
useEffect(() => {
  const fetchAvailability = async () => {
    if (!startDate || !endDate) {
      setAvailability(null);
      return;
    }

    try {
      const data = await bookingsApi.checkAvailability(resource.id, startDate, endDate);
      setAvailability(data);
    } catch (err) {
      console.error("Availability error:", err);
      setAvailability(null);
    }
  };

  fetchAvailability();
}, [startDate, endDate, resource.id]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!startDate || !endDate) {
      setError("Please select both start and end dates");
      return;
    }

    if (new Date(startDate) >= new Date(endDate)) {
      setError("End date must be after start date");
      return;
    }
if (availability && availability.remainingCapacity <= 0) {
    setError("No slots available for the selected dates");
    return;
  }
    try {
      setSubmitting(true);
      setError(null);
      
      await bookingsApi.create({
  resourceId: resource.id,
  startDate,
  endDate
});
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, maxWidth: 400, width: "90%", maxHeight: "90vh", overflow: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Book Resource</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#6b7280" }}>✕</button>
        </div>

        {/* Resource Info */}
        <div style={{ background: "#f3f4f6", borderRadius: 8, padding: 12, marginBottom: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{resource.name}</div>
          <div style={{ fontSize: 12, color: "#6b7280" }}>{resource.description}</div>
          <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 8 }}>Location: {resource.location || "N/A"}</div>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div style={{ background: "#fee2e2", border: "1px solid #fecaca", borderRadius: 6, padding: 12, marginBottom: 16, color: "#991b1b", fontSize: 12 }}>{error}</div>}

          <div style={s.formGroup}>
            <label style={s.label}>Start Date *</label>
            <input
  style={s.input}
  type="datetime-local"
  value={startDate}
  onChange={e => setStartDate(e.target.value)}
  min={new Date().toISOString().slice(0,16)}
  required
/>
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>End Date *</label>
            <input
              style={s.input}
              type="datetime-local"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              required
            />
          </div>
{availability && (
  <div style={{
    background: "#f3f4f6",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 13
  }}>
    <div><strong>Total Capacity:</strong> {availability.totalCapacity}</div>
    <div><strong>Booked:</strong> {availability.bookedCount}</div>
    <div>
      <strong>Remaining:</strong>{" "}
      <span style={{ color: availability.remainingCapacity > 0 ? "#16a34a" : "#dc2626" }}>
        {availability.remainingCapacity}
      </span>
    </div>
  </div>
)}
          <div style={{ display: "flex", gap: 10 }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: "10px 0", border: "1px solid #d1d5db", borderRadius: 7, background: "#fff", cursor: "pointer", fontWeight: 600 }}>Cancel</button>
            <button type="submit" style={{ flex: 1, padding: "10px 0", borderRadius: 7, background: "#1a1d23", color: "#fff", border: "none", cursor: "pointer", fontWeight: 600 }} disabled={submitting}>
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── StudentPage ──────────────────────────────────────────────────────────────
function StudentPage({ user }) {
  const [tab, setTab] = useState("available");
  const [resources, setResources] = useState([]);
  const [userBookings, setUserBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

 const fetchBookings = async () => {
  try {
    if (!user?.id) return;
    const bookingsResponse = await bookingsApi.getUserBookings(user.id, 1, 100);
    setUserBookings(bookingsResponse?.data || []);
  } catch (err) {
    console.error("Error fetching bookings:", err);
  }
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const resourcesData = await resourcesApi.getAll(1, 100);
        setResources(resourcesData || []);
        
        await fetchBookings();
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
const getStatusColor = (status) => {
  switch (status) {
    case "confirmed":
      return "#16a34a";
    case "cancelled":
      return "#dc2626";
    case "pending":
      return "#f59e0b";
    case "completed":
      return "#2563eb";
    default:
      return "#6b7280";
  }
};
  const handleBooking = (resource) => {
    setSelectedResource(resource);
    setShowBookingModal(true);
  };

  const handleBookingSuccess = () => {
    setTab("bookings"); // Switch to bookings tab
    fetchBookings(); // Refresh bookings list
  };

  return (
    <div>
      {showBookingModal && selectedResource && (
        <BookingModal 
          resource={selectedResource}
          userId={user?.id}
          onClose={() => setShowBookingModal(false)}
          onSuccess={handleBookingSuccess}
        />
      )}
      
      <div style={s.tabs}>
        <button style={s.tab(tab === "available")} onClick={() => setTab("available")}>Available Resources</button>
        <button style={s.tab(tab === "bookings")} onClick={() => setTab("bookings")}>My Bookings</button>
      </div>
      <div style={s.page}>
        {error && <div style={s.errorState}>Error: {error}</div>}
        
        {tab === "available" ? (
          loading ? (
            <div style={s.loadingState}>Loading resources...</div>
          ) : resources.length === 0 ? (
            <div style={s.emptyState}>No resources available</div>
          ) : (
            <>
              <div style={s.sectionHeader}>
                <span style={{ color: "#2563eb" }}><ServerIcon /></span>
                <span style={s.sectionTitle}>Available Resources</span>
                <span style={s.badge("#2563eb")}>{resources.length} Resources</span>
              </div>
              <div style={s.grid2}>
                {resources.map(r => (
                  <ResourceCard 
                    key={r.id} 
                    resource={r} 
                    iconColor="#2563eb"
                    onBook={handleBooking}
                  />
                ))}
              </div>
            </>
          )
        ) : (
          loading ? (
            <div style={s.loadingState}>Loading bookings...</div>
          ) : userBookings.length === 0 ? (
            <div style={s.emptyState}>No bookings yet.</div>
          ) : (
            <>
              <div style={s.sectionHeader}>
                <span style={{ color: "#2563eb" }}><BookIcon /></span>
                <span style={s.sectionTitle}>My Bookings</span>
                <span style={s.badge("#2563eb")}>{userBookings.length} Bookings</span>
              </div>
              <div style={s.panel}>
                <table style={s.table}>
                  <thead>
                    <tr>
                      {["Resource", "Start Date", "End Date", "Status"].map(h => (
                        <th key={h} style={s.th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {userBookings.map(booking => (
                      <tr key={booking.id}>
                       <td style={s.td}>{booking.resource_name || booking.resource_id}</td>
                        <td style={s.td}>{new Date(booking.start_date).toLocaleDateString()}</td>
                        <td style={s.td}>{new Date(booking.end_date).toLocaleDateString()}</td>
                        <td style={s.td}>
                          <span style={s.badge(getStatusColor(booking.status))}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )
        )}
      </div>
    </div>
  );
}

function AdminResourcesPage() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingResource, setEditingResource] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    location: "",
    status: "available",
    documentation: "",
  });
  const [saving, setSaving] = useState(false);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: "",
    description: "",
    location: "",
    status: "available",
    documentation: "",
    ownerId: "",
  });
  const [creating, setCreating] = useState(false);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const resourcesData = await resourcesApi.getAll(1, 100);
      setResources(resourcesData || []);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching resources:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const openEdit = (resource) => {
    setEditingResource(resource);
    setForm({
      name: resource.name || "",
      description: resource.description || "",
      location: resource.location || "",
      status: resource.status || "available",
      documentation: resource.documentation || "",
    });
  };

  const closeEdit = () => {
    setEditingResource(null);
    setForm({
      name: "",
      description: "",
      location: "",
      status: "available",
      documentation: "",
    });
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!editingResource) return;

    try {
      setSaving(true);
      await resourcesApi.update(editingResource.id, form);
      await fetchResources();
      closeEdit();
    } catch (err) {
      alert(`Error updating resource: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const setCreateField = (key, value) => {
    setCreateForm((prev) => ({ ...prev, [key]: value }));
  };

  const closeCreate = () => {
    setShowCreateModal(false);
    setCreateForm({
      name: "",
      description: "",
      location: "",
      status: "available",
      documentation: "",
      ownerId: "",
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);

      await resourcesApi.create(
        createForm.name,
        createForm.description,
        createForm.location,
        parseInt(createForm.ownerId, 10),
        createForm.status,
        createForm.documentation
      );

      await fetchResources();
      closeCreate();
    } catch (err) {
      alert(`Error creating resource: ${err.message}`);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={s.pageTitle}>Manage Resources</div>
          <div style={s.pageSub}>
            Edit resource names, descriptions, locations, status, and documentation
          </div>
        </div>
        <button
          style={{ ...s.logoutBtn, background: "#1a1d23", color: "#fff", borderColor: "#1a1d23" }}
          onClick={() => setShowCreateModal(true)}
        >
          Add Resource
        </button>
      </div>

      {error && <div style={s.errorState}>Error: {error}</div>}

      {loading ? (
        <div style={s.loadingState}>Loading resources...</div>
      ) : resources.length === 0 ? (
        <div style={s.emptyState}>No resources found</div>
      ) : (
        <div style={s.panel}>
          <table style={s.table}>
            <thead>
              <tr>
                {["ID", "Name", "Location", "Status", "Documentation", "Actions"].map((h) => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resources.map((resource) => (
                <tr key={resource.id}>
                  <td style={s.td}>{resource.id}</td>
                  <td style={s.td}>{resource.name}</td>
                  <td style={s.td}>{resource.location || "N/A"}</td>
                  <td style={s.td}>
                    <span style={s.badge(resource.status === "available" ? "#16a34a" : "#6b7280")}>
                      {resource.status}
                    </span>
                  </td>
                  <td style={s.td}>
                    {resource.documentation
                      ? resource.documentation.startsWith("http")
                        ? "Link"
                        : resource.documentation.slice(0, 50) + (resource.documentation.length > 50 ? "..." : "")
                      : "None"}
                  </td>
                  <td style={s.td}>
                    <button
                      style={{
                        ...s.logoutBtn,
                        padding: "6px 12px",
                        fontSize: 12,
                      }}
                      onClick={() => openEdit(resource)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editingResource && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div style={{ background: "#fff", borderRadius: 12, padding: 24, width: "90%", maxWidth: 520 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Edit Resource</div>
              <button
                onClick={closeEdit}
                style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#6b7280" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div style={s.formGroup}>
                <label style={s.label}>Name</label>
                <input
                  style={s.input}
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  required
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Description</label>
                <textarea
                  style={s.textarea}
                  value={form.description}
                  onChange={(e) => setField("description", e.target.value)}
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Location</label>
                <input
                  style={s.input}
                  value={form.location}
                  onChange={(e) => setField("location", e.target.value)}
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Status</label>
                <select
                  style={s.select}
                  value={form.status}
                  onChange={(e) => setField("status", e.target.value)}
                >
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                  <option value="retired">Retired</option>
                </select>
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Documentation</label>
                <textarea
                  style={s.textarea}
                  value={form.documentation}
                  onChange={(e) => setField("documentation", e.target.value)}
                  placeholder="Paste a URL or write instructions for how this resource works"
                />
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  onClick={closeEdit}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    border: "1px solid #d1d5db",
                    borderRadius: 7,
                    background: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    borderRadius: 7,
                    background: "#1a1d23",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div style={{ background: "#fff", borderRadius: 12, padding: 24, width: "90%", maxWidth: 520 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Create Resource</div>
              <button
                onClick={closeCreate}
                style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#6b7280" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate}>
              <div style={s.formGroup}>
                <label style={s.label}>Name</label>
                <input
                  style={s.input}
                  value={createForm.name}
                  onChange={(e) => setCreateField("name", e.target.value)}
                  required
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Description</label>
                <textarea
                  style={s.textarea}
                  value={createForm.description}
                  onChange={(e) => setCreateField("description", e.target.value)}
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Location</label>
                <input
                  style={s.input}
                  value={createForm.location}
                  onChange={(e) => setCreateField("location", e.target.value)}
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Status</label>
                <select
                  style={s.select}
                  value={createForm.status}
                  onChange={(e) => setCreateField("status", e.target.value)}
                >
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                  <option value="retired">Retired</option>
                </select>
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Documentation</label>
                <textarea
                  style={s.textarea}
                  value={createForm.documentation}
                  onChange={(e) => setCreateField("documentation", e.target.value)}
                  placeholder="Paste a URL or write instructions"
                />
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Owner ID</label>
                <input
                  style={s.input}
                  type="number"
                  value={createForm.ownerId}
                  onChange={(e) => setCreateField("ownerId", e.target.value)}
                  required
                />
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  onClick={closeCreate}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    border: "1px solid #d1d5db",
                    borderRadius: 7,
                    background: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    borderRadius: 7,
                    background: "#1a1d23",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {creating ? "Creating..." : "Create Resource"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ApprovalPage ─────────────────────────────────────────────────────────────
function ApprovalPage() {
  const [pending, setPending] = useState([]);
  const [processed, setProcessed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
  try {
    setLoading(true);

    const pendingResponse = await bookingsApi.getAll(1, 100, "pending");
    const confirmedResponse = await bookingsApi.getAll(1, 100, "confirmed");
    const cancelledResponse = await bookingsApi.getAll(1, 100, "cancelled");

    setPending(pendingResponse?.data || []);

    const processedBookings = [
      ...(confirmedResponse?.data || []).map(item => ({ ...item, action: "approved" })),
      ...(cancelledResponse?.data || []).map(item => ({ ...item, action: "rejected" })),
    ];

    setProcessed(processedBookings);
    setError(null);
  } catch (err) {
    setError(err.message);
    console.error("Error fetching bookings:", err);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchBookings();
}, []);

 const handleApprove = async (id) => {
  try {
    await bookingsApi.updateStatus(id, "confirmed");
    await fetchBookings();
  } catch (err) {
    alert(`Error approving booking: ${err.message}`);
  }
};

 const handleReject = async (id) => {
  try {
    await bookingsApi.updateStatus(id, "cancelled");
    await fetchBookings();
  } catch (err) {
    alert(`Error rejecting booking: ${err.message}`);
  }
};
  return (
    <div style={s.page}>
      <div style={s.pageTitle}>Resource Booking Approvals</div>
      <div style={s.pageSub}>Review and approve resource booking requests</div>

      {error && <div style={s.errorState}>Error: {error}</div>}

      <div style={s.panel}>
        <div style={s.panelTitle}>Pending Approvals ({pending.length})</div>
        <div style={s.panelSub}>Resource booking requests awaiting approval</div>
        {loading ? (
          <div style={s.loadingState}>Loading pending bookings...</div>
        ) : pending.length === 0 ? (
          <div style={s.emptyState}>No pending approvals</div>
        ) : (
          <table style={s.table}>
            <thead>
              <tr>
                {["ID", "Resource", "Start Date", "End Date", "Status", "Actions"].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pending.map(row => (
                <tr key={row.id}>
                  <td style={s.td}>{row.id}</td>
                  <td style={s.td}>{row.resource_name || row.resource_id}</td>
                   <td style={s.td}>{row.user_name || row.user_id}</td>
                  <td style={s.td}>{new Date(row.start_date).toLocaleDateString()}</td>
                  <td style={s.td}>{new Date(row.end_date).toLocaleDateString()}</td>
                  <td style={s.td}>
                    <span style={s.badge("#f59e0b")}>Pending</span>
                  </td>
                  <td style={s.td}>
                    <button style={s.actionBtn} title="View"><EyeIcon /></button>
                    <button 
                      style={s.actionBtn} 
                      title="Approve" 
                      onClick={() => handleApprove(row.id)}
                    >
                      <CheckIcon />
                    </button>
                    <button 
                      style={s.actionBtn} 
                      title="Reject" 
                      onClick={() => handleReject(row.id)}
                    >
                      <XIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={s.panel}>
        <div style={s.panelTitle}>Processed Bookings</div>
        <div style={s.panelSub}>Previously approved or rejected requests</div>
        {processed.length === 0 ? (
          <div style={s.emptyState}>No processed bookings</div>
        ) : (
          <table style={s.table}>
            <thead>
              <tr>
                {["ID", "Resource", "Booked By", "Start Date", "End Date", "Status"].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {processed.map(row => (
                <tr key={row.id}>
                  <td style={s.td}>{row.id}</td>
                  <td style={s.td}>{row.resource_name || row.resource_id}</td>
                  <td style={s.td}>{row.user_name || row.user_id}</td>
                  <td style={s.td}>{new Date(row.start_date).toLocaleDateString()}</td>
                  <td style={s.td}>{new Date(row.end_date).toLocaleDateString()}</td>
                  <td style={s.td}>
                    <span style={s.badge(row.action === "approved" ? "#16a34a" : "#dc2626")}>
                      {row.action === "approved" ? "Approved" : "Rejected"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ─── BookingForm ──────────────────────────────────────────────────────────────
function BookingForm() {
  const [form, setForm] = useState({
    resourceId: "", userId: "1",
    startDate: "", endDate: "",
    notes: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.resourceId || !form.startDate || !form.endDate) {
      setSubmitError("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      setSubmitError(null);
      
      await bookingsApi.create({
  resourceId: parseInt(form.resourceId),
  startDate: form.startDate,
  endDate: form.endDate,
  notes: form.notes
});

      setSubmitSuccess(true);
      setForm({ resourceId: "", userId: "1", startDate: "", endDate: "", notes: "" });
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.pageTitle}>Book Server Resources</div>
      <div style={s.pageSub}>Request computing resources for your research projects</div>

      {submitSuccess && (
        <div style={{ background: "#dcfce7", border: "1px solid #bbf7d0", borderRadius: 8, padding: 16, marginBottom: 16, color: "#166534" }}>
          ✓ Booking submitted successfully! The request is pending approval.
        </div>
      )}

      {submitError && <div style={s.errorState}>{submitError}</div>}

      <form onSubmit={handleSubmit}>
        {/* Resource Selection */}
        <div style={s.panel}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <ServerIcon /><div style={s.panelTitle}>Resource Selection</div>
          </div>
          <div style={s.panelSub}>Select the resource you want to book</div>
          <div style={s.formGroup}>
            <label style={s.label}>Resource ID *</label>
            <input 
              style={s.input} 
              type="number"
              value={form.resourceId} 
              onChange={e => set("resourceId", e.target.value)}
              required
            />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>User ID *</label>
            <input 
              style={s.input} 
              type="number"
              value={form.userId} 
              onChange={e => set("userId", e.target.value)}
            />
          </div>
        </div>

        {/* Booking Period */}
        <div style={s.panel}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <ApproveIcon /><div style={s.panelTitle}>Booking Period</div>
          </div>
          <div style={s.panelSub}>Specify the duration of resource usage</div>
          <div style={s.formGrid2}>
            <div style={s.formGroup}>
              <label style={s.label}>Start Date *</label>
              <input 
                style={s.input} 
                type="date" 
                value={form.startDate} 
                onChange={e => set("startDate", e.target.value)}
                required
              />
            </div>
            <div style={s.formGroup}>
              <label style={s.label}>End Date *</label>
              <input 
                style={s.input} 
                type="date" 
                value={form.endDate} 
                onChange={e => set("endDate", e.target.value)}
                required
              />
            </div>
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Notes</label>
            <textarea 
              style={s.textarea} 
              placeholder="Any special requirements or notes about this booking..."
              value={form.notes} 
              onChange={e => set("notes", e.target.value)}
            />
          </div>
        </div>

        <button type="submit" style={s.submitBtn} disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Resource Booking"}
        </button>
      </form>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App({ onLogout, user }) {
  const [view, setView] = useState("student"); // student | admin-approve | admin-book
const userRoles = Array.isArray(user?.roles)
  ? user.roles.map(role => String(role).toLowerCase())
  : [];

const userIsAdmin = userRoles.includes("admin");
  console.log('App component loaded. User:', user, 'Is Admin:', userIsAdmin); // Debug log
  const isAdmin =
  userIsAdmin &&
  (view === "admin-approve" || view === "admin-book" || view === "admin-calendar");
  const [adminTab, setAdminTab] = useState("book");

  // Force view back to student if user is not admin
  const handleViewChange = (newView) => {
    if (newView !== "student" && !userIsAdmin) {
      return; // Prevent non-admin users from switching to admin views
    }
    setView(newView);
  };

  // Send admins to admin resources on login
useEffect(() => {
  if (userIsAdmin && view === "student") {
    setView("admin-book");
    setAdminTab("book");
  }
}, [userIsAdmin, view]);

  // Reset view to student if user loses admin status
  useEffect(() => {
  if (
    !userIsAdmin &&
    (
      view === "admin-approve" ||
      view === "admin-book" ||
      view === "admin-calendar"
    )
  ) {
    setView("student");
  }
}, [userIsAdmin, view]);

const getAccessLabel = (roles) => {
  if (!roles) return 'User Access';
  if (roles.includes('admin')) return 'Admin Access';
  if (roles.includes('researcher')) return 'Researcher Access';
  if (roles.includes('postgrad')) return 'Postgraduate Access';
  if (roles.includes('undergrad')) return 'Student Access';
  return 'User Access';
};

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      usersApi.logout();
      alert("Logged out successfully!");
    }
  };

  return (
    <div style={s.app}>
      {/* Header */}
      <header style={s.header}>
        <div style={s.logoRow}>
         <div style={s.logoBox}>
  <GradCapIcon />
</div>
          <div>
            <div style={s.logoText}>UL Server Booking System {isAdmin ? "Admin Portal" : "Booking"}</div>
            <div style={s.logoSub}>{isAdmin ? "High Performance Computing Management" : "Book computing resources for your research"}</div>
          </div>
        </div>
        <div style={s.headerRight}>
          {/* View switcher - hidden for production, students cannot toggle to admin */}
          {/* 
          <div style={{ display: "flex", gap: 6 }}>
            <button style={{ ...s.logoutBtn, background: view === "student" ? "#dbeafe" : "#fff", borderColor: view === "student" ? "#93c5fd" : "#d1d5db", color: view === "student" ? "#1d4ed8" : "#374151" }} onClick={() => setView("student")}>Student</button>
            <button style={{ ...s.logoutBtn, background: isAdmin ? "#dbeafe" : "#fff", borderColor: isAdmin ? "#93c5fd" : "#d1d5db", color: isAdmin ? "#1d4ed8" : "#374151" }} onClick={() => { setView("admin-book"); setAdminTab("book"); }}>Admin</button>
          </div>
          */}
          
          <div style={s.userLabel}>
  <UserIcon />
  {getAccessLabel(user.roles)}
  <span style={s.studentBadge}>
    ● {getAccessLabel(user.roles)}
  </span>
</div>
          <button style={s.logoutBtn} onClick={handleLogout}><LogoutIcon /> Logout</button>
        </div>
      </header>

   {/* Admin tabs */}
{userIsAdmin && (
  <div style={s.tabs}>
    <button
      style={s.tab(adminTab === "book")}
      onClick={() => {
        setAdminTab("book");
        handleViewChange("admin-book");
      }}
    >
      <BookIcon /> Edit Resources
    </button>

    <button
      style={s.tab(adminTab === "approve")}
      onClick={() => {
        setAdminTab("approve");
        handleViewChange("admin-approve");
      }}
    >
      <ApproveIcon /> Approve Bookings
    </button>

    <button
      style={s.tab(adminTab === "calendar")}
      onClick={() => {
        setAdminTab("calendar");
        handleViewChange("admin-calendar");
      }}
    >
      <BookIcon /> Booking Calendar
    </button>
  </div>
)}
      {/* Page content */}
     {view === "student" && <StudentPage user={user} />}
{userIsAdmin && view === "admin-book" && <AdminResourcesPage />}
{userIsAdmin && view === "admin-approve" && <ApprovalPage />}
{userIsAdmin && view === "admin-calendar" && <AdminCalendarPage />}
    </div>
  );
}
