"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/api/services/auth";
import toast from "react-hot-toast";

// Component styles
import "@/styles/components/button.css";
import "@/styles/components/input.css";
import "@/styles/components/card.css";

// Page-specific styles
import styles from "@/styles/pages/loginPage.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await authService.login({
        username: form.username,
        password: form.password,
      });

      console.log("Login response:", res); // 👈 Debug backend payload

      // Normalize response fields
      const token = res?.token || res?.access || res?.key || "";
      const user =
        res?.user || {
          username: res?.username,
          user_type: res?.user_type,
        };

      if (!token || !user?.username) {
        throw new Error("Invalid login response from server");
      }

      // Save token and user to localStorage
      localStorage.setItem("authToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Login successful!");

      // Redirect based on role
      switch (user.user_type) {
        case "buyer":
          router.push("/buyer-launch");
          break;
        case "seller":
          router.push("/seller-launcher");
          break;
        case "auctioneer":
          router.push("/auctioneer-dashboard");
          break;
        case "admin":
          router.push("/admin-dashboard");
          break;
        default:
          toast.error("Unknown user role. Please contact support.");
      }
    } catch (error: any) {
      let message = "Login failed";

      if (error.response) {
        const data = error.response.data;
        message =
          data?.detail ||
          data?.error ||
          (Array.isArray(data?.non_field_errors)
            ? data.non_field_errors.join(", ")
            : undefined) ||
          JSON.stringify(data) ||
          message;
      } else if (error.request) {
        message = "No response from server. Check your network.";
      } else {
        message = error.message;
      }

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.background}></div>

      <div className={`${styles.card} card card--elevated`}>
        <h2 className="card__header">Multi-Role Login</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            className={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className={styles.input}
            required
          />

          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className={styles.hint}>
          Enter your credentials — your role will be detected automatically.
        </p>
      </div>
    </div>
  );
}
