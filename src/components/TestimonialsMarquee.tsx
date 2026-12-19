import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

export function TestimonialsMarquee() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div className="relative overflow-hidden py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#050507] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#050507] to-transparent z-10" />

      <div className="animate-marquee gap-5">
        {doubled.map((item, idx) => (
          <figure
            key={`${item.name}-${idx}`}
            className="w-[320px] sm:w-[370px] shrink-0 rounded-2xl bg-[#0c0c12] border border-white/10 p-6 hover:border-cyan-500/40 transition-colors"
          >
            <div className="flex items-center gap-1 mb-4" aria-label={`${item.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className={`w-4 h-4 ${
                    starIdx < item.rating
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-zinc-600'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <blockquote className="text-sm text-zinc-200 leading-relaxed mb-5">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <figcaption className="text-xs">
              <span className="font-bold text-white">{item.name}</span>
              <span className="text-zinc-400">
                {' '}
                • {item.role}, {item.location}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
