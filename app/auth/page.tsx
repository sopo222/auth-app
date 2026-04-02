"use client";
import { signIn } from "next-auth/react";

export default function AuthPage() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Auth Page</h1>
      <div style={{ margin: "20px 0" }}>
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />
      </div>
      <div style={{ margin: "10px 0" }}>
        <button>Login</button>
        <button style={{ marginLeft: "10px" }}>Forgot Password</button>
      </div>
      <hr style={{ margin: "20px 0" }} />
      <button onClick={() => signIn("google")} style={{ marginRight: "10px" }}>
        Continue with Google
      </button>
      <button onClick={() => signIn("github")}>Continue with Github</button>
    </div>
  );
}