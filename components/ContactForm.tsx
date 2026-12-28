"use client";

import type { FormEvent } from "react";

export default function ContactForm({ email }: { email: string }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const from = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${from})\n\n${message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="c-name">Name</label>
      <input id="c-name" name="name" autoComplete="name" required />
      <label htmlFor="c-email">Email</label>
      <input id="c-email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="c-message">Message</label>
      <textarea id="c-message" name="message" rows={4} required />
      <button className="btn btn-light" type="submit">Write email</button>
      <p className="form-note">
        Opens your email app with this message filled in. Or write to{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </form>
  );
}
