"use client";

import type { FormEvent } from "react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { email } from "@/data/profile";
import { DraftFallback, useEmailDraft } from "../contact/EmailDraft";
import styles from "./partner.module.css";

const interests = ["Freelance website", "Front-end development", "API integration", "Mobile app", "Other"];

export function PartnerForm() {
  const { draft, compose, clear } = useEmailDraft();

  function startEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const subject = `Collaboration with ${read("company") || read("name")}`;
    const body = [
      data.getAll("interest").join(", "),
      read("message"),
      [read("name"), read("company"), read("email")].filter(Boolean).join("\r\n"),
    ].filter(Boolean).join("\r\n\r\n");
    compose(subject, body);
  }

  return (
    <form
      className={styles.form}
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onSubmit={startEmail}
      onChange={clear}
    >
      <label>
        Your name*
        <input name="name" autoComplete="name" placeholder="Enter your name" maxLength={90} pattern=".*\S.*" required />
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" placeholder="Studio, team or product" maxLength={100} />
      </label>
      <label>
        Email address*
        <input name="email" type="email" autoComplete="email" placeholder="Enter your email address" required />
      </label>
      <fieldset>
        <legend>Partnership interest</legend>
        <div className={styles.choices}>
          {interests.map((choice) => (
            <label key={choice}>
              <input name="interest" type="checkbox" value={choice} />
              <span><FiCheck aria-hidden />{choice}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Message*
        <textarea
          name="message"
          placeholder="What are you working on?"
          rows={5}
          maxLength={1600}
          onChange={({ currentTarget }) => {
            currentTarget.setCustomValidity(currentTarget.value.trim() ? "" : "Please write a message.");
          }}
          required
        />
      </label>
      <p id="send-note">Your email app will open with a draft to review and send.</p>
      <button type="submit" aria-describedby="send-note">Let’s collaborate <FiArrowUpRight aria-hidden /></button>
      <DraftFallback draft={draft} />
    </form>
  );
}
