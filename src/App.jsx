import { useState, useEffect } from "react";

// ─── Palette & helpers ────────────────────────────────────────────────────────
const BLUE = "#3f51b5";
const LIGHT_BLUE = "#5c6bc0";
const RED = "#e53935";
const GREEN = "#43a047";
const BG = "#f5f5f5";

const btn = (extra = "") =>
  `px-4 py-2 rounded font-semibold text-sm cursor-pointer transition-all ${extra}`;

// ─── Fake initial data ────────────────────────────────────────────────────────
const INITIAL_SCHEDULES = [
  { id: 1, trainNo: "SK", trainName: "Udarata Menike", trainType: "Express", arrivalTime: "19:52", departureTime: "21", endTime: "22:59", destination: "Matara", destinationTime: "06:30", frequency: "Weekdays only", availableClasses: "1st" },
];
const INITIAL_DELAYS = [
  { id: 1, trainNo: "PAK12", trainName: "Jinnah Express", trainType: "Express", destination: "Islamabad", departureTime: "00:09", delay: "01:09", date: "2024-10-16", reason: "Some problem", notes: "Thank you for your compromise", addedOn: "Wed Oct 16 2024 12:41:16 AM", archived: false },
];
const INITIAL_CANCELLATIONS = [
  { id: 1, trainNo: 1, trainName: "Rahayu Kanan", trainType: "Intercity", startStation: "Badulla", startTime: "70.80", endStation: "Mannar", date: "2023-02-21", reason: "Just", notes: "why ask", addedOn: "Tue Feb 18 2020 6:23:16 PM", archived: false },
];
const INITIAL_TICKETS = [
  { id: 1, refNo: "1C2F4D6b-5885-47e6-b1b3-5c71904b647", train: "Samanta Devi", class: "1st class Sleeper", time: "11:11", date: "", seat: "xls", firstName: "darods", lastName: "Done", payment: "Done", moreDetails: "CLICK HERE" },
];
const STATIONS = {
  "MAIN LINE": ["MARADANA","DEMATAGODA","KELANIYA","WANAWASALA","HUNUPITIYA","CEDRAMILLA","HORAPI","RAGAMA","BATUWATHTHA","NALAMANKORSSA","GIRIULLA"],
  "COASTAL LINE": [],
  "PUTTALAMLINE": [],
  "KELAM VALLEY": [],
};

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ page, setPage, onLogout }) {
  const links = [
    { id: "dashboard", label: "Dashboard" },
    { id: "stations", label: "Railway Stations" },
    { id: "schedule", label: "Train Schedule" },
    { id: "delays", label: "Train Delays" },
    { id: "cancellations", label: "Train Cancellations" },
    { id: "tickets", label: "Ticket Reservations" },
  ];
  return (
    <div style={{ width: 200, minHeight: "100vh", background: "#fff", borderRight: "1px solid #ddd", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "16px 12px", borderBottom: "1px solid #eee" }}>
        <div style={{ width: 48, height: 48, borderRadius: "50%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "bold", margin: "0 auto 6px" }}>Sk</div>
        <div style={{ textAlign: "center", fontSize: 13, fontWeight: 600 }}>Shifa kheratkar</div>
        <div style={{ textAlign: "center", fontSize: 11, color: "#888" }}>Shifa@railway.gov.lk</div>
      </div>
      <nav style={{ flex: 1, padding: "8px 0" }}>
        {links.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)}
            style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 16px", border: "none", background: page === l.id ? "#e8eaf6" : "transparent", color: page === l.id ? BLUE : "#444", fontWeight: page === l.id ? 600 : 400, cursor: "pointer", fontSize: 13 }}>
            {l.label}
          </button>
        ))}
      </nav>
      <button onClick={onLogout} style={{ margin: 12, padding: "8px 12px", border: "none", background: "transparent", color: "#888", cursor: "pointer", textAlign: "left", fontSize: 13 }}>↪ Log Out</button>
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <div style={{ background: BLUE, color: "#fff", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 40, height: 40, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", color: BLUE, fontSize: 11 }}>SLR</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>SRI LANKA RAILWAYS</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>ශ්‍රී ලංකා දුම්රිය</div>
        </div>
      </div>
      <div style={{ fontSize: 13 }}>{time.toDateString()} &nbsp; {time.toLocaleTimeString()}</div>
    </div>
  );
}

// ─── Login ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Must be a valid email";
    if (!password) e.password = "Password is required";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    setSubmitting(false);
    onLogin();
  };

  return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 380, background: "#fff", borderRadius: 8, boxShadow: "0 2px 16px rgba(0,0,0,0.12)", padding: "32px 36px" }}>
        <h1 style={{ textAlign: "center", color: BLUE, fontSize: 26, fontWeight: 700, margin: "0 0 4px" }}>Sri Lanka Railways</h1>
        <h3 style={{ textAlign: "center", color: "#555", fontWeight: 400, margin: "0 0 24px" }}>Sign In</h3>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: "#555", display: "block", marginBottom: 4 }}>Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            style={{ width: "100%", padding: "10px 12px", border: `1px solid ${errors.email ? RED : "#ccc"}`, borderRadius: 4, fontSize: 14, boxSizing: "border-box" }} />
          {errors.email && <div style={{ color: RED, fontSize: 12, marginTop: 4 }}>{errors.email}</div>}
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, color: "#555", display: "block", marginBottom: 4 }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: "100%", padding: "10px 12px", border: `1px solid ${errors.password ? RED : "#ccc"}`, borderRadius: 4, fontSize: 14, boxSizing: "border-box" }} />
          {errors.password && <div style={{ color: RED, fontSize: 12, marginTop: 4 }}>{errors.password}</div>}
        </div>
        <button onClick={handleSubmit} disabled={submitting}
          style={{ width: "100%", padding: "12px", background: submitting ? "#9fa8da" : BLUE, color: "#fff", border: "none", borderRadius: 4, fontSize: 15, fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer" }}>
          {submitting ? "Signing in..." : "SIGN IN NOW"}
        </button>
      </div>
    </div>
  );
}

// ─── Dashboard Carousel ───────────────────────────────────────────────────────
function Carousel() {
  const slides = [
    { bg: "linear-gradient(135deg,#1a237e,#42a5f5)", label: "RAILWAY", icon: "🚂" },
    { bg: "linear-gradient(135deg,#1b5e20,#66bb6a)", label: "TRAIN", icon: "🛤️" },
    { bg: "linear-gradient(135deg,#b71c1c,#ef9a9a)", label: "TICKET", icon: "🎫" },
  ];
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(p => (p + 1) % slides.length), 3000); return () => clearInterval(t); }, []);
  return (
    <div style={{ borderRadius: 8, overflow: "hidden", height: 220, background: slides[i].bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, transition: "background 0.5s" }}>
      {slides[i].icon}
    </div>
  );
}

function Dashboard({ setPage }) {
  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 36, fontWeight: 700, textAlign: "center", color: "#222", marginBottom: 16 }}>Welcome to Sri Lanka Railways</h2>
      <Carousel />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 24 }}>
        {[
          { label: "Train Delays", page: "delays", icon: "⏱️", color: "#ff7043" },
          { label: "Train Cancellations", page: "cancellations", icon: "❌", color: "#e53935" },
          { label: "Ticket Reservation", page: "tickets", icon: "🎫", color: BLUE },
        ].map(c => (
          <button key={c.page} onClick={() => setPage(c.page)}
            style={{ background: "#fff", border: `2px solid ${c.color}`, borderRadius: 8, padding: 24, cursor: "pointer", textAlign: "center", transition: "transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
            <div style={{ fontSize: 36 }}>{c.icon}</div>
            <div style={{ fontWeight: 600, color: c.color, marginTop: 8 }}>{c.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Railway Stations ─────────────────────────────────────────────────────────
function RailwayStations() {
  const lines = Object.keys(STATIONS);
  const [activeLine, setActiveLine] = useState(lines[0]);
  const [activeDir, setActiveDir] = useState("UP SIDE");
  const [schedules, setSchedules] = useState([
    { id: 1, departureTime: "90:40", destination: "Kandy", trainType: "Slow", frequency: "Daily", deleted: false },
    { id: 2, departureTime: "33:30", destination: "Veyangoda", trainType: "", frequency: "", deleted: false },
    { id: 3, departureTime: "64:80", destination: "FolgaMonts", trainType: "", frequency: "", deleted: false },
    { id: 4, departureTime: "55:80", destination: "Kotukbkala", trainType: "", frequency: "", deleted: false },
    { id: 5, departureTime: "55:99", destination: "Ambepusse", trainType: "", frequency: "", deleted: false },
  ]);
  const [showAddUp, setShowAddUp] = useState(false);
  const [showAddDown, setShowAddDown] = useState(false);
  const [form, setForm] = useState({ departureTime: "", destination: "", trainType: "", frequency: "" });

  const addSchedule = (dir) => {
    if (!form.departureTime || !form.destination) return;
    setSchedules(p => [...p, { id: Date.now(), ...form, deleted: false }]);
    setForm({ departureTime: "", destination: "", trainType: "", frequency: "" });
    setShowAddUp(false); setShowAddDown(false);
  };
  const del = id => setSchedules(p => p.filter(s => s.id !== id));

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Railway Stations</h2>
      <div style={{ display: "flex", gap: 0 }}>
        {/* Left: Lines */}
        <div style={{ width: 160, background: "#fff", border: "1px solid #ddd", borderRadius: "8px 0 0 8px", overflow: "hidden" }}>
          {lines.map(l => (
            <button key={l} onClick={() => setActiveLine(l)}
              style={{ display: "block", width: "100%", padding: "12px 16px", border: "none", background: activeLine === l ? "#e8eaf6" : "transparent", textAlign: "left", cursor: "pointer", fontSize: 13, fontWeight: activeLine === l ? 600 : 400, color: activeLine === l ? BLUE : "#444", borderBottom: "1px solid #eee" }}>
              {l}
            </button>
          ))}
        </div>
        {/* Right: Stations + schedule */}
        <div style={{ flex: 1, background: "#fff", border: "1px solid #ddd", borderLeft: "none", borderRadius: "0 8px 8px 0", padding: 16 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button onClick={() => setShowAddUp(v => !v)} style={{ background: GREEN, color: "#fff", border: "none", borderRadius: 4, padding: "8px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>+ ADD NEW ▲</button>
            <button onClick={() => setShowAddDown(v => !v)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 4, padding: "8px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>+ ADD NEW ▼</button>
          </div>
          {(showAddUp || showAddDown) && (
            <div style={{ background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 6, padding: 12, marginBottom: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["departureTime", "destination", "trainType", "frequency"].map(f => (
                <input key={f} placeholder={f} value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                  style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13 }} />
              ))}
              <button onClick={() => addSchedule(showAddUp ? "UP" : "DOWN")} style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 4, padding: "6px 14px", cursor: "pointer" }}>Add</button>
            </div>
          )}
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            {["UP SIDE", "DOWN SIDE"].map(d => (
              <button key={d} onClick={() => setActiveDir(d)}
                style={{ padding: "6px 16px", border: "none", borderRadius: 4, cursor: "pointer", background: activeDir === d ? BLUE : "#eee", color: activeDir === d ? "#fff" : "#444", fontWeight: 600, fontSize: 13 }}>
                {d}
              </button>
            ))}
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f5f5f5" }}>
                {["Departure Time", "Destination", "Train Type", "Frequency", "Delete"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left", borderBottom: "1px solid #ddd", fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedules.map(s => (
                <tr key={s.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "8px 12px" }}>{s.departureTime}</td>
                  <td style={{ padding: "8px 12px" }}>{s.destination}</td>
                  <td style={{ padding: "8px 12px" }}>{s.trainType}</td>
                  <td style={{ padding: "8px 12px" }}>{s.frequency}</td>
                  <td style={{ padding: "8px 12px" }}>
                    <button onClick={() => del(s.id)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 3, padding: "3px 8px", cursor: "pointer" }}>🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Train Schedule ───────────────────────────────────────────────────────────
function TrainSchedule() {
  const [schedules, setSchedules] = useState(INITIAL_SCHEDULES);
  const [showForm, setShowForm] = useState(false);
  const blank = { trainNo: "", trainName: "", trainType: "", arrivalTime: "", departureTime: "", endTime: "", destination: "", destinationTime: "", frequency: "", availableClasses: "" };
  const [form, setForm] = useState(blank);

  const add = () => {
    setSchedules(p => [...p, { id: Date.now(), ...form }]);
    setForm(blank); setShowForm(false);
  };
  const del = id => setSchedules(p => p.filter(s => s.id !== id));

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Train Schedule</h2>
      <hr style={{ marginBottom: 16 }} />
      <button onClick={() => setShowForm(v => !v)} style={{ background: GREEN, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer", fontWeight: 600, marginBottom: 16 }}>+ ADD NEW SCHEDULE</button>
      {showForm && (
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 6, padding: 16, marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Object.keys(blank).map(f => (
            <div key={f}>
              <label style={{ fontSize: 11, color: "#666", display: "block" }}>{f}</label>
              <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13 }} />
            </div>
          ))}
          <button onClick={add} style={{ alignSelf: "flex-end", background: BLUE, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer" }}>Save</button>
        </div>
      )}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, background: "#fff" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              {["Train No", "Train Name", "Train Type", "Arrival Time", "Departure Time", "End Time", "Destination", "Destination Time", "Frequency", "Available Classes", "Delete"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "1px solid #ddd", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {schedules.map(s => (
              <tr key={s.id} style={{ borderBottom: "1px solid #eee" }}>
                {["trainNo", "trainName", "trainType", "arrivalTime", "departureTime", "endTime", "destination", "destinationTime", "frequency", "availableClasses"].map(f => (
                  <td key={f} style={{ padding: "8px 10px" }}>{s[f]}</td>
                ))}
                <td style={{ padding: "8px 10px" }}>
                  <button onClick={() => del(s.id)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 3, padding: "3px 8px", cursor: "pointer" }}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Train Delays ─────────────────────────────────────────────────────────────
function TrainDelays() {
  const [tab, setTab] = useState("UPCOMING");
  const [delays, setDelays] = useState(INITIAL_DELAYS);
  const [showForm, setShowForm] = useState(false);
  const blank = { trainNo: "", trainName: "", trainType: "", destination: "", departureTime: "", delay: "", date: "", reason: "", notes: "" };
  const [form, setForm] = useState(blank);

  const add = () => {
    setDelays(p => [...p, { id: Date.now(), ...form, archived: false, addedOn: new Date().toLocaleString() }]);
    setForm(blank); setShowForm(false);
  };
  const del = id => setDelays(p => p.filter(d => d.id !== id));
  const filtered = delays.filter(d => tab === "UPCOMING" ? !d.archived : d.archived);

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Train Delays</h2>
      <hr style={{ marginBottom: 16 }} />
      <button onClick={() => setShowForm(v => !v)} style={{ background: "#ff7043", color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer", fontWeight: 600, marginBottom: 16 }}>+ ADD NEW DELAY</button>
      {showForm && (
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 6, padding: 16, marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Object.keys(blank).map(f => (
            <div key={f}>
              <label style={{ fontSize: 11, color: "#666", display: "block" }}>{f}</label>
              <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13 }} />
            </div>
          ))}
          <button onClick={add} style={{ alignSelf: "flex-end", background: BLUE, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer" }}>Save</button>
        </div>
      )}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["UPCOMING", "ARCHIVED"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "6px 18px", border: "none", borderRadius: 4, cursor: "pointer", background: tab === t ? BLUE : "#eee", color: tab === t ? "#fff" : "#444", fontWeight: 600 }}>{t}</button>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, background: "#fff" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              {["Train No", "Train Name", "Train Type", "Destination", "Departure Time", "Delay", "Date", "Reason", "Notes", "Added On", "Delete"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "1px solid #ddd", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => (
              <tr key={d.id} style={{ borderBottom: "1px solid #eee" }}>
                {["trainNo", "trainName", "trainType", "destination", "departureTime", "delay", "date", "reason", "notes", "addedOn"].map(f => (
                  <td key={f} style={{ padding: "8px 10px" }}>{d[f]}</td>
                ))}
                <td style={{ padding: "8px 10px" }}>
                  <button onClick={() => del(d.id)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 3, padding: "3px 8px", cursor: "pointer" }}>🗑</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={11} style={{ textAlign: "center", padding: 24, color: "#aaa" }}>No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Train Cancellations ──────────────────────────────────────────────────────
function TrainCancellations() {
  const [tab, setTab] = useState("UPCOMING");
  const [items, setItems] = useState(INITIAL_CANCELLATIONS);
  const [showForm, setShowForm] = useState(false);
  const blank = { trainNo: "", trainName: "", trainType: "", startStation: "", startTime: "", endStation: "", date: "", reason: "", notes: "" };
  const [form, setForm] = useState(blank);

  const add = () => {
    setItems(p => [...p, { id: Date.now(), ...form, archived: false, addedOn: new Date().toLocaleString() }]);
    setForm(blank); setShowForm(false);
  };
  const del = id => setItems(p => p.filter(i => i.id !== id));
  const filtered = items.filter(i => tab === "UPCOMING" ? !i.archived : i.archived);

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Train Cancellations</h2>
      <hr style={{ marginBottom: 16 }} />
      <button onClick={() => setShowForm(v => !v)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer", fontWeight: 600, marginBottom: 16 }}>+ ADD NEW CANCELLATION</button>
      {showForm && (
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 6, padding: 16, marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Object.keys(blank).map(f => (
            <div key={f}>
              <label style={{ fontSize: 11, color: "#666", display: "block" }}>{f}</label>
              <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13 }} />
            </div>
          ))}
          <button onClick={add} style={{ alignSelf: "flex-end", background: BLUE, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer" }}>Save</button>
        </div>
      )}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["UPCOMING", "ARCHIVED"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "6px 18px", border: "none", borderRadius: 4, cursor: "pointer", background: tab === t ? BLUE : "#eee", color: tab === t ? "#fff" : "#444", fontWeight: 600 }}>{t}</button>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, background: "#fff" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              {["Train No", "Train Name", "Train Type", "Start Station", "Start Time", "End Station", "Date", "Reason", "Notes", "Added On", "Delete"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "1px solid #ddd", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} style={{ borderBottom: "1px solid #eee" }}>
                {["trainNo", "trainName", "trainType", "startStation", "startTime", "endStation", "date", "reason", "notes", "addedOn"].map(f => (
                  <td key={f} style={{ padding: "8px 10px" }}>{r[f]}</td>
                ))}
                <td style={{ padding: "8px 10px" }}>
                  <button onClick={() => del(r.id)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 3, padding: "3px 8px", cursor: "pointer" }}>🗑</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={11} style={{ textAlign: "center", padding: 24, color: "#aaa" }}>No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Ticket Reservations ──────────────────────────────────────────────────────
function TicketReservations() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [showForm, setShowForm] = useState(false);
  const blank = { train: "", class: "", time: "", date: "", seat: "", firstName: "", lastName: "", payment: "Pending" };
  const [form, setForm] = useState(blank);

  const add = () => {
    setTickets(p => [...p, { id: Date.now(), refNo: crypto.randomUUID?.() || Math.random().toString(36).slice(2), ...form, moreDetails: "CLICK HERE" }]);
    setForm(blank); setShowForm(false);
  };
  const del = id => setTickets(p => p.filter(t => t.id !== id));

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Ticket Reservations</h2>
      <hr style={{ marginBottom: 16 }} />
      <button onClick={() => setShowForm(v => !v)} style={{ background: GREEN, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer", fontWeight: 600, marginBottom: 16 }}>+ ADD NEW RESERVATION</button>
      {showForm && (
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 6, padding: 16, marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Object.keys(blank).map(f => (
            <div key={f}>
              <label style={{ fontSize: 11, color: "#666", display: "block" }}>{f}</label>
              <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13 }} />
            </div>
          ))}
          <button onClick={add} style={{ alignSelf: "flex-end", background: BLUE, color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer" }}>Save</button>
        </div>
      )}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, background: "#fff" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              {["Reference No", "Train", "Class", "Time", "Date", "Seat", "First Name", "Last Name", "Payment", "More Details", "Delete"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "1px solid #ddd", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id} style={{ borderBottom: "1px solid #eee" }}>
                {["refNo", "train", "class", "time", "date", "seat", "firstName", "lastName", "payment", "moreDetails"].map(f => (
                  <td key={f} style={{ padding: "8px 10px", maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t[f]}</td>
                ))}
                <td style={{ padding: "8px 10px" }}>
                  <button onClick={() => del(t.id)} style={{ background: RED, color: "#fff", border: "none", borderRadius: 3, padding: "3px 8px", cursor: "pointer" }}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  const pages = {
    dashboard: <Dashboard setPage={setPage} />,
    stations: <RailwayStations />,
    schedule: <TrainSchedule />,
    delays: <TrainDelays />,
    cancellations: <TrainCancellations />,
    tickets: <TicketReservations />,
  };

  return (
    <div style={{ fontFamily: "'Segoe UI',Roboto,Arial,sans-serif", background: BG, minHeight: "100vh" }}>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidebar page={page} setPage={setPage} onLogout={() => setLoggedIn(false)} />
        <main style={{ flex: 1, minHeight: "calc(100vh - 60px)" }}>
          {pages[page]}
        </main>
      </div>
    </div>
  );
}
