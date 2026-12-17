import { useState, type FormEvent, type ReactNode } from "react";
import { email } from "@/data/profile";
import { mailtoUrl, type EmailDraft } from "@/lib/email";
import { DraftFallback } from "./EmailDraft";

type EmailFormProps = {
  className: string;
  format: (data: FormData) => EmailDraft;
  children: ReactNode;
};

function useMailtoDraft(format: EmailFormProps["format"]) {
  const [draft, setDraft] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = format(new FormData(event.currentTarget));
    setDraft([message.subject, message.body].join("\n\n"));
    window.location.href = mailtoUrl(email, message);
  }

  return { draft, openDraft, clear: () => setDraft("") };
}

export function EmailForm({ className, format, children }: EmailFormProps) {
  const { draft, openDraft, clear } = useMailtoDraft(format);

  return (
    <form
      className={className}
      onSubmit={openDraft}
      onChange={clear}
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
    >
      {children}
      <DraftFallback draft={draft} />
    </form>
  );
}

export function MessageField({ rows, placeholder }: { rows: number; placeholder?: string }) {
  return (
    <textarea
      name="message"
      placeholder={placeholder}
      rows={rows}
      maxLength={1600}
      required
      onChange={({ currentTarget }) => {
        currentTarget.setCustomValidity(currentTarget.value.trim() ? "" : "Please write a message.");
      }}
    />
  );
}
