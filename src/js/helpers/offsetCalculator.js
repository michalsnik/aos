/**
 * Calculate offset
 * basing on element's settings like:
 * - anchor
 * - offset
 *
 * @param  {Node} el [Dom element]
 * @return {Integer} [Final offset that will be used to trigger animation in good position]
 */

import getOffset from './../libs/offset';
import getInlineOption from './getInlineOption';

const getScrollContainerHeight = scrollContainer => {
  if (!scrollContainer || scrollContainer === window) {
    return window.innerHeight;
  }

  return scrollContainer.clientHeight;
};

const getOffsetTop = (el, scrollContainer) => {
  if (!scrollContainer || scrollContainer === window) {
    return getOffset(el).top;
  }

  return (
    getOffset(el).top -
    getOffset(scrollContainer).top +
    scrollContainer.scrollTop
  );
};

export const getPositionIn = (
  el,
  defaultOffset,
  defaultAnchorPlacement,
  scrollContainer
) => {
  const containerHeight = getScrollContainerHeight(scrollContainer);
  const anchor = getInlineOption(el, 'anchor');
  const inlineAnchorPlacement = getInlineOption(el, 'anchor-placement');
  const additionalOffset = Number(
    getInlineOption(el, 'offset', inlineAnchorPlacement ? 0 : defaultOffset)
  );
  const anchorPlacement = inlineAnchorPlacement || defaultAnchorPlacement;
  let finalEl = el;

  if (anchor && document.querySelectorAll(anchor)) {
    finalEl = document.querySelectorAll(anchor)[0];
  }

  let triggerPoint = getOffsetTop(finalEl, scrollContainer) - containerHeight;

  switch (anchorPlacement) {
    case 'top-bottom':
      // Default offset
      break;
    case 'center-bottom':
      triggerPoint += finalEl.offsetHeight / 2;
      break;
    case 'bottom-bottom':
      triggerPoint += finalEl.offsetHeight;
      break;
    case 'top-center':
      triggerPoint += containerHeight / 2;
      break;
    case 'center-center':
      triggerPoint += containerHeight / 2 + finalEl.offsetHeight / 2;
      break;
    case 'bottom-center':
      triggerPoint += containerHeight / 2 + finalEl.offsetHeight;
      break;
    case 'top-top':
      triggerPoint += containerHeight;
      break;
    case 'bottom-top':
      triggerPoint += containerHeight + finalEl.offsetHeight;
      break;
    case 'center-top':
      triggerPoint += containerHeight + finalEl.offsetHeight / 2;
      break;
  }

  return triggerPoint + additionalOffset;
};

export const getPositionOut = (el, defaultOffset, scrollContainer) => {
  const anchor = getInlineOption(el, 'anchor');
  const additionalOffset = getInlineOption(el, 'offset', defaultOffset);
  let finalEl = el;

  if (anchor && document.querySelectorAll(anchor)) {
    finalEl = document.querySelectorAll(anchor)[0];
  }

  const elementOffsetTop = getOffsetTop(finalEl, scrollContainer);

  return elementOffsetTop + finalEl.offsetHeight - additionalOffset;
};
