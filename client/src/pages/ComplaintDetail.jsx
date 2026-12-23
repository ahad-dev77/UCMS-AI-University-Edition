
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  MapPin,
  CalendarDays,
  Send,
  CheckCircle2,
  Paperclip,
  ShieldCheck,
  FileText,
  Clock3,
  Sparkles,
  ClipboardList,
  UserCheck,
  Building2,
  Activity,
  LockKeyhole,
} from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { Status, Loading, Field } from "../components/UI";

const detailStyles = `
.uc-detail {
  display:flex;
  flex-direction:column;
  gap:19px;
  color:#edf2ff;
  padding-bottom:25px;
}
.uc-detail * {box-sizing:border-box;}
.uc-detail .ud-back {
  display:inline-flex;
  align-items:center;
  gap:8px;
  width:max-content;
  padding:0;
  color:#9aafd2;
  background:none;
  border:0;
  font-size:11px;
  font-weight:650;
  cursor:pointer;
  transition:.2s;
}
.uc-detail .ud-back:hover {color:#7bdde9;transform:translateX(-3px);}
.uc-detail .ud-hero {
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  gap:20px;
  padding:26px 27px;
  border-radius:19px;
  border:1px solid rgba(155,175,255,.19);
  background:
    radial-gradient(circle at 90% 10%,rgba(42,201,221,.20),transparent 34%),
    radial-gradient(circle at 65% 120%,rgba(135,88,255,.25),transparent 45%),
    linear-gradient(120deg,#191a3c,#252052 60%,#12334d);
  box-shadow:0 16px 40px rgba(0,0,0,.17);
}
.uc-detail .ud-kicker {
  display:flex;
  align-items:center;
  gap:8px;
  margin-bottom:11px;
  color:#a99cff;
  font-size:9px;
  font-weight:800;
  letter-spacing:1.4px;
}
.uc-detail .ud-id {
  display:inline-block;
  margin-bottom:9px;
  padding:6px 10px;
  color:#8ce0eb;
  background:rgba(43,195,218,.10);
  border:1px solid rgba(43,195,218,.20);
  border-radius:7px;
  font-size:10px;
  font-weight:750;
}
.uc-detail .ud-hero h2 {
  margin:0 0 14px;
  color:#f5f6ff;
  font-size:24px;
  font-weight:750;
  overflow-wrap:anywhere;
}
.uc-detail .ud-meta {
  display:flex;
  flex-wrap:wrap;
  gap:13px 19px;
}
.uc-detail .ud-meta span {
  display:inline-flex;
  align-items:center;
  gap:7px;
  color:#aab8d4;
  font-size:10px;
}
.uc-detail .ud-meta svg {color:#83cfe5;flex-shrink:0;}
.uc-detail .ud-hero-status {flex-shrink:0;padding-top:5px;}
.uc-detail .ud-alert {
  display:flex;
  align-items:center;
  gap:9px;
  padding:12px 15px;
  border-radius:10px;
  font-size:11px;
}
.uc-detail .ud-alert.error {
  color:#ffbdc6;
  background:rgba(255,72,103,.09);
  border:1px solid rgba(255,92,122,.22);
}
.uc-detail .ud-alert.success {
  color:#a8ebd0;
  background:rgba(47,202,145,.09);
  border:1px solid rgba(47,202,145,.22);
}
.uc-detail .ud-grid {
  display:grid;
  grid-template-columns:minmax(0,1.7fr) minmax(260px,.85fr);
  align-items:start;
  gap:18px;
}
.uc-detail .ud-main,
.uc-detail .ud-side {
  display:flex;
  flex-direction:column;
  gap:17px;
  min-width:0;
}
.uc-detail .ud-card {
  min-width:0;
  overflow:hidden;
  border-radius:16px;
  background:linear-gradient(145deg,rgba(28,37,66,.94),rgba(16,24,46,.98));
  border:1px solid rgba(153,174,224,.15);
  box-shadow:0 13px 35px rgba(0,0,0,.14);
}
.uc-detail .ud-card-head {
  display:flex;
  align-items:center;
  gap:11px;
  padding:18px 20px;
  border-bottom:1px solid rgba(153,174,224,.10);
}
.uc-detail .ud-card-icon {
  display:grid;
  place-items:center;
  width:36px;
  height:36px;
  flex-shrink:0;
  color:#8adcf0;
  background:rgba(54,178,220,.13);
  border:1px solid rgba(83,202,226,.16);
  border-radius:11px;
}
.uc-detail .ud-card-head h3 {
  margin:0 0 4px;
  color:#edf2ff;
  font-size:12px;
}
.uc-detail .ud-card-head p {
  margin:0;
  color:#8495b5;
  font-size:9px;
  line-height:1.6;
}
.uc-detail .ud-card-body {padding:19px 20px;}
.uc-detail .ud-description {
  margin:0;
  color:#c0cce2;
  font-size:11px;
  line-height:1.9;
  white-space:pre-wrap;
  overflow-wrap:anywhere;
}
.uc-detail .ud-tags {
  display:flex;
  flex-wrap:wrap;
  gap:9px;
  margin-top:19px;
  padding-top:15px;
  border-top:1px solid rgba(153,174,224,.10);
}
.uc-detail .ud-tag {
  padding:7px 10px;
  color:#9eafd0;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.13);
  border-radius:8px;
  font-size:9px;
}
.uc-detail .ud-tag b {color:#dce8ff;}
.uc-detail .ud-attachments {margin-top:19px;}
.uc-detail .ud-attachments h4 {
  margin:0 0 10px;
  color:#dce6fb;
  font-size:10px;
}
.uc-detail .ud-attachment {
  display:flex;
  align-items:center;
  gap:9px;
  padding:10px 12px;
  margin-top:7px;
  color:#91dce8;
  background:rgba(255,255,255,.035);
  border:1px solid rgba(153,174,224,.12);
  border-radius:9px;
  text-decoration:none;
  font-size:10px;
  overflow-wrap:anywhere;
  transition:.2s;
}
.uc-detail .ud-attachment:hover {
  border-color:rgba(83,207,226,.45);
  background:rgba(83,207,226,.07);
}
.uc-detail .ud-timeline {padding:20px;}
.uc-detail .ud-timeline-item {
  position:relative;
  display:flex;
  gap:13px;
  padding-bottom:22px;
}
.uc-detail .ud-timeline-item:not(:last-child)::before {
  content:"";
  position:absolute;
  left:5px;
  top:14px;
  bottom:0;
  width:1px;
  background:rgba(132,156,210,.25);
}
.uc-detail .ud-timeline-dot {
  position:relative;
  z-index:1;
  width:11px;
  height:11px;
  margin-top:3px;
  flex-shrink:0;
  border-radius:50%;
  background:#667baf;
  box-shadow:0 0 0 4px rgba(102,123,175,.12);
}
.uc-detail .ud-timeline-dot.current {
  background:#53d4df;
  box-shadow:0 0 0 4px rgba(83,212,223,.13),0 0 14px rgba(83,212,223,.4);
}
.uc-detail .ud-timeline-content {min-width:0;}
.uc-detail .ud-timeline-content b {
  display:block;
  color:#e3ebfc;
  font-size:11px;
  margin-bottom:5px;
}
.uc-detail .ud-timeline-content span {
  display:block;
  color:#8496b7;
  font-size:9px;
  line-height:1.6;
}
.uc-detail .ud-timeline-content p {
  margin:7px 0 0;
  color:#afbdd6;
  font-size:10px;
  line-height:1.7;
}
.uc-detail .ud-note {
  padding:13px 14px;
  margin-bottom:10px;
  background:rgba(255,255,255,.035);
  border:1px solid rgba(153,174,224,.12);
  border-radius:11px;
}
.uc-detail .ud-note.internal {
  background:rgba(156,115,255,.065);
  border-color:rgba(156,115,255,.19);
}
.uc-detail .ud-note-top {
  display:flex;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:7px;
}
.uc-detail .ud-note-top b {color:#dce7fa;font-size:10px;}
.uc-detail .ud-note-top span {color:#8c9dbc;font-size:9px;}
.uc-detail .ud-note p {
  margin:9px 0 0;
  color:#b7c5de;
  font-size:10px;
  line-height:1.7;
  white-space:pre-wrap;
  overflow-wrap:anywhere;
}
.uc-detail .ud-note-form {
  display:flex;
  flex-direction:column;
  gap:11px;
  margin-top:14px;
}
.uc-detail .ud-control {
  width:100%;
  min-width:0;
  padding:11px 12px;
  color:#edf2ff;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.18);
  border-radius:10px;
  outline:none;
  font-family:inherit;
  font-size:10px;
  transition:.2s;
}
.uc-detail .ud-control:focus {
  border-color:rgba(83,207,226,.65);
  box-shadow:0 0 0 3px rgba(83,207,226,.07);
}
.uc-detail .ud-control::placeholder {color:#7889a9;}
.uc-detail .ud-control option {background:#1a2140;color:#edf2ff;}
.uc-detail textarea.ud-control {resize:vertical;line-height:1.7;}
.uc-detail .ud-primary,
.uc-detail .ud-secondary {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  min-height:39px;
  padding:10px 14px;
  border-radius:10px;
  font-family:inherit;
  font-size:10px;
  font-weight:700;
  cursor:pointer;
  transition:.2s;
}
.uc-detail .ud-primary {
  color:white;
  background:linear-gradient(110deg,#7959f6,#9a56e8,#20baca);
  border:1px solid rgba(255,255,255,.2);
  box-shadow:0 7px 20px rgba(94,91,237,.18);
}
.uc-detail .ud-primary:hover:not(:disabled) {
  transform:translateY(-2px);
  box-shadow:0 10px 25px rgba(60,184,220,.22);
}
.uc-detail .ud-secondary {
  width:100%;
  color:#b8c9e6;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.17);
}
.uc-detail .ud-primary:disabled,
.uc-detail .ud-secondary:disabled {opacity:.55;cursor:not-allowed;}
.uc-detail .ud-info-body {padding:7px 19px 15px;}
.uc-detail .ud-info-row {
  display:flex;
  justify-content:space-between;
  gap:12px;
  padding:12px 0;
  border-bottom:1px solid rgba(153,174,224,.09);
}
.uc-detail .ud-info-row:last-child {border-bottom:0;}
.uc-detail .ud-info-row span {
  color:#8596b6;
  font-size:9px;
}
.uc-detail .ud-info-row b {
  max-width:60%;
  color:#d8e4fa;
  font-size:9px;
  text-align:right;
  overflow-wrap:anywhere;
}
.uc-detail .ud-manage-body {
  display:flex;
  flex-direction:column;
  gap:12px;
  padding:18px;
}
.uc-detail .ud-manage-body form {
  display:flex;
  flex-direction:column;
  gap:11px;
}
.uc-detail .ud-manage-body label {
  display:block;
  margin-bottom:6px;
  color:#c4d1e9;
  font-size:10px;
  font-weight:650;
}
.uc-detail .ud-manage-body hr {
  width:100%;
  border:0;
  border-top:1px solid rgba(153,174,224,.13);
  margin:4px 0;
}
.uc-detail .ud-privacy {
  display:flex;
  align-items:flex-start;
  gap:11px;
  padding:14px;
  border-radius:12px;
  color:#a8dfe7;
  background:rgba(42,186,204,.065);
  border:1px solid rgba(70,196,215,.17);
}
.uc-detail .ud-privacy svg {flex-shrink:0;color:#67d8e5;}
.uc-detail .ud-privacy b {
  display:block;
  color:#d9f1f5;
  font-size:10px;
  margin-bottom:5px;
}
.uc-detail .ud-privacy span {
  color:#8ea8c4;
  font-size:9px;
  line-height:1.7;
}
@media(max-width:900px) {
  .uc-detail .ud-grid {grid-template-columns:1fr;}
  .uc-detail .ud-side {display:grid;grid-template-columns:1fr 1fr;}
  .uc-detail .ud-privacy {grid-column:1/-1;}
}
@media(max-width:600px) {
  .uc-detail .ud-hero {flex-direction:column;padding:21px;}
  .uc-detail .ud-hero h2 {font-size:20px;}
  .uc-detail .ud-side {display:flex;}
  .uc-detail .ud-card-head {padding:15px;}
  .uc-detail .ud-card-body {padding:15px;}
  .uc-detail .ud-timeline {padding:17px;}
  .uc-detail .ud-meta {gap:10px;}
}
`;

export default function ComplaintDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const [data, setData] = useState(null);
  const [staff, setStaff] = useState([]);
  const [note, setNote] = useState("");
  const [visibility, setVisibility] = useState("student");
  const [next, setNext] = useState("");
  const [summary, setSummary] = useState("");
  const [reason, setReason] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [assignedOffice, setAssignedOffice] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(loc.state?.success || "");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const r = await api.get(`/complaints/${id}`);
    setData(r.data);
    setNext(r.data.complaint.status);
    setAssignedTo(r.data.complaint.assignedTo?._id || "");
    setAssignedOffice(r.data.complaint.assignedOffice || "");
  };

  useEffect(() => {
    load().catch((e) =>
      setError(e.response?.data?.message || "Unable to load complaint."),
    );

    if (user.role !== "student") {
      api
        .get("/staff")
        .then((r) => setStaff(r.data.staff))
        .catch(() => {});
    }
  }, [id]);

  const act = async (fn) => {
    setError("");
    setSuccess("");
    setBusy(true);

    try {
      await fn();
      await load();
      setSuccess("Changes saved successfully.");
    } catch (e) {
      setError(e.response?.data?.message || "Action failed.");
    } finally {
      setBusy(false);
    }
  };

  if (error && !data) {
    return (
      <div className="alert error">
        {error} <Link to="/complaints">Back to complaints</Link>
      </div>
    );
  }

  if (!data) return <Loading />;

  const c = data.complaint;

  const submitNote = (e) => {
    e.preventDefault();

    act(async () => {
      await api.post(
        `/complaints/${id}/${user.role === "student" ? "follow-up" : "notes"}`,
        { text: note, visibility },
      );
      setNote("");
    });
  };

  return (
    <div className="uc-detail">
      <style>{detailStyles}</style>

      <button className="ud-back" onClick={() => nav(-1)}>
        <ArrowLeft size={16} /> Back to complaints
      </button>

      {error && (
        <div className="ud-alert error">
          {error}
        </div>
      )}

      {success && (
        <div className="ud-alert success">
          <CheckCircle2 size={17} />
          {success}
        </div>
      )}

      <section className="ud-hero">
        <div>
          <div className="ud-kicker">
            <Sparkles size={13} /> COMPLAINT DETAILS
          </div>
          <div className="ud-id">{c.complaintId}</div>
          <h2>{c.title}</h2>
          <div className="ud-meta">
            <span>
              <CalendarDays size={14} />
              {new Date(c.createdAt).toLocaleString()}
            </span>
            <span>
              <UserRound size={14} />
              {c.student?.name}
            </span>
            <span>
              <MapPin size={14} />
              {c.location || "Location not specified"}
            </span>
          </div>
        </div>
        <div className="ud-hero-status">
          <Status value={c.status} />
        </div>
      </section>

      <div className="ud-grid">
        <main className="ud-main">
          <section className="ud-card">
            <div className="ud-card-head">
              <div className="ud-card-icon"><FileText size={18} /></div>
              <div>
                <h3>Complaint description</h3>
                <p>Details provided with this complaint submission.</p>
              </div>
            </div>

            <div className="ud-card-body">
              <p className="ud-description">{c.description}</p>

              <div className="ud-tags">
                <span className="ud-tag">
                  Category: <b>{c.category?.name || "—"}</b>
                </span>
                <span className="ud-tag">
                  Priority: <b>{c.priority}</b>
                </span>
              </div>

              {c.attachments?.length > 0 && (
                <div className="ud-attachments">
                  <h4>Supporting attachments</h4>
                  {c.attachments.map((a) => (
                    <a
                      className="ud-attachment"
                      key={a.filename}
                      href={a.path}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Paperclip size={15} />
                      {a.originalName}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="ud-card">
            <div className="ud-card-head">
              <div className="ud-card-icon"><Activity size={18} /></div>
              <div>
                <h3>Status timeline</h3>
                <p>Every status change is recorded with the responsible person and time.</p>
              </div>
            </div>

            <div className="ud-timeline">
              {data.history.map((h, i) => (
                <div className="ud-timeline-item" key={h._id}>
                  <div
                    className={`ud-timeline-dot ${
                      i === data.history.length - 1 ? "current" : ""
                    }`}
                  />
                  <div className="ud-timeline-content">
                    <b>{h.newStatus}</b>
                    <span>
                      {h.actor?.name || "System"} ·{" "}
                      {new Date(h.createdAt).toLocaleString()}
                    </span>
                    {h.note && <p>{h.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="ud-card">
            <div className="ud-card-head">
              <div className="ud-card-icon"><Send size={17} /></div>
              <div>
                <h3>Follow-up & notes</h3>
                <p>
                  {user.role === "student"
                    ? "Add information related to your complaint."
                    : "Student follow-ups and staff notes."}
                </p>
              </div>
            </div>

            <div className="ud-card-body">
              {data.notes.map((n) => (
                <div
                  className={`ud-note ${
                    n.visibility === "internal" ? "internal" : ""
                  }`}
                  key={n._id}
                >
                  <div className="ud-note-top">
                    <b>{n.author?.name}</b>
                    <span>
                      {n.visibility === "internal"
                        ? "Internal note"
                        : "Visible to student"}{" "}
                      · {new Date(n.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p>{n.text}</p>
                </div>
              ))}

              <form onSubmit={submitNote} className="ud-note-form">
                <textarea
                  className="ud-control"
                  rows="3"
                  required
                  placeholder="Write an update or follow-up..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />

                {user.role !== "student" && (
                  <select
                    className="ud-control"
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value)}
                  >
                    <option value="internal">Internal note (staff only)</option>
                    <option value="student">Visible to student</option>
                  </select>
                )}

                <button className="ud-primary" disabled={busy}>
                  Add note <Send size={14} />
                </button>
              </form>
            </div>
          </section>
        </main>

        <aside className="ud-side">
          <section className="ud-card">
            <div className="ud-card-head">
              <div className="ud-card-icon"><ClipboardList size={18} /></div>
              <div>
                <h3>Complaint information</h3>
                <p>Important record information.</p>
              </div>
            </div>

            <div className="ud-info-body">
              <div className="ud-info-row">
                <span>Reference ID</span>
                <b>{c.complaintId}</b>
              </div>
              <div className="ud-info-row">
                <span>Category</span>
                <b>{c.category?.name}</b>
              </div>
              <div className="ud-info-row">
                <span>Submitted by</span>
                <b>{c.student?.name}</b>
              </div>
              <div className="ud-info-row">
                <span>Assigned to</span>
                <b>{c.assignedTo?.name || "Not assigned"}</b>
              </div>
              <div className="ud-info-row">
                <span>Office</span>
                <b>{c.assignedOffice || "—"}</b>
              </div>
              <div className="ud-info-row">
                <span>Last updated</span>
                <b>{new Date(c.updatedAt).toLocaleDateString()}</b>
              </div>
            </div>
          </section>

          {user.role !== "student" && (
            <section className="ud-card">
              <div className="ud-card-head">
                <div className="ud-card-icon"><UserCheck size={18} /></div>
                <div>
                  <h3>Manage complaint</h3>
                  <p>Assignment and status controls.</p>
                </div>
              </div>

              <div className="ud-manage-body">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    act(() =>
                      api.patch(`/complaints/${id}/assign`, {
                        assignedTo,
                        assignedOffice,
                      }),
                    );
                  }}
                >
                  <Field label="Assign to">
                    <select
                      className="ud-control"
                      value={assignedTo}
                      onChange={(e) => setAssignedTo(e.target.value)}
                    >
                      <option value="">Select staff member</option>
                      {staff.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.name} · {s.role}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Office">
                    <input
                      className="ud-control"
                      value={assignedOffice}
                      onChange={(e) => setAssignedOffice(e.target.value)}
                      placeholder="Office / department"
                    />
                  </Field>

                  <button
                    className="ud-secondary"
                    disabled={busy || !assignedTo}
                  >
                    <Building2 size={14} /> Save assignment
                  </button>
                </form>

                <hr />

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    act(() =>
                      api.patch(`/complaints/${id}/status`, {
                        status: next,
                        resolutionSummary: summary,
                        reason,
                      }),
                    );
                  }}
                >
                  <Field label="Update status">
                    <select
                      className="ud-control"
                      value={next}
                      onChange={(e) => setNext(e.target.value)}
                    >
                      {[
                        "Submitted",
                        "Under Review",
                        "In Progress",
                        "Resolved",
                        "Rejected/Closed",
                      ].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>

                  {next === "Resolved" && (
                    <Field label="Resolution summary *">
                      <textarea
                        className="ud-control"
                        rows="3"
                        required
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Explain how this was resolved"
                      />
                    </Field>
                  )}

                  {next === "Rejected/Closed" && (
                    <Field label="Reason *">
                      <textarea
                        className="ud-control"
                        rows="3"
                        required
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Provide a reason"
                      />
                    </Field>
                  )}

                  <button className="ud-primary" disabled={busy}>
                    Update status <CheckCircle2 size={14} />
                  </button>
                </form>
              </div>
            </section>
          )}

          <div className="ud-privacy">
            <LockKeyhole size={18} />
            <div>
              <b>Private record</b>
              <span>
                Access is restricted according to account role and complaint scope.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
