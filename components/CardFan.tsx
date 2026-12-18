import { fanCards, profile } from "@/data/resume";

// hero: 서 있는 인물 컷아웃 뒤로 파스텔 카드를 펼칩니다.
// small: 마무리 섹션. 노트에 적고 있는 인물 컷아웃 뒤로 카드를 펼칩니다.
export default function CardFan({ small = false }: { small?: boolean }) {
  const cards = fanCards.filter((c) => !("photo" in c));

  return (
    <div className={small ? "fan fan-small" : "fan fan-hero"}>
      {cards.map((c, i) => (
        <div key={i} className={`fan-card tone-${c.tone}`} aria-hidden>
          {"year" in c && (
            <>
              <span className="fan-year">{c.year}</span>
              <span className="fan-title">{c.title}</span>
            </>
          )}
        </div>
      ))}
      {small ? (
        <img
          className="fan-person fan-person-writing"
          src="/profile-writing.webp"
          alt={`의자에 앉아 노트에 메모하는 ${profile.name}`}
          width={515}
          height={854}
        />
      ) : (
        <img
          className="fan-person hero-person"
          src="/profile-cutout.webp"
          alt={`${profile.name} 프로필 사진`}
        />
      )}
    </div>
  );
}
