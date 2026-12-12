"use client";

import { useState } from "react";
import { toast } from "sonner";
import { subscribeNewsletter } from "@/lib/api/public";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      toast.error("Merci de saisir une adresse e-mail valide.");
      return;
    }
    setPending(true);
    try {
      await subscribeNewsletter(email);
      setSent(true);
    } catch {
      toast.error("L’abonnement a échoué. Merci de réessayer.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex flex-col gap-3.5 border-t-[3px] border-blue bg-white p-7">
      <span className="text-lg font-bold">Recevoir les prochaines formations et articles</span>
      {sent ? (
        <span className="text-[15px] font-semibold text-blue">Merci, votre adresse est enregistrée.</span>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-wrap gap-2">
          <input
            type="email"
            placeholder="Votre e-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="min-h-12 min-w-[200px] flex-1 border border-line bg-white p-3.5 text-[15px] text-ink"
          />
          <button
            type="submit"
            disabled={pending}
            className="min-h-12 bg-blue px-5.5 py-3.5 text-[15px] font-bold text-white hover:bg-ink disabled:opacity-60"
          >
            S’abonner
          </button>
        </form>
      )}
    </div>
  );
}
