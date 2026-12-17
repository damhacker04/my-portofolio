"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { FiChevronDown } from "react-icons/fi";
import { EmailForm, MessageField } from "@/components/email/EmailForm";
import { contactTopics, formatContactDraft } from "@/lib/email";
import styles from "./contact.module.css";

function TopicField({ value }: { value: string }) {
  return (
    <select name="topic" defaultValue={value} required>
      {Object.entries(contactTopics).map(([key, label]) => (
        <option key={key} value={key}>{label}</option>
      ))}
    </select>
  );
}

function TopicFromLink() {
  const topic = useSearchParams().get("topic") ?? "";
  const value = Object.hasOwn(contactTopics, topic) ? topic : "role";
  return <TopicField key={value} value={value} />;
}

export function ContactForm() {
  return (
    <EmailForm className={styles.form} format={formatContactDraft}>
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
        <MessageField rows={6} />
      </label>
      <div className={styles.submit}>
        <button type="submit" aria-describedby="send-note">Open email</button>
        <span id="send-note">Review and send in your email app.</span>
      </div>
    </EmailForm>
  );
}
