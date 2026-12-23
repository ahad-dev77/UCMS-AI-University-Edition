
import { useEffect, useState } from "react";
import {
  Users, UserPlus, Tags, Plus, ChartNoAxesCombined,
  ClipboardList, CheckCircle2, Clock3, AlertCircle,
  ShieldCheck, Building2, Power, Activity, UserRound,
  Sparkles, TrendingUp
} from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { Empty, Loading, Field } from "../components/UI";

const adminStyles = `
.admin-premium {
  --a-bg: #080d1b;
  --a-card: rgba(19, 29, 52, .72);
  --a-border: rgba(148, 163, 184, .15);
  --a-text: #edf3ff;
  --a-muted: #94a3b8;
  color: var(--a-text);
  width: 100%;
}
.admin-premium * { box-sizing: border-box; }
.admin-premium .a-heading {
  display:flex; justify-content:space-between; align-items:center;
  gap:16px; flex-wrap:wrap; margin-bottom:24px;
}
.admin-premium .a-heading h2 {
  font-size:25px; font-weight:800; letter-spacing:-.7px;
  margin:0 0 7px; color:#f1f5ff;
}
.admin-premium .a-heading p {
  color:var(--a-muted); margin:0; font-size:13px;
}
.admin-premium .a-eyebrow {
  color:#8b9cff; font-size:11px; font-weight:800;
  letter-spacing:1.8px; text-transform:uppercase;
  display:flex; align-items:center; gap:7px; margin-bottom:9px;
}
.admin-premium .a-btn {
  display:inline-flex; align-items:center; justify-content:center;
  gap:9px; border:1px solid rgba(129,140,248,.35);
  border-radius:12px; padding:11px 17px; cursor:pointer;
  color:white; font-weight:700; font-size:13px;
  background:linear-gradient(120deg,#6258df,#397ce9);
  box-shadow:0 8px 25px rgba(79,70,229,.2);
  transition:.25s ease;
}
.admin-premium .a-btn:hover {
  transform:translateY(-2px);
  box-shadow:0 12px 30px rgba(79,70,229,.35);
}
.admin-premium .a-btn:disabled { opacity:.55; cursor:not-allowed; }
.admin-premium .a-btn.secondary {
  background:rgba(255,255,255,.045);
  border-color:var(--a-border); box-shadow:none; color:#cbd5e1;
}
.admin-premium .a-panel {
  background:linear-gradient(145deg,rgba(24,36,65,.88),rgba(13,22,42,.88));
  border:1px solid var(--a-border); border-radius:19px;
  padding:23px; box-shadow:0 15px 40px rgba(0,0,0,.17);
  backdrop-filter:blur(16px); min-width:0;
}
.admin-premium .a-panel-head {
  display:flex; justify-content:space-between; align-items:center;
  gap:12px; margin-bottom:20px;
}
.admin-premium .a-panel-head h3 {
  color:#f1f5ff; font-size:16px; margin:0 0 6px; font-weight:750;
}
.admin-premium .a-panel-head p {
  color:var(--a-muted); font-size:12px; margin:0;
}
.admin-premium .a-icon {
  display:grid; place-items:center; width:43px; height:43px;
  flex-shrink:0; border-radius:13px; color:#a5b4fc;
  background:linear-gradient(135deg,rgba(99,102,241,.2),rgba(56,189,248,.1));
  border:1px solid rgba(129,140,248,.2);
}
.admin-premium .a-form {
  margin-bottom:22px;
  background:linear-gradient(145deg,rgba(30,41,75,.94),rgba(15,25,48,.94));
}
.admin-premium .a-form h3 {
  font-size:17px; margin:0 0 20px; color:#f1f5ff;
}
.admin-premium .a-form .form-row {
  display:grid; grid-template-columns:repeat(2,minmax(0,1fr));
  gap:16px; margin-bottom:14px;
}
.admin-premium .a-form label,
.admin-premium .a-panel label { color:#cbd5e1; }
.admin-premium .a-form .control,
.admin-premium .a-panel .control {
  width:100%; background:rgba(5,12,28,.65)!important;
  color:#edf3ff!important; border:1px solid rgba(148,163,184,.2)!important;
  border-radius:10px!important; padding:12px!important;
  outline:none; transition:.2s;
}
.admin-premium .a-form .control:focus,
.admin-premium .a-panel .control:focus {
  border-color:#818cf8!important;
  box-shadow:0 0 0 3px rgba(99,102,241,.13);
}
.admin-premium .a-form select option { background:#17223d; color:white; }
.admin-premium .a-form .form-actions {
  display:flex; justify-content:flex-end; gap:10px; margin-top:20px;
}
.admin-premium .a-note {
  color:#94a3b8; font-size:11px; line-height:1.7; margin:16px 0 0;
}
.admin-premium .a-alert {
  padding:12px 15px; border-radius:11px; margin-bottom:17px;
  font-size:13px; border:1px solid;
}
.admin-premium .a-error {
  color:#fca5a5; background:rgba(239,68,68,.09);
  border-color:rgba(239,68,68,.25);
}
.admin-premium .a-success {
  color:#86efac; background:rgba(34,197,94,.09);
  border-color:rgba(34,197,94,.25);
}
.admin-premium .a-table-wrap { overflow-x:auto; width:100%; }
.admin-premium table { width:100%; border-collapse:collapse; min-width:690px; }
.admin-premium th {
  color:#8190aa; font-size:10px; letter-spacing:1px;
  text-transform:uppercase; font-weight:800; text-align:left;
  padding:13px 12px; border-bottom:1px solid var(--a-border);
}
.admin-premium td {
  color:#cbd5e1; font-size:12px; padding:15px 12px;
  border-bottom:1px solid rgba(148,163,184,.09);
}
.admin-premium tbody tr { transition:.2s; }
.admin-premium tbody tr:hover { background:rgba(99,102,241,.055); }
.admin-premium .a-user-name { color:#f1f5ff; font-weight:700; display:block; }
.admin-premium .a-sub { color:#8493ad; display:block; margin-top:4px; font-size:11px; }
.admin-premium .a-role {
  display:inline-block; padding:5px 9px; border-radius:20px;
  color:#c4b5fd; background:rgba(139,92,246,.13);
  border:1px solid rgba(139,92,246,.2);
  text-transform:capitalize; font-size:10px; font-weight:800;
}
.admin-premium .a-role.admin { color:#fbbf24; background:rgba(245,158,11,.1); }
.admin-premium .a-role.hod { color:#67e8f9; background:rgba(6,182,212,.1); }
.admin-premium .a-status {
  display:inline-flex; align-items:center; gap:6px;
  font-size:11px; font-weight:700;
}
.admin-premium .a-status i {
  width:7px; height:7px; border-radius:50%; background:currentColor;
}
.admin-premium .a-status.green { color:#4ade80; }
.admin-premium .a-status.red { color:#fb7185; }
.admin-premium .a-action {
  background:rgba(99,102,241,.1); color:#a5b4fc;
  border:1px solid rgba(129,140,248,.2); border-radius:8px;
  padding:7px 10px; cursor:pointer; font-size:11px; font-weight:700;
}
.admin-premium .a-action:hover { background:rgba(99,102,241,.22); }
.admin-premium .a-content-grid {
  display:grid; grid-template-columns:minmax(260px,.8fr) minmax(0,1.5fr);
  gap:19px; align-items:start;
}
.admin-premium .a-section-title {
  display:flex; gap:13px; align-items:center; margin-bottom:22px;
}
.admin-premium .a-section-title h3 { margin:0 0 5px; font-size:16px; color:#f1f5ff; }
.admin-premium .a-section-title p { margin:0; color:var(--a-muted); font-size:11px; }
.admin-premium .a-category-list { display:flex; flex-direction:column; gap:10px; }
.admin-premium .a-category-row {
  display:flex; align-items:center; gap:12px; padding:13px;
  border:1px solid rgba(148,163,184,.11); border-radius:12px;
  background:rgba(255,255,255,.025); transition:.2s;
}
.admin-premium .a-category-row:hover {
  border-color:rgba(129,140,248,.35); background:rgba(99,102,241,.055);
}
.admin-premium .a-category-symbol {
  display:grid; place-items:center; flex-shrink:0;
  width:38px; height:38px; border-radius:11px;
  background:rgba(99,102,241,.13); color:#a5b4fc;
}
.admin-premium .a-category-text { flex:1; min-width:0; }
.admin-premium .a-category-text b {
  display:block; color:#e2e8f0; font-size:12px; margin-bottom:4px;
}
.admin-premium .a-category-text span {
  display:block; color:#8493ad; font-size:10px;
  overflow:hidden; text-overflow:ellipsis;
}
.admin-premium .a-stats {
  display:grid; grid-template-columns:repeat(4,minmax(0,1fr));
  gap:14px; margin-bottom:20px;
}
.admin-premium .a-stat {
  padding:19px; border:1px solid var(--a-border);
  border-radius:16px; background:linear-gradient(145deg,rgba(24,36,65,.85),rgba(13,22,42,.85));
  min-width:0; transition:.25s;
}
.admin-premium .a-stat:hover { transform:translateY(-3px); border-color:rgba(129,140,248,.35); }
.admin-premium .a-stat-top { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.admin-premium .a-stat-label { color:#94a3b8; font-size:11px; font-weight:650; }
.admin-premium .a-stat-value { color:#f1f5ff; font-size:27px; font-weight:850; margin-top:13px; }
.admin-premium .a-stat-hint { color:#7787a2; font-size:10px; margin-top:5px; }
.admin-premium .a-reports-grid {
  display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px;
}
.admin-premium .a-bar-row { margin:19px 0; }
.admin-premium .a-bar-info {
  display:flex; justify-content:space-between; gap:12px;
  color:#cbd5e1; font-size:12px; margin-bottom:9px;
}
.admin-premium .a-bar-info b { color:#f1f5ff; }
.admin-premium .a-bar-track {
  height:9px; overflow:hidden; background:rgba(148,163,184,.1);
  border-radius:20px;
}
.admin-premium .a-bar-fill {
  height:100%; display:block; border-radius:20px;
  background:linear-gradient(90deg,#6366f1,#38bdf8);
  box-shadow:0 0 13px rgba(99,102,241,.3);
  transition:width .6s ease;
}
.admin-premium .a-bar-fill.c1 { background:linear-gradient(90deg,#f59e0b,#fbbf24); }
.admin-premium .a-bar-fill.c2 { background:linear-gradient(90deg,#a855f7,#c084fc); }
.admin-premium .a-bar-fill.c3 { background:linear-gradient(90deg,#10b981,#4ade80); }
.admin-premium .a-bar-fill.c4 { background:linear-gradient(90deg,#ef4444,#fb7185); }
@media(max-width:900px) {
  .admin-premium .a-stats { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .admin-premium .a-content-grid { grid-template-columns:1fr; }
}
@media(max-width:600px) {
  .admin-premium .a-heading h2 { font-size:21px; }
  .admin-premium .a-panel { padding:16px; }
  .admin-premium .a-form .form-row { grid-template-columns:1fr; }
  .admin-premium .a-reports-grid { grid-template-columns:1fr; }
  .admin-premium .a-stats { gap:9px; }
  .admin-premium .a-stat { padding:13px; }
  .admin-premium .a-stat-value { font-size:23px; }
  .admin-premium .a-category-row { flex-wrap:wrap; }
}
`;

function AdminStyle() {
  return <style>{adminStyles}</style>;
}

function AdminHeading({ eyebrow, title, description, action }) {
  return (
    <div className="a-heading">
      <div>
        <div className="a-eyebrow"><Sparkles size={13} /> {eyebrow}</div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function AdminAlert({ error, success }) {
  return (
    <>
      {error && <div className="a-alert a-error">{error}</div>}
      {success && <div className="a-alert a-success">{success}</div>}
    </>
  );
}

export function UsersPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
    department: currentUser?.role === "hod" ? currentUser.department || "" : "",
    office: "",
  });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () =>
    api.get("/admin/users")
      .then((r) => setUsers(r.data.users))
      .finally(() => setLoading(false));

  useEffect(() => {
    load().catch(() => setError("Unable to load users."));
  }, []);

  const create = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await api.post("/admin/users", form);
      setForm({
        name: "", email: "", password: "", role: "staff",
        department: currentUser?.role === "hod" ? currentUser.department || "" : "",
        office: "",
      });
      setShow(false);
      setSuccess("Account created successfully.");
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not create user.");
    }
  };

  const toggle = async (u) => {
    try {
      await api.patch(`/admin/users/${u._id}`, { isActive: !u.isActive });
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not update account.");
    }
  };

  return (
    <div className="admin-premium page-stack">
      <AdminStyle />
      <AdminHeading
        eyebrow="Administration / Access control"
        title="User Management"
        description="Manage university accounts, roles and access permissions."
        action={
          <button className="a-btn" onClick={() => setShow(!show)}>
            <UserPlus size={17} /> {show ? "Close form" : "Add account"}
          </button>
        }
      />
      <AdminAlert error={error} success={success} />

      {show && (
        <form className="a-panel a-form" onSubmit={create}>
          <div className="a-section-title">
            <div className="a-icon"><UserPlus size={21} /></div>
            <div>
              <h3>Create a new account</h3>
              <p>Enter the account details below.</p>
            </div>
          </div>

          <div className="form-row">
            <Field label="Full name">
              <input className="control" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter full name" />
            </Field>
            <Field label="Email address">
              <input className="control" type="email" required value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@university.edu" />
            </Field>
          </div>

          <div className="form-row">
            <Field label="Temporary password">
              <input className="control" type="password" minLength="8" required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Minimum 8 characters" />
            </Field>
            <Field label="Account role">
              <select className="control" value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="staff">Staff</option>
                {currentUser?.role === "admin" && (
                  <option value="hod">Head of Department (HOD)</option>
                )}
              </select>
            </Field>
          </div>

          <div className="form-row">
            <Field label="Department">
              <input className="control" value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="Department name" />
            </Field>
            <Field label="Office">
              <input className="control" value={form.office}
                onChange={(e) => setForm({ ...form, office: e.target.value })}
                placeholder="Office / room number" />
            </Field>
          </div>

          <div className="form-actions">
            <button type="button" className="a-btn secondary" onClick={() => setShow(false)}>
              Cancel
            </button>
            <button className="a-btn"><UserPlus size={16} /> Create account</button>
          </div>
          <p className="a-note">
            Student accounts are created through student registration. Admins can create HOD and staff accounts; HODs can create staff only within their own department.
          </p>
        </form>
      )}

      <section className="a-panel">
        <div className="a-panel-head">
          <div>
            <h3>Registered Users</h3>
            <p>{users.length} accounts in the system</p>
          </div>
          <div className="a-icon"><Users size={21} /></div>
        </div>

        {loading ? <Loading /> : users.length === 0 ? <Empty /> : (
          <div className="a-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>User</th><th>Role</th><th>Department / Office</th>
                  <th>Joined</th><th>Account</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <span className="a-user-name">{u.name}</span>
                      <span className="a-sub">{u.email}</span>
                    </td>
                    <td><span className={`a-role ${u.role}`}>{u.role}</span></td>
                    <td>{u.department || u.office || "—"}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`a-status ${u.isActive ? "green" : "red"}`}>
                        <i />{u.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <button className="a-action" onClick={() => toggle(u)}>
                        {u.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export function CategoriesPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    api.get("/admin/categories").then((r) => setItems(r.data.categories));

  useEffect(() => {
    load().catch(() => setError("Unable to load categories."));
  }, []);

  const add = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.post("/admin/categories", { name, description });
      setName("");
      setDescription("");
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not add category.");
    } finally {
      setBusy(false);
    }
  };

  const toggle = async (c) => {
    try {
      await api.patch(`/admin/categories/${c._id}`, { isActive: !c.isActive });
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not update category.");
    }
  };

  return (
    <div className="admin-premium page-stack">
      <AdminStyle />
      <AdminHeading
        eyebrow="Administration / Organization"
        title="Category Management"
        description="Organize complaints into clear university service areas."
      />
      <AdminAlert error={error} />

      <div className="a-content-grid">
        <form className="a-panel" onSubmit={add}>
          <div className="a-section-title">
            <div className="a-icon"><Tags size={21} /></div>
            <div>
              <h3>Add a category</h3>
              <p>Create a new complaint category.</p>
            </div>
          </div>

          <Field label="Category name">
            <input className="control" required value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Library services" />
          </Field>

          <div style={{ height: 17 }} />

          <Field label="Description">
            <textarea className="control textarea" rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What types of issues belong here?" />
          </Field>

          <div style={{ height: 18 }} />

          <button className="a-btn" disabled={busy} style={{ width: "100%" }}>
            <Plus size={17} /> {busy ? "Adding..." : "Add category"}
          </button>
        </form>

        <section className="a-panel">
          <div className="a-panel-head">
            <div>
              <h3>Existing Categories</h3>
              <p>Inactive categories remain linked to historical complaints.</p>
            </div>
            <div className="a-icon"><Building2 size={21} /></div>
          </div>

          {items.length === 0 ? <Empty /> : (
            <div className="a-category-list">
              {items.map((c) => (
                <div className="a-category-row" key={c._id}>
                  <div className="a-category-symbol"><Tags size={18} /></div>
                  <div className="a-category-text">
                    <b>{c.name}</b>
                    <span>{c.description || "No description"}</span>
                  </div>
                  <span className={`a-status ${c.isActive ? "green" : "red"}`}>
                    <i />{c.isActive ? "Active" : "Inactive"}
                  </span>
                  <button className="a-action" onClick={() => toggle(c)}>
                    {c.isActive ? "Deactivate" : "Activate"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export function ReportsPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/reports")
      .then((r) => setData(r.data))
      .catch((e) => setError(e.response?.data?.message || "Unable to load reports."));
  }, []);

  if (error) {
    return (
      <div className="admin-premium page-stack">
        <AdminStyle />
        <div className="a-alert a-error">{error}</div>
      </div>
    );
  }

  if (!data) {
    return <div className="admin-premium"><AdminStyle /><Loading /></div>;
  }

  const colors = ["", "c1", "c2", "c3", "c4"];
  const inProgress = data.status
    .filter((x) => ["In Progress", "Under Review"].includes(x._id))
    .reduce((a, b) => a + b.count, 0);
  const resolved = data.status.find((x) => x._id === "Resolved")?.count || 0;
  const awaiting = data.status.find((x) => x._id === "Submitted")?.count || 0;

  const stats = [
    { title: "Total complaints", value: data.total, hint: "All submitted cases", icon: ClipboardList },
    { title: "Resolved", value: resolved, hint: "Completed cases", icon: CheckCircle2 },
    { title: "In progress", value: inProgress, hint: "Currently processing", icon: Clock3 },
    { title: "Awaiting review", value: awaiting, hint: "New submissions", icon: AlertCircle },
  ];

  return (
    <div className="admin-premium page-stack">
      <AdminStyle />
      <AdminHeading
        eyebrow="Administration / Analytics"
        title="Summary Reports"
        description="Complaint volume, progress and category overview across the university."
        action={
          <div className="a-icon" style={{ width: 48, height: 48 }}>
            <TrendingUp size={23} />
          </div>
        }
      />

      <div className="a-stats">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div className="a-stat" key={s.title}>
              <div className="a-stat-top">
                <span className="a-stat-label">{s.title}</span>
                <div className="a-icon"><Icon size={19} /></div>
              </div>
              <div className="a-stat-value">{s.value}</div>
              <div className="a-stat-hint">{s.hint}</div>
            </div>
          );
        })}
      </div>

      <div className="a-reports-grid">
        <section className="a-panel">
          <div className="a-panel-head">
            <div>
              <h3>Complaints by Status</h3>
              <p>Distribution of all complaint records</p>
            </div>
            <div className="a-icon"><ChartNoAxesCombined size={21} /></div>
          </div>

          {data.status.length === 0 ? <Empty /> : (
            data.status.map((s, i) => (
              <div className="a-bar-row" key={s._id}>
                <div className="a-bar-info">
                  <span>{s._id}</span><b>{s.count}</b>
                </div>
                <div className="a-bar-track">
                  <span className={`a-bar-fill ${colors[i % colors.length]}`}
                    style={{
                      width: `${data.total ? Math.max(3, (s.count / data.total) * 100) : 0}%`,
                      display: "block"
                    }} />
                </div>
              </div>
            ))
          )}
        </section>

        <section className="a-panel">
          <div className="a-panel-head">
            <div>
              <h3>Complaints by Category</h3>
              <p>Most common complaint areas</p>
            </div>
            <div className="a-icon"><Tags size={21} /></div>
          </div>

          {data.categories.length === 0 ? <Empty /> : (
            data.categories.map((s, i) => (
              <div className="a-bar-row" key={s._id || "uncategorized"}>
                <div className="a-bar-info">
                  <span>{s._id || "Uncategorized"}</span><b>{s.count}</b>
                </div>
                <div className="a-bar-track">
                  <span className={`a-bar-fill ${colors[i % colors.length]}`}
                    style={{
                      width: `${data.total ? Math.max(3, (s.count / data.total) * 100) : 0}%`,
                      display: "block"
                    }} />
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
