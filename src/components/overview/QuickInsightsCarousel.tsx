import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';

// Hardcoded insights. Update monthly, and recheck every number against DefiLlama
// (stablecoins.llama.fi/stablecoins and /stablecoinchains) when you do.
// Last checked: Dec 21, 2026. Total $283.5B; USDT $170.0B + USDC $69.3B = 84.4%;
// Ethereum 46.8% + Tron 32.5% = 79.3%; 491 tracked, 14 above $1B; fiat-backed 91.8%,
// of which 99.1% USD-pegged. US-issued in the top 15 (src/data/genius/coins.ts):
// USDC, RLUSD, PYUSD, USD1, OUSD, USDGO, SOFID.
const INSIGHTS = [
  {
    id: 1,
    text: "USDT and USDC together hold about 84% of the ~$284 billion stablecoin market.",
  },
  {
    id: 2,
    text: "Ethereum and Tron host roughly 80% of all stablecoin value: about 47% and 32%.",
  },
  {
    id: 3,
    text: "DefiLlama tracks about 490 stablecoins, but only 14 have more than $1 billion in circulation.",
  },
  {
    id: 4,
    text: "Fiat-backed stablecoins make up over 90% of total market value, and 99% of those are pegged to the US dollar.",
  },
  {
    id: 5,
    text: "The GENIUS Act takes effect on Jan 18, 2027. The OCC issued its final rule on Oct 21, 2026, the FDIC followed on Dec 10, and the OCC opened GENIUS applications and waiver requests on Dec 14. Track every US coin's status on the GENIUS Tracker.",
  },
  {
    id: 6,
    text: "Seven of the 15 largest stablecoins are issued in the US: USDC, RLUSD, PYUSD, USD1, OUSD, USDGO and SOFID. The two largest overall, USDT and USDC, are one offshore and one US-issued.",
  },
  {
    id: 7,
    text: "Canada's Stablecoin Act (Bill C-15) received Royal Assent in March 2026. QCAD, CADD and CADC are all live, with QCAD now on Arc mainnet and CADD on Solana, while draft regulations are still pending ahead of 2027 oversight.",
  },
];

const FLIP_HALF_DURATION = 250; // ms — matches animation duration in tailwind config

export function QuickInsightsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isFlipping, setIsFlipping] = useState(false);
  const pendingIndex = useRef<number | null>(null);

  const navigate = useCallback((newIndex: number, dir: 'left' | 'right') => {
    if (isFlipping) return;
    setDirection(dir);
    setIsFlipping(true);
    pendingIndex.current = newIndex;

    // After the exit animation completes, swap the content and play the enter animation
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsFlipping(false);
      pendingIndex.current = null;
    }, FLIP_HALF_DURATION);
  }, [isFlipping]);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % INSIGHTS.length;
      navigate(nextIndex, 'right');
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, currentIndex, navigate]);

  const goToPrevious = () => {
    const prevIndex = (currentIndex - 1 + INSIGHTS.length) % INSIGHTS.length;
    navigate(prevIndex, 'left');
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % INSIGHTS.length;
    navigate(nextIndex, 'right');
  };

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    navigate(index, index > currentIndex ? 'right' : 'left');
  };

  // Determine animation class
  let flipClass = '';
  if (isFlipping) {
    // Exit phase: current card flips out
    flipClass = direction === 'right' ? 'animate-flip-out-left' : 'animate-flip-out-right';
  } else {
    // Enter phase: new card flips in (or initial render with no animation)
    flipClass = direction === 'right' ? 'animate-flip-in-right' : 'animate-flip-in-left';
  }

  return (
    <div
      className="bg-white border border-gold-500 rounded-lg shadow-sm overflow-hidden h-full flex flex-col"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-chrome-100">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-gold-500" />
          <h3 className="text-lg font-semibold text-chrome-900">
            Quick Market Insights
          </h3>
        </div>
        <span className="text-xs text-chrome-500">
          Last updated: December 2026
        </span>
      </div>
      <div className="px-6 py-5 flex-1 flex flex-col min-h-0">

        {/* Insight Content */}
        <div className="relative flex-1 flex items-center justify-center">
          <button
            onClick={goToPrevious}
            className="absolute left-0 -ml-2 p-1 z-10 text-gold-500 hover:text-gold-600 hover:scale-110 active:scale-95 transition-all duration-150 ease-out"
            aria-label="Previous insight"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="flex-1 px-6 relative overflow-hidden flex items-center justify-center"
            style={{ perspective: '800px' }}
          >
            <div
              key={`${INSIGHTS[currentIndex].id}-${isFlipping ? 'out' : 'in'}`}
              className={`relative bg-white rounded-lg border border-chrome-200 px-5 py-5 sm:px-10 sm:py-8 w-full ${flipClass}`}
              style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}
            >
              {/* Corner ornaments — matching WordDefinitionCard */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-gold-500/50" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-gold-500/50" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-[1.5px] border-l-[1.5px] border-gold-500/50" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-[1.5px] border-r-[1.5px] border-gold-500/50" />

              <p className="text-chrome-900 text-lg sm:text-2xl font-normal text-center leading-relaxed">
                {INSIGHTS[currentIndex].text}
              </p>
            </div>
          </div>

          <button
            onClick={goToNext}
            className="absolute right-0 -mr-2 p-1 z-10 text-gold-500 hover:text-gold-600 hover:scale-110 active:scale-95 transition-all duration-150 ease-out"
            aria-label="Next insight"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-4">
          {INSIGHTS.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-150 ease-out hover:scale-125 active:scale-100 ${
                index === currentIndex
                  ? 'bg-gold-500 w-4'
                  : 'bg-chrome-300 hover:bg-chrome-400 w-2'
              }`}
              aria-label={`Go to insight ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
