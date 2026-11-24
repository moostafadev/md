import { Card } from "@/components/custom/card";
import { Logo } from "@/components/custom/logo";

import { ADMIN_CONTENT } from "../content";
import { LoginForm } from "./LoginForm";

export function LoginPage() {
  const content = ADMIN_CONTENT.login;

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <Card className="flex w-full max-w-md flex-col gap-6 p-5 md:p-6">
        <div dir="ltr" className="flex justify-center">
          <Logo size="xl" accent="primary" />
        </div>

        <header className="flex flex-col gap-2 text-center">
          <h1 className="text-2xl font-bold md:text-3xl">{content.title}</h1>
          <p className="leading-7 text-muted-foreground">
            {content.description}
          </p>
        </header>

        <LoginForm />
      </Card>
    </main>
  );
}
