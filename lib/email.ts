export type EmailDraft = {
  subject: string;
  body: string;
};

export const contactTopics = {
  role: "Job opportunity",
  freelance: "Freelance project",
  collaboration: "Collaboration",
  other: "Other",
};

function field(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}

export function formatContactDraft(data: FormData): EmailDraft {
  const name = field(data, "name");
  const topic = contactTopics[field(data, "topic") as keyof typeof contactTopics];
  const timeline = field(data, "timeline");
  const signature = [
    name,
    field(data, "email"),
    field(data, "company"),
    timeline && `Timing: ${timeline}`,
    field(data, "link"),
  ].filter(Boolean);

  return {
    subject: `${topic} from ${name}`,
    body: [field(data, "message"), "", ...signature].join("\r\n"),
  };
}

export function formatPartnerDraft(data: FormData): EmailDraft {
  const name = field(data, "name");
  const company = field(data, "company");
  const signature = [name, company, field(data, "email")].filter(Boolean);
  const parts = [
    data.getAll("interest").join(", "),
    field(data, "message"),
    signature.join("\r\n"),
  ];

  return {
    subject: `Collaboration with ${company || name}`,
    body: parts.filter(Boolean).join("\r\n\r\n"),
  };
}

export function mailtoUrl(address: string, { subject, body }: EmailDraft) {
  const query = new URLSearchParams({ subject, body }).toString().replaceAll("+", "%20");
  return `mailto:${address}?${query}`;
}
