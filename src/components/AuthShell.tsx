import Link from "next/link";
import { Camera, Clapperboard, Headphones, Mic2 } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <BrandLogo />
          </div>
          <h1 className="heading-lg text-3xl">{title}</h1>
          <p className="body-text mt-2 text-sm">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-slate-900 lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1600&q=85"
          alt="A creative studio space"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-12">
          <div className="mb-6 flex gap-3 text-brand-300">
            <Camera className="h-6 w-6" />
            <Clapperboard className="h-6 w-6" />
            <Headphones className="h-6 w-6" />
            <Mic2 className="h-6 w-6" />
          </div>
          <p className="font-display text-3xl font-bold leading-snug text-white">
            Every great story starts with the right space.
          </p>
          <p className="mt-3 max-w-md text-slate-300">
            Join thousands of creators booking and hosting studios on StudioSpace.
          </p>
          <Link href="/studios" className="mt-6 self-start text-sm font-semibold text-brand-400 hover:text-brand-300">
            Explore studios →
          </Link>
        </div>
      </div>
    </div>
  );
}
