// ── Pulse wrapper ─────────────────────────────────────────────
const Pulse = ({ className }) => (
  <div className={`bg-gray-200 rounded animate-pulse ${className}`} />
);

// ── Product card skeleton ─────────────────────────────────────
export function ProductSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      <div className="bg-gray-200 aspect-square" />
      <div className="p-4 space-y-3">
        <Pulse className="h-3 w-1/4" />
        <Pulse className="h-4 w-3/4" />
        <Pulse className="h-3 w-1/2" />
        <Pulse className="h-5 w-1/3" />
      </div>
    </div>
  );
}

// ── Grid of product skeletons ─────────────────────────────────
export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[...Array(count)].map((_, i) => <ProductSkeleton key={i} />)}
    </div>
  );
}

// ── Full page skeleton ────────────────────────────────────────
export function PageSkeleton() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-12 animate-pulse">
      <Pulse className="h-10 w-1/3 mb-8" />
      <ProductGridSkeleton />
    </div>
  );
}

// ── Product detail page skeleton ──────────────────────────────
export function DetailSkeleton() {
  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 py-8 animate-pulse">
      {/* Breadcrumb */}
      <div className="flex gap-2 mb-6">
        {[...Array(4)].map((_, i) => <Pulse key={i} className="h-3 w-16" />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <div className="space-y-4">
          <Pulse className="aspect-square w-full rounded" />
          <div className="flex gap-3">
            {[...Array(3)].map((_, i) => <Pulse key={i} className="w-20 h-20 rounded" />)}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-4">
          <Pulse className="h-3 w-24" />
          <Pulse className="h-8 w-3/4" />
          <Pulse className="h-8 w-2/4" />
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => <Pulse key={i} className="h-8 w-24 rounded-full" />)}
          </div>
          <Pulse className="h-4 w-32" />
          <div className="flex gap-2 flex-wrap">
            {[...Array(6)].map((_, i) => <Pulse key={i} className="h-10 w-12 rounded" />)}
          </div>
          <Pulse className="h-14 w-full rounded" />
          <Pulse className="h-14 w-full rounded" />
          <div className="space-y-2">
            {[...Array(4)].map((_, i) => <Pulse key={i} className="h-4 w-full" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Inline error box ──────────────────────────────────────────
export function ErrorBox({ message, onRetry }) {
  return (
    <div className="text-center py-20 px-4">
      <div className="text-5xl mb-4">⚠️</div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">Something went wrong</h3>
      <p className="text-gray-500 mb-6 max-w-sm mx-auto text-sm">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
