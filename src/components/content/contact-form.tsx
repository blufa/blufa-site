"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { submitContact } from "@/lib/api/public";

const schema = z.object({
  nom: z.string().min(1, "Le nom est obligatoire."),
  entreprise: z.string().optional(),
  contact: z.string().min(1, "L’e-mail ou le téléphone est obligatoire."),
  objet: z.string(),
  message: z.string().min(1, "Le message est obligatoire."),
});

type FormValues = z.infer<typeof schema>;

const OBJECTS = ["Solutions numériques", "Appel d’offres / marché public", "Formation", "Partenariat", "Autre"];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { objet: OBJECTS[0] } });

  const onSubmit = async (values: FormValues) => {
    try {
      await submitContact(values);
      setSent(true);
    } catch {
      toast.error("L’envoi du message a échoué. Merci de réessayer.");
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col gap-2 self-start bg-bg-light p-10">
        <h2 className="m-0 text-xl font-bold">Message envoyé.</h2>
        <p className="m-0 text-muted">Merci. Nous vous répondrons par e-mail ou par téléphone.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 self-start bg-bg-light p-10">
      <h2 className="m-0 mb-1 text-[22px] font-bold">Envoyer un message</h2>
      <Field label="Nom et prénom" error={errors.nom?.message}>
        <input {...register("nom")} className="border border-line bg-white p-3.5 text-[15px]" />
      </Field>
      <Field label="Entreprise ou institution">
        <input {...register("entreprise")} className="border border-line bg-white p-3.5 text-[15px]" />
      </Field>
      <Field label="E-mail ou téléphone" error={errors.contact?.message}>
        <input {...register("contact")} className="border border-line bg-white p-3.5 text-[15px]" />
      </Field>
      <Field label="Objet">
        <select {...register("objet")} className="border border-line bg-white p-3.5 text-[15px]">
          {OBJECTS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={5}
          className="resize-y border border-line bg-white p-3.5 text-[15px]"
        />
      </Field>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1.5 self-start bg-blue px-6.5 py-3.5 text-[15px] font-bold text-white hover:bg-blue-dark disabled:opacity-60"
      >
        Envoyer
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
      {label}
      {children}
      {error ? <span className="text-[13px] font-semibold text-error">{error}</span> : null}
    </label>
  );
}
