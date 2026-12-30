// 화면에 들어온 글을 AI 답변처럼 한 자씩 보여 줍니다.
// DOM은 바꾸지 않고, CSS Highlight로 아직 치지 않은 글자만 투명하게 칠합니다(줄바꿈·높이·스크린 리더에 영향 없음).
(() => {
    if (!window.Highlight || !CSS.highlights || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const untyped = new Highlight();
    CSS.highlights.set("untyped", untyped);
    const DURATION = 400; // 화면에 들어온 글이 다 채워지기까지 걸리는 시간(ms). 작을수록 빠릅니다
    const byElement = new Map();
    const active = new Set();

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
        const element = node.parentElement;
        if (!node.data.trim() || element.closest("script, style, .questions-ghost")) continue;
        const range = new Range();
        range.selectNodeContents(node);
        untyped.add(range);
        if (!byElement.has(element)) byElement.set(element, []);
        byElement.get(element).push({node, range});
    }

    // 화면에 들어온 글은 동시에, 각자 처음부터 끝까지 한 자씩 채웁니다
    function type(now) {
        for (const item of active) {
            const {node, range} = item;
            item.began ??= now;
            const next = Math.min(node.length, Math.ceil(((now - item.began) / DURATION) * node.length));
            range.setStart(node, Math.min(next, range.endOffset));
            if (next >= node.length) {
                untyped.delete(range);
                active.delete(item);
            }
        }
        if (active.size) requestAnimationFrame(type);
    }

    const observer = new IntersectionObserver((entries) => {
        const idle = !active.size;
        for (const {isIntersecting, target} of entries) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            for (const item of byElement.get(target)) active.add(item);
        }
        if (idle && active.size) requestAnimationFrame(type);
    });
    byElement.forEach((_, element) => observer.observe(element));
})();