import { useState } from "react";
import { useTranslation } from "react-i18next";
import useTheme from "../hooks/useTheme";
import "./App.css";

const ReportsHistory = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [scanTypeFilter, setScanTypeFilter] = useState("all");
  const [timePeriodFilter, setTimePeriodFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  // Mock data - replace with actual API data
  const reports = [
    {
      id: "PT-2023-00142",
      patientName: "Robert Johnson",
      age: 58,
      gender: "Male",
      scanType: "X-Ray",
      diagnosis: "Mild Cardiomegaly",
      status: "abnormal",
      riskLevel: "Moderate",
      confidence: 98.7,
      scanDate: "Nov 15, 2023",
    },
    {
      id: "PT-2023-00218",
      patientName: "Sarah Williams",
      age: 42,
      gender: "Female",
      scanType: "CT Scan",
      diagnosis: "Normal Findings",
      status: "normal",
      riskLevel: "Low",
      confidence: 99.2,
      scanDate: "Nov 12, 2023",
    },
    {
      id: "PT-2023-00089",
      patientName: "Michael Chen",
      age: 67,
      gender: "Male",
      scanType: "MRI",
      diagnosis: "Moderate Aortic Stenosis",
      status: "critical",
      riskLevel: "High",
      confidence: 96.5,
      scanDate: "Nov 10, 2023",
    },
    {
      id: "PT-2023-00345",
      patientName: "Jennifer Martinez",
      age: 35,
      gender: "Female",
      scanType: "Echocardiogram",
      diagnosis: "Mild Mitral Regurgitation",
      status: "abnormal",
      riskLevel: "Low",
      confidence: 94.3,
      scanDate: "Nov 8, 2023",
    },
    {
      id: "PT-2023-00412",
      patientName: "David Wilson",
      age: 71,
      gender: "Male",
      scanType: "X-Ray",
      diagnosis: "Pulmonary Edema",
      status: "critical",
      riskLevel: "High",
      confidence: 97.8,
      scanDate: "Nov 5, 2023",
    },
    {
      id: "PT-2023-00267",
      patientName: "Lisa Thompson",
      age: 52,
      gender: "Female",
      scanType: "CT Scan",
      diagnosis: "Normal Findings",
      status: "normal",
      riskLevel: "Low",
      confidence: 98.9,
      scanDate: "Nov 3, 2023",
    },
  ];

  const stats = {
    total: reports.length,
    normal: reports.filter((r) => r.status === "normal").length,
    abnormal: reports.filter((r) => r.status === "abnormal").length,
    critical: reports.filter((r) => r.status === "critical").length,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "normal":
        return "#10b981";
      case "abnormal":
        return "#f97316";
      case "critical":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case "normal":
        return theme === "dark" ? "rgba(16, 185, 129, 0.1)" : "#d1fae5";
      case "abnormal":
        return theme === "dark" ? "rgba(249, 115, 22, 0.1)" : "#ffedd5";
      case "critical":
        return theme === "dark" ? "rgba(239, 68, 68, 0.1)" : "#fee2e2";
      default:
        return theme === "dark" ? "rgba(107, 114, 128, 0.1)" : "#f3f4f6";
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
            Reports History
          </h1>
          <p
            className="text-lg"
            style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
          >
            View and manage all your AI-powered cardiac diagnosis reports
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div
            className="rounded-2xl p-6 border"
            style={{
              background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
              borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "#3b82f6" }}
              >
                <i className="fas fa-file-medical text-white text-2xl"></i>
              </div>
              <div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                >
                  {stats.total}
                </div>
                <div
                  className="text-sm"
                  style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                >
                  Total Reports
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl p-6 border"
            style={{
              background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
              borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "#10b981" }}
              >
                <i className="fas fa-heart text-white text-2xl"></i>
              </div>
              <div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                >
                  {stats.normal}
                </div>
                <div
                  className="text-sm"
                  style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                >
                  Normal Findings
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl p-6 border"
            style={{
              background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
              borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "#f97316" }}
              >
                <i className="fas fa-heartbeat text-white text-2xl"></i>
              </div>
              <div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                >
                  {stats.abnormal}
                </div>
                <div
                  className="text-sm"
                  style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                >
                  Abnormal Findings
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl p-6 border"
            style={{
              background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
              borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "#ef4444" }}
              >
                <i className="fas fa-exclamation-triangle text-white text-2xl"></i>
              </div>
              <div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                >
                  {stats.critical}
                </div>
                <div
                  className="text-sm"
                  style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                >
                  Critical Cases
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div
          className="rounded-2xl p-5 border mb-8"
          style={{
            background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
            borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3
              className="text-lg font-bold"
              style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
            >
              Filter Reports
            </h3>
            <button
              className="text-sm font-medium"
              style={{ color: "#3b82f6" }}
              onClick={() => {
                setStatusFilter("all");
                setScanTypeFilter("all");
                setTimePeriodFilter("all");
              }}
            >
              Clear All Filters
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-2.5 pl-4 pr-10 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none"
              style={{
                background: theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                color: theme === "dark" ? "#fff" : "#0f172a",
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: "right 0.5rem center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "1.5em 1.5em",
              }}
            >
              <option value="all">All Status</option>
              <option value="normal">Normal</option>
              <option value="abnormal">Abnormal</option>
              <option value="critical">Critical</option>
            </select>

            <select
              value={scanTypeFilter}
              onChange={(e) => setScanTypeFilter(e.target.value)}
              className="py-2.5 pl-4 pr-10 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none"
              style={{
                background: theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                color: theme === "dark" ? "#fff" : "#0f172a",
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: "right 0.5rem center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "1.5em 1.5em",
              }}
            >
              <option value="all">All Types</option>
              <option value="xray">X-Ray</option>
              <option value="ct">CT Scan</option>
              <option value="mri">MRI</option>
              <option value="echo">Echocardiogram</option>
            </select>

            <select
              value={timePeriodFilter}
              onChange={(e) => setTimePeriodFilter(e.target.value)}
              className="py-2.5 pl-4 pr-10 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none"
              style={{
                background: theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                color: theme === "dark" ? "#fff" : "#0f172a",
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: "right 0.5rem center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "1.5em 1.5em",
              }}
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>

        {/* Reports Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-2xl font-bold"
              style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
            >
              All Reports ({reports.length})
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  viewMode === "grid" ? "font-semibold" : ""
                }`}
                style={{
                  background:
                    viewMode === "grid"
                      ? "#3b82f6"
                      : theme === "dark"
                      ? "rgba(51, 65, 85, 0.5)"
                      : "#f1f5f9",
                  color: viewMode === "grid" ? "#fff" : "#3b82f6",
                }}
              >
                <i className="fas fa-th"></i>
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  viewMode === "list" ? "font-semibold" : ""
                }`}
                style={{
                  background:
                    viewMode === "list"
                      ? "#3b82f6"
                      : theme === "dark"
                      ? "rgba(51, 65, 85, 0.5)"
                      : "#f1f5f9",
                  color: viewMode === "list" ? "#fff" : "#3b82f6",
                }}
              >
                <i className="fas fa-list"></i>
                List
              </button>
            </div>
          </div>

          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="rounded-2xl p-6 border transition-all hover:shadow-lg"
                  style={{
                    background:
                      theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3
                        className="text-lg font-bold mb-1"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.patientName}
                      </h3>
                      <p
                        className="text-sm mb-2"
                        style={{
                          color: theme === "dark" ? "#94a3b8" : "#64748b",
                        }}
                      >
                        {report.id}
                      </p>
                      <p
                        className="text-sm"
                        style={{
                          color: theme === "dark" ? "#94a3b8" : "#64748b",
                        }}
                      >
                        {report.age} yrs • {report.gender} • {report.scanType}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase"
                      style={{
                        background: getStatusBgColor(report.status),
                        color: getStatusColor(report.status),
                      }}
                    >
                      {report.status}
                    </span>
                  </div>

                  <div
                    className="mb-4 pb-4 border-b"
                    style={{
                      borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <i
                        className="fas fa-stethoscope"
                        style={{ color: "#3b82f6" }}
                      ></i>
                      <h4
                        className="font-bold"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.diagnosis}
                      </h4>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span
                        className="text-sm"
                        style={{
                          color: theme === "dark" ? "#94a3b8" : "#64748b",
                        }}
                      >
                        Scan Date
                      </span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.scanDate}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-sm"
                        style={{
                          color: theme === "dark" ? "#94a3b8" : "#64748b",
                        }}
                      >
                        Risk Level
                      </span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.riskLevel}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-sm"
                        style={{
                          color: theme === "dark" ? "#94a3b8" : "#64748b",
                        }}
                      >
                        AI Confidence
                      </span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.confidence}%
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{
                        background:
                          theme === "dark"
                            ? "rgba(51, 65, 85, 0.5)"
                            : "#e5e7eb",
                      }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${report.confidence}%`,
                          background: "#10b981",
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      className="flex-1 px-4 py-3 rounded-lg border transition-all font-medium flex items-center justify-center gap-2"
                      style={{
                        borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                        color: theme === "dark" ? "#fff" : "#1e293b",
                        background: "transparent",
                      }}
                    >
                      <i className="fas fa-eye"></i>
                      View
                    </button>
                    <button
                      className="flex-1 px-4 py-3 rounded-lg transition-all font-medium flex items-center justify-center gap-2 text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                      }}
                    >
                      <i className="fas fa-download"></i>
                      Export
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* List View */}
          {viewMode === "list" && (
            <div
              className="rounded-2xl border overflow-hidden"
              style={{
                background: theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
              }}
            >
              <table className="w-full">
                <thead>
                  <tr
                    style={{
                      borderBottom:
                        theme === "dark"
                          ? "1px solid #374151"
                          : "1px solid #e5e7eb",
                      background:
                        theme === "dark" ? "rgba(15, 23, 42, 0.5)" : "#f8fafc",
                    }}
                  >
                    <th
                      className="text-left px-6 py-4 text-sm font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      Patient
                    </th>
                    <th
                      className="text-left px-6 py-4 text-sm font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      Diagnosis
                    </th>
                    <th
                      className="text-left px-6 py-4 text-sm font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      Status
                    </th>
                    <th
                      className="text-left px-6 py-4 text-sm font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      Confidence
                    </th>
                    <th
                      className="text-left px-6 py-4 text-sm font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      Date
                    </th>
                    <th
                      className="text-right px-6 py-4 text-sm font-bold"
                      style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report, index) => (
                    <tr
                      key={report.id}
                      style={{
                        borderBottom:
                          index < reports.length - 1
                            ? theme === "dark"
                              ? "1px solid #374151"
                              : "1px solid #e5e7eb"
                            : "none",
                      }}
                    >
                      <td className="px-6 py-4">
                        <div
                          className="font-bold"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          {report.patientName}
                        </div>
                        <div
                          className="text-sm"
                          style={{
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        >
                          {report.id}
                        </div>
                      </td>
                      <td
                        className="px-6 py-4"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.diagnosis}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{
                              background: getStatusColor(report.status),
                            }}
                          ></div>
                          <span
                            className="capitalize"
                            style={{
                              color: theme === "dark" ? "#fff" : "#1e293b",
                            }}
                          >
                            {report.status}
                          </span>
                        </div>
                      </td>
                      <td
                        className="px-6 py-4 font-semibold"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.confidence}%
                      </td>
                      <td
                        className="px-6 py-4"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        {report.scanDate}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="px-4 py-2 rounded-lg border transition-all font-medium"
                            style={{
                              borderColor:
                                theme === "dark" ? "#4b5563" : "#d1d5db",
                              color: theme === "dark" ? "#fff" : "#1e293b",
                              background: "transparent",
                            }}
                          >
                            View
                          </button>
                          <button
                            className="px-4 py-2 rounded-lg transition-all font-medium text-white"
                            style={{
                              background:
                                "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                            }}
                          >
                            Export
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
              style={{
                background: theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                color: theme === "dark" ? "#fff" : "#1e293b",
                border: "1px solid",
              }}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              className="w-10 h-10 rounded-lg flex items-center justify-center font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
              }}
            >
              1
            </button>
            <button
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
              style={{
                background: theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                color: theme === "dark" ? "#fff" : "#1e293b",
                border: "1px solid",
              }}
            >
              2
            </button>
            <button
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
              style={{
                background: theme === "dark" ? "rgba(51, 65, 85, 0.5)" : "#fff",
                borderColor: theme === "dark" ? "#4b5563" : "#d1d5db",
                color: theme === "dark" ? "#fff" : "#1e293b",
                border: "1px solid",
              }}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsHistory;
