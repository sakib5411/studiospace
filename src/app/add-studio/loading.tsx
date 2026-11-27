export default function Loading() {
  return (
    <div className="container-page py-12">
      <div className="skeleton h-8 w-56" />
      <div className="mt-10 space-y-6">
        <div className="skeleton h-72 w-full rounded-2xl" />
        <div className="skeleton h-96 w-full rounded-2xl" />
      </div>
    </div>
  );
}
