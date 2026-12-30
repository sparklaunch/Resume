// 한국어 페이지(/)의 모든 내용입니다. 영어 페이지(/en)는 resume.en.ts에서 고칩니다.
// 두 파일은 같은 이름, 같은 모양으로 내보내야 합니다.

export const profile = {
    name: "김진욱",
    role: "풀스택 개발자",
    headline: "책임감 있게 코드를 쓰는\n풀스택 개발자 김진욱입니다",
    intro:
        "경제학과 원가회계에서 출발해 웹디자인, React, Flutter를 거쳤고, 지금은 AI Agent를 활용한 풀스택 엔지니어 과정을 밟고 있습니다.",
    email: "redwoodnatlpark@gmail.com",
    github: "https://github.com/sparklaunch",
    githubLabel: "github.com/sparklaunch",
    location: "서울",
};

// 히어로·마무리 섹션의 카드 팬에 쓰는 연도 카드입니다.
export type FanCard = { year: string; title: string; tone: string };
export const fanCards: FanCard[] = [
    {year: "2018", title: "경제학 학사", tone: "peach"},
    {year: "2019", title: "웹디자인", tone: "sky"},
    {year: "2022", title: "React 개발", tone: "lilac"},
    {year: "2026", title: "AI Agent 풀스택", tone: "apricot"},
];

// 포트폴리오. 화면 이미지는 public/projects/ 에 있습니다.
// 커밋 수는 각 저장소의 git 기록(병합 커밋 제외)에서 센 값입니다.
export const projects = [
    {
        slug: "el-camino",
        name: "El Camino",
        subtitle: "엘 까미노",
        kind: "개인 프로젝트",
        period: "2026.09.29 – 2026.10.01",
        tone: "apricot",
        summary:
            "스페인 음식점의 주문 키오스크 웹 앱입니다. 매장 식사와 포장을 고르고, 메뉴를 살펴 장바구니에 담은 뒤 결제까지 진행합니다.",
        contribution: "기획부터 화면, 상태 관리, Mock API까지 혼자 만들었습니다.",
        highlights: [
            "카테고리를 누르면 해당 메뉴로 스크롤되고, 스크롤하면 현재 카테고리가 자동 선택",
            "메뉴 카드를 주문 내역으로 드래그 앤 드롭해서 담기",
            "금액이 공항 안내판처럼 넘어가는 스플릿 플랩 애니메이션",
            "알레르기 성분 8종 아이콘, 한국어·영어·스페인어 지원",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "TanStack Query", "Zustand", "CSS Modules", "json-server"],
        github: "https://github.com/sparklaunch/El-Camino",
        screenshots: [
            {src: "/projects/el-camino-2.webp", caption: "메뉴판과 주문 내역"},
            {src: "/projects/el-camino-3.webp", caption: "메뉴 상세 창"},
            {src: "/projects/el-camino-1.webp", caption: "언어와 주문 방식 선택"},
        ],
    },
    {
        slug: "gachi",
        name: "가치잇다",
        subtitle: "Charity Auction",
        kind: "팀 프로젝트 · 4명",
        period: "2026.11.10 – 2026.11.26",
        tone: "sky",
        summary:
            "물품을 경매로 팔고 낙찰 금액을 기부로 잇는 기부 경매 사이트입니다. SeSAC 과정의 조별 프로젝트로 만든 학습용 모의 서비스입니다.",
        contribution: "커밋 95개(팀 전체 137개)로 프론트엔드와 백엔드를 함께 맡았습니다.",
        highlights: [
            "WebSocket(STOMP)으로 실시간 입찰가 반영",
            "시간에 맞춰 경매를 시작·마감하는 스케줄러",
            "최고가 입찰자가 포기하면 차순위에게 넘어가는 낙찰 기회",
            "포인트 기부, 기부 순위, JWT 로그인, 다크 모드",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Spring Boot 4", "Java 21", "Spring Security · JWT", "JPA · QueryDSL", "Flyway", "MySQL"],
        github: "https://github.com/SeSAC-Charity-Auction/Charity-Auction",
        screenshots: [
            {src: "/projects/gachi-1.webp", caption: "경매 물품 목록"},
            {src: "/projects/gachi-2.webp", caption: "경매 상세와 입찰"},
            {src: "/projects/gachi-3.webp", caption: "기부 현황"},
        ],
    },
    {
        slug: "inksight",
        name: "InkSight",
        subtitle: "로르샤흐 검사 결과지 작성 서비스",
        kind: "팀 프로젝트 · 4명 · 진행 중",
        period: "2026.12.07 – 진행 중",
        tone: "lilac",
        summary:
            "임상심리사가 로르샤흐 검사를 기록하면 AI가 부호를 제안하고, 검토를 거쳐 구조적 요약과 보고서 초안, Word·한글 결과지까지 만드는 서비스입니다.",
        contribution: "커밋 533개(팀 전체 681개)로 백엔드, 프론트엔드, AI 서버를 함께 만들고 있습니다.",
        highlights: [
            "카드 그림 위에 반응 영역을 원으로 표시하는 검사 기록 화면",
            "AI 부호 제안을 형태질 표와 규칙으로 다시 확인하고 사람이 확정",
            "구조적 요약 자동 계산, 보고서 초안 작성과 Word(.docx)·한글(.hwpx) 내려받기",
            "검사 반응·보고서 AES-256 암호화 저장, 감사 기록과 휴지통(30일 보관)",
            "관리자 화면에서 AI 정확도와 사용량·비용 확인",
        ],
        stack: ["Next.js 15", "JavaScript", "Spring Boot 4", "Java 21", "FastAPI", "Python", "Claude · OpenAI API", "Apache POI", "H2 · MySQL"],
        github: "https://github.com/sesac-InkSight/InkSight",
        screenshots: [
            {src: "/projects/inksight-2.webp", caption: "검사 기록 (카드 II)"},
            {src: "/projects/inksight-1.webp", caption: "내담자 리스트"},
            {src: "/projects/inksight-3.webp", caption: "공지사항"},
        ],
    },
];

export const careers = [
    {
        period: "2022.11 – 2023.03",
        length: "5개월",
        company: "주식회사 에듀템",
        team: "개발팀 사원",
        summary: "React와 React Native로 영어 교육 앱을 개발했습니다.",
        tags: ["GUI", "반응형 웹", "인터페이스"],
        stack: ["React", "React Native"],
    },
    {
        period: "2020.03 – 2020.12",
        length: "10개월",
        company: "서울형 뉴딜 스마트 도시분야 청년 일자리",
        team: "개발팀 사원",
        summary: "HTML, CSS, JavaScript로 회사 웹페이지를 리뉴얼했습니다.",
        tags: ["웹 개발"],
        stack: ["HTML", "CSS", "JavaScript"],
    },
    {
        period: "2018.11 – 2019.03",
        length: "5개월",
        company: "(주)대한솔루션",
        team: "원가관리팀 사원",
        summary: "자동차 부품의 원가를 관리했습니다.",
        tags: ["원가회계"],
        stack: [] as string[],
    },
];

export const skills = [
    {
        group: "프론트엔드",
        note: "화면과 인터랙션을 만드는 도구",
        items: ["React", "TypeScript", "JavaScript (ECMAScript)", "HTML5", "CSS3"],
    },
    {
        group: "모바일",
        note: "교육 과정과 실무에서 다룬 앱 개발",
        items: ["React Native", "Flutter", "Swift"],
    },
    {
        group: "백엔드 · 데이터",
        note: "서버, API, 데이터 처리",
        items: ["Java", "Python", "SQL", "REST API", "JSON", "TensorFlow"],
    },
    {
        group: "협업 · 디자인",
        note: "버전 관리와 그래픽 작업",
        items: ["Git", "GitHub", "Photoshop", "Illustrator"],
    },
];

export const values = ["책임감", "성실함", "끈기", "신중함", "탐구력"];

export const essays = [
    {
        key: "growth",
        tab: "성장과정",
        title: "혼자 맡은 체험 부스를 끝까지 책임졌습니다",
        stat: "6석",
        statNote: "준비한 좌석이 모자라 밖에서 기다린 참가자까지",
        tone: "peach",
        body: "저는 높은 책임감으로, 청년 행사에서 체험 부스를 홀로 이끌었던 경험이 있습니다. 청년 가상 회사인 쉬영컴퍼니에서 주최하는 청년 행사인 '청년공ZONE'에 운영자로 참여할 기회가 있었습니다. 평소 관심이 있던 디폼블럭 부스를 만들기 위해 사람을 모으기 시작했지만, 참가자들은 당시 유행하던 다른 부스로 가고 디폼블럭에는 관심이 없었습니다. 저는 개의치 않고 홀로 행사를 준비했습니다. 키트를 주문하고 포스터를 제작했고, 배경 음악도 준비했습니다. 성실히 준비한 덕분에 행사 당일 준비한 6자리의 좌석이 모자라 밖에서 대기하는 인원까지 생기며 성공적으로 프로그램을 마칠 수 있었습니다. 저는 자신의 코드에 책임감을 갖는 개발자가 되기 위해 노력할 것입니다.",
    },
    {
        key: "motive",
        tab: "지원동기",
        title: "회사와 함께 성장하는 개발자가 되겠습니다",
        stat: "함께",
        statNote: "나의 성장과 조직의 성장을 동시에",
        tone: "sky",
        body: "제가 회사를 선택할 때 가장 크게 보는 것은 상호 성장 가능성입니다. 청년 가상 회사인 쉬영컴퍼니에 참여하며 청년 행사 부스 운영, 사우 야유회 프로그램 기획, 복지관 어르신을 위한 샌드위치 만들기, 청년 복지 인터뷰 등 다양한 활동을 했습니다. 이 활동들은 쉬영컴퍼니가 소속된 영중종합사회복지관과 저 자신을 동시에 성장시키는 계기가 되었습니다. 복지관은 더 수준 높은 서비스를 베풀 수 있게 되었고, 저는 '나도 할 수 있다'는 자신감을 얻었습니다. 개발자로 입사한 뒤에도 저 자신의 성장만이 아니라 회사의 성장을 꾀하는 인재가 되겠습니다.",
    },
    {
        key: "trait",
        tab: "성격의 장단점",
        title: "성실함으로 일하고, 신중함으로 코드를 씁니다",
        stat: "3개월",
        statNote: "디자이너 한 명과 진행한 두더지땅굴 웹사이트 리뉴얼",
        tone: "lilac",
        body: "저의 장점은 성실함입니다. 고립 청년들을 위한 웹사이트 '두더지땅굴'을 리뉴얼하는 프로젝트에 참여했는데, 기간이 3개월밖에 되지 않아 촉박했습니다. 디자이너 한 분과 함께 진행하며 이후의 유지보수를 위해 노력했습니다. 관리자 페이지를 만들어 게시글을 손쉽게 올릴 수 있게 했고, AWS Lightsail과 저렴한 도메인으로 서버 비용을 줄였습니다. 결과적으로 제가 없어도 원만히 돌아가는 사이트를 만들었고, 기간의 한계로 배포까지 하지는 못했지만 담당자분들의 호응을 얻었습니다. 단점은 내성적인 성격입니다. 넓은 관계보다 좁고 깊은 관계를 지향하고 주도적으로 나서는 편은 아닙니다. 그러나 내성적이라는 것은 신중하다는 뜻이기도 하고, 신중함은 개발자에게 필수적인 역량이라 생각합니다. 매 코드 작성에 신중하게 임해 깔끔한 코드를 짜는 데 주력하겠습니다.",
    },
    {
        key: "vision",
        tab: "입사 후 포부",
        title: "끈기 있게 프로젝트를 끝까지 마치겠습니다",
        stat: "6개월",
        statNote: "청년도전지원사업, 매주 금요일 8시간 개근",
        tone: "apricot",
        body: "저는 끈기 있게 프로젝트를 성공적으로 마칠 수 있는 인재입니다. 청년도전지원사업에 참여할 때 반 년이라는 긴 기간 동안 매주 금요일 8시간씩 개근해 매니저분께 칭찬을 받았습니다. 저처럼 개근한 참여자는 드물었습니다. 쉬영컴퍼니에서도 오프라인 출근일에 개근해 상을 받았습니다. 개발은 단기간에 결과물을 내놓을 수 없는 분야인 만큼 끈기가 필수적인 역량이라 생각합니다. 입사한 뒤에도 끈기 있게, 주어진 작업에 임하는 개발자가 되겠습니다.",
    },
];

export const education = [
    {
        period: "2026.09 – 2027.01",
        title: "AI Agent를 통한 풀스택 엔지니어 양성 과정",
        organization: "청년취업사관학교",
        description: "솔트룩스의 AI Agent를 활용한 프런트엔드·백엔드 풀스택 엔지니어 과정",
        current: true,
    },
    {
        period: "2024.07 – 2024.12",
        title: "플러터 웹앱 풀스택",
        organization: "청년취업사관학교 SeSAC",
        description: "Flutter를 활용한 크로스플랫폼 앱 개발 과정",
    },
    {
        period: "2022.08 – 2022.12",
        title: "이노베이션 캠프",
        organization: "스파르타코딩클럽",
        description: "React를 활용한 웹 애플리케이션 개발 과정",
    },
    {
        period: "2021.07 – 2021.12",
        title: "데이터 사이언티스트",
        organization: "멀티캠퍼스",
        description: "Python 빅데이터 관리와 TensorFlow 머신러닝 개발 과정",
    },
    {
        period: "2019.09 – 2020.02",
        title: "디지털웹디자인",
        organization: "서울중부기술교육원",
        description: "Photoshop, Illustrator, Premiere Pro, After Effects로 웹 애셋을 만들고 HTML, CSS, JavaScript로 웹페이지를 개발하는 과정",
    },
    {
        period: "2012.03 – 2018.02",
        title: "경희대학교 경제학과 졸업",
        organization: "학점 4.01 / 4.5",
        description: "4년제 학사",
    },
];

export const certificates = [
    {date: "2024.04", name: "전기기능사", issuer: "한국산업인력공단"},
    {date: "2020.10", name: "ITQ 한글파워포인트(한쇼) A등급", issuer: "한국생산성본부"},
    {date: "2020.09", name: "ITQ 한글엑셀(한셀) A등급", issuer: "한국생산성본부"},
    {date: "2020.06", name: "TOEIC", issuer: "ETS(한미교육위원단)"},
    {date: "2020.03", name: "GTQ 그래픽기술자격 1급", issuer: "한국생산성본부"},
    {date: "2019.12", name: "GTQ 그래픽기술자격 2급", issuer: "한국생산성본부"},
    {date: "2017.06", name: "컴퓨터활용능력 1급", issuer: "대한상공회의소"},
    {date: "2017.02", name: "한국사능력검정시험 1급", issuer: "국사편찬위원회"},
    {date: "2015.03", name: "한자능력검정", issuer: "한국어문회"},
];

export const award = {
    date: "2018",
    name: "우리학교 명강의 에세이 공모전 장려상",
    issuer: "경희대학교 교수학습지원센터",
    description: "명강의를 수강한 소감을 에세이로 써서 받은 상입니다.",
};

export const questions = [
    {
        question: "어떤 직무를 찾고 있나요?",
        answer: "백엔드 개발자, 프론트엔드 개발자, 웹 개발자, 앱 개발자 포지션을 찾고 있습니다.",
    },
    {
        question: "어떤 형태로 일할 수 있나요?",
        answer: "정규직, 계약직, 프리랜서, 인턴 모두 가능합니다.",
    },
    {question: "어디에서 일할 수 있나요?", answer: "서울 전 지역에서 근무할 수 있습니다."},
    {question: "희망 연봉은 얼마인가요?", answer: "면접 후 결정하고 싶습니다."},
    {
        question: "관심 있는 산업은 어디인가요?",
        answer: "솔루션·SI·CRM·ERP, 그리고 포털·컨텐츠·커뮤니티 분야에 관심이 있습니다.",
    },
    {
        question: "작업한 코드는 어디서 볼 수 있나요?",
        answer: "GitHub(github.com/sparklaunch)에 올려 두었습니다.",
    },
];

// 페이지 곳곳의 제목, 버튼, 안내 문구
export const interfaceText = {
    htmlLanguage: "ko",
    metadataTitle: "김진욱 | 풀스택 개발자",
    metadataDescription:
        "책임감 있게 코드를 쓰는 풀스택 개발자 김진욱의 이력서. React, TypeScript, Flutter, Java, Python 경험과 교육·자격 이력.",
    navigation: [
        {href: "#projects", label: "프로젝트"},
        {href: "#career", label: "경력"},
        {href: "#skills", label: "기술"},
        {href: "#story", label: "자기소개"},
        {href: "#education", label: "교육"},
        {href: "#certificates", label: "자격증"},
    ],
    contact: "연락하기",
    languageLabel: "언어 선택",
    menuLabel: "메뉴",
    skipLabel: "본문으로 건너뛰기",
    heroPhotoAlt: "김진욱 프로필 사진",
    contactLabel: "이메일로 이야기를 시작해 주세요",
    experienceChip: "신입 · 경력 1년 8개월",
    projectsTitle: "만든 것들",
    projectsLead: "개인 프로젝트 하나와 팀 프로젝트 둘. 아래 작은 화면을 누르면 크게 볼 수 있습니다.",
    projectStackLabel: "사용 기술",
    projectGithub: "GitHub 저장소 보기",
    projectScreenshotsLabel: "화면 고르기",
    projectScreenshotAlt: "화면",
    careerTitle: "일해 온 곳",
    careerLead: "총 1년 8개월. 원가관리에서 시작해 웹과 앱을 만드는 일로 옮겨 왔습니다.",
    skillsTitle: "다룰 수 있는 기술",
    skillsLead: "실무와 교육 과정에서 직접 써 본 것들입니다.",
    seatedAlt: "태블릿을 들고 의자에 앉아 있는 김진욱",
    quote: "개발은 하루아침에 결과가 나오지 않는 일이라서, 저는 오래 붙잡고 끝까지 마치는 힘을 가장 믿습니다.",
    storyTitle: ["경험으로 쓴", "자기소개"],
    storyLead: "항목을 누르면 전문을 읽을 수 있습니다.",
    storyTabsLabel: "자기소개서 항목",
    educationTitle: ["멈추지 않고", "배워 온 기록"],
    educationLead: "디자인, 데이터, React, Flutter를 거쳐 지금은 AI Agent 풀스택 과정을 듣고 있습니다.",
    educationCurrent: "수강 중",
    certificateTitle: "자격증과 수상",
    certificateLead: "자격증 9개, 수상 1회.",
    questionsTitle: "함께 일하기 전에 궁금한 것",
    questionsLead: "희망 근무 조건을 질문과 답으로 정리했습니다.",
    callToActionTitle: "함께 만들 일을 이야기해 주세요",
    callToActionLead: "메일을 주시면 바로 답장드리겠습니다.",
    callToActionMail: "메일 보내기",
    callToActionGithub: "GitHub 보기",
    writingAlt: "의자에 앉아 노트에 메모하는 김진욱",
    footerLinks: "바로가기",
    footerContact: "연락처",
    footerNote: "2026년 12월 기준 이력입니다.",
};