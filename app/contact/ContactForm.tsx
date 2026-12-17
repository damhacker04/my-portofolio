"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type FormEvent } from "react";
import { FiChevronDown } from "react-icons/fi";
import { email } from "@/data/profile";
import { DraftFallback, useEmailDraft } from "./EmailDraft";
import styles from "./contact.module.css";

const topics = {
  role: "Job opportunity",
  freelance: "Freelance project",
  collaboration: "Collaboration",
  other: "Other",
};

function TopicField({ value }: { value: string }) {
  return (
    <select name="topic" defaultValue={value} required>
      {Object.entries(topics).map(([key, label]) => (
        <option key={key} value={key}>{label}</option>
      ))}
    </select>
  );
}

function TopicFromLink() {
  const topic = useSearchParams().get("topic") ?? "";
  const value = Object.hasOwn(topics, topic) ? topic : "role";
  return <TopicField key={value} value={value} />;
}

export function ContactForm() {
  const { draft, compose, clear } = useEmailDraft();

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (field: string) => String(form.get(field) ?? "").trim();
    const topic = topics[read("topic") as keyof typeof topics];
    const subject = `${topic} from ${read("name")}`;
    const signature = [
      read("name"),
      read("email"),
      read("company"),
      read("timeline") && `Timing: ${read("timeline")}`,
      read("link"),
    ].filter(Boolean);
    const body = [read("message"), "", ...signature].join("\r\n");
    compose(subject, body);
  }

  return (
    <form
      className={styles.form}
      onSubmit={openDraft}
      onChange={clear}
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
    >
      <label>
        Name*
        <input name="name" autoComplete="name" maxLength={90} pattern=".*\S.*" required />
      </label>
      <label>
        Email*
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className={styles.topic}>
        Topic*
        <Suspense fallback={<TopicField value="role" />}>
          <TopicFromLink />
        </Suspense>
        <FiChevronDown aria-hidden />
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" maxLength={100} />
      </label>
      <label>
        Timeline
        <input name="timeline" maxLength={100} />
      </label>
      <label>
        Job or project link
        <input name="link" inputMode="url" autoCapitalize="none" spellCheck={false} maxLength={300} />
      </label>
      <label className={styles.message}>
        Message*
        <textarea
          name="message"
          rows={6}
          maxLength={1600}
          required
          onChange={({ currentTarget }) => {
            currentTarget.setCustomValidity(currentTarget.value.trim() ? "" : "Please write a message.");
          }}
        />
      </label>
      <div className={styles.submit}>
        <button type="submit" aria-describedby="send-note">Open email</button>
        <span id="send-note">Review and send in your email app.</span>
      </div>
      <DraftFallback draft={draft} />
    </form>
  );
}
