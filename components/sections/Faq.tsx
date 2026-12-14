import { ChevronRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SWIPE_ITEM, SWIPE_ROW } from "@/components/ui/swipe";
import { SwipeDots } from "@/components/ui/SwipeDots";
import { site } from "@/content/site";
import { WaveTop } from "@/components/ui/WaveTop";
import { Wobbie } from "@/components/Wobbie";

const { faq } = site;
const COLUMNS = 2;
// Phones: questions per swipe page.
const PAGE_SIZE = 4;

type Item = (typeof faq.items)[number];

// Built from the same items as the markup so the two cannot drift.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

// faq_opened is sent by LandingTracking from data-faq-id, on open only.
function FaqItem({ item }: { item: Item }) {
  return (
    <details
      data-faq-id={item.id}
      className="group rounded-card border-2 border-line bg-white transition-colors duration-200 open:border-berry/40 open:bg-highlight hover:border-berry/40"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-card px-5 py-4 [&::-webkit-details-marker]:hidden">
        <ChevronRight
          aria-hidden
          className="size-4 shrink-0 text-berry motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-90"
        />
        <span className="flex-1 font-heading text-[17px] leading-snug font-semibold text-ink">{item.q}</span>
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mango-soft text-ink transition-colors group-open:bg-berry group-open:text-white"
        >
          <Plus className="size-4 motion-safe:transition-transform motion-safe:duration-300 group-open:rotate-45" />
        </span>
      </summary>
      <p className="px-5 pb-5 pl-12 type-body text-ink">{item.a}</p>
    </details>
  );
}

export function Faq() {
  // Desktop: items fill two independent columns left to right, so an open
  // item only pushes down its own column.
  const columns = Array.from({ length: COLUMNS }, (_, c) => faq.items.map((item, i) => ({ item, i })).filter(({ i }) => i % COLUMNS === c));
  // Phones and tablets: pages of PAGE_SIZE questions, swiped sideways on phones, stacked on tablets.
  // Only one of the two layouts is displayed, so each question is on screen and in the
  // accessibility tree once.
  const pages = Array.from({ length: Math.ceil(faq.items.length / PAGE_SIZE) }, (_, p) => faq.items.slice(p * PAGE_SIZE, (p + 1) * PAGE_SIZE));

  return (
    <section id="faq" data-section="faq" aria-labelledby="faq-heading" className="relative bg-lilac-soft py-section">
      <WaveTop fill="fill-cream" flip />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container>
        <SectionHeading id="faq-heading" title={faq.heading} />

        <div className="relative">
          {/* Wobbie ponders the questions; shy when the cursor finds him. */}
          <Wobbie
            id="faq"
            poses={["think"]}
            shyOnHover
            lines={[...site.wobbie.spots.faq, ...site.wobbie.lines]}
            className="right-3 bottom-full h-[92px] w-[60px] lg:right-8 lg:h-[160px] lg:w-[106px]"
            bubbleClassName="right-0"
          />

          <ul data-swipe tabIndex={0} aria-labelledby="faq-heading" className={`${SWIPE_ROW} items-start gap-grid sm:flex-col sm:items-stretch sm:gap-3 lg:hidden`}>
            {pages.map((page, p) => (
              <li key={p} className={`${SWIPE_ITEM} flex flex-col gap-3`}>
                {page.map((item) => (
                  <FaqItem key={item.id} item={item} />
                ))}
              </li>
            ))}
          </ul>
          <SwipeDots count={pages.length} />

          <div className="hidden lg:grid lg:grid-cols-2 lg:items-start lg:gap-4">
            {columns.map((col, c) => (
              <div key={c} className="flex flex-col gap-4">
                {col.map(({ item }) => (
                  <FaqItem key={item.id} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
