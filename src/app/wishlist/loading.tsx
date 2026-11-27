export default function Loading() {
  return (
    <div className="container-page py-12">
      <div className="skeleton h-8 w-48" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="skeleton h-80 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
