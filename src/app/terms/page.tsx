import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="container-page max-w-3xl py-16">
      <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Home
      </Link>
      <h1 className="heading-lg">Terms & Conditions</h1>
      <p className="body-text mt-3 text-sm">Last updated: {new Date().getFullYear()}</p>
      <div className="mt-8 space-y-6">
        <section>
          <h2 className="heading-md text-lg">1. Using StudioSpace</h2>
          <p className="body-text mt-2 text-sm">StudioSpace connects hosts and creators. You must provide accurate information when listing a studio or making a booking, and you are responsible for the content you submit.</p>
        </section>
        <section>
          <h2 className="heading-md text-lg">2. Bookings and payments</h2>
          <p className="body-text mt-2 text-sm">Hourly rates and deposits are set by hosts. A booking begins as Pending and may be confirmed by the host. Creators may cancel pending bookings free of charge.</p>
        </section>
        <section>
          <h2 className="heading-md text-lg">3. Hosting</h2>
          <p className="body-text mt-2 text-sm">Hosts must own or be authorised to list a space, keep their availability accurate, and maintain a safe environment for guests and equipment.</p>
        </section>
        <section>
          <h2 className="heading-md text-lg">4. Contact</h2>
          <p className="body-text mt-2 text-sm">Questions about these terms can be sent to hello@studiospace.app.</p>
        </section>
      </div>
    </div>
  );
}
