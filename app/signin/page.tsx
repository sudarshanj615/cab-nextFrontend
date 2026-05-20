"use client";
import { useState } from "react";
import Link from "next/link";
import {appConfig} from "@/constants/appConfig";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaApple } from "react-icons/fa";

export default function SignInPage() {
  const router = useRouter();
  // accountType: user / driver
  const [accountType, setAccountType] = useState<"user" | "driver">("user");
  // mode: login / signup
  const [mode, setMode] = useState<"login" | "signup">("login");

  const socialOptions = [
    { name: "Google", icon: <FcGoogle size={22} /> },
    { name: "Facebook", icon: <FaFacebookF size={20} color="#1877F2" /> },
    { name: "Apple", icon: <FaApple size={22} /> },
  ];

  return (
    <div className="signin-page">
      <section className="signin-panel">

        {/* LEFT COPY */}
        <div className="signin-copy">
          <span className="signin-eyebrow">RealTimeCabs account access</span>
          <h1>
            {mode === "login"
              ? "Sign in to book, track, or drive"
              : "Create your account"}
          </h1>
          <p>
            Choose your account type, continue with email,
            or use a social account to access your ride dashboard.
          </p>

          <div className="signin-benefits">
            <span>Live ride tracking</span>
            <span>Saved trips</span>
            <span>Driver dashboard</span>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="signin-card glass-box">

          {/* ACCOUNT TYPE SWITCH */}
         {/* LOGO */}
         <Link
  href="/"
  className="flex items-center -mt-5"
  aria-label={`${appConfig.name} home`}
>
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      marginBottom: "12px",
    }}
  >
    <img
      src="/logo/cablogosvg.svg"
      alt="Logo"
      style={{
        width: "200px",
        height: "120px",
        objectFit: "contain",
      }}
    />
  </div>
</Link>

{/* ACCOUNT TYPE SWITCH */}
<div className="account-switch">
            <button
              className={accountType === "user" ? "active" : ""}
              onClick={() => setAccountType("user")}
              title="User"
            >
              User
            </button>
            <button
              className={accountType === "driver" ? "active" : ""}
              onClick={() => setAccountType("driver")}
              title="Driver"
            >
              Driver
            </button>
          </div>

          {/* FORM */}
          <form
            className="signin-form"
            onSubmit={(e) => {
              e.preventDefault();
              const target = e.target as typeof e.target & {
                email: { value: string };
                password: { value: string };
                confirmPassword?: { value: string };
              };

              if (!target.email.value) return alert("Email is required");
              if (!target.password.value) return alert("Password is required");
              if (
                mode === "signup" &&
                target.confirmPassword &&
                target.password.value !== target.confirmPassword.value
              )
                return alert("Passwords do not match");

              alert(
                `${mode === "login" ? "Logging in" : "Signing up"} as ${
                  accountType
                }`
              );
            }}
          >
            <label>
              Email address
              <input
                className="input"
                type="email"
                placeholder="you@example.com"
                name="email"
                required
              />
            </label>

            <label>
              Password
              <input
                className="input"
                type="password"
                placeholder="Enter password"
                name="password"
                required
              />
            </label>

            {mode === "signup" && (
              <label>
                Confirm Password
                <input
                  className="input"
                  type="password"
                  placeholder="Confirm password"
                  name="confirmPassword"
                  required
                />
              </label>
            )}

            <button className="button" type="submit">
              {mode === "login" ? "Sign In" : "Sign Up"} as {accountType}
            </button>
          </form>

          <div className="signin-divider">
            <span>or continue with</span>
          </div>

          {/* SOCIAL LOGIN */}
          <div className="social-login-grid">
            {socialOptions.map((s, idx) => (
              <button key={idx} type="button">
                {s.icon} {s.name}
              </button>
            ))}
          </div>

          FOOTER
          <p className="signin-register">
            {mode === "login" ? (
              <>
                New here?{" "}
                <button
                  onClick={() => setMode("signup")}
                  className="link-button"
                >
                  Create account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="link-button"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </section>
    </div>
  );
}