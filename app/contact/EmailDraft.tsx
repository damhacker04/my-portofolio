"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { email } from "@/data/profile";
import styles from "./draft.module.css";

export function useEmailDraft() {
  const [draft, setDraft] = useState("");

  function compose(subject: string, body: string) {
    setDraft([subject, body].join("\n\n"));
    const query = new URLSearchParams({ subject, body }).toString().replaceAll("+", "%20");
    window.location.href = `mailto:${email}?${query}`;
  }

  return { draft, compose, clear: () => setDraft("") };
}

function CopyButton({ text, label, iconOnly }: { text: string; label: string; iconOnly?: boolean }) {
  const [feedback, setFeedback] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback("Copied");
    } catch {
      setFeedback("Select the text and copy it manually.");
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setFeedback(""), 3000);
  }

  return (
    <div className={styles.copy}>
      <button type="button" onClick={copy} aria-label={label} title={label}>
        {feedback === "Copied" ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
        {!iconOnly && label}
      </button>
      <span role="status">{feedback}</span>
    </div>
  );
}

export function CopyEmail() {
  return <CopyButton text={email} label="Copy email address" iconOnly />;
}

export function DraftFallback({ draft }: { draft: string }) {
  if (!draft) return null;
  return (
    <div className={styles.draft}>
      <p role="status">No email app? Send this draft to <a href={`mailto:${email}`}>{email}</a>.</p>
      <textarea
        readOnly
        value={draft}
        aria-label="Email draft"
        rows={5}
        onFocus={(event) => event.target.select()}
      />
      <CopyButton text={draft} label="Copy draft" />
    </div>
  );
}
