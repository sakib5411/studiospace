export function PageSkeleton({
  titleWidth = "w-56",
  cards = 3,
  cardHeight = "h-32",
}: {
  titleWidth?: string;
  cards?: number;
  cardHeight?: string;
}) {
  return (
    <div className="container-page py-12">
      <div className={`skeleton h-8 ${titleWidth}`} />
      <div className="mt-4 skeleton h-4 w-80 max-w-full" />
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {Array.from({ length: cards }).map((_, index) => (
          <div key={index} className={`skeleton ${cardHeight} w-full rounded-2xl`} />
        ))}
      </div>
    </div>
  );
}
