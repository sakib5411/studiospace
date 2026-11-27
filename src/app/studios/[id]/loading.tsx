export default function Loading() {
  return (
    <div className="container-page py-12">
      <div className="skeleton h-5 w-40" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="skeleton aspect-[4/3] rounded-2xl" />
        <div className="space-y-4">
          <div className="skeleton h-10 w-3/4" />
          <div className="skeleton h-5 w-1/2" />
          <div className="skeleton h-36 w-full rounded-2xl" />
          <div className="skeleton h-12 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
