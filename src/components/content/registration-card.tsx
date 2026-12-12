"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { submitRegistration } from "@/lib/api/public";
import { EventItem, RegistrationResult } from "@/lib/types/content";
import { FacebookIcon, LinkedInIcon, WhatsAppIcon } from "@/components/content/brand-icons";

const schema = z.object({
  nom: z.string().min(1, "Le nom est obligatoire."),
  prenom: z.string().min(1, "Le prénom est obligatoire."),
  tel: z.string().min(6, "Le téléphone est obligatoire."),
  email: z.string().email("E-mail invalide.").optional().or(z.literal("")),
  org: z.string().optional(),
  paiement: z.string(),
});

type FormValues = z.infer<typeof schema>;

const PAYMENT_OPTIONS = ["Orange Money", "MTN MoMo", "Virement bancaire", "Espèces au siège", "Gratuit"];

export function RegistrationCard({ event }: { event: EventItem }) {
  const [result, setResult] = useState<RegistrationResult | null>(null);
  const [copied, setCopied] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { paiement: "Orange Money" },
  });

  const [shareUrl, setShareUrl] = useState(`/formations/${event.slug}`);
  useEffect(() => {
    setShareUrl(`${window.location.origin}/formations/${event.slug}`);
  }, [event.slug]);
  const shareText = `${event.title} · ${event.dates} · Inscription : `;

  const onSubmit = async (values: FormValues) => {
    try {
      const registration = await submitRegistration(event.slug, values);
      setResult(registration);
    } catch {
      toast.error("L’inscription a échoué. Merci de réessayer.");
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Impossible de copier le lien.");
    }
  };

  return (
    <div className="flex flex-col border border-border-2 bg-white shadow-[0_30px_60px_-30px_rgba(17,26,39,0.25)]">
      <div className="flex flex-col gap-0.5 bg-ink px-5 py-7 text-white nav:px-8">
        <span className="text-[13px] text-line">Tarif</span>
        <span className="text-2xl font-bold tracking-tight">{event.tarif}</span>
        <span className="mt-1.5 text-[13.5px] font-semibold text-cyan">
          {event.placesRestantes > 1
            ? `${event.placesRestantes} places disponibles`
            : `${event.placesRestantes} place disponible`}
        </span>
      </div>

      <div className="flex flex-col px-5 nav:px-8">
        <InfoRow label="Dates" value={event.dates} />
        <InfoRow label="Horaires" value={event.horaires} />
        <InfoRow label="Durée" value={event.duree} />
        <InfoRow label="Lieu" value={event.lieu} last />
      </div>

      <div className="flex flex-col gap-3 border-t border-border-2 px-5 py-5.5 nav:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
          Partager cette session
        </span>
        <div className="flex flex-wrap gap-2">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText + shareUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-line px-3 text-[13.5px] font-bold text-ink hover:border-blue hover:text-blue"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-line px-3 text-[13.5px] font-bold text-ink hover:border-blue hover:text-blue"
          >
            <FacebookIcon />
            Facebook
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-line px-3 text-[13.5px] font-bold text-ink hover:border-blue hover:text-blue"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
        <div className="flex min-w-0 border border-line">
          <span className="flex-1 truncate p-3 text-[13px] text-muted">{shareUrl}</span>
          <button
            type="button"
            onClick={copyLink}
            className="whitespace-nowrap bg-ink px-4 text-[13px] font-bold text-white hover:bg-blue"
          >
            {copied ? "Lien copié" : "Copier le lien"}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3.5 border-t border-border-2 bg-bg-light px-5 py-7 nav:px-8 nav:py-8">
        {result ? (
          <>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-blue">
              Inscription enregistrée
            </span>
            <h3 className="m-0 text-xl font-bold leading-snug">Merci, {result.prenom}.</h3>
            <div className="flex flex-col gap-0.5 border-y border-border-2 py-3.5">
              <span className="text-[13px] text-muted">Référence</span>
              <span className="text-xl font-bold tracking-wide">{result.ref}</span>
            </div>
            <span className="text-[14.5px] text-muted">
              Conservez cette référence. Paiement : {result.paiement}. Notre équipe vous contactera au{" "}
              {result.tel} pour confirmer votre place.
            </span>
            <Link href="/formations" className="mt-1.5 text-[14.5px] font-bold no-underline hover:text-blue">
              ← Retour au calendrier
            </Link>
          </>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
            <h3 className="m-0 text-xl font-bold">Inscription</h3>
            <div className="grid gap-3 nav:grid-cols-2">
              <Field label="Nom *" error={errors.nom?.message}>
                <input {...register("nom")} className="border border-line bg-white p-3 text-[15px]" />
              </Field>
              <Field label="Prénom *" error={errors.prenom?.message}>
                <input {...register("prenom")} className="border border-line bg-white p-3 text-[15px]" />
              </Field>
            </div>
            <Field label="Téléphone / WhatsApp *" error={errors.tel?.message}>
              <input
                {...register("tel")}
                placeholder="+224"
                className="border border-line bg-white p-3 text-[15px]"
              />
            </Field>
            <Field label="E-mail" error={errors.email?.message}>
              <input {...register("email")} className="border border-line bg-white p-3 text-[15px]" />
            </Field>
            <Field label="Entreprise ou établissement">
              <input {...register("org")} className="border border-line bg-white p-3 text-[15px]" />
            </Field>
            <Field label="Mode de paiement">
              <select {...register("paiement")} className="border border-line bg-white p-3 text-[15px]">
                {PAYMENT_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 bg-blue px-6 py-[15px] text-center text-[15px] font-bold text-white hover:bg-blue-dark disabled:opacity-60"
            >
              Confirmer mon inscription
            </button>
            <span className="text-[12.5px] text-muted">
              Vous recevrez une confirmation par SMS ou WhatsApp avec les instructions de paiement.
            </span>
          </form>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`grid grid-cols-[100px_1fr] gap-3 py-3 text-[14.5px] ${last ? "" : "border-b border-border"}`}>
      <span className="text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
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
