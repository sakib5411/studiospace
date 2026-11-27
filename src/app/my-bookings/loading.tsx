export default function Loading() {
  return (
    <div className="container-page py-12">
      <div className="skeleton h-8 w-56" />
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="skeleton h-40 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
