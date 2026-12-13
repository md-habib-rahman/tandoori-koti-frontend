"use client";

export default function FeaturedMenuSkeleton() {
  return (
    <div
      className="grid animate-pulse grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
      aria-hidden="true"
    >
      {[0, 1].map((col) => (
        <div
          key={col}
          className="rounded-3xl border border-[#F2A93B]/20 bg-[#1C0D0A]/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="mb-4 border-b border-dashed border-[#F2A93B]/30 px-2 pb-4">
            <div className="h-8 w-44 rounded-full bg-[#F2A93B]/15" />
          </div>

          <div className="space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className="space-y-2 rounded-2xl border border-[#F2A93B]/10 p-3.5"
              >
                <div className="flex justify-between gap-4">
                  <div className="h-5 w-1/2 rounded-full bg-[#F2A93B]/15" />
                  <div className="h-5 w-16 rounded-full bg-[#F2A93B]/15" />
                </div>
                <div className="h-3.5 w-5/6 rounded-full bg-[#F2A93B]/10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
