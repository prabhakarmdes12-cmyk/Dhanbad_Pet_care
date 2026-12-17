"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export function DeletePetButton({ petId, petName }: { petId: string; petName: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        if (!window.confirm(`Delete ${petName}'s profile? This cannot be undone.`)) return;
        setBusy(true);
        try {
          const res = await fetch(`/api/pets/${petId}`, { method: "DELETE" });
          if (res.ok) {
            router.push("/account/pets");
            router.refresh();
          } else {
            window.alert("Could not delete this pet. Please try again.");
            setBusy(false);
          }
        } catch {
          window.alert("Network error. Please try again.");
          setBusy(false);
        }
      }}
      className="btn-secondary border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-60"
    >
      <Trash2 size={15} aria-hidden />
      {busy ? "Deleting…" : "Delete profile"}
    </button>
  );
}
