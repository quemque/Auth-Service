"use client";

import AuthForm from "@/components/AuthForm";
import { register } from "@/lib/api";
import { registerSchema } from "@/lib/schemas";

export default function RegisterPage() {
  return (
    <AuthForm
      title="Create account"
      submitLabel="Create account"
      schema={registerSchema}
      onSubmit={register}
      redirectTo="/login"
      fields={[
        { name: "name", label: "Name", type: "text", autoComplete: "name" },
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
        { name: "passwordRepeat", label: "Repeat password", type: "password", autoComplete: "new-password" },
      ]}
      footer={{ text: "Have an account?", href: "/login", link: "Log in" }}
    />
  );
}
