"use client";

import { useState } from "react";
import { toast } from "sonner";
import { submitApplication } from "@/lib/api/public";

const DOMAINS = [
  "Développement logiciel",
  "Réseaux et infrastructures",
  "Formation",
  "Administration et gestion",
];

export function CareerForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    if (!(formData.get("cv") as File)?.size) {
      setError("Le CV (PDF) est obligatoire.");
      return;
    }
    setSubmitting(true);
    try {
      await submitApplication(formData);
      setSent(true);
    } catch {
      toast.error("L’envoi de la candidature a échoué. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col gap-2 border border-border-2 p-10">
        <h2 className="m-0 text-xl font-bold">Candidature envoyée.</h2>
        <p className="m-0 text-muted">Merci. Nous conservons votre candidature et vous recontacterons.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 border border-border-2 p-10">
      <h2 className="m-0 mb-1 text-[22px] font-bold">Candidature spontanée</h2>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Nom et prénom
        <input name="nom" required className="border border-line p-3.5 text-[15px]" />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Téléphone
        <input name="telephone" required placeholder="+224" className="border border-line p-3.5 text-[15px]" />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Domaine
        <select name="domaine" className="border border-line bg-white p-3.5 text-[15px]">
          {DOMAINS.map((domain) => (
            <option key={domain}>{domain}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        CV (PDF)
        <input name="cv" type="file" accept="application/pdf" className="border border-dashed border-line p-3.5 text-sm" />
      </label>
      {error ? <span className="text-[13.5px] font-semibold text-error">{error}</span> : null}
      <button
        type="submit"
        disabled={submitting}
        className="mt-1.5 self-start bg-blue px-6.5 py-3.5 text-[15px] font-bold text-white hover:bg-blue-dark disabled:opacity-60"
      >
        Envoyer ma candidature
      </button>
    </form>
  );
}
