"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/app/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to the console (no console.log in production code per repo rules)
    console.error(error);
  }, [error]);

  return (
    <main className="flex h-full flex-col items-center justify-center px-6">
      <h2 className="mb-2 text-center text-2xl font-semibold">Algo salió mal</h2>
      <p className="text-center text-sm text-gray-600">
        Lo sentimos — ocurrió un error mientras cargábamos esta sección.
      </p>

      <div className="mt-4 flex gap-3">
        <Button onClick={() => reset()}>Reintentar</Button>
        <Link
          href="/dashboard"
          className="flex h-10 items-center rounded-lg border border-gray-200 px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Ir al panel
        </Link>
      </div>
    </main>
  );
}
