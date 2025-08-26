import React, { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
  });

  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = (field, value) => {
    let err = "";

    if (["name", "email", "password", "mobile"].includes(field) && !value) {
      err = "Required";
    } else if (field === "email") {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value)) err = "Invalid email";
    } else if (field === "password") {
      if (value.length < 6) err = "Min 6 characters";
    } else if (field === "mobile") {
      // Accept 10–15 digits, optionally starting with +
      const re = /^\+?\d{10,15}$/;
      if (!re.test(value)) err = "Invalid mobile number";
    }
    return err;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Final validation pass
    const newErrors = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, validate(k, v)])
    );
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    try {
      setLoading(true);
      setMsg(null);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Registration failed");
      }

      setMsg("Registered successfully!");
      setForm({ name: "", email: "", password: "", mobile: "" });
    } catch (err) {
      setMsg(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500";
  const errorClass = "text-sm text-red-600 mt-1";

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Name */}
        <div>
          <label className="block mb-1 font-medium" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={inputClass}
            autoComplete="name"
          />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={inputClass}
            autoComplete="email"
          />
          {errors.email && <p className={errorClass}>{errors.email}</p>}
        </div>

        {/* Mobile */}
        <div>
          <label className="block mb-1 font-medium" htmlFor="mobile">
            Mobile No.
          </label>
          <input
            id="mobile"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="+911234567890"
            className={inputClass}
            inputMode="tel"
            autoComplete="tel"
          />
          {errors.mobile && <p className={errorClass}>{errors.mobile}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1 font-medium" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPwd ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className={inputClass + " pr-12"}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPwd((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-sm px-2 py-1 rounded-md border"
              aria-label={showPwd ? "Hide password" : "Show password"}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <p className={errorClass}>{errors.password}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 text-white py-2 font-semibold hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Registering..." : "Create Account"}
        </button>

        {msg && (
          <p
            className={`mt-2 text-center ${
              msg.toLowerCase().includes("success")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {msg}
          </p>
        )}
      </form>

      {/* Small helper */}
      <p className="text-xs text-gray-500 mt-3">
        By continuing you agree to our Terms & Privacy.
      </p>
    </div>
  );
}
