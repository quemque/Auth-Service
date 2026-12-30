"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { z } from "zod";

type Field = { name: string; label: string; type: string; autoComplete: string };

type Props<T> = {
  title: string;
  submitLabel: string;
  fields: Field[];
  schema: z.ZodType<T>;
  onSubmit: (data: T) => Promise<unknown>;
  redirectTo: string;
  footer: { text: string; href: string; link: string };
};

export default function AuthForm<T>({
  title, submitLabel, fields, schema, onSubmit, redirectTo, footer,
}: Props<T>) {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    
    const result = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors as Record<string, string[]>);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await onSubmit(result.data);
      router.push(redirectTo);
    } catch (err) {
      setServerError(
        (axios.isAxiosError(err) && err.response?.data?.message) ||
          "Something went wrong. Try again.",
      );
      setLoading(false);
    }
    finally {
    setLoading(false); 
  }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="w-full max-w-xs">
        <h1 className="mb-8 text-2xl font-semibold tracking-tight">{title}</h1>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="mb-1 block text-sm">{f.label}</label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                aria-invalid={!!errors[f.name]}
                aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                className="w-full border-b border-neutral-300 bg-transparent py-2 outline-none focus:border-current aria-[invalid=true]:border-red-600 dark:border-neutral-700"
              />
              {errors[f.name] && (
                <p id={`${f.name}-error`} className="mt-1 text-sm text-red-600">
                  {errors[f.name]?.[0]}
                </p>
              )}
            </div>
          ))}

          {serverError && <p role="alert" className="text-sm text-red-600">{serverError}</p>}

          <button
            disabled={loading}
            className="w-full rounded-md bg-neutral-900 py-2.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"
          >
            {loading ? "Please wait…" : submitLabel}
          </button>
        </form>

        <p className="mt-6 text-sm text-neutral-500">
          {footer.text}{" "}
          <Link href={footer.href} className="underline">{footer.link}</Link>
        </p>
      </div>
    </main>
  );
}
