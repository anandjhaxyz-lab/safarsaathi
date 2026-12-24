import { MessageCircleHeart, Quote, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { GENUINE_REVIEWS } from '../data/reviews';
import { buildReviewShareUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ReviewsSection() {
  const shareReviewUrl = buildReviewShareUrl();

  return (
    <section id="reviews" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Customer Reviews
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-forest-950 sm:text-4xl">
            Only genuine voices, never fabricated ratings
          </h2>
          <div className="gold-rule mx-auto mt-5 w-32" aria-hidden="true" />
        </div>

        {GENUINE_REVIEWS.length === 0 ? (
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-gold-200/80 bg-ivory p-7 text-center sm:p-10">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-900 text-gold-300 shadow-sm">
              <MessageCircleHeart className="h-6 w-6" aria-hidden="true" />
            </span>

            <h3 className="mt-5 text-2xl font-semibold text-forest-950">
              Verified Guest Reviews Will Appear Here
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              At <strong className="font-semibold text-forest-900">{BUSINESS.name}</strong>, we strictly do not display invented testimonials or fake star ratings. As passengers complete their Deoghar and Basukinath journeys with us, we publish genuine feedback shared with their permission.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={shareReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-300" />
                Share Your Experience on WhatsApp
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden="true" />
                100% genuine, verified submissions
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GENUINE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="card-premium flex flex-col rounded-2xl border border-gold-200/80 bg-ivory p-6"
              >
                <Quote className="h-6 w-6 text-gold-500" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="mt-5 border-t border-gold-200/60 pt-4">
                  <p className="font-display text-base font-semibold text-forest-950">
                    {review.reviewerName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {[review.city, review.route, review.travelDate].filter(Boolean).join(' • ')}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-gold-700">
                    Verified via {review.verifiedSource}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
