"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import PrivateRoute from "@/components/PrivateRoute";
import StudioForm from "@/components/StudioForm";
import EmptyState from "@/components/EmptyState";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Studio } from "@/lib/types";

function EditStudioContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ studio: Studio }>(`/api/studios/${params.id}`)
      .then((data) => setStudio(data.studio))
      .catch(() => setStudio(null))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (!user) return null;

  if (loading) {
    return (
      <div className="container-page flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!studio || studio.ownerEmail !== user.email) {
    return (
      <div className="container-page py-12">
        <EmptyState
          title="You can't edit this studio"
          description="This listing either doesn't exist or belongs to another host."
          actionLabel="Go to my listings"
          actionHref="/my-listings"
        />
      </div>
    );
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <Link href="/my-listings" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" />
        Back to my listings
      </Link>
      <div className="mb-8">
        <h1 className="heading-lg">Edit studio</h1>
        <p className="body-text mt-2">Update the details below and save your changes.</p>
      </div>
      <StudioForm
        mode="edit"
        user={user}
        initial={studio}
        onSuccess={() => router.push("/my-listings")}
      />
    </div>
  );
}

export default function EditStudioPage() {
  return (
    <PrivateRoute>
      <EditStudioContent />
    </PrivateRoute>
  );
}
