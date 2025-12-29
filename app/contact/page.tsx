"use client";
import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/contact", {
      method: "POST",
      body: new FormData(e.target),
    });

    setLoading(false);
    alert("Sent successfully!");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto py-16">
      <input name="name" placeholder="Your name" required className="input" />
      <input name="email" placeholder="Email" required className="input" />
      <textarea name="message" placeholder="Your requirement" className="input" />

      <button className="btn-primary mt-4">
        {loading ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
