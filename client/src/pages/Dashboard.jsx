
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardList,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Plus,
  FileText,
  TrendingUp,
  Users,
  Building2,
  ChartNoAxesCombined,
  Sparkles,
  Activity,
  CalendarDays,
  ShieldCheck,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { Status, Empty, Loading } from "../components/UI";

const dashboardStyles = `
.ucms-dashboard {
  color: #edf2ff;
  font-family: Inter, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 23px;
  padding-bottom: 25px;
}
.ucms-dashboard * { box-sizing: border-box; }

.ucms-dashboard .ud-welcome {
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  padding: 31px 34px;
  min-height: 195px;
  border-radius: 21px;
  background:
    radial-gradient(circle at 85% 15%,rgba(50,206,225,.20),transparent 35%),
    radial-gradient(circle at 60% 120%,rgba(130,86,255,.28),transparent 45%),
    linear-gradient(120deg,#171b3b,#20204b 55%,#122d49);
  border: 1px solid rgba(157,172,255,.20);
  box-shadow: 0 18px 45px rgba(0,0,0,.19);
}
.ucms-dashboard .ud-welcome::after {
  content: "";
  position: absolute;
  width: 230px;
  height: 230px;
  border: 1px solid rgba(151,190,255,.12);
  border-radius: 50%;
  right: 9%;
  top: -105px;
  box-shadow: 0 0 0 28px rgba(151,190,255,.025),
              0 0 0 58px rgba(151,190,255,.02);
  pointer-events: none;
}
.ucms-dashboard .ud-welcome-content {
  position: relative;
  z-index: 1;
  max-width: 690px;
}
.ucms-dashboard .ud-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9bafff;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.7px;
  margin-bottom: 13px;
}
.ucms-dashboard .ud-welcome h2 {
  color: #f7f8ff;
  font-size: clamp(23px,3vw,32px);
  font-weight: 750;
  letter-spacing: -.8px;
  margin: 0 0 10px;
}
.ucms-dashboard .ud-welcome p {
  color: #abb8d6;
  font-size: 12px;
  line-height: 1.8;
  max-width: 570px;
  margin: 0;
}
.ucms-dashboard .ud-dept {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 14px;
  padding: 7px 11px;
  color: #b8e8f3;
  background: rgba(48,201,221,.09);
  border: 1px solid rgba(48,201,221,.19);
  border-radius: 9px;
  font-size: 10px;
}
.ucms-dashboard .ud-banner-btn {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 13px 17px;
  border-radius: 11px;
  text-decoration: none;
  color: white;
  font-size: 11px;
  font-weight: 700;
  background: linear-gradient(110deg,#7060f7,#8c5de9,#20baca);
  border: 1px solid rgba(255,255,255,.2);
  box-shadow: 0 9px 25px rgba(87,94,236,.25);
  transition: .25s ease;
}
.ucms-dashboard .ud-banner-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 13px 30px rgba(60,184,220,.25);
}
.ucms-dashboard .ud-stats {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 15px;
}
.ucms-dashboard .ud-stat {
  position: relative;
  overflow: hidden;
  min-width: 0;
  padding: 20px;
  border-radius: 16px;
  background: linear-gradient(145deg,rgba(30,39,70,.88),rgba(17,25,48,.94));
  border: 1px solid rgba(154,175,228,.13);
  box-shadow: 0 12px 30px rgba(0,0,0,.13);
  transition: .25s ease;
}
.ucms-dashboard .ud-stat:hover {
  transform: translateY(-4px);
  border-color: rgba(105,198,231,.36);
}
.ucms-dashboard .ud-stat-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}
.ucms-dashboard .ud-stat-icon {
  width: 39px;
  height: 39px;
  display: grid;
  place-items: center;
  border-radius: 12px;
}
.ucms-dashboard .ud-stat-icon.blue { color: #72c9ff; background: rgba(67,160,255,.13); }
.ucms-dashboard .ud-stat-icon.amber { color: #ffc875; background: rgba(255,178,73,.12); }
.ucms-dashboard .ud-stat-icon.purple { color: #b8a0ff; background: rgba(145,105,255,.14); }
.ucms-dashboard .ud-stat-icon.green { color: #69e2b0; background: rgba(57,207,145,.12); }
.ucms-dashboard .ud-stat-symbol {
  color: #7083a8;
  font-size: 10px;
}
.ucms-dashboard .ud-stat-value {
  color: #f5f7ff;
  font-size: 29px;
  line-height: 1;
  font-weight: 750;
  letter-spacing: -.8px;
  margin-bottom: 9px;
}
.ucms-dashboard .ud-stat-title {
  color: #cbd5ed;
  font-size: 11px;
  font-weight: 650;
  margin-bottom: 5px;
}
.ucms-dashboard .ud-stat-hint {
  color: #7f90b1;
  font-size: 9px;
  line-height: 1.5;
}
.ucms-dashboard .ud-manager-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 17px 21px;
  border-radius: 15px;
  background: linear-gradient(100deg,rgba(87,90,194,.12),rgba(31,178,202,.07));
  border: 1px solid rgba(120,155,232,.17);
}
.ucms-dashboard .ud-manager-info {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.ucms-dashboard .ud-manager-icon {
  width: 39px;
  height: 39px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: #83dbe9;
  background: rgba(51,196,218,.10);
  border-radius: 11px;
}
.ucms-dashboard .ud-manager-info b {
  display: block;
  color: #e4ebff;
  font-size: 11px;
  margin-bottom: 5px;
}
.ucms-dashboard .ud-manager-info small {
  display: block;
  color: #899aba;
  font-size: 9px;
  line-height: 1.5;
}
.ucms-dashboard .ud-manager-total {
  color: #9bdfea;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}
.ucms-dashboard .ud-content-grid {
  display: grid;
  grid-template-columns: minmax(0,1.8fr) minmax(240px,.85fr);
  gap: 17px;
  align-items: start;
}
.ucms-dashboard .ud-panel {
  min-width: 0;
  border-radius: 17px;
  background: linear-gradient(145deg,rgba(28,37,66,.92),rgba(16,24,46,.96));
  border: 1px solid rgba(153,174,224,.14);
  box-shadow: 0 13px 35px rgba(0,0,0,.14);
}
.ucms-dashboard .ud-panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 21px 21px 17px;
  border-bottom: 1px solid rgba(153,174,224,.10);
}
.ucms-dashboard .ud-panel-head h3 {
  margin: 0 0 6px;
  color: #edf2ff;
  font-size: 14px;
  font-weight: 700;
}
.ucms-dashboard .ud-panel-head p {
  margin: 0;
  color: #8393b2;
  font-size: 10px;
}
.ucms-dashboard .ud-view-all {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #78d9e8;
  text-decoration: none;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}
.ucms-dashboard .ud-view-all:hover { color: #b3f4fa; }
.ucms-dashboard .ud-table-wrap {
  width: 100%;
  overflow-x: auto;
}
.ucms-dashboard .ud-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  white-space: nowrap;
}
.ucms-dashboard .ud-table th {
  padding: 13px 14px;
  color: #8292b1;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .7px;
  background: rgba(255,255,255,.018);
}
.ucms-dashboard .ud-table td {
  padding: 15px 14px;
  color: #b8c5df;
  font-size: 10px;
  border-top: 1px solid rgba(153,174,224,.08);
}
.ucms-dashboard .ud-table tr:hover td {
  background: rgba(110,125,220,.045);
}
.ucms-dashboard .ud-complaint-link {
  display: block;
  color: #8ddce9;
  font-weight: 700;
  text-decoration: none;
  font-size: 10px;
}
.ucms-dashboard .ud-complaint-link:hover { text-decoration: underline; }
.ucms-dashboard .ud-sub-cell {
  display: block;
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #7f90b0;
  font-size: 9px;
  margin-top: 5px;
}
.ucms-dashboard .ud-row-arrow {
  width: 27px;
  height: 27px;
  display: grid;
  place-items: center;
  color: #91a2c5;
  background: rgba(255,255,255,.045);
  border: 1px solid rgba(153,174,224,.12);
  border-radius: 8px;
  text-decoration: none;
  transition: .2s;
}
.ucms-dashboard .ud-row-arrow:hover {
  color: #73dce8;
  border-color: rgba(73,208,224,.4);
}
.ucms-dashboard .ud-quick-list {
  padding: 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ucms-dashboard .ud-quick-action {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px 11px;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
  border: 1px solid transparent;
  background: rgba(255,255,255,.025);
  transition: .22s ease;
}
.ucms-dashboard .ud-quick-action:hover {
  transform: translateX(3px);
  background: rgba(100,117,207,.10);
  border-color: rgba(111,199,226,.2);
}
.ucms-dashboard .ud-quick-icon {
  width: 37px;
  height: 37px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 11px;
}
.ucms-dashboard .ud-quick-icon.blue { color: #71caff; background: rgba(67,160,255,.12); }
.ucms-dashboard .ud-quick-icon.purple { color: #b8a0ff; background: rgba(145,105,255,.13); }
.ucms-dashboard .ud-quick-icon.green { color: #68e2ae; background: rgba(57,207,145,.11); }
.ucms-dashboard .ud-quick-copy {
  flex: 1;
  min-width: 0;
}
.ucms-dashboard .ud-quick-copy b {
  display: block;
  color: #e1e9fc;
  font-size: 10px;
  margin-bottom: 5px;
}
.ucms-dashboard .ud-quick-copy span {
  display: block;
  color: #8192b2;
  font-size: 9px;
}
.ucms-dashboard .ud-quick-arrow { color: #7185a8; }
.ucms-dashboard .ud-alert {
  padding: 13px 16px;
  color: #ffbdc6;
  background: rgba(255,72,103,.09);
  border: 1px solid rgba(255,92,122,.22);
  border-radius: 11px;
  font-size: 11px;
}
.ucms-dashboard .ud-empty {
  padding: 25px 15px;
}
@media(max-width:1100px) {
  .ucms-dashboard .ud-stats { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .ucms-dashboard .ud-content-grid { grid-template-columns: 1fr; }
}
@media(max-width:650px) {
  .ucms-dashboard { gap: 15px; }
  .ucms-dashboard .ud-welcome {
    align-items: flex-start;
    flex-direction: column;
    padding: 23px 20px;
  }
  .ucms-dashboard .ud-banner-btn { align-self: flex-start; }
  .ucms-dashboard .ud-stats { gap: 10px; }
  .ucms-dashboard .ud-stat { padding: 15px; }
  .ucms-dashboard .ud-stat-value { font-size: 24px; }
  .ucms-dashboard .ud-manager-strip {
    align-items: flex-start;
    flex-direction: column;
  }
  .ucms-dashboard .ud-panel-head { padding: 17px 15px; }
}
`;

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/complaints");
        setItems(data.complaints);

        if (["admin", "hod"].includes(user.role)) {
          const r = await api.get("/admin/reports");
          setReport(r.data);
        }
      } catch (e) {
        setError(e.response?.data?.message || "Could not load dashboard.");
      } finally {
        setLoading(false);
      }
    })();
  }, [user.role]);

  const count = (status) => items.filter((x) => x.status === status).length;
  const isManager = ["admin", "hod"].includes(user.role);

  const stats = isManager
    ? [
        [
          user.role === "hod" ? "Department complaints" : "University complaints",
          report?.total ?? items.length,
          "Within your authorized scope",
          ClipboardList,
          "blue",
        ],
        ["Submitted", count("Submitted"), "Awaiting review", AlertCircle, "amber"],
        [
          "In progress",
          count("In Progress") + count("Under Review"),
          "Currently being handled",
          Clock3,
          "purple",
        ],
        ["Resolved", count("Resolved"), "Successfully resolved", CheckCircle2, "green"],
      ]
    : [
        [
          "Total complaints",
          items.length,
          user.role === "student" ? "Your submitted cases" : "Visible assigned cases",
          ClipboardList,
          "blue",
        ],
        [
          "Under review",
          count("Under Review") + count("Submitted"),
          "Awaiting action",
          Clock3,
          "amber",
        ],
        ["In progress", count("In Progress"), "Being handled", TrendingUp, "purple"],
        ["Resolved", count("Resolved"), "Completed cases", CheckCircle2, "green"],
      ];

  if (loading) return <Loading />;

  const headline =
    user.role === "admin"
      ? "University command center"
      : user.role === "hod"
        ? "Department command center"
        : user.role === "staff"
          ? "Your complaint workspace"
          : "Welcome back, " + user.name.split(" ")[0] + "!";

  const intro =
    user.role === "admin"
      ? "Monitor university services, departments and complaint resolution."
      : user.role === "hod"
        ? `Manage ${user.department || "your department"} activity, staff workload and complaint progress.`
        : user.role === "staff"
          ? "Review assigned cases and keep students informed about progress."
          : "Submit a new complaint or check the latest progress on your existing requests.";

  return (
    <div className="ucms-dashboard">
      <style>{dashboardStyles}</style>

      <section className="ud-welcome">
        <div className="ud-welcome-content">
          <div className="ud-kicker">
            <Sparkles size={14} />
            {user.role === "admin"
              ? "UNIVERSITY ADMINISTRATION"
              : user.role === "hod"
                ? "DEPARTMENT MANAGEMENT"
                : user.role === "staff"
                  ? "STAFF WORKSPACE"
                  : "STUDENT PORTAL"}
          </div>

          <h2>{headline}</h2>
          <p>{intro}</p>

          {user.department && (
            <span className="ud-dept">
              <Building2 size={14} /> {user.department}
            </span>
          )}
        </div>

        {user.role === "student" && (
          <Link className="ud-banner-btn" to="/new-complaint">
            <Plus size={17} /> Submit a complaint
            <ArrowUpRight size={15} />
          </Link>
        )}
      </section>

      {error && <div className="ud-alert">{error}</div>}

      <section className="ud-stats">
        {stats.map(([title, value, hint, Icon, tone]) => (
          <div className="ud-stat" key={title}>
            <div className="ud-stat-top">
              <div className={`ud-stat-icon ${tone}`}>
                <Icon size={19} />
              </div>
              <span className="ud-stat-symbol">
                <Activity size={15} />
              </span>
            </div>
            <div className="ud-stat-value">{value}</div>
            <div className="ud-stat-title">{title}</div>
            <div className="ud-stat-hint">{hint}</div>
          </div>
        ))}
      </section>

      {isManager && report && (
        <section className="ud-manager-strip">
          <div className="ud-manager-info">
            <div className="ud-manager-icon">
              <ChartNoAxesCombined size={19} />
            </div>
            <span>
              <b>
                {user.role === "admin"
                  ? "University-wide visibility"
                  : "Department-level visibility"}
              </b>
              <small>
                {user.role === "admin"
                  ? "All registered departments and complaint activity"
                  : "Only records belonging to " + (user.department || "your department")}
              </small>
            </span>
          </div>

          <div className="ud-manager-info">
            <div className="ud-manager-icon">
              <Users size={19} />
            </div>
            <span>
              <b className="ud-manager-total">{report.total} total cases</b>
              <small>Live complaint overview</small>
            </span>
          </div>
        </section>
      )}

      <div className="ud-content-grid">
        <section className="ud-panel">
          <div className="ud-panel-head">
            <div>
              <h3>
                {user.role === "student"
                  ? "Recent complaints"
                  : user.role === "staff"
                    ? "Assigned complaint queue"
                    : user.role === "hod"
                      ? "Department complaint activity"
                      : "Latest university complaints"}
              </h3>
              <p>
                <CalendarDays size={12} style={{ verticalAlign: "middle", marginRight: 5 }} />
                Recent submissions and status updates
              </p>
            </div>

            <Link to="/complaints" className="ud-view-all">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="ud-empty">
              <Empty
                title="No complaints yet"
                text="New complaint activity will appear here."
              />
            </div>
          ) : (
            <div className="ud-table-wrap">
              <table className="ud-table">
                <thead>
                  <tr>
                    <th>Complaint</th>
                    <th>Category</th>
                    {isManager && <th>Department</th>}
                    <th>Date submitted</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {items.slice(0, 7).map((c) => (
                    <tr key={c._id}>
                      <td>
                        <Link
                          className="ud-complaint-link"
                          to={`/complaints/${c._id}`}
                        >
                          {c.complaintId}
                        </Link>
                        <span className="ud-sub-cell">{c.title}</span>
                      </td>

                      <td>{c.category?.name || "—"}</td>
                      {isManager && <td>{c.department || "—"}</td>}
                      <td>{new Date(c.createdAt).toLocaleDateString()}</td>

                      <td>
                        <Status value={c.status} />
                      </td>

                      <td>
                        <Link
                          to={`/complaints/${c._id}`}
                          className="ud-row-arrow"
                          aria-label="Open complaint"
                        >
                          <ArrowRight size={15} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="ud-panel">
          <div className="ud-panel-head">
            <div>
              <h3>Quick actions</h3>
              <p>Common tasks and shortcuts</p>
            </div>
            <Zap size={17} color="#8d91ff" />
          </div>

          <div className="ud-quick-list">
            {user.role === "student" ? (
              <>
                <Link to="/new-complaint" className="ud-quick-action">
                  <div className="ud-quick-icon blue">
                    <FileText size={18} />
                  </div>
                  <div className="ud-quick-copy">
                    <b>File a complaint</b>
                    <span>Tell us about an issue</span>
                  </div>
                  <ArrowRight size={16} className="ud-quick-arrow" />
                </Link>

                <Link to="/complaints" className="ud-quick-action">
                  <div className="ud-quick-icon purple">
                    <ClipboardList size={18} />
                  </div>
                  <div className="ud-quick-copy">
                    <b>Track a complaint</b>
                    <span>View status and updates</span>
                  </div>
                  <ArrowRight size={16} className="ud-quick-arrow" />
                </Link>
              </>
            ) : (
              <>
                <Link to="/complaints" className="ud-quick-action">
                  <div className="ud-quick-icon blue">
                    <ClipboardList size={18} />
                  </div>
                  <div className="ud-quick-copy">
                    <b>
                      {user.role === "hod"
                        ? "Review department queue"
                        : "Open complaint queue"}
                    </b>
                    <span>Review and process cases</span>
                  </div>
                  <ArrowRight size={16} className="ud-quick-arrow" />
                </Link>

                {isManager && (
                  <>
                    <Link to="/users" className="ud-quick-action">
                      <div className="ud-quick-icon purple">
                        <Users size={18} />
                      </div>
                      <div className="ud-quick-copy">
                        <b>
                          {user.role === "hod" ? "Department users" : "Manage users"}
                        </b>
                        <span>Manage accounts and access</span>
                      </div>
                      <ArrowRight size={16} className="ud-quick-arrow" />
                    </Link>

                    <Link to="/reports" className="ud-quick-action">
                      <div className="ud-quick-icon green">
                        <TrendingUp size={18} />
                      </div>
                      <div className="ud-quick-copy">
                        <b>View reports</b>
                        <span>
                          {user.role === "hod"
                            ? "Department statistics"
                            : "University analytics"}
                        </span>
                      </div>
                      <ArrowRight size={16} className="ud-quick-arrow" />
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
