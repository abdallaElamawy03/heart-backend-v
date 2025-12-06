import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useLogout from "../hooks/useLogout";
import useAuth from "../hooks/useAuth";
import useTheme from "../hooks/useTheme";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useState, useEffect } from "react";
import "./App.css";

const Profile = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [userProfile, setUserProfile] = useState({
    name: "",
    location: "",
    memberSince: "",
    city: "",
    country: "",
    phonenumber: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { auth } = useAuth();
  const logout = useLogout();
  const axiosPrivate = useAxiosPrivate();

  // Fetch user profile data
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchUserProfile = async () => {
      try {
        const response = await axiosPrivate.get("/users/profile", {
          signal: controller.signal,
        });

        if (isMounted && response?.data) {
          const { profile } = response.data;

          setUserProfile({
            name: profile.name || "",
            location:
              profile.location ||
              `${profile.city || ""}, ${profile.country || ""}`,
            memberSince: profile.memberSince || new Date().toISOString(),
            city: profile.city || "",
            country: profile.country || "",
            phonenumber: profile.phonenumber || "",
          });
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        // Keep empty values on error
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUserProfile();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate]);

  const signOut = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: theme === "dark" ? "#0f172a" : "#f8fafc" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div
              className="text-lg"
              style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
            >
              Loading profile...
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="text-red-500 text-lg">{error}</div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1
                className="text-3xl font-bold mb-2"
                style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
              >
                My Profile
              </h1>
              <p
                className="text-lg"
                style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
              >
                Manage your account settings, preferences, and professional
                information
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Profile Card */}
              <div className="lg:col-span-1">
                <div
                  className="rounded-2xl p-8 border shadow-sm text-center"
                  style={{
                    background:
                      theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                  }}
                >
                  {/* Avatar */}
                  <div
                    className="w-32 h-32 rounded-full flex items-center justify-center text-white text-5xl font-bold mx-auto mb-6"
                    style={{
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                    }}
                  >
                    {userProfile.name
                      ? userProfile.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()
                          .slice(0, 2)
                      : "JD"}
                  </div>

                  {/* Name */}
                  <h2
                    className="text-2xl font-bold mb-2"
                    style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                  >
                    Dr. {userProfile.name || "John Dawson"}
                  </h2>

                  {/* Title */}
                  <p
                    className="text-lg font-semibold mb-1"
                    style={{ color: "#3b82f6" }}
                  >
                    Board Certified Cardiologist
                  </p>

                  {/* Institution */}
                  <p
                    className="mb-4"
                    style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                  >
                    St. Mary's Medical Center
                  </p>

                  {/* Verified Badge */}
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                    style={{
                      background: "rgba(16, 185, 129, 0.1)",
                      color: "#10b981",
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-semibold">Verified Professional</span>
                  </div>

                  {/* Stats Grid */}
                  <div
                    className="border-t pt-6"
                    style={{
                      borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                    }}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div
                        className="p-4 rounded-xl"
                        style={{
                          background:
                            theme === "dark"
                              ? "rgba(59, 130, 246, 0.1)"
                              : "#eff6ff",
                        }}
                      >
                        <div
                          className="text-3xl font-bold mb-1"
                          style={{ color: "#3b82f6" }}
                        >
                          142
                        </div>
                        <div
                          className="text-sm"
                          style={{
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        >
                          Total Reports
                        </div>
                      </div>
                      <div
                        className="p-4 rounded-xl"
                        style={{
                          background:
                            theme === "dark"
                              ? "rgba(59, 130, 246, 0.1)"
                              : "#eff6ff",
                        }}
                      >
                        <div
                          className="text-3xl font-bold mb-1"
                          style={{ color: "#3b82f6" }}
                        >
                          98.7%
                        </div>
                        <div
                          className="text-sm"
                          style={{
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        >
                          Avg. Accuracy
                        </div>
                      </div>
                      <div
                        className="p-4 rounded-xl"
                        style={{
                          background:
                            theme === "dark"
                              ? "rgba(59, 130, 246, 0.1)"
                              : "#eff6ff",
                        }}
                      >
                        <div
                          className="text-3xl font-bold mb-1"
                          style={{ color: "#3b82f6" }}
                        >
                          89
                        </div>
                        <div
                          className="text-sm"
                          style={{
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        >
                          Patients
                        </div>
                      </div>
                      <div
                        className="p-4 rounded-xl"
                        style={{
                          background:
                            theme === "dark"
                              ? "rgba(59, 130, 246, 0.1)"
                              : "#eff6ff",
                        }}
                      >
                        <div
                          className="text-3xl font-bold mb-1"
                          style={{ color: "#3b82f6" }}
                        >
                          2.3y
                        </div>
                        <div
                          className="text-sm"
                          style={{
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        >
                          Platform Usage
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Personal Information */}
              <div className="lg:col-span-2">
                <div
                  className="rounded-2xl p-8 border shadow-sm"
                  style={{
                    background:
                      theme === "dark" ? "rgba(30, 41, 59, 0.5)" : "#fff",
                    borderColor: theme === "dark" ? "#374151" : "#e5e7eb",
                  }}
                >
                  {/* Section Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-6 h-6"
                        style={{ color: "#3b82f6" }}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <h3
                        className="text-2xl font-bold"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        Personal Information
                      </h3>
                    </div>
                    <button
                      className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                      style={{
                        color: "#3b82f6",
                        background: "transparent",
                        border: "none",
                      }}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      <span className="font-semibold">Edit</span>
                    </button>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-6">
                    {/* Name Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          className="block text-sm font-semibold mb-2"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          value={
                            userProfile.name
                              ? userProfile.name.split(" ")[0]
                              : "John"
                          }
                          readOnly
                          className="w-full px-4 py-3 rounded-lg border"
                          style={{
                            background:
                              theme === "dark"
                                ? "rgba(51, 65, 85, 0.3)"
                                : "#f8fafc",
                            borderColor:
                              theme === "dark" ? "#4b5563" : "#e5e7eb",
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm font-semibold mb-2"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          value={
                            userProfile.name
                              ? userProfile.name.split(" ").slice(1).join(" ")
                              : "Dawson"
                          }
                          readOnly
                          className="w-full px-4 py-3 rounded-lg border"
                          style={{
                            background:
                              theme === "dark"
                                ? "rgba(51, 65, 85, 0.3)"
                                : "#f8fafc",
                            borderColor:
                              theme === "dark" ? "#4b5563" : "#e5e7eb",
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        />
                      </div>
                    </div>

                    {/* Email and Phone Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          className="block text-sm font-semibold mb-2"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          value="john.dawson@cardiology.com"
                          readOnly
                          className="w-full px-4 py-3 rounded-lg border"
                          style={{
                            background:
                              theme === "dark"
                                ? "rgba(51, 65, 85, 0.3)"
                                : "#f8fafc",
                            borderColor:
                              theme === "dark" ? "#4b5563" : "#e5e7eb",
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        />
                        <p
                          className="text-xs mt-1"
                          style={{
                            color: theme === "dark" ? "#64748b" : "#94a3b8",
                          }}
                        >
                          This is your primary login email
                        </p>
                      </div>
                      <div>
                        <label
                          className="block text-sm font-semibold mb-2"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={userProfile.phonenumber || "+1 (555) 123-4567"}
                          readOnly
                          className="w-full px-4 py-3 rounded-lg border"
                          style={{
                            background:
                              theme === "dark"
                                ? "rgba(51, 65, 85, 0.3)"
                                : "#f8fafc",
                            borderColor:
                              theme === "dark" ? "#4b5563" : "#e5e7eb",
                            color: theme === "dark" ? "#94a3b8" : "#64748b",
                          }}
                        />
                      </div>
                    </div>

                    {/* Country and Timezone Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          className="block text-sm font-semibold mb-2"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          Country
                        </label>
                        <div className="relative">
                          <select
                            disabled
                            className="w-full py-3 pl-4 pr-10 rounded-lg border appearance-none"
                            style={{
                              background:
                                theme === "dark"
                                  ? "rgba(51, 65, 85, 0.3)"
                                  : "#f8fafc",
                              borderColor:
                                theme === "dark" ? "#4b5563" : "#e5e7eb",
                              color: theme === "dark" ? "#94a3b8" : "#64748b",
                            }}
                          >
                            <option>
                              {userProfile.country || "United States"}
                            </option>
                          </select>
                          <svg
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                            style={{
                              color: theme === "dark" ? "#64748b" : "#94a3b8",
                            }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <label
                          className="block text-sm font-semibold mb-2"
                          style={{
                            color: theme === "dark" ? "#fff" : "#1e293b",
                          }}
                        >
                          Timezone
                        </label>
                        <div className="relative">
                          <select
                            disabled
                            className="w-full py-3 pl-4 pr-10 rounded-lg border appearance-none"
                            style={{
                              background:
                                theme === "dark"
                                  ? "rgba(51, 65, 85, 0.3)"
                                  : "#f8fafc",
                              borderColor:
                                theme === "dark" ? "#4b5563" : "#e5e7eb",
                              color: theme === "dark" ? "#94a3b8" : "#64748b",
                            }}
                          >
                            <option>Eastern Time (ET)</option>
                          </select>
                          <svg
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                            style={{
                              color: theme === "dark" ? "#64748b" : "#94a3b8",
                            }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Professional Bio */}
                    <div>
                      <label
                        className="block text-sm font-semibold mb-2"
                        style={{ color: theme === "dark" ? "#fff" : "#1e293b" }}
                      >
                        Professional Bio
                      </label>
                      <textarea
                        readOnly
                        rows={4}
                        value="Board-certified cardiologist with 15+ years of experience in interventional cardiology. Specializing in advanced cardiac imaging and preventive cardiology. Currently practicing at St. Mary's Medical Center."
                        className="w-full px-4 py-3 rounded-lg border resize-none"
                        style={{
                          background:
                            theme === "dark"
                              ? "rgba(51, 65, 85, 0.3)"
                              : "#f8fafc",
                          borderColor: theme === "dark" ? "#4b5563" : "#e5e7eb",
                          color: theme === "dark" ? "#94a3b8" : "#64748b",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;
