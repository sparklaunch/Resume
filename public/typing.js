// 화면에 들어온 글을 AI 답변처럼 한 자씩 보여 줍니다.
// DOM은 바꾸지 않고, CSS Highlight로 아직 치지 않은 글자만 투명하게 칠합니다(줄바꿈·높이·스크린 리더에 영향 없음).
(() => {
  if (!window.Highlight || !CSS.highlights || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const untyped = new Highlight();
  CSS.highlights.set("untyped", untyped);
  const byElement = new Map();
  const queue = [];
  let left = 0; // 대기 중인 글자 수
  let running = false;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode()); ) {
    const el = node.parentElement;
    if (!node.data.trim() || el.closest("script, style, .faq-ghost")) continue;
    const range = new Range();
    range.selectNodeContents(node);
    untyped.add(range);
    if (!byElement.has(el)) byElement.set(el, []);
    byElement.get(el).push({ el, node, range });
  }

  function type() {
    // 밀린 글이 많을수록 빨리 칩니다
    let step = Math.max(1, Math.ceil(left / 150));
    while (step > 0 && queue.length) {
      const { el, node, range } = queue[0];
      const start = range.startOffset;
      // 숨겨진 글(다른 탭 등)은 시간을 쓰지 않고 바로 보여 줍니다
      const hidden = !(el.checkVisibility?.({ visibilityProperty: true }) ?? true);
      const next = hidden ? node.length : Math.min(node.length, start + step);
      range.setStart(node, Math.min(next, range.endOffset));
      left -= next - start;
      if (!hidden) step -= next - start;
      if (next >= node.length) {
        untyped.delete(range);
        queue.shift();
      }
    }
    running = queue.length > 0;
    if (running) requestAnimationFrame(type);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      for (const item of byElement.get(target)) {
        queue.push(item);
        left += item.node.length;
      }
    }
    if (!running && queue.length) {
      running = true;
      requestAnimationFrame(type);
    }
  });
  byElement.forEach((_, el) => observer.observe(el));
})();
