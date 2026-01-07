import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // ✅ general error (login fail)
  const [error, setError] = useState("");

  // ✅ password rule error (instant)
  const [passwordError, setPasswordError] = useState("");

  // ✅ show / hide password
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login, loading } = useAuth();

  // ✅ Password validation (special char required)
  const validatePassword = (value) => {
    if (value === "") return "";
    if (value.length < 8) return "Password must be at least 8 characters long";
    if (!/[A-Za-z]/.test(value)) return "Password must contain at least one letter";
    if (!/\d/.test(value)) return "Password must contain at least one number";
    if (!/[@$!%*#?&]/.test(value))
      return "Password must contain at least one special character (@$!%*#?&)";
    return "";
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    // ✅ validate instantly
    const msg = validatePassword(value);
    setPasswordError(msg);

    // ✅ clear general login error
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ✅ block login if password rule fails
    const msg = validatePassword(password);
    setPasswordError(msg);
    if (msg) {
      setError("Please fix the password format.");
      return;
    }

    const success = await login(username, password);

    if (success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Password</label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlePasswordChange}
              className={`w-full px-4 py-2 border rounded-lg pr-12 ${passwordError ? "border-red-500" : ""
                }`}
              required
            />

            {/* ✅ show/hide button */}
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-pink-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* ✅ password rule error */}
          {passwordError && (
            <p className="text-red-500 text-xs mt-2">{passwordError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg font-semibold text-white ${loading
              ? "bg-pink-300 cursor-not-allowed"
              : "bg-pink-600 hover:bg-pink-700"
            }`}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <span
            className="text-pink-600 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
