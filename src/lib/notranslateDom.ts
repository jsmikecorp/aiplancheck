import { splitNoTranslateSegments } from './notranslate';

/**
 * Client-side equivalent of NoTranslateText.astro: writes text into an element,
 * wrapping known proper nouns in <span translate="no" class="notranslate">.
 */
export function setNoTranslateText(el: HTMLElement, text: string): void {
  const fragment = document.createDocumentFragment();
  for (const segment of splitNoTranslateSegments(text)) {
    if (segment.protect) {
      const span = document.createElement('span');
      span.setAttribute('translate', 'no');
      span.className = 'notranslate';
      span.textContent = segment.text;
      fragment.appendChild(span);
    } else {
      fragment.appendChild(document.createTextNode(segment.text));
    }
  }
  el.replaceChildren(fragment);
}
