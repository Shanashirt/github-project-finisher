
export default function JesusJourney() {
  return (
    <section
      aria-label="The Journey"
      className="relative overflow-hidden border-t border-black/10 bg-transparent py-10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
            The Journey
          </p>

          <span className="text-xs text-black/35">
            A journey of faith
          </span>
        </div>
      </div>

      <div className="relative h-20 overflow-hidden">
        <div className="absolute inset-x-0 bottom-4 border-b border-dashed border-black/15" />

        <div className="journey-track absolute bottom-4 left-0 flex items-end whitespace-nowrap">
          <JourneyGroup />

          <JourneyGroup />
        </div>
      </div>

      <style>{`
        .journey-track {
          animation: journey 24s linear infinite;
          width: max-content;
        }

        .journey-group {
          flex-shrink: 0;
        }

        .journey-figure,
        .journey-disciple {
          animation: walk 0.65s ease-in-out infinite alternate;
          transform-origin: bottom center;
        }

        @keyframes journey {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0%);
          }
        }

        @keyframes walk {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(-3px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .journey-track,
          .journey-figure,
          .journey-disciple {
            animation: none;
          }

          .journey-track {
            position: relative;
            transform: none;
            left: 0;
          }
        }
      `}</style>
    </section>
  );
}

function JourneyGroup() {
  return (
    <div className="journey-group flex items-end gap-3 pr-32">
      <div
        className="journey-figure text-4xl"
        aria-hidden="true"
      >
        ✝️ 🫏
      </div>

      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className="journey-disciple text-2xl"
          aria-hidden="true"
        >
          👤
        </div>
      ))}
    </div>
  );
}