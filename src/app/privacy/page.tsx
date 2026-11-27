import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="container-page max-w-3xl py-16">
      <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Home
      </Link>
      <h1 className="heading-lg">Privacy Policy</h1>
      <p className="body-text mt-3 text-sm">Last updated: {new Date().getFullYear()}</p>
      <div className="mt-8 space-y-6">
        <section>
          <h2 className="heading-md text-lg">What we store</h2>
          <p className="body-text mt-2 text-sm">We store the profile details you provide — name, email, photo URL and listings — in MongoDB so StudioSpace can operate. Passwords are hashed and never stored in plain text.</p>
        </section>
        <section>
          <h2 className="heading-md text-lg">Cookies</h2>
          <p className="body-text mt-2 text-sm">We use a single HTTPOnly cookie containing a signed JWT to keep you logged in. It cannot be read by client-side scripts.</p>
        </section>
        <section>
          <h2 className="heading-md text-lg">Your data</h2>
          <p className="body-text mt-2 text-sm">You can update your listing information at any time or request deletion by contacting hello@studiospace.app.</p>
        </section>
      </div>
    </div>
  );
}
