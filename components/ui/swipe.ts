/**
 * Phones (under 640px): a row of cards the visitor swipes sideways, each snapping into place, with
 * the next card peeking in from the right so the row reads as swipeable. Tablet and up: unchanged,
 * the list's own sm: grid takes over. The row bleeds to the screen edges (cancelling the 16px
 * gutter) so cards slide off the edge rather than being cut at the gutter.
 * Put SWIPE_ROW plus `data-swipe` on the list and SWIPE_ITEM on each card; globals.css keeps
 * the cards visible on phones instead of fading in one by one as they are swiped into view.
 */
export const SWIPE_ROW =
  "-mx-4 flex snap-x snap-mandatory scroll-px-4 overflow-x-auto overscroll-x-contain px-4 pb-3 no-scrollbar focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0";

export const SWIPE_ITEM = "w-[82%] flex-none snap-start sm:w-auto";
