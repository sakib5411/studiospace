"use client";

import { useRouter } from "next/navigation";
import { Store } from "lucide-react";
import PrivateRoute from "@/components/PrivateRoute";
import StudioForm from "@/components/StudioForm";
import { useAuth } from "@/lib/auth";

function AddStudioContent() {
  const router = useRouter();
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mb-8">
        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
          <Store className="h-3.5 w-3.5" />
          Host your space
        </span>
        <h1 className="heading-lg mt-3">Add a new studio</h1>
        <p className="body-text mt-2 max-w-2xl">
          Tell creators what makes your space special. You can edit everything later from My Listings.
        </p>
      </div>

      <StudioForm
        mode="create"
        user={user}
        onSuccess={() => router.push("/my-listings")}
      />
    </div>
  );
}

export default function AddStudioPage() {
  return (
    <PrivateRoute>
      <AddStudioContent />
    </PrivateRoute>
  );
}
