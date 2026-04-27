/**
 * Global luxury skeleton shown while App Router segments are loading.
 */
export function SiteSkeleton() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <div className="h-8 w-40 animate-pulse bg-rose-gold/10" />
        <div className="hidden gap-4 lg:flex">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={`nav-${index}`} className="h-3 w-14 animate-pulse bg-rose-gold/10" />
          ))}
        </div>
        <div className="h-10 w-28 animate-pulse bg-rose-gold/15" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8">
        <div className="h-[48vh] animate-pulse bg-gradient-to-br from-off-white to-rose-gold/10" />

        <div className="mt-12 max-w-3xl space-y-4">
          <div className="h-4 w-32 animate-pulse bg-rose-gold/12" />
          <div className="h-16 w-full animate-pulse bg-rose-gold/10" />
          <div className="h-16 w-4/5 animate-pulse bg-rose-gold/10" />
          <div className="h-5 w-2/3 animate-pulse bg-rose-gold/8" />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={`card-${index}`} className="space-y-5 border border-rose-gold/10 bg-white p-7">
              <div className="h-12 w-12 animate-pulse rounded-full bg-rose-gold/12" />
              <div className="h-8 w-28 animate-pulse bg-rose-gold/10" />
              <div className="h-4 w-full animate-pulse bg-rose-gold/8" />
              <div className="h-4 w-3/4 animate-pulse bg-rose-gold/8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
