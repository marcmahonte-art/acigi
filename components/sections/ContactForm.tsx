"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import { cn, formatPhoneHref } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type Errors = Partial<Record<"nom" | "email" | "sujet" | "message", string>>;

const fieldClass =
  "mt-2 h-12 w-full rounded-sm border border-line bg-paper px-4 text-sm text-navy placeholder:text-muted/70 focus:border-action focus:outline-none";

/**
 * Formulaire honnête : validation réelle côté client, puis ouverture de la
 * messagerie de l'utilisateur avec un message prérempli (mailto).
 * Aucun envoi simulé ni succès inventé.
 * L'adresse email est issue de la carte de visite et marquée `aValider` dans /data.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    organisation: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    if (!form.nom.trim()) next.nom = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Indiquez une adresse email valide.";
    if (!form.sujet) next.sujet = "Choisissez un sujet.";
    if (form.message.trim().length < 10)
      next.message = "Décrivez votre projet en quelques mots (10 caractères minimum).";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setPrepared(false);
      return;
    }

    const subject = `[ACIGI] ${form.sujet} — ${form.nom}`;
    const body = [
      `Nom : ${form.nom}`,
      `Organisation : ${form.organisation || "—"}`,
      `Email : ${form.email}`,
      `Téléphone : ${form.telephone || "—"}`,
      `Sujet : ${form.sujet}`,
      "",
      "Message :",
      form.message,
    ].join("\n");
    setPrepared(true);
    window.location.href = `mailto:${site.email.value}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const subjects = [
    "Développement de projets",
    "Ingénierie EPC / Co-EPC",
    "Structuration financière",
    "Crédit d'équipement",
    "Participation au capital",
    "Partenariat",
    "Autre demande",
  ];

  return (
    <div className="rounded-lg border border-line bg-paper p-6 md:p-10">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nom" id="nom" required error={errors.nom}>
            <input
              id="nom"
              name="nom"
              type="text"
              autoComplete="name"
              value={form.nom}
              onChange={(e) => update("nom", e.target.value)}
              aria-invalid={!!errors.nom}
              aria-describedby={errors.nom ? "nom-error" : undefined}
              className={cn(fieldClass, errors.nom && "border-red")}
              placeholder="Votre nom"
            />
          </Field>
          <Field label="Organisation" id="organisation">
            <input
              id="organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              value={form.organisation}
              onChange={(e) => update("organisation", e.target.value)}
              className={fieldClass}
              placeholder="Institution, entreprise, fonds…"
            />
          </Field>
          <Field label="Email" id="email" required error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={cn(fieldClass, errors.email && "border-red")}
              placeholder="vous@organisation.com"
            />
          </Field>
          <Field label="Téléphone" id="telephone">
            <input
              id="telephone"
              name="telephone"
              type="tel"
              autoComplete="tel"
              value={form.telephone}
              onChange={(e) => update("telephone", e.target.value)}
              className={fieldClass}
              placeholder="+225 …"
            />
          </Field>
        </div>

        <div className="mt-5">
          <Field label="Sujet" id="sujet" required error={errors.sujet}>
            <select
              id="sujet"
              name="sujet"
              value={form.sujet}
              onChange={(e) => update("sujet", e.target.value)}
              aria-invalid={!!errors.sujet}
              aria-describedby={errors.sujet ? "sujet-error" : undefined}
              className={cn(fieldClass, errors.sujet && "border-red")}
            >
              <option value="">Sélectionnez un sujet</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="mt-5">
          <Field label="Message" id="message" required error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={cn(fieldClass, "h-auto py-3", errors.message && "border-red")}
              placeholder="Présentez votre projet, son secteur et votre besoin…"
            />
          </Field>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Button type="submit" variant="primary" size="lg" arrow>
            Préparer mon message
          </Button>
          <p className="text-xs leading-relaxed text-muted">
            Votre messagerie s'ouvrira avec le message prérempli. Aucune donnée n'est
            transmise à un serveur.
          </p>
        </div>

        {prepared && (
          <p
            role="status"
            className="mt-6 flex items-start gap-3 rounded-sm bg-green/12 px-4 py-3 text-sm text-navy"
          >
            <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-green" />
            Votre message est prêt dans votre messagerie. Si rien ne s'ouvre, écrivez-nous
            directement ou appelez-nous.
          </p>
        )}
      </form>

      <div className="mt-8 border-t border-line pt-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-action">Joindre ACIGI</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {site.phones.map((p) => (
            <a key={p} href={formatPhoneHref(p)} className="font-mono text-sm text-navy hover:text-action">
              {p}
            </a>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-muted">
          <AlertCircle aria-hidden className="size-4 shrink-0" />
          Coordonnées email en cours de validation par ACIGI.
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  children,
  required,
  error,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-display text-sm font-semibold text-navy">
        {label}
        {required && <span className="ml-1 text-red" aria-hidden>*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red">
          {error}
        </p>
      )}
    </div>
  );
}