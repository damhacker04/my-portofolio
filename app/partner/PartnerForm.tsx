"use client";

import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { EmailForm, MessageField } from "@/components/email/EmailForm";
import { formatPartnerDraft } from "@/lib/email";
import styles from "./partner.module.css";

const interests = ["Freelance website", "Front-end development", "API integration", "Mobile app", "Other"];

export function PartnerForm() {
  return (
    <EmailForm className={styles.form} format={formatPartnerDraft}>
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
        <MessageField rows={5} placeholder="What are you working on?" />
      </label>
      <p id="send-note">Your email app will open with a draft to review and send.</p>
      <button type="submit" aria-describedby="send-note">Let’s collaborate <FiArrowUpRight aria-hidden /></button>
    </EmailForm>
  );
}
