import { fanCards, profile } from "@/data/resume";

// hero: 배경을 지운 인물 사진을 가운데 크게 세우고, 파스텔 카드는 뒤로 펼칩니다.
// small: 마무리 섹션용 작은 카드 팬 (가운데는 증명사진 카드).
export default function CardFan({ small = false }: { small?: boolean }) {
  const cards = small ? fanCards : fanCards.filter((c) => !("photo" in c));

  return (
    <div className={small ? "fan fan-small" : "fan fan-hero"} aria-hidden={small}>
      {cards.map((c, i) => (
        <div
          key={i}
          className={`fan-card tone-${c.tone}${"photo" in c ? " fan-photo" : ""}`}
          style={{ "--i": i - 2 } as React.CSSProperties}
        >
          {"photo" in c ? (
            <img src="/profile.jpg" alt="" />
          ) : (
            <>
              <span className="fan-year">{c.year}</span>
              <span className="fan-title">{c.title}</span>
            </>
          )}
        </div>
      ))}
      {!small && (
        <img className="hero-person" src="/profile-cutout.webp" alt={`${profile.name} 프로필 사진`} />
      )}
    </div>
  );
}
