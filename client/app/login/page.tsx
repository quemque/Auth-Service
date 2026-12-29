"use client";

import AuthForm from "@/components/AuthForm";
import { login } from "@/lib/api";
import { loginSchema } from "@/lib/schemas";

export default function LoginPage() {
  return (
    <AuthForm
      title="Log in"
      submitLabel="Log in"
      schema={loginSchema}
      onSubmit={login}
      redirectTo="/"
      fields={[
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
      ]}
      footer={{ text: "No account?", href: "/register", link: "Register" }}
    />
  );
}
