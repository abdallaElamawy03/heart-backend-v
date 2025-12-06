import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useAuth from "../hooks/useAuth";
import useTheme from "../hooks/useTheme";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useState } from "react";
import "./App.css";

const CardiacDiagnosis = () => {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [scanType, setScanType] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [previousScans, setPreviousScans] = useState([
    {
      date: "Mar 15, 2023",
      diagnosis: "Normal Findings",
      confidence: "99.2%",
      scanType: "Chest X-Ray",
    },
    {
      date: "Jan 22, 2023",
      diagnosis: "Mild Cardiomegaly",
      confidence: "96.5%",
      scanType: "Chest X-Ray",
    },
    {
      date: "Nov 5, 2022",
      diagnosis: "Normal Findings",
      confidence: "98.1%",
      scanType: "CT Scan",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const navigate = useNavigate();
  const { auth } = useAuth();
  const axiosPrivate = useAxiosPrivate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    // Validate file size (50MB max)
    if (file.size > 50 * 1024 * 1024) {
      alert(t("cardiacDiagnosis.uploadSection.errors.fileSize"));
      return;
    }

    // Validate file type
    const validTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/tiff",
      "application/dicom",
    ];
    const fileExt = file.name.split(".").pop().toLowerCase();
    const validExts = ["png", "jpg", "jpeg", "tiff", "tif", "dcm", "dicom"];

    if (!validTypes.includes(file.type) && !validExts.includes(fileExt)) {
      alert(t("cardiacDiagnosis.uploadSection.errors.fileType"));
      return;
    }

    setSelectedImage(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedImage) {
      alert(t("cardiacDiagnosis.uploadSection.errors.uploadFailed"));
      return;
    }

    if (!age || !gender || !scanType) {
      alert(t("cardiacDiagnosis.patientInfo.title"));
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      setTimeout(() => {
        setDiagnosisResult({
          diagnosis: "Normal Findings",
          confidence: 98.7,
          details:
            "No significant abnormalities detected in the cardiac region.",
          recommendations: [
            "Continue regular monitoring",
            "Maintain healthy lifestyle",
            "Follow-up in 6 months",
          ],
        });
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error("Error during diagnosis:", error);
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: theme === "dark" ? "#0f172a" : "#f8fafc" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-3xl font-bold mb-2"
            style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
          >
            {t("cardiacDiagnosis.title")}
          </h1>
          <p
            className="text-lg"
            style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
          >
            {t("cardiacDiagnosis.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Upload Medical Image & Image Preview - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload Medical Image */}
            <div
              className="rounded-2xl p-6 border"
              style={{
                background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                  }}
                >
                  <i className="fas fa-cloud-upload-alt text-white"></i>
                </div>
                <h2
                  className="text-xl font-bold"
                  style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                >
                  {t("cardiacDiagnosis.uploadSection.title")}
                </h2>
              </div>

              {/* Drag & Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className="border-2 border-dashed rounded-xl p-12 text-center transition-all"
                style={{
                  borderColor: dragActive
                    ? "#3b82f6"
                    : theme === "dark"
                    ? "#3b82f6"
                    : "#93c5fd",
                  background: dragActive
                    ? theme === "dark"
                      ? "rgba(59, 130, 246, 0.1)"
                      : "rgba(59, 130, 246, 0.05)"
                    : "transparent",
                }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 mb-4 flex items-center justify-center">
                    <i
                      className="fas fa-file-medical text-5xl"
                      style={{ color: "#3b82f6" }}
                    ></i>
                  </div>
                  <h3
                    className="text-xl font-semibold mb-2"
                    style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                  >
                    {t("cardiacDiagnosis.uploadSection.dragDrop")}
                  </h3>
                  <p
                    className="text-sm mb-4"
                    style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                  >
                    {t("cardiacDiagnosis.uploadSection.supportedFormats")}
                  </p>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*,.dcm,.dicom"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <div
                      className="px-6 py-3 rounded-lg text-white font-semibold transition-all"
                      style={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                      }}
                    >
                      <i className="fas fa-folder-open mr-2"></i>
                      {t("cardiacDiagnosis.uploadSection.browse")}
                    </div>
                  </label>
                  <p
                    className="text-xs mt-4"
                    style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
                  >
                    Max file size: 50MB
                  </p>
                </div>
              </div>
            </div>

            {/* Image Preview */}
            <div
              className="rounded-2xl p-6 border"
              style={{
                background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
              }}
            >
              <h3
                className="text-lg font-bold mb-4"
                style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
              >
                {t("cardiacDiagnosis.imagePreview.title")}
              </h3>
              <div
                className="rounded-xl p-12 flex items-center justify-center min-h-[300px]"
                style={{
                  background:
                    theme === "dark" ? "rgba(15, 23, 42, 0.5)" : "#f1f5f9",
                }}
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-[400px] rounded-lg"
                  />
                ) : (
                  <div className="text-center">
                    <i
                      className="fas fa-image text-6xl mb-4"
                      style={{
                        color: theme === "dark" ? "#475569" : "#cbd5e1",
                      }}
                    ></i>
                    <p
                      style={{
                        color: theme === "dark" ? "#64748b" : "#94a3b8",
                      }}
                    >
                      {t("cardiacDiagnosis.imagePreview.noImage")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Patient Information */}
          <div
            className="rounded-2xl p-6 border"
            style={{
              background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
              borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                }}
              >
                <i className="fas fa-user-injured text-white"></i>
              </div>
              <h2
                className="text-xl font-bold"
                style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
              >
                {t("cardiacDiagnosis.patientInfo.title")}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Patient Name */}
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: theme === "dark" ? "#d1d5db" : "#374151" }}
                >
                  Patient Name
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient full name"
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  style={{
                    background:
                      theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                    color: theme === "dark" ? "#fff" : "#0f172a",
                  }}
                />
              </div>

              {/* Age */}
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: theme === "dark" ? "#d1d5db" : "#374151" }}
                >
                  {t("cardiacDiagnosis.patientInfo.age")}
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={t("cardiacDiagnosis.patientInfo.agePlaceholder")}
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  style={{
                    background:
                      theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                    color: theme === "dark" ? "#fff" : "#0f172a",
                  }}
                />
              </div>

              {/* Gender */}
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: theme === "dark" ? "#d1d5db" : "#374151" }}
                >
                  {t("cardiacDiagnosis.patientInfo.gender")}
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  style={{
                    background:
                      theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                    color: theme === "dark" ? "#fff" : "#0f172a",
                  }}
                >
                  <option value="">
                    {t("cardiacDiagnosis.patientInfo.selectGender")}
                  </option>
                  <option value="male">
                    {t("cardiacDiagnosis.patientInfo.male")}
                  </option>
                  <option value="female">
                    {t("cardiacDiagnosis.patientInfo.female")}
                  </option>
                </select>
              </div>

              {/* Scan Type */}
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: theme === "dark" ? "#d1d5db" : "#374151" }}
                >
                  {t("cardiacDiagnosis.patientInfo.scanType")}
                </label>
                <select
                  value={scanType}
                  onChange={(e) => setScanType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  style={{
                    background:
                      theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                    color: theme === "dark" ? "#fff" : "#0f172a",
                  }}
                >
                  <option value="">
                    {t("cardiacDiagnosis.patientInfo.selectScanType")}
                  </option>
                  <option value="xray">
                    {t("cardiacDiagnosis.patientInfo.xRay")}
                  </option>
                  <option value="ct">
                    {t("cardiacDiagnosis.patientInfo.ctScan")}
                  </option>
                  <option value="mri">
                    {t("cardiacDiagnosis.patientInfo.mri")}
                  </option>
                  <option value="ecg">
                    {t("cardiacDiagnosis.patientInfo.ecg")}
                  </option>
                </select>
              </div>

              {/* Clinical Notes */}
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: theme === "dark" ? "#d1d5db" : "#374151" }}
                >
                  {t("cardiacDiagnosis.patientInfo.clinicalNotes")}
                </label>
                <textarea
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  placeholder={t(
                    "cardiacDiagnosis.patientInfo.clinicalNotesPlaceholder"
                  )}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                  style={{
                    background:
                      theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                    color: theme === "dark" ? "#fff" : "#0f172a",
                  }}
                />
                <p
                  className="text-xs mt-2"
                  style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
                >
                  Include symptoms, history, or other relevant information
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-lg text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
                style={{
                  background: loading
                    ? "#64748b"
                    : "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    {t("cardiacDiagnosis.uploadSection.analyzing")}
                  </>
                ) : (
                  <>
                    <i className="fas fa-brain"></i>
                    {t("cardiacDiagnosis.patientInfo.analyzeButton")}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Diagnosis Results */}
          {diagnosisResult && (
            <div
              className="rounded-2xl p-6 border"
              style={{
                background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                    }}
                  >
                    <i className="fas fa-file-medical-alt text-white"></i>
                  </div>
                  <h2
                    className="text-xl font-bold"
                    style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                  >
                    {t("cardiacDiagnosis.results.title")}
                  </h2>
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-4 py-2 rounded-lg border transition-colors flex items-center gap-2"
                    style={{
                      borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                      color: theme === "dark" ? "#fff" : "#1e293b",
                    }}
                  >
                    <i className="fas fa-download"></i>
                    Export
                  </button>
                  <button
                    className="px-4 py-2 rounded-lg border transition-colors flex items-center gap-2"
                    style={{
                      borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                      color: theme === "dark" ? "#fff" : "#1e293b",
                    }}
                  >
                    <i className="fas fa-share"></i>
                    Share
                  </button>
                </div>
              </div>

              <div
                className="p-6 rounded-xl mb-6"
                style={{
                  background:
                    theme === "dark"
                      ? "rgba(16, 185, 129, 0.1)"
                      : "rgba(16, 185, 129, 0.05)",
                  border: `1px solid ${
                    theme === "dark"
                      ? "rgba(16, 185, 129, 0.3)"
                      : "rgba(16, 185, 129, 0.2)"
                  }`,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3
                    className="text-lg font-bold"
                    style={{ color: theme === "dark" ? "#10b981" : "#059669" }}
                  >
                    {diagnosisResult.diagnosis}
                  </h3>
                  <span
                    className="px-4 py-1 rounded-full text-sm font-semibold"
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(16, 185, 129, 0.2)"
                          : "rgba(16, 185, 129, 0.1)",
                      color: theme === "dark" ? "#10b981" : "#059669",
                    }}
                  >
                    {diagnosisResult.confidence}%{" "}
                    {t("cardiacDiagnosis.results.confidence")}
                  </span>
                </div>
                <p style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}>
                  {diagnosisResult.details}
                </p>
              </div>
            </div>
          )}

          {/* Previous Patient Scans */}
          <div
            className="rounded-2xl p-6 border"
            style={{
              background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
              borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-xl font-bold"
                style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
              >
                {t("cardiacDiagnosis.previousScans.title")}
              </h2>
              <button
                className="px-4 py-2 rounded-lg border transition-colors flex items-center gap-2 text-sm"
                style={{
                  borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                  color: theme === "dark" ? "#fff" : "#1e293b",
                }}
              >
                <i className="fas fa-history"></i>
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previousScans.map((scan, index) => (
                <div
                  key={index}
                  className="rounded-xl p-5 border transition-all hover:shadow-lg cursor-pointer"
                  style={{
                    background:
                      theme === "dark" ? "rgba(15, 23, 42, 0.5)" : "#f8fafc",
                    borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                  }}
                >
                  <p
                    className="text-sm mb-3"
                    style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                  >
                    {scan.date}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <h3
                      className="font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      {scan.diagnosis}
                    </h3>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: "rgba(59, 130, 246, 0.1)",
                        color: "#3b82f6",
                      }}
                    >
                      {scan.confidence}
                    </span>
                  </div>
                  <div
                    className="rounded-lg p-12 flex items-center justify-center"
                    style={{
                      background:
                        theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#e2e8f0",
                    }}
                  >
                    <div className="text-center">
                      <i
                        className="fas fa-heartbeat text-3xl mb-2"
                        style={{
                          color: theme === "dark" ? "#64748b" : "#94a3b8",
                        }}
                      ></i>
                      <p
                        className="text-sm"
                        style={{
                          color: theme === "dark" ? "#64748b" : "#94a3b8",
                        }}
                      >
                        {scan.scanType}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardiacDiagnosis;
