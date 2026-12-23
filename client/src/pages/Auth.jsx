
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Building2,
  Users,
  Sparkles,
  Shield,
  BookOpen,
  Fingerprint,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const portals = [
  { role: "admin", title: "University Admin", desc: "University-wide control", icon: ShieldCheck },
  { role: "hod", title: "HOD", desc: "Department management", icon: Building2 },
  { role: "staff", title: "Staff", desc: "Complaint operations", icon: Users },
  { role: "student", title: "Student", desc: "Submit and track cases", icon: GraduationCap },
];

const authStyles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap');

.ucms-auth {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #080b18;
  color: #f5f7ff;
  font-family: 'Inter', sans-serif;
  position: relative;
  overflow: hidden;
}
.ucms-auth * { box-sizing: border-box; }
.ucms-auth::before {
  content: "";
  position: fixed;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: #663cff;
  filter: blur(180px);
  opacity: .19;
  top: -180px;
  right: -100px;
  pointer-events: none;
}
.ucms-auth::after {
  content: "";
  position: fixed;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: #00d4e8;
  filter: blur(170px);
  opacity: .12;
  bottom: -180px;
  left: -100px;
  pointer-events: none;
}
.ucms-left {
  min-height: 100vh;
  padding: 48px 9%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  z-index: 1;
  border-right: 1px solid rgba(255,255,255,.07);
  background:
    radial-gradient(ellipse at 20% 30%,rgba(105,75,255,.19),transparent 55%),
    radial-gradient(ellipse at 80% 80%,rgba(0,207,224,.10),transparent 50%),
    linear-gradient(145deg,#10152c,#0b1021 65%,#11132b);
}
.ucms-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}
.ucms-logo {
  width: 49px;
  height: 49px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  color: white;
  background: linear-gradient(135deg,#7160ff,#24c9dc);
  box-shadow: 0 8px 28px rgba(91,103,255,.32);
}
.ucms-brand b {
  display: block;
  font: 800 21px 'Outfit',sans-serif;
  letter-spacing: 1px;
}
.ucms-brand small {
  display: block;
  color: #8e9bb9;
  font-size: 11px;
  margin-top: 3px;
  letter-spacing: .4px;
}
.ucms-hero { max-width: 560px; margin: 50px auto; }
.ucms-tag {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: 1px solid rgba(140,133,255,.27);
  background: rgba(110,91,255,.09);
  color: #b5aaff;
  padding: 10px 15px;
  border-radius: 30px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.6px;
}
.ucms-hero h2 {
  font: 700 clamp(38px,4.4vw,61px)/1.13 'Outfit',sans-serif;
  letter-spacing: -2px;
  margin: 28px 0 20px;
}
.ucms-hero h2 span {
  background: linear-gradient(100deg,#9a8bff,#52dce8);
  color: transparent;
  background-clip: text;
}
.ucms-hero p {
  max-width: 440px;
  color: #9ba8c4;
  font-size: 14px;
  line-height: 1.9;
}
.ucms-feature-list {
  display: grid;
  gap: 15px;
  margin-top: 38px;
}
.ucms-feature {
  display: flex;
  align-items: center;
  gap: 13px;
  color: #cbd5eb;
  font-size: 13px;
}
.ucms-feature-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  color: #7be0e9;
  background: rgba(61,205,222,.09);
  border: 1px solid rgba(61,205,222,.17);
}
.ucms-left-footer {
  color: #64718e;
  font-size: 11px;
  letter-spacing: .4px;
}
.ucms-right {
  min-height: 100vh;
  padding: 45px 7%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  background: radial-gradient(ellipse at center,rgba(95,76,191,.09),transparent 65%);
}
.ucms-card {
  width: 100%;
  max-width: 530px;
  padding: 36px;
  border-radius: 25px;
  background: linear-gradient(145deg,rgba(29,37,68,.91),rgba(15,21,43,.94));
  border: 1px solid rgba(172,185,255,.17);
  box-shadow: 0 30px 90px rgba(0,0,0,.42),inset 0 1px rgba(255,255,255,.07);
  backdrop-filter: blur(25px);
  animation: ucms-appear .65s ease both;
}
@keyframes ucms-appear {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}
.ucms-eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9c91ff;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.7px;
  margin-bottom: 16px;
}
.ucms-card h1 {
  font: 700 31px 'Outfit',sans-serif;
  letter-spacing: -.8px;
  margin: 0 0 9px;
  color: #f5f6ff;
}
.ucms-sub {
  color: #99a7c5;
  font-size: 12px;
  line-height: 1.7;
  margin: 0 0 25px;
}
.ucms-portal-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 11px;
  margin-bottom: 17px;
}
.ucms-portal {
  min-width: 0;
  min-height: 75px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 13px;
  text-align: left;
  color: #dce5ff;
  background: rgba(255,255,255,.035);
  border: 1px solid rgba(165,181,229,.13);
  cursor: pointer;
  transition: .25s ease;
}
.ucms-portal:hover {
  transform: translateY(-3px);
  border-color: rgba(94,218,231,.48);
  background: rgba(92,109,211,.12);
}
.ucms-portal.active {
  border-color: rgba(105,222,235,.7);
  background: linear-gradient(120deg,rgba(102,103,255,.22),rgba(38,202,218,.12));
  box-shadow: 0 0 22px rgba(70,188,226,.09);
}
.ucms-portal-icon {
  width: 35px;
  height: 35px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 10px;
  color: #9c9aff;
  background: rgba(117,106,255,.13);
}
.ucms-portal.active .ucms-portal-icon {
  color: #75e2ec;
  background: rgba(47,207,222,.12);
}
.ucms-portal-copy { min-width: 0; }
.ucms-portal-copy b {
  display: block;
  font-size: 11px;
  margin-bottom: 5px;
  color: #f1f4ff;
}
.ucms-portal-copy small {
  display: block;
  color: #8e9dbd;
  font-size: 9px;
  line-height: 1.4;
}
.ucms-selected {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 14px;
  margin-bottom: 22px;
  border-radius: 12px;
  background: rgba(107,115,255,.075);
  border: 1px solid rgba(138,154,255,.15);
}
.ucms-selected-icon { color: #69dbe8; }
.ucms-selected b {
  display: block;
  font-size: 11px;
  color: #eaf0ff;
}
.ucms-selected small {
  display: block;
  color: #8c9bb9;
  font-size: 9px;
  margin-top: 4px;
}
.ucms-field { display: block; margin-bottom: 17px; }
.ucms-field > span {
  display: block;
  color: #cbd5ed;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 8px;
}
.ucms-input-wrap {
  min-height: 49px;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 14px;
  border: 1px solid rgba(161,179,226,.17);
  border-radius: 12px;
  background: rgba(255,255,255,.035);
  color: #8294bb;
  transition: .25s;
}
.ucms-input-wrap:focus-within {
  border-color: #5ed8e6;
  background: rgba(87,120,208,.10);
  box-shadow: 0 0 0 3px rgba(72,205,221,.08);
}
.ucms-input-wrap input {
  width: 100%;
  min-width: 0;
  background: transparent;
  outline: none;
  border: 0;
  color: white;
  font: 12px 'Inter',sans-serif;
}
.ucms-input-wrap input::placeholder { color: #71809e; }
.ucms-reveal {
  border: 0;
  background: transparent;
  color: #92a4c7;
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 3px;
}
.ucms-submit {
  width: 100%;
  min-height: 51px;
  margin-top: 7px;
  border: 1px solid rgba(255,255,255,.2);
  border-radius: 13px;
  color: white;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .3px;
  cursor: pointer;
  background: linear-gradient(105deg,#655cf5,#8a61e9,#20baca);
  box-shadow: 0 10px 27px rgba(93,91,235,.25),inset 0 1px rgba(255,255,255,.2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: .25s;
}
.ucms-submit:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 14px 32px rgba(76,180,223,.28);
}
.ucms-submit:disabled { opacity: .6; cursor: not-allowed; }
.ucms-bottom {
  text-align: center;
  color: #9aa8c5;
  font-size: 11px;
  margin-top: 22px;
}
.ucms-bottom a {
  color: #69dce7;
  text-decoration: none;
  font-weight: 700;
}
.ucms-bottom a:hover { text-decoration: underline; }
.ucms-secure {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  color: #7889aa;
  font-size: 9px;
  margin-top: 22px;
  text-align: center;
}
.ucms-alert {
  padding: 11px 13px;
  margin-bottom: 17px;
  border-radius: 10px;
  color: #ffb7c1;
  background: rgba(255,72,103,.09);
  border: 1px solid rgba(255,92,122,.22);
  font-size: 11px;
}
.ucms-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.ucms-signup-card { max-width: 590px; padding: 30px; }
.ucms-signup-card .ucms-sub { margin-bottom: 20px; }
.ucms-signup-card .ucms-field { margin-bottom: 13px; }
.ucms-signup-card .ucms-input-wrap { min-height: 44px; }
@media(max-width:900px) {
  .ucms-auth { grid-template-columns: 1fr; }
  .ucms-left { display: none; }
  .ucms-right { padding: 30px 18px; min-height: 100vh; }
  .ucms-card { max-width: 530px; }
}
@media(max-width:480px) {
  .ucms-card { padding: 24px 19px; border-radius: 19px; }
  .ucms-card h1 { font-size: 27px; }
  .ucms-portal-grid { gap: 8px; }
  .ucms-portal { padding: 10px 8px; gap: 7px; }
  .ucms-portal-icon { width: 30px; height: 30px; }
  .ucms-portal-copy b { font-size: 10px; }
  .ucms-portal-copy small { font-size: 8px; }
  .ucms-form-row { grid-template-columns: 1fr; gap: 0; }
}
`;

export function Login() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  const [portal, setPortal] = useState("student");
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login({ ...form, portal });
      nav("/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  };

  const selected = portals.find((p) => p.role === portal);

  return (
    <AuthFrame>
      <div className="ucms-card">
        <div className="ucms-eyebrow">
          <Sparkles size={14} /> SECURE UNIVERSITY ACCESS
        </div>

        <h1>Welcome back.</h1>
        <p className="ucms-sub">
          Select your university portal and sign in to continue.
        </p>

        <div className="ucms-portal-grid">
          {portals.map(({ role, title, desc, icon: Icon }) => (
            <button
              type="button"
              key={role}
              onClick={() => {
                setPortal(role);
                setError("");
              }}
              className={`ucms-portal ${portal === role ? "active" : ""}`}
            >
              <span className="ucms-portal-icon">
                <Icon size={18} />
              </span>
              <span className="ucms-portal-copy">
                <b>{title}</b>
                <small>{desc}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="ucms-selected">
          <span className="ucms-selected-icon">
            <selected.icon size={18} />
          </span>
          <div>
            <b>{selected.title} portal selected</b>
            <small>Secure access to your workspace</small>
          </div>
        </div>

        {error && <div className="ucms-alert">{error}</div>}

        <form onSubmit={submit}>
          <label className="ucms-field">
            <span>University email</span>
            <div className="ucms-input-wrap">
              <Mail size={17} />
              <input
                type="email"
                placeholder="name@university.edu"
                autoComplete="username"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </label>

          <label className="ucms-field">
            <span>Password</span>
            <div className="ucms-input-wrap">
              <LockKeyhole size={17} />
              <input
                type={show ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="ucms-reveal"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          <button className="ucms-submit" disabled={busy}>
            {busy ? "Signing in..." : `Continue as ${selected.title}`}
            <ArrowRight size={17} />
          </button>
        </form>

        {portal === "student" && (
          <div className="ucms-bottom">
            New student? <Link to="/signup">Create a student account</Link>
          </div>
        )}

        <div className="ucms-secure">
          <Shield size={13} />
          Encrypted sign-in · Role-based access · Department privacy
        </div>
      </div>
    </AuthFrame>
  );
}

export function Signup() {
  const { user, signup } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    studentId: "",
    department: "",
    program: "",
    semester: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      return setError("Passwords do not match.");
    }

    setBusy(true);
    try {
      await signup(form);
      nav("/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create account.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthFrame>
      <div className="ucms-card ucms-signup-card">
        <div className="ucms-eyebrow">
          <Sparkles size={14} /> STUDENT REGISTRATION
        </div>

        <h1>Create your account.</h1>
        <p className="ucms-sub">
          Join UCMS AI to submit and track university complaints.
        </p>

        {error && <div className="ucms-alert">{error}</div>}

        <form onSubmit={submit}>
          <label className="ucms-field">
            <span>Full name</span>
            <div className="ucms-input-wrap">
              <UserRound size={16} />
              <input
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
          </label>

          <label className="ucms-field">
            <span>University email</span>
            <div className="ucms-input-wrap">
              <Mail size={16} />
              <input
                required
                type="email"
                placeholder="name@university.edu"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </label>

          <div className="ucms-form-row">
            <label className="ucms-field">
              <span>Student ID</span>
              <div className="ucms-input-wrap">
                <BookOpen size={16} />
                <input
                  required
                  placeholder="CS-2026-001"
                  value={form.studentId}
                  onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                />
              </div>
            </label>

            <label className="ucms-field">
              <span>Department</span>
              <div className="ucms-input-wrap">
                <Building2 size={16} />
                <input
                  required
                  placeholder="Computer Science"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                />
              </div>
            </label>
          </div>

          <div className="ucms-form-row">
            <label className="ucms-field">
              <span>Program</span>
              <div className="ucms-input-wrap">
                <GraduationCap size={16} />
                <input
                  placeholder="BS Computer Science"
                  value={form.program}
                  onChange={(e) => setForm({ ...form, program: e.target.value })}
                />
              </div>
            </label>

            <label className="ucms-field">
              <span>Semester</span>
              <div className="ucms-input-wrap">
                <BookOpen size={16} />
                <input
                  placeholder="5th"
                  value={form.semester}
                  onChange={(e) => setForm({ ...form, semester: e.target.value })}
                />
              </div>
            </label>
          </div>

          <label className="ucms-field">
            <span>Password</span>
            <div className="ucms-input-wrap">
              <LockKeyhole size={16} />
              <input
                required
                minLength="8"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="ucms-reveal"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          <label className="ucms-field">
            <span>Confirm password</span>
            <div className="ucms-input-wrap">
              <Fingerprint size={16} />
              <input
                required
                type="password"
                placeholder="Re-enter password"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              />
            </div>
          </label>

          <button className="ucms-submit" disabled={busy}>
            {busy ? "Creating account..." : "Create student account"}
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="ucms-bottom">
          Already registered? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </AuthFrame>
  );
}

function AuthFrame({ children }) {
  return (
    <div className="ucms-auth">
      <style>{authStyles}</style>

      <section className="ucms-left">
        <div className="ucms-brand">
          <div className="ucms-logo">
            <GraduationCap size={27} />
          </div>
          <div>
            <b>UCMS AI</b>
            <small>UNIVERSITY COMPLAINT MANAGEMENT</small>
          </div>
        </div>

        <div className="ucms-hero">
          <div className="ucms-tag">
            <Sparkles size={14} /> SMART UNIVERSITY EXPERIENCE
          </div>

          <h2>
            One campus.
            <br />
            <span>Every voice matters.</span>
          </h2>

          <p>
            A smarter and more connected university experience.
            Raise concerns, follow progress, and help build a better campus
            through one secure platform.
          </p>

          <div className="ucms-feature-list">
            <div className="ucms-feature">
              <span className="ucms-feature-icon"><ShieldCheck size={17} /></span>
              Secure role-based access
            </div>
            <div className="ucms-feature">
              <span className="ucms-feature-icon"><GraduationCap size={17} /></span>
              Student-first support system
            </div>
            <div className="ucms-feature">
              <span className="ucms-feature-icon"><CheckCircle2 size={17} /></span>
              Transparent complaint tracking
            </div>
          </div>
        </div>

        <div className="ucms-left-footer">
          © UCMS AI · A smarter, more connected campus
        </div>
      </section>

      <section className="ucms-right">
        {children}
      </section>
    </div>
  );
}
