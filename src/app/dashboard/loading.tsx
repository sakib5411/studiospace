import { PageSkeleton } from "@/components/PageSkeleton";

export default function Loading() {
  return <PageSkeleton titleWidth="w-72" cards={3} cardHeight="h-40" />;
}
