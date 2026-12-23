
import { useEffect, useState } from "react";
import {
  Bell,
  Check,
  Clock3,
  Sparkles,
  CheckCheck,
  MessageSquare,
  ArrowUpRight,
  Inbox,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import { Empty, Loading } from "../components/UI";

const notificationStyles = `
.notification-premium {
  color:#edf3ff;
  width:100%;
}
.notification-premium * { box-sizing:border-box; }

.notification-premium .n-heading {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:15px;
  flex-wrap:wrap;
  margin-bottom:24px;
}
.notification-premium .n-eyebrow {
  display:flex;
  align-items:center;
  gap:7px;
  color:#a5b4fc;
  font-size:11px;
  font-weight:800;
  letter-spacing:1.7px;
  text-transform:uppercase;
  margin-bottom:9px;
}
.notification-premium .n-heading h2 {
  color:#f1f5ff;
  font-size:26px;
  font-weight:800;
  letter-spacing:-.7px;
  margin:0 0 7px;
}
.notification-premium .n-heading p {
  color:#94a3b8;
  font-size:13px;
  margin:0;
}
.notification-premium .n-count {
  display:flex;
  align-items:center;
  gap:9px;
  padding:11px 15px;
  border:1px solid rgba(129,140,248,.25);
  background:rgba(99,102,241,.1);
  color:#c7d2fe;
  border-radius:12px;
  font-size:12px;
  font-weight:700;
}
.notification-premium .n-panel {
  background:linear-gradient(145deg,rgba(24,36,65,.88),rgba(13,22,42,.9));
  border:1px solid rgba(148,163,184,.15);
  border-radius:20px;
  padding:22px;
  box-shadow:0 15px 40px rgba(0,0,0,.18);
  backdrop-filter:blur(16px);
}
.notification-premium .n-panel-head {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  margin-bottom:20px;
}
.notification-premium .n-panel-head h3 {
  color:#f1f5ff;
  font-size:16px;
  margin:0 0 5px;
}
.notification-premium .n-panel-head p {
  color:#8493ad;
  font-size:11px;
  margin:0;
}
.notification-premium .n-head-icon {
  width:43px;
  height:43px;
  display:grid;
  place-items:center;
  border-radius:13px;
  color:#a5b4fc;
  background:rgba(99,102,241,.15);
  border:1px solid rgba(129,140,248,.2);
}
.notification-premium .n-list {
  display:flex;
  flex-direction:column;
  gap:11px;
}
.notification-premium .n-row {
  display:flex;
  align-items:flex-start;
  gap:15px;
  padding:17px;
  border:1px solid rgba(148,163,184,.12);
  border-radius:15px;
  background:rgba(255,255,255,.025);
  transition:all .25s ease;
}
.notification-premium .n-row:hover {
  transform:translateY(-2px);
  border-color:rgba(129,140,248,.35);
  background:rgba(99,102,241,.055);
}
.notification-premium .n-row.unread {
  background:linear-gradient(110deg,rgba(99,102,241,.1),rgba(56,189,248,.035));
  border-color:rgba(129,140,248,.22);
}
.notification-premium .n-icon {
  width:43px;
  height:43px;
  display:grid;
  place-items:center;
  flex-shrink:0;
  border-radius:13px;
  color:#a5b4fc;
  background:rgba(99,102,241,.15);
  border:1px solid rgba(129,140,248,.18);
}
.notification-premium .n-row.read .n-icon {
  color:#94a3b8;
  background:rgba(148,163,184,.08);
  border-color:rgba(148,163,184,.12);
}
.notification-premium .n-copy {
  flex:1;
  min-width:0;
}
.notification-premium .n-message {
  color:#edf3ff;
  font-size:13px;
  line-height:1.6;
  font-weight:700;
  display:block;
  margin:1px 0 9px;
}
.notification-premium .n-row.read .n-message {
  color:#aab6ca;
}
.notification-premium .n-time {
  display:flex;
  align-items:center;
  gap:6px;
  color:#8190aa;
  font-size:11px;
}
.notification-premium .n-link {
  display:inline-flex;
  align-items:center;
  gap:6px;
  margin-top:12px;
  color:#a5b4fc;
  font-size:11px;
  font-weight:750;
  text-decoration:none;
  transition:.2s;
}
.notification-premium .n-link:hover {
  color:#67e8f9;
  gap:10px;
}
.notification-premium .n-mark {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:6px;
  flex-shrink:0;
  border:1px solid rgba(129,140,248,.24);
  background:rgba(99,102,241,.12);
  color:#c7d2fe;
  border-radius:9px;
  padding:9px 11px;
  font-size:10px;
  font-weight:750;
  cursor:pointer;
  transition:.2s;
}
.notification-premium .n-mark:hover {
  background:rgba(99,102,241,.25);
  border-color:rgba(129,140,248,.5);
}
.notification-premium .n-unread-dot {
  width:7px;
  height:7px;
  border-radius:50%;
  background:#818cf8;
  display:inline-block;
  margin-left:7px;
  box-shadow:0 0 10px rgba(129,140,248,.7);
}
.notification-premium .n-error {
  color:#fca5a5;
  background:rgba(239,68,68,.09);
  border:1px solid rgba(239,68,68,.25);
  border-radius:11px;
  padding:12px 15px;
  font-size:12px;
  margin-bottom:16px;
}
.notification-premium .n-empty {
  text-align:center;
  padding:35px 15px;
  color:#94a3b8;
}
@media(max-width:600px) {
  .notification-premium .n-heading h2 { font-size:22px; }
  .notification-premium .n-panel { padding:15px; }
  .notification-premium .n-row {
    padding:13px;
    gap:10px;
    flex-wrap:wrap;
  }
  .notification-premium .n-icon {
    width:37px;
    height:37px;
  }
  .notification-premium .n-copy {
    width:calc(100% - 52px);
    flex:auto;
  }
  .notification-premium .n-mark {
    margin-left:47px;
  }
}
`;

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () =>
    api
      .get("/notifications")
      .then((r) => setItems(r.data.notifications))
      .finally(() => setLoading(false));

  useEffect(() => {
    load().catch(() => setError("Unable to load notifications."));
  }, []);

  const mark = async (n) => {
    try {
      await api.patch(`/notifications/${n._id}/read`);
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not update notification.");
    }
  };

  const unreadCount = items.filter((n) => !n.readAt).length;

  return (
    <div className="notification-premium page-stack">
      <style>{notificationStyles}</style>

      <div className="n-heading">
        <div>
          <div className="n-eyebrow">
            <Sparkles size={13} /> Updates / Activity
          </div>
          <h2>Notifications</h2>
          <p>Stay updated about your complaints and university activity.</p>
        </div>

        <div className="n-count">
          <Bell size={16} />
          {unreadCount} Unread
        </div>
      </div>

      {error && <div className="n-error">{error}</div>}

      <section className="n-panel">
        <div className="n-panel-head">
          <div>
            <h3>Recent Notifications</h3>
            <p>Your latest complaint updates and alerts.</p>
          </div>
          <div className="n-head-icon">
            <Inbox size={21} />
          </div>
        </div>

        {loading ? (
          <Loading />
        ) : items.length === 0 ? (
          <div className="n-empty">
            <div className="n-head-icon" style={{ margin: "0 auto 14px" }}>
              <Bell size={22} />
            </div>
            <h3 style={{ color: "#e2e8f0", fontSize: 16 }}>
              You're all caught up
            </h3>
            <p style={{ fontSize: 12 }}>
              New complaint updates will appear here.
            </p>
          </div>
        ) : (
          <div className="n-list">
            {items.map((n) => (
              <div
                className={`n-row ${n.readAt ? "read" : "unread"}`}
                key={n._id}
              >
                <div className="n-icon">
                  {n.readAt ? (
                    <CheckCheck size={19} />
                  ) : (
                    <MessageSquare size={19} />
                  )}
                </div>

                <div className="n-copy">
                  <b className="n-message">
                    {n.message}
                    {!n.readAt && <span className="n-unread-dot" />}
                  </b>

                  <span className="n-time">
                    <Clock3 size={13} />
                    {new Date(n.createdAt).toLocaleString()}
                  </span>

                  {n.complaint && (
                    <Link
                      className="n-link"
                      to={`/complaints/${n.complaint}`}
                    >
                      View complaint <ArrowUpRight size={14} />
                    </Link>
                  )}
                </div>

                {!n.readAt && (
                  <button className="n-mark" onClick={() => mark(n)}>
                    <Check size={14} /> Mark read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
