import type {KeyboardEvent} from "react";

const steps: Record<string, number> = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1};

// 탭 목록의 키보드 조작 (WAI-ARIA 탭 패턴). 화살표는 앞뒤로 돌아가며 이동하고,
// Home/End는 처음/끝으로 갑니다. 선택한 탭으로 포커스도 옮깁니다. tablist의 onKeyDown에 답니다.
export function onTabListKeyDown(event: KeyboardEvent<HTMLElement>, active: number, count: number, select: (index: number) => void) {
    // 가로 탭 목록에서 위/아래 화살표는 페이지 스크롤에 남겨 둡니다
    const vertical = event.currentTarget.getAttribute("aria-orientation") === "vertical";
    if (!vertical && (event.key === "ArrowUp" || event.key === "ArrowDown")) return;
    let next: number;
    if (event.key in steps) next = (active + steps[event.key] + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    select(next);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
}