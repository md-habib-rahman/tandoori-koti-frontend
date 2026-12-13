"use client";

export default function MenuShowcaseSkeleton() {
  return (
    <div className="space-y-24 md:space-y-32" aria-hidden="true">
      {[0, 1].map((idx) => {
        const reverse = idx % 2 === 1;
        return (
          <div
            key={idx}
            className="grid animate-pulse grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
          >
            {/* Image Placeholder */}
            <div
              className={`mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 ${
                reverse ? "lg:order-2" : ""
              }`}
            >
              <div className="h-[400px] rounded-3xl border border-[#F2A93B]/15 bg-[#1C0D0A]/70 sm:h-[480px]" />
            </div>

            {/* Text & Dish Rows Placeholder */}
            <div
              className={`space-y-7 lg:col-span-7 ${
                reverse ? "lg:order-1" : ""
              }`}
            >
              <div className="space-y-4">
                <div className="h-7 w-28 rounded-full bg-[#F2A93B]/15" />
                <div className="h-11 w-3/4 rounded-2xl bg-[#F2A93B]/10" />
                <div className="h-4 w-full max-w-xl rounded-full bg-[#F2A93B]/10" />
                <div className="h-4 w-2/3 max-w-xl rounded-full bg-[#F2A93B]/10" />
              </div>

              <div className="space-y-3 rounded-3xl border border-[#F2A93B]/15 bg-[#1C0D0A]/60 p-4">
                {[0, 1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="space-y-2 rounded-2xl border border-[#F2A93B]/10 p-3.5"
                  >
                    <div className="flex justify-between gap-4">
                      <div className="h-5 w-1/3 rounded-full bg-[#F2A93B]/15" />
                      <div className="h-5 w-16 rounded-full bg-[#F2A93B]/15" />
                    </div>
                    <div className="h-3.5 w-4/5 rounded-full bg-[#F2A93B]/10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
