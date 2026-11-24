import { Spin } from "@/components/icons";

export function AdminLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Spin className="size-8 text-primary" />
    </div>
  );
}
