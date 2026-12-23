
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  Plus,
  Filter,
  ArrowUpRight,
  ClipboardList,
  Sparkles,
  Clock3,
  FileText,
  SlidersHorizontal,
  CalendarDays,
  RefreshCw,
} from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { Status, Empty, Loading } from "../components/UI";

const complaintsStyles = `
.ucms-complaints {
  display:flex;
  flex-direction:column;
  gap:22px;
  color:#edf2ff;
  padding-bottom:25px;
}
.ucms-complaints * {box-sizing:border-box;}
.ucms-complaints .uc-head {
  position:relative;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:20px;
  padding:27px 30px;
  border-radius:19px;
  background:
    radial-gradient(circle at 90% 10%,rgba(42,201,221,.20),transparent 34%),
    radial-gradient(circle at 65% 120%,rgba(135,88,255,.25),transparent 45%),
    linear-gradient(120deg,#191a3c,#252052 60%,#12334d);
  border:1px solid rgba(155,175,255,.19);
  box-shadow:0 16px 40px rgba(0,0,0,.17);
}
.ucms-complaints .uc-head-content {position:relative;z-index:1;}
.ucms-complaints .uc-kicker {
  display:flex;
  align-items:center;
  gap:8px;
  color:#a99cff;
  font-size:10px;
  font-weight:800;
  letter-spacing:1.5px;
  margin-bottom:12px;
}
.ucms-complaints .uc-head h2 {
  color:#f5f6ff;
  font-size:26px;
  font-weight:750;
  margin:0 0 9px;
}
.ucms-complaints .uc-head p {
  color:#aab7d5;
  font-size:11px;
  line-height:1.7;
  margin:0;
}
.ucms-complaints .uc-new-btn {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:9px;
  flex-shrink:0;
  position:relative;
  z-index:2;
  padding:13px 17px;
  color:white;
  background:linear-gradient(110deg,#7959f6,#9a56e8,#20baca);
  border:1px solid rgba(255,255,255,.23);
  border-radius:11px;
  text-decoration:none;
  font-size:11px;
  font-weight:700;
  box-shadow:0 9px 25px rgba(94,91,237,.24);
  transition:.25s ease;
}
.ucms-complaints .uc-new-btn:hover {
  transform:translateY(-3px);
  box-shadow:0 13px 30px rgba(60,184,220,.27);
}
.ucms-complaints .uc-filter-panel {
  overflow:hidden;
  border-radius:17px;
  background:linear-gradient(145deg,rgba(28,37,66,.93),rgba(16,24,46,.97));
  border:1px solid rgba(153,174,224,.14);
  box-shadow:0 13px 35px rgba(0,0,0,.14);
}
.ucms-complaints .uc-panel-head {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  padding:20px 22px;
  border-bottom:1px solid rgba(153,174,224,.10);
}
.ucms-complaints .uc-panel-title {
  display:flex;
  align-items:center;
  gap:11px;
}
.ucms-complaints .uc-panel-icon {
  display:grid;
  place-items:center;
  width:37px;
  height:37px;
  color:#8bceff;
  background:rgba(67,160,255,.13);
  border-radius:11px;
}
.ucms-complaints .uc-panel-head h3 {
  margin:0 0 5px;
  color:#edf2ff;
  font-size:13px;
}
.ucms-complaints .uc-panel-head p {
  margin:0;
  color:#8192b2;
  font-size:10px;
}
.ucms-complaints .uc-filter-content {
  display:grid;
  grid-template-columns:minmax(220px,1.6fr) minmax(170px,1fr) minmax(170px,1fr);
  gap:12px;
  padding:19px 21px;
}
.ucms-complaints .uc-search,
.ucms-complaints .uc-select {
  display:flex;
  align-items:center;
  gap:10px;
  min-width:0;
  height:45px;
  padding:0 13px;
  color:#8ea3ca;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.16);
  border-radius:11px;
  transition:.2s ease;
}
.ucms-complaints .uc-search:focus-within,
.ucms-complaints .uc-select:focus-within {
  border-color:rgba(83,207,226,.62);
  background:rgba(87,112,190,.10);
  box-shadow:0 0 0 3px rgba(83,207,226,.07);
}
.ucms-complaints .uc-search input,
.ucms-complaints .uc-select select {
  width:100%;
  min-width:0;
  border:0;
  outline:0;
  background:transparent;
  color:#e6edff;
  font-size:10px;
}
.ucms-complaints .uc-search input::placeholder {color:#7587aa;}
.ucms-complaints .uc-select select {cursor:pointer;}
.ucms-complaints .uc-select select option {
  background:#1a2140;
  color:#edf2ff;
}
.ucms-complaints .uc-results {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:18px 22px 13px;
}
.ucms-complaints .uc-results-title {
  display:flex;
  align-items:center;
  gap:9px;
  color:#e5ecff;
  font-size:12px;
  font-weight:700;
}
.ucms-complaints .uc-count {
  padding:5px 10px;
  color:#83dce9;
  background:rgba(43,195,218,.10);
  border:1px solid rgba(43,195,218,.18);
  border-radius:20px;
  font-size:9px;
  font-weight:700;
}
.ucms-complaints .uc-table-wrap {
  width:100%;
  overflow-x:auto;
}
.ucms-complaints .uc-table {
  width:100%;
  border-collapse:collapse;
  text-align:left;
  white-space:nowrap;
}
.ucms-complaints .uc-table th {
  padding:13px 17px;
  color:#8393b3;
  font-size:9px;
  font-weight:750;
  letter-spacing:.7px;
  text-transform:uppercase;
  background:rgba(255,255,255,.025);
}
.ucms-complaints .uc-table td {
  padding:15px 17px;
  color:#b9c6df;
  font-size:10px;
  border-top:1px solid rgba(153,174,224,.085);
}
.ucms-complaints .uc-table tbody tr {transition:background .2s ease;}
.ucms-complaints .uc-table tbody tr:hover td {
  background:rgba(110,125,220,.055);
}
.ucms-complaints .uc-id {
  display:block;
  color:#82ddeb;
  font-weight:750;
  font-size:10px;
  text-decoration:none;
}
.ucms-complaints .uc-id:hover {text-decoration:underline;}
.ucms-complaints .uc-subject {
  display:block;
  max-width:220px;
  overflow:hidden;
  text-overflow:ellipsis;
  color:#e1e9fc;
  font-weight:600;
}
.ucms-complaints .uc-date {
  display:inline-flex;
  align-items:center;
  gap:6px;
  color:#a1b0cd;
}
.ucms-complaints .uc-row-arrow {
  display:grid;
  place-items:center;
  width:29px;
  height:29px;
  color:#91a5c9;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.13);
  border-radius:9px;
  text-decoration:none;
  transition:.2s;
}
.ucms-complaints .uc-row-arrow:hover {
  color:#76dce9;
  border-color:rgba(73,208,224,.45);
  transform:translateY(-2px);
}
.ucms-complaints .uc-table-foot {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  padding:15px 21px;
  color:#8596b7;
  font-size:10px;
  border-top:1px solid rgba(153,174,224,.10);
}
.ucms-complaints .uc-table-foot span {
  display:flex;
  align-items:center;
  gap:8px;
}
.ucms-complaints .uc-empty {
  padding:30px 15px;
}
.ucms-complaints .uc-error {
  margin:0 21px 15px;
  padding:12px 15px;
  color:#ffbdc6;
  background:rgba(255,72,103,.09);
  border:1px solid rgba(255,92,122,.22);
  border-radius:10px;
  font-size:11px;
}
@media(max-width:850px) {
  .ucms-complaints .uc-filter-content {
    grid-template-columns:1fr 1fr;
  }
  .ucms-complaints .uc-search {grid-column:1/-1;}
}
@media(max-width:600px) {
  .ucms-complaints {gap:15px;}
  .ucms-complaints .uc-head {
    align-items:flex-start;
    flex-direction:column;
    padding:22px 19px;
  }
  .ucms-complaints .uc-head h2 {font-size:22px;}
  .ucms-complaints .uc-filter-content {
    grid-template-columns:1fr;
    padding:14px;
  }
  .ucms-complaints .uc-search {grid-column:auto;}
  .ucms-complaints .uc-panel-head,
  .ucms-complaints .uc-results {padding-left:15px;padding-right:15px;}
}
`;

export default function Complaints() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(params.get("search") || "");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/categories")
      .then((r) => setCategories(r.data.categories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");

    api
      .get("/complaints", { params: { search, status, category } })
      .then((r) => setItems(r.data.complaints))
      .catch((e) =>
        setError(e.response?.data?.message || "Unable to load complaints."),
      )
      .finally(() => setLoading(false));
  }, [search, status, category]);

  const title =
    user.role === "student"
      ? "My complaints"
      : user.role === "staff"
        ? "Assigned complaint queue"
        : user.role === "hod"
          ? "Department complaints"
          : "All university complaints";

  const description =
    user.role === "student"
      ? "Review your submissions and follow their progress."
      : user.role === "hod"
        ? "Review complaints submitted within your department."
        : "Search, filter and manage complaint requests within your access scope.";

  return (
    <div className="ucms-complaints">
      <style>{complaintsStyles}</style>

      <section className="uc-head">
        <div className="uc-head-content">
          <div className="uc-kicker">
            <Sparkles size={14} /> COMPLAINT MANAGEMENT SYSTEM
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        {user.role === "student" && (
          <Link to="/new-complaint" className="uc-new-btn">
            <Plus size={17} /> New complaint <ArrowUpRight size={15} />
          </Link>
        )}
      </section>

      <section className="uc-filter-panel">
        <div className="uc-panel-head">
          <div className="uc-panel-title">
            <div className="uc-panel-icon">
              <SlidersHorizontal size={18} />
            </div>
            <div>
              <h3>Find complaints</h3>
              <p>Search and filter records using the options below.</p>
            </div>
          </div>
          <Filter size={17} color="#8495b8" />
        </div>

        <div className="uc-filter-content">
          <label className="uc-search">
            <Search size={17} />
            <input
              placeholder="Search by ID, title or description"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <label className="uc-select">
            <Filter size={16} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {[
                "Submitted",
                "Under Review",
                "In Progress",
                "Resolved",
                "Rejected/Closed",
              ].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="uc-select">
            <ClipboardList size={16} />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>

        {error && <div className="uc-error">{error}</div>}

        <div className="uc-results">
          <div className="uc-results-title">
            <FileText size={16} /> Complaint records
          </div>
          <span className="uc-count">{loading ? "Loading..." : `${items.length} found`}</span>
        </div>

        {loading ? (
          <div className="uc-empty"><Loading /></div>
        ) : items.length === 0 ? (
          <div className="uc-empty">
            <Empty
              title="No matching complaints"
              text="Try changing your filters, or submit a new complaint."
            />
          </div>
        ) : (
          <div className="uc-table-wrap">
            <table className="uc-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Subject</th>
                  {user.role !== "student" && <th>Submitted by</th>}
                  <th>Category</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <Link className="uc-id" to={`/complaints/${c._id}`}>
                        {c.complaintId}
                      </Link>
                    </td>
                    <td><span className="uc-subject">{c.title}</span></td>
                    {user.role !== "student" && (
                      <td>{c.student?.name || "—"}</td>
                    )}
                    <td>{c.category?.name || "—"}</td>
                    <td>
                      <span className="uc-date">
                        <CalendarDays size={12} />
                        {new Date(c.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td><Status value={c.status} /></td>
                    <td>
                      <Link
                        className="uc-row-arrow"
                        to={`/complaints/${c._id}`}
                        aria-label="Open complaint"
                      >
                        <ArrowUpRight size={16} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="uc-table-foot">
          <span>
            <ClipboardList size={15} />
            {items.length} complaint{items.length === 1 ? "" : "s"} found
          </span>
          <span><RefreshCw size={12} /> Live records</span>
        </div>
      </section>
    </div>
  );
}
