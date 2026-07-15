"use client";

import { useState } from "react";
import { FORMSPREE_ENDPOINT, EVENT } from "../lib/config";

const ENDPOINT_CONFIGURED = !FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID");

export default function SignupForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!ENDPOINT_CONFIGURED) {
      setErrorMsg("Online signup isn't live just yet.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    const data = new FormData(e.currentTarget);
    // Formspree extras: email subject line + reply-to the captain's address
    data.append("_subject", `⛳ New team signup: ${data.get("Team Name") || "unnamed team"}`);
    data.append("_replyto", data.get("email") || "");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
      } else {
        const body = await res.json().catch(() => null);
        const msg =
          body?.errors?.map((err) => err.message).join(", ") ||
          "Something went wrong sending your signup.";
        setErrorMsg(msg);
        setStatus("error");
      }
    } catch {
      setErrorMsg("Couldn't reach the signup service. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="success">
        <div className="flag">⛳</div>
        <h3>You&rsquo;re on the tee sheet!</h3>
        <p>
          Thanks for signing up &mdash; we&rsquo;ve got your team&rsquo;s info for the{" "}
          {EVENT.flights[0]} flight. {EVENT.contactName} will follow up to confirm your
          spot and entry details.
        </p>
        <p>
          Need to make a change? Call or text{" "}
          <a href={EVENT.contactPhoneHref}>{EVENT.contactPhone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      {/* Honeypot — invisible to people, catches spam bots before they burn
          Formspree's monthly submission quota */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="gotcha"
      />

      <div className="field">
        <label htmlFor="teamName">
          Team Name <span className="req">*</span>
        </label>
        <input
          id="teamName"
          name="Team Name"
          required
          placeholder="The Big Dogs"
          autoComplete="off"
        />
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="captain">
            Captain / Contact Name <span className="req">*</span>
          </label>
          <input
            id="captain"
            name="Captain"
            required
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label htmlFor="phone">
            Phone <span className="req">*</span>
          </label>
          <input
            id="phone"
            name="Phone"
            type="tel"
            required
            placeholder="(217) 555-0123"
            autoComplete="tel"
            inputMode="tel"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span className="req">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
        />
      </div>

      <div className="players-head">Your Foursome</div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="p2">Player 2</label>
          <input id="p2" name="Player 2" placeholder="Name" />
        </div>
        <div className="field">
          <label htmlFor="p3">Player 3</label>
          <input id="p3" name="Player 3" placeholder="Name" />
        </div>
      </div>
      <div className="two-col">
        <div className="field">
          <label htmlFor="p4">Player 4</label>
          <input id="p4" name="Player 4" placeholder="Name" />
        </div>
        <div className="field">
          <label htmlFor="notes">Notes (optional)</label>
          <input id="notes" name="Notes" placeholder="Anything we should know?" />
        </div>
      </div>

      {status === "error" && (
        <div className="form-error" role="alert">
          {errorMsg} You can still get your team in &mdash; call or text {EVENT.contactName} at{" "}
          <a href={EVENT.contactPhoneHref}>{EVENT.contactPhone}</a>.
        </div>
      )}

      <button
        className="submit"
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Submit Team Signup"}
      </button>
    </form>
  );
}
