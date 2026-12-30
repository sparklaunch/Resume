import {type RefObject, useEffect} from "react";

// <details> 펼침 메뉴: 바깥을 누르거나, Esc를 누르거나, 안의 링크를 누르면 닫습니다.
export function useDismiss(detailsReference: RefObject<HTMLDetailsElement | null>) {
    useEffect(() => {
        const element = detailsReference.current;
        if (!element) return;
        const onPointer = (event: PointerEvent) => {
            if (element.open && !element.contains(event.target as Node)) element.open = false;
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape" && element.open) {
                element.open = false;
                element.querySelector("summary")?.focus();
            }
        };
        const onClick = (event: MouseEvent) => {
            if ((event.target as Element).closest("a")) element.open = false;
        };
        document.addEventListener("pointerdown", onPointer);
        document.addEventListener("keydown", onKey);
        element.addEventListener("click", onClick);
        return () => {
            document.removeEventListener("pointerdown", onPointer);
            document.removeEventListener("keydown", onKey);
            element.removeEventListener("click", onClick);
        };
    }, [detailsReference]);
}