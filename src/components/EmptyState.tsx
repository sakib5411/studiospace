import Link from "next/link";
import { SearchX, CalendarX2, HeartCrack } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  variant?: "search" | "bookings" | "wishlist" | "listings";
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
};

const defaults = {
  search: {
    icon: SearchX,
    title: "No studios match those filters",
    description: "Try a different category, location or price range — your next space is out there.",
    actionLabel: "Clear filters",
    actionHref: "/studios",
  },
  bookings: {
    icon: CalendarX2,
    title: "No bookings yet",
    description: "Find a space you love and reserve your first shoot in just a few clicks.",
    actionLabel: "Explore Studios",
    actionHref: "/studios",
  },
  wishlist: {
    icon: HeartCrack,
    title: "Nothing saved yet",
    description: "Tap the heart on any studio to keep your favourites in one place.",
    actionLabel: "Explore Studios",
    actionHref: "/studios",
  },
  listings: {
    icon: SearchX,
    title: "You haven't listed a space yet",
    description: "Turn your creative room into income — listing takes just a few minutes.",
    actionLabel: "Add New Studio",
    actionHref: "/add-studio",
  },
};

export default function EmptyState({
  variant = "search",
  title,
  description,
  actionLabel,
  actionHref,
}: Props) {
  const config = defaults[variant];
  const Icon = config.icon;

  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
        <Icon className={cn("h-8 w-8")} />
      </div>
      <h3 className="heading-md">{title || config.title}</h3>
      <p className="body-text mt-2 max-w-md text-sm">{description || config.description}</p>
      {actionHref !== undefined && (
        <Link href={actionHref} className="btn-primary mt-6">
          {actionLabel || config.actionLabel}
        </Link>
      )}
    </div>
  );
}
