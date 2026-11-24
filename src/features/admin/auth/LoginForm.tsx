"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/custom/button";
import { Form } from "@/components/custom/form";
import { Input } from "@/components/custom/input";

import { ADMIN_CONTENT } from "../content";
import { loginAction } from "./actions";
import type { LoginValues } from "./types";

export function LoginForm() {
  const content = ADMIN_CONTENT.login;
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const handleSubmit = (values: LoginValues) => {
    setError(undefined);

    startTransition(async () => {
      const result = await loginAction(values);

      if (result) setError(result.message);
    });
  };

  return (
    <Form<LoginValues>
      onSubmit={handleSubmit}
      defaultValues={{ email: "", password: "" }}
      className="flex flex-col gap-4"
    >
      {error && (
        <div
          role="alert"
          className="border-2 border-danger/30 bg-danger/10 p-3 text-sm font-medium text-danger"
        >
          {error}
        </div>
      )}

      <Input<LoginValues>
        name="email"
        type="email"
        label={content.email}
        placeholder={content.emailPlaceholder}
        rules={{ required: content.required }}
      />

      <Input<LoginValues>
        name="password"
        type="password"
        label={content.password}
        placeholder={content.passwordPlaceholder}
        rules={{ required: content.required }}
      />

      <Button
        type="submit"
        color="DANGER"
        size="lg"
        shadow
        loading={pending}
        className="mb-1.5 mt-2 w-full"
      >
        {content.submit}
      </Button>
    </Form>
  );
}
