import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container flex min-h-[70vh] items-center justify-center text-center">
      <div className="flex max-w-lg flex-col items-center gap-5">
        <p className="text-6xl font-bold text-primary">404</p>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="text-muted-foreground">
          The page you requested does not exist.
        </p>
        <Link href="/ar" className="text-primary underline">
          Go to the Arabic homepage
        </Link>
        <Link href="/en" className="text-primary underline">
          Go to the English homepage
        </Link>
      </div>
    </main>
  );
}
