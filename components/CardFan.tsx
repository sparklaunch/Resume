import type { Content } from "@/data/content";

// hero: 서 있는 인물 컷아웃 뒤로 파스텔 카드를 펼칩니다.
// small: 마무리 섹션. 노트에 적고 있는 인물 컷아웃 뒤로 카드를 펼칩니다.
export default function CardFan({ c, small = false }: { c: Content; small?: boolean }) {
  const cards = c.fanCards.filter((card) => !card.photo);

  return (
    <div className={small ? "fan fan-small" : "fan fan-hero"}>
      {/* 히어로의 경력 흐름은 스크린 리더도 읽고, 마무리의 같은 카드는 장식이라 숨깁니다 */}
      <ol aria-hidden={small || undefined}>
        {cards.map((card, i) => (
          <li key={i} className={`fan-card tone-${card.tone}`}>
            <span className="fan-year">{card.year}</span>{" "}
            <span className="fan-title">{card.title}</span>
          </li>
        ))}
      </ol>
      {small ? (
        <img
          className="fan-person fan-person-writing"
          src="/profile-writing.webp"
          alt={c.ui.writingAlt}
          width={515}
          height={854}
        />
      ) : (
        <img className="fan-person hero-person" src="/profile-cutout.webp" alt={c.ui.heroPhotoAlt} />
      )}
    </div>
  );
}
