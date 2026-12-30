import type {Content} from "@/data/content";

// hero: 서 있는 인물 컷아웃 뒤로 파스텔 카드를 펼칩니다.
// small: 마무리 섹션. 노트에 적고 있는 인물 컷아웃 뒤로 카드를 펼칩니다.
export default function CardFan({content, small = false}: { content: Content; small?: boolean }) {
    return (
        <div className={small ? "fan fan-small" : "fan fan-hero"}>
            {/* 히어로의 경력 흐름은 스크린 리더도 읽고, 마무리의 같은 카드는 장식이라 숨깁니다 */}
            <ol aria-hidden={small || undefined}>
                {content.fanCards.map((card, index) => (
                    <li key={index} className={`fan-card tone-${card.tone}`}>
                        <span className="fan-year">{card.year}</span>{" "}
                        <span className="fan-title">{card.title}</span>
                    </li>
                ))}
            </ol>
            {small ? (
                <img
                    className="fan-person fan-person-writing"
                    src="/profile-writing.webp"
                    alt={content.interfaceText.writingAlt}
                    width={515}
                    height={854}
                    loading="lazy"
                />
            ) : (
                // 첫 화면에서 가장 큰 요소(LCP)라 먼저 받습니다
                <img
                    className="fan-person hero-person"
                    src="/profile-cutout.webp"
                    alt={content.interfaceText.heroPhotoAlt}
                    width={760}
                    height={1199}
                    fetchPriority="high"
                />
            )}
        </div>
    );
}
