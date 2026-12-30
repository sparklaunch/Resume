// 스크롤 등장: 요소가 화면 안으로 들어오면 투명 → 불투명, 아래 → 제자리로 한 번 재생합니다.
// DOM은 바꾸지 않고 Web Animations만 씁니다. 기존 transform과 겹치지 않게 translate를 씁니다.
(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = document.querySelectorAll(
        ".hero-title, .hero-intro, .section-head, .project, .career-card, .skill-card, .quote-figure, .quote-body, " +
        ".essays, .education-item, .certificate-award, .certificate-card, .questions-stack, " +
        ".call-to-action > h2, .call-to-action > p, .call-to-action-row, .fan-small",
    );
    const waiting = new Map();
    // 화면 아래 15% 선을 넘어 들어와야 시작해서, 움직임이 눈에 보입니다
    const observer = new IntersectionObserver(
        (entries) => {
            for (const {isIntersecting, target} of entries) {
                if (!isIntersecting) continue;
                observer.unobserve(target);
                const animation = waiting.get(target);
                if (animation.playState === "paused") animation.play(); // 포커스나 인쇄로 이미 끝낸 것은 다시 재생하지 않습니다
            }
        },
        {rootMargin: "0px 0px -15% 0px"},
    );
    for (const target of targets) {
        const animation = target.animate([{opacity: 0, translate: "0 64px"}, {opacity: 1, translate: "0 0"}], {
            duration: 900,
            easing: "cubic-bezier(.2, .7, .3, 1)",
            fill: "backwards",
        });
        animation.pause();
        waiting.set(target, animation);
        observer.observe(target);
    }
    // 키보드 포커스가 아직 나타나지 않은 영역에 들어가면 바로 보여 줍니다
    addEventListener("focusin", (event) => waiting.forEach((animation, target) => target.contains(event.target) && animation.finish()));
    addEventListener("beforeprint", () => waiting.forEach((animation) => animation.finish()));
})();