export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-border">
      <div className="skeleton h-52 w-full" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-24" />
        <div className="skeleton h-5 w-20" />
        <div className="skeleton h-10 w-full mt-2" />
      </div>
    </div>
  );
}
