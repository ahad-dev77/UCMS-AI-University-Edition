
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Paperclip,
  ShieldCheck,
  Send,
  FileText,
  Sparkles,
  MapPin,
  FolderOpen,
  UploadCloud,
  X,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";
import api from "../api";

const newComplaintStyles = `
.ucms-new {
  color:#edf2ff;
  display:flex;
  flex-direction:column;
  gap:20px;
  max-width:1050px;
  margin:0 auto;
  padding-bottom:25px;
}
.ucms-new * {box-sizing:border-box;}
.ucms-new .un-back {
  display:inline-flex;
  align-items:center;
  gap:8px;
  width:max-content;
  border:0;
  background:transparent;
  color:#9aafd2;
  font-size:11px;
  font-weight:650;
  cursor:pointer;
  transition:.2s;
}
.ucms-new .un-back:hover {color:#7bdde9;transform:translateX(-3px);}
.ucms-new .un-hero {
  position:relative;
  overflow:hidden;
  padding:27px 30px;
  border-radius:19px;
  background:
    radial-gradient(circle at 90% 10%,rgba(42,201,221,.20),transparent 34%),
    radial-gradient(circle at 65% 120%,rgba(135,88,255,.25),transparent 45%),
    linear-gradient(120deg,#191a3c,#252052 60%,#12334d);
  border:1px solid rgba(155,175,255,.19);
  box-shadow:0 16px 40px rgba(0,0,0,.17);
}
.ucms-new .un-kicker {
  display:flex;
  align-items:center;
  gap:8px;
  color:#a99cff;
  font-size:10px;
  font-weight:800;
  letter-spacing:1.5px;
  margin-bottom:12px;
}
.ucms-new .un-hero h2 {
  color:#f5f6ff;
  font-size:26px;
  font-weight:750;
  margin:0 0 9px;
}
.ucms-new .un-hero p {
  color:#aab7d5;
  font-size:11px;
  line-height:1.8;
  max-width:620px;
  margin:0;
}
.ucms-new .un-security {
  display:flex;
  align-items:center;
  gap:8px;
  margin-top:15px;
  width:max-content;
  max-width:100%;
  padding:8px 11px;
  border:1px solid rgba(58,207,221,.2);
  border-radius:9px;
  background:rgba(48,201,221,.08);
  color:#a8e6ed;
  font-size:10px;
}
.ucms-new .un-form-panel {
  overflow:hidden;
  border-radius:18px;
  background:linear-gradient(145deg,rgba(28,37,66,.94),rgba(16,24,46,.98));
  border:1px solid rgba(153,174,224,.15);
  box-shadow:0 16px 40px rgba(0,0,0,.16);
}
.ucms-new .un-panel-head {
  display:flex;
  align-items:center;
  gap:13px;
  padding:21px 24px;
  border-bottom:1px solid rgba(153,174,224,.11);
}
.ucms-new .un-panel-icon {
  display:grid;
  place-items:center;
  width:43px;
  height:43px;
  flex-shrink:0;
  border-radius:13px;
  color:#8adcf0;
  background:rgba(54,178,220,.13);
  border:1px solid rgba(83,202,226,.16);
}
.ucms-new .un-panel-head h3 {
  color:#edf2ff;
  font-size:14px;
  margin:0 0 5px;
}
.ucms-new .un-panel-head p {
  color:#8495b5;
  font-size:10px;
  margin:0;
}
.ucms-new .un-required {
  margin-left:auto;
  color:#8e9fc0;
  font-size:9px;
  white-space:nowrap;
}
.ucms-new .un-form-body {
  display:flex;
  flex-direction:column;
  gap:19px;
  padding:23px 24px;
}
.ucms-new .un-field {
  display:flex;
  flex-direction:column;
  gap:8px;
  min-width:0;
}
.ucms-new .un-field label {
  color:#d8e2f7;
  font-size:11px;
  font-weight:650;
}
.ucms-new .un-field label span {color:#ff8da7;}
.ucms-new .un-field input,
.ucms-new .un-field select,
.ucms-new .un-field textarea {
  width:100%;
  min-width:0;
  color:#edf2ff;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.18);
  border-radius:11px;
  outline:none;
  padding:13px 14px;
  font-family:inherit;
  font-size:11px;
  transition:.22s ease;
}
.ucms-new .un-field input,
.ucms-new .un-field select {height:45px;}
.ucms-new .un-field textarea {
  min-height:145px;
  resize:vertical;
  line-height:1.7;
}
.ucms-new .un-field input::placeholder,
.ucms-new .un-field textarea::placeholder {color:#7487a9;}
.ucms-new .un-field select {cursor:pointer;}
.ucms-new .un-field select option {
  background:#1a2140;
  color:#edf2ff;
}
.ucms-new .un-field input:focus,
.ucms-new .un-field select:focus,
.ucms-new .un-field textarea:focus {
  border-color:rgba(83,207,226,.65);
  background:rgba(87,112,190,.10);
  box-shadow:0 0 0 3px rgba(83,207,226,.07);
}
.ucms-new .un-field-hint {
  color:#8293b3;
  font-size:9px;
  line-height:1.6;
}
.ucms-new .un-field-icon {
  display:flex;
  align-items:center;
  gap:8px;
}
.ucms-new .un-form-row {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:16px;
}
.ucms-new .un-description-top {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
}
.ucms-new .un-description-top small {
  color:#778bab;
  font-size:9px;
}
.ucms-new .un-upload {
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:9px;
  min-height:145px;
  padding:20px;
  color:#8c9fbe;
  text-align:center;
  border:1px dashed rgba(123,166,222,.35);
  border-radius:13px;
  background:rgba(255,255,255,.025);
  cursor:pointer;
  transition:.23s ease;
}
.ucms-new .un-upload:hover {
  background:rgba(91,120,202,.08);
  border-color:#60cddd;
}
.ucms-new .un-upload-icon {
  display:grid;
  place-items:center;
  width:43px;
  height:43px;
  color:#8cceff;
  border-radius:13px;
  background:rgba(67,160,255,.12);
}
.ucms-new .un-upload b {
  color:#dce7fb;
  font-size:11px;
}
.ucms-new .un-upload span {
  color:#7f91b2;
  font-size:9px;
}
.ucms-new .un-upload input {
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  opacity:0;
  cursor:pointer;
}
.ucms-new .un-file-list {
  display:flex;
  flex-direction:column;
  gap:8px;
  margin-top:10px;
}
.ucms-new .un-file-item {
  display:flex;
  align-items:center;
  gap:10px;
  padding:10px 12px;
  color:#b9c9e5;
  background:rgba(255,255,255,.035);
  border:1px solid rgba(153,174,224,.12);
  border-radius:10px;
  font-size:10px;
}
.ucms-new .un-file-item span {
  flex:1;
  min-width:0;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.ucms-new .un-file-item button {
  display:grid;
  place-items:center;
  padding:5px;
  color:#ff9cae;
  border:0;
  border-radius:7px;
  background:rgba(255,80,110,.09);
  cursor:pointer;
}
.ucms-new .un-privacy {
  display:flex;
  align-items:flex-start;
  gap:12px;
  padding:15px 16px;
  border-radius:12px;
  color:#a8dfe7;
  background:rgba(42,186,204,.065);
  border:1px solid rgba(70,196,215,.17);
}
.ucms-new .un-privacy-icon {
  flex-shrink:0;
  color:#67d8e5;
}
.ucms-new .un-privacy b {
  display:block;
  color:#d9f1f5;
  font-size:10px;
  margin-bottom:5px;
}
.ucms-new .un-privacy span {
  color:#8ea8c4;
  font-size:9px;
  line-height:1.7;
}
.ucms-new .un-error {
  margin:18px 24px 0;
  padding:12px 14px;
  color:#ffbdc6;
  background:rgba(255,72,103,.09);
  border:1px solid rgba(255,92,122,.22);
  border-radius:10px;
  font-size:11px;
}
.ucms-new .un-actions {
  display:flex;
  justify-content:flex-end;
  align-items:center;
  gap:11px;
  padding-top:17px;
  border-top:1px solid rgba(153,174,224,.10);
}
.ucms-new .un-btn {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:9px;
  min-height:43px;
  padding:11px 18px;
  border-radius:11px;
  font-family:inherit;
  font-size:10px;
  font-weight:700;
  cursor:pointer;
  transition:.23s ease;
}
.ucms-new .un-cancel {
  color:#b5c3dd;
  background:rgba(255,255,255,.045);
  border:1px solid rgba(153,174,224,.17);
}
.ucms-new .un-cancel:hover {
  color:#fff;
  background:rgba(255,255,255,.09);
}
.ucms-new .un-submit {
  color:white;
  background:linear-gradient(110deg,#7959f6,#9a56e8,#20baca);
  border:1px solid rgba(255,255,255,.22);
  box-shadow:0 8px 24px rgba(94,91,237,.23);
}
.ucms-new .un-submit:hover:not(:disabled) {
  transform:translateY(-2px);
  box-shadow:0 12px 28px rgba(60,184,220,.25);
}
.ucms-new .un-submit:disabled {
  opacity:.6;
  cursor:not-allowed;
}
@media(max-width:650px) {
  .ucms-new {gap:15px;}
  .ucms-new .un-hero {padding:22px 19px;}
  .ucms-new .un-hero h2 {font-size:22px;}
  .ucms-new .un-panel-head {padding:17px;}
  .ucms-new .un-form-body {padding:17px;}
  .ucms-new .un-form-row {grid-template-columns:1fr;}
  .ucms-new .un-required {display:none;}
  .ucms-new .un-actions {flex-direction:column-reverse;}
  .ucms-new .un-btn {width:100%;}
}
`;

export default function NewComplaint() {
  const nav = useNavigate();

  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: "",
    category: "",
    location: "",
    description: "",
  });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get("/categories")
      .then((r) => setCategories(r.data.categories))
      .catch(() => setError("Could not load complaint categories."));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const body = new FormData();

      Object.entries(form).forEach(([k, v]) => body.append(k, v));
      files.forEach((f) => body.append("attachments", f));

      const { data } = await api.post("/complaints", body, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      nav(`/complaints/${data.complaint._id}`, {
        state: { success: data.message },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not submit complaint. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleFiles = (e) => {
    setFiles(Array.from(e.target.files || []).slice(0, 3));
    e.target.value = "";
  };

  const removeFile = (index) => {
    setFiles((current) => current.filter((_, i) => i !== index));
  };

  return (
    <div className="ucms-new">
      <style>{newComplaintStyles}</style>

      <button type="button" className="un-back" onClick={() => nav(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <section className="un-hero">
        <div className="un-kicker">
          <Sparkles size={14} /> STUDENT SUPPORT CENTER
        </div>
        <h2>Submit a complaint</h2>
        <p>
          Tell us about the issue you are facing. Provide accurate details
          so the university team can review and resolve your concern.
        </p>
        <div className="un-security">
          <ShieldCheck size={15} />
          Secure and confidential complaint submission
        </div>
      </section>

      <form className="un-form-panel" onSubmit={submit}>
        <div className="un-panel-head">
          <div className="un-panel-icon">
            <FileText size={21} />
          </div>
          <div>
            <h3>Complaint information</h3>
            <p>Provide the information needed to process your request.</p>
          </div>
          <span className="un-required">* Required fields</span>
        </div>

        {error && <div className="un-error">{error}</div>}

        <div className="un-form-body">
          <div className="un-field">
            <label>Complaint subject <span>*</span></label>
            <input
              required
              maxLength="150"
              placeholder="Briefly describe your concern"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
            <div className="un-field-hint">
              Write a short and clear title for your complaint.
            </div>
          </div>

          <div className="un-form-row">
            <div className="un-field">
              <label>
                <span className="un-field-icon">
                  <FolderOpen size={14} /> Complaint category <span>*</span>
                </span>
              </label>
              <select
                required
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              >
                <option value="">Select a category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="un-field">
              <label>
                <span className="un-field-icon">
                  <MapPin size={14} /> Location / department
                </span>
              </label>
              <input
                placeholder="Where did this happen?"
                value={form.location}
                onChange={(e) =>
                  setForm({ ...form, location: e.target.value })
                }
              />
            </div>
          </div>

          <div className="un-field">
            <div className="un-description-top">
              <label>Description <span>*</span></label>
              <small>10–5000 characters</small>
            </div>
            <textarea
              required
              minLength="10"
              maxLength="5000"
              rows="6"
              placeholder="Describe your complaint in detail. Include relevant dates, events and the outcome you are requesting..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <div className="un-field-hint">
              Include relevant details, dates and what outcome you are requesting.
            </div>
          </div>

          <div className="un-field">
            <label>
              <span className="un-field-icon">
                <Paperclip size={14} /> Supporting documents (optional)
              </span>
            </label>
            <label className="un-upload">
              <div className="un-upload-icon">
                <UploadCloud size={21} />
              </div>
              <b>Choose files to attach</b>
              <span>JPG, PNG or PDF · Up to 3 files · Maximum 5 MB each</span>
              <input
                type="file"
                accept="image/jpeg,image/png,application/pdf"
                multiple
                onChange={handleFiles}
              />
            </label>

            {files.length > 0 && (
              <div className="un-file-list">
                {files.map((f, index) => (
                  <div className="un-file-item" key={`${f.name}-${index}`}>
                    <FileText size={16} />
                    <span>
                      {f.name} · {(f.size / 1024 / 1024).toFixed(1)} MB
                    </span>
                    <button
                      type="button"
                      aria-label="Remove attachment"
                      onClick={() => removeFile(index)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="un-privacy">
            <div className="un-privacy-icon">
              <LockKeyhole size={19} />
            </div>
            <div>
              <b>Your privacy matters</b>
              <span>
                Your complaint and personal details are only accessible to
                you and authorized university staff.
              </span>
            </div>
          </div>

          <div className="un-actions">
            <button
              type="button"
              className="un-btn un-cancel"
              onClick={() => nav(-1)}
            >
              Cancel
            </button>

            <button className="un-btn un-submit" disabled={busy}>
              {busy ? "Submitting..." : "Submit complaint"}
              {busy ? (
                <FileText size={15} />
              ) : (
                <Send size={15} />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
