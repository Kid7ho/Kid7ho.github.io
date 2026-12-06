export type Lang = 'en' | 'ko';
export type Text = Record<Lang, string>;

export type LinkItem = { label: Text; href: string };

export const profile = {
  name: { en: 'Jin Myoung Hyun', ko: '현진명' } as Text,
  email: 'jinmyoung.hyun@gmail.com',
  github: 'https://github.com/Kid7ho',
  // Add the LinkedIn URL once the account exists.
  linkedin: 'https://www.linkedin.com/in/imjimmy03/',
  linkedinLabel: 'linkedin.com/in/imjimmy03' as string | null,
  // Put the image in public/ and set the path, for example '/profile.jpg'.
  photo: '/profile.jpg' as string | null,
  monogram: 'JM',
  positions: [
    { role: { en: 'Undergraduate Student', ko: '학부생' }, org: { en: 'Computer Science, Yonsei University', ko: '연세대학교 컴퓨터과학과' } },
    { role: { en: 'Undergraduate Researcher', ko: '학부 연구생' }, org: { en: 'Edge AI Lab (Prof. Dong-Jun Han)', ko: 'Edge AI Lab (지도교수 한동준)' } },
    { role: { en: 'Member', ko: '회원' }, org: { en: 'YAI, Yonsei University AI Society', ko: 'YAI 연세대학교 인공지능 학회' } },
  ] as { role: Text; org: Text }[],
  greeting: {
    hello: { en: 'Hello!', ko: '안녕하세요!' } as Text,
    // Text in [brackets] links to the AI Health Guardian case study.
    paragraphs: [
      {
        en: 'I’m Jin Myoung Hyun, a computer science undergraduate at Yonsei University. I’m interested in how AI systems remember, forget, and earn trust, and I’m currently studying LLM Continual Unlearning at Edge AI Lab, advised by Prof. Dong-Jun Han.',
        ko: '연세대학교 컴퓨터과학과 학부생 현진명입니다. AI가 무엇을 기억하고, 잊고, 믿을 수 있는지에 관심을 두고, 현재 Edge AI Lab에서 한동준 교수님 지도 아래 LLM Continual Unlearning을 공부하고 있습니다.',
      },
      {
        en: 'I also led [AI Health Guardian], a KakaoTalk service that helps older adults check the health information they receive.',
        ko: '또한 어르신이 받은 건강정보를 확인하도록 돕는 카카오톡 서비스 [AI 건강지킴이]를 이끌었습니다.',
      },
    ] as Text[],
  },
};

export const study = {
  title: { en: 'Paper Study Graph', ko: 'Paper Study Graph' },
  hint: {
    en: 'Each point is a paper I have read, placed near papers on close topics. Hover over a point to see the paper, and click it to open the paper.',
    ko: '점 하나가 읽은 논문 한 편이고, 주제가 가까운 논문끼리 모여 있습니다. 점에 마우스를 올리면 논문 정보를, 클릭하면 원문을 볼 수 있습니다.',
  },
  method: {
    en: 'Positions come from t-SNE over each paper’s title, one-line summary and fields, so distances are only a rough measure of similarity. Fields are grouped into broad areas: each area has one color family, and each paper takes the shade of its main field. Papers can carry more than one field tag.',
    ko: '위치는 논문 제목, 한 줄 요약, 분야를 t-SNE로 2차원에 투영해 정했기 때문에 거리는 대략적인 유사도입니다. 세부 분야는 큰 연구 영역으로 묶여 있고, 영역마다 한 가지 색 계열을 쓰며 논문은 주 분야의 색을 따릅니다. 한 논문에 여러 분야 태그가 붙을 수 있습니다.',
  },
  mapLabel: { en: 'Map of papers I have read, grouped by field', ko: '읽은 논문을 분야별로 배치한 지도' },
  legendLabel: { en: 'Show papers by field', ko: '분야별 논문 보기' },
  allLabel: { en: 'All fields', ko: '전체' },
  allInArea: { en: 'All', ko: '전체' },
  fieldsLabel: { en: 'fields', ko: '세부 분야' },
  alsoTagged: { en: 'Also tagged', ko: '함께 태그된 논문' },
};

export const ui = {
  nav: {
    home: { en: 'Home', ko: '홈' },
    research: { en: 'Research', ko: '연구' },
    projects: { en: 'Projects', ko: '프로젝트' },
    study: { en: 'Study', ko: '스터디' },
    resume: { en: 'Resume', ko: '이력서' },
  },
  experience: { en: 'Experience', ko: '경력' },
  recognition: { en: 'Awards', ko: '수상' },
  email: { en: 'Email', ko: '이메일' },
  viewProject: { en: 'See in Details', ko: '자세히 보기' },
  newBadge: 'New',
  openResume: { en: 'Open resume', ko: '이력서 보기' },
  backToProjects: { en: 'All projects', ko: '프로젝트 목록' },
  skip: { en: 'Skip to content', ko: '본문으로 건너뛰기' },
  langLabel: { en: 'Choose language', ko: '언어 선택' },
  menuLabel: { en: 'Main menu', ko: '주 메뉴' },
} satisfies Record<string, unknown>;

export type Experience = {
  // Image in public/logos, shown beside the entry.
  logo: string;
  period: Text;
  role: Text;
  org: Text;
  note?: Text;
};

export const experience: Experience[] = [
  {
    logo: '/logos/yai-logo.jpeg',
    period: { en: 'Jan 2027 – Jun 2027 (incoming)', ko: '2027.01 – 2027.06 (예정)' },
    role: { en: 'Vice President, 19th cohort', ko: '19기 운영부장 (부회장)' },
    org: { en: 'YAI, Yonsei University AI Society', ko: 'YAI 연세대학교 인공지능 학회' },
  },
  {
    logo: '/logos/yonsei.svg',
    period: { en: 'Jul 2026 – Present', ko: '2026.07 – 현재' },
    role: { en: 'Undergraduate Researcher', ko: '학부 연구생' },
    org: { en: 'Edge AI Lab, Yonsei University', ko: '연세대학교 Edge AI Lab' },
    note: {
      en: 'Studying LLM Continual Unlearning with Prof. Dong-Jun Han.',
      ko: '한동준 교수님 지도 아래 LLM Continual Unlearning 공부 중',
    },
  },
  {
    logo: '/logos/liner.svg',
    period: { en: 'Jul 2026 – Nov 2026', ko: '2026.07 – 2026.11' },
    role: { en: 'Team Lead', ko: '팀장' },
    org: { en: 'AI Health Guardian, YAI × Liner Industry-University Cooperation', ko: 'AI 건강지킴이, YAI × Liner 산학협력' },
    note: {
      en: 'Entered a contest with a service built on the Liner API, led its planning and development end to end, and took it to field volunteer sessions with older adults.',
      ko: 'Liner API를 활용한 서비스로 공모전에 참가해 기획 및 개발 전체를 담당, 최종적으로 어르신 대상 현장 봉사까지 진행',
    },
  },
  {
    logo: '/logos/yai-logo.jpeg',
    period: { en: 'Jan 2026 – Present', ko: '2026.01 – 현재' },
    role: { en: 'Member, 17th cohort – Present', ko: '회원, 17기 – 현재' },
    org: { en: 'YAI, Yonsei University AI Society', ko: 'YAI 연세대학교 인공지능 학회' },
    note: {
      en: 'Joined AI paper studies, industry collaborations, and YAICON projects.',
      ko: '인공지능 논문 스터디, 산학협력 및 YAICON 프로젝트 참여',
    },
  },
  {
    logo: '/logos/army.png',
    period: { en: 'Mar 2024 – Sep 2025', ko: '2024.03 – 2025.09' },
    role: { en: 'Military service', ko: '군 복무' },
    org: { en: 'Republic of Korea Army', ko: '대한민국 육군' },
    note: { en: 'Honorably discharged as a sergeant.', ko: '병장 만기 전역' },
  },
  {
    logo: '/logos/dli.jpg',
    period: { en: 'Jan 2024 – Feb 2024', ko: '2024.01 – 2024.02' },
    role: { en: 'Undergraduate Researcher', ko: '학부 연구생' },
    org: { en: 'DLI Lab, Yonsei University', ko: '연세대학교 DLI Lab' },
    note: {
      en: 'Studied NLP through Stanford CS224N and paper reviews with Prof. Jinyoung Yeo’s lab.',
      ko: '여진영 교수님 연구실에서 Stanford CS224N 기반 NLP 스터디 및 논문 리뷰 진행',
    },
  },
  {
    logo: '/logos/yonsei.svg',
    period: { en: 'Mar 2022 – Feb 2028 (expected)', ko: '2022.03 – 2028.02 (졸업 예정)' },
    role: { en: 'B.S. in Computer Science', ko: '컴퓨터과학과 학사' },
    org: { en: 'Yonsei University', ko: '연세대학교' },
    note: {
      en: 'GPA 4.05/4.30, major GPA 4.15/4.30, through Spring 2026.',
      ko: '평점 4.05/4.30, 전공 평점 4.15/4.30 (2026년 1학기까지)',
    },
  },
];

export const awards: { date: Text; title: Text; subtitle?: Text; note: Text }[] = [
  {
    date: { en: 'Sep 2026', ko: '2026.09' },
    title: {
      en: '2026 AI × Public and Social Data Volunteer Idea Program: Gyeonggi Volunteer Center Chairperson’s Award',
      ko: '2026 AI×공공·사회 데이터 활용 자원봉사 실행 아이디어 지원 프로그램: 경기도자원봉사센터이사장상',
    },
    subtitle: {
      en: 'Final round: 2026 Volunteer Ideathon',
      ko: '본선: 2026 자원봉사 아이디어톤',
    },
    note: {
      en: 'Team lead',
      ko: '팀장 역할',
    },
  },
  {
    date: { en: 'Jan 2026', ko: '2026.01' },
    title: {
      en: 'Yonsei University Spring 2026 Academic Excellence Award',
      ko: '연세대학교 2026-1학기 학업성적 우수상',
    },
    note: { en: '', ko: '' },
  },
];

export type Publication = {
  date: Text;
  authors: Text;
  title: Text;
  venue: Text;
  role: Text;
  url?: string;
  links?: LinkItem[];
};

export const research = {
  title: { en: 'Research', ko: '연구' } as Text,
  current: {
    heading: { en: 'LLM Continual Unlearning', ko: 'LLM Continual Unlearning' } as Text,
    body: {
      en: 'I study how large language models can remove requested information one request after another while keeping the knowledge they should retain.',
      ko: '대규모 언어 모델이 연속된 삭제 요청마다 지정된 정보를 지우면서 남겨야 할 지식은 유지하는 방법을 연구합니다.',
    } as Text,
  },
  interests: {
    heading: { en: 'Interests', ko: '관심 분야' } as Text,
    items: [
      { en: 'Machine Unlearning', ko: 'Machine Unlearning' },
      { en: 'Continual Learning', ko: 'Continual Learning' },
      { en: 'Federated Learning', ko: 'Federated Learning' },
      { en: 'On-Device AI', ko: 'On-Device AI' },
      { en: 'Trustworthy AI', ko: '신뢰할 수 있는 AI' },
    ] as Text[],
  },
  publicationsHeading: { en: 'Publications', ko: '논문' } as Text,
  roleLabel: { en: 'My role', ko: '본인 역할' } as Text,
  // Newest first. Set `url` to the paper's page or a PDF in public/papers: the title then links to it.
  // `links` are extra links shown under the paper, such as code.
  publications: [
    {
      date: { en: 'In preparation', ko: '준비 중' } as Text,
      authors: {
        en: 'Y. Choi, K. Lee, J. M. Hyun',
        ko: 'Y. Choi, K. Lee, J. M. Hyun',
      } as Text,
      title: {
        en: 'Sensitivity Stacking: Intuitive Backpropagation Without Index Hell',
        ko: 'Sensitivity Stacking: Intuitive Backpropagation Without Index Hell',
      } as Text,
      venue: {
        en: 'In preparation for ICLR 2027 Blog Post Track',
        ko: 'ICLR 2027 Blog Post Track 제출 준비 중',
      } as Text,
      role: {
        en: 'Co-second author (tentative); writing and idea development',
        ko: '공동 2저자 예정, 일부 집필과 아이디어 발전',
      } as Text,
    },
    {
      date: { en: 'Oct 2026', ko: '2026.10' } as Text,
      authors: {
        en: 'Y. Choi, N. Kwak, H. J. Lee, K. Lee, J. M. Hyun',
        ko: '최윤혁, 곽나연, 이현준, 이강원, 현진명',
      } as Text,
      title: {
        en: 'How You Mark It Matters: Particle-Level Framing Effects in a Korean Search Agent',
        ko: '한국어 검색 에이전트 환경에서 조사 단위 프레이밍이 미치는 영향 분석',
      } as Text,
      venue: { en: 'HCLT 2026, Oral', ko: 'HCLT 2026, Oral' } as Text,
      url: '/papers/How_You_Mark_It_Matters_HCLT_2026.pdf',
      links: [
        { label: { en: 'Code and draft', ko: '코드와 초고' }, href: 'https://github.com/choiyh592/How_You_Mark_It_Matters' },
        { label: { en: 'Conference website', ko: '학술대회 홈페이지' }, href: 'https://sites.google.com/view/hclt2026' },
      ] as LinkItem[],
      role: { en: 'Co-built experimental data and reviewed the manuscript', ko: '실험 데이터 공동 구축, 논문 검수' } as Text,
    },
    {
      date: { en: 'Sep 2026', ko: '2026.09' } as Text,
      authors: {
        en: 'K. Lee†, Y. Choi†, J. M. Hyun, H. J. Lee, N. Kwak',
        ko: '이강원†, 최윤혁†, 현진명, 이현준, 곽나연',
      } as Text,
      title: {
        en: 'Self-Claimed Authority Cues and Application-Layer Fact Verification in a Korean-Language Commercial Generative Search API',
        ko: '한국어 상용 생성형 검색 API의 자기주장 권위 단서와 응용 계층 사실검증',
      } as Text,
      venue: { en: 'Korea AI 2026, Oral (online)', ko: '제7회 한국 인공지능 학술대회, 온라인 Oral' } as Text,
      links: [
        { label: { en: 'Code', ko: '코드' }, href: 'https://github.com/Riverwon2/koreaai-Liner' },
        { label: { en: 'Conference website', ko: '학술대회 홈페이지' }, href: 'https://koreaai.org/' },
      ] as LinkItem[],
      role: { en: 'Co-built experimental data and reviewed the manuscript', ko: '실험 데이터 공동 구축, 논문 검수' } as Text,
    },
  ] as Publication[],
  note: { en: '† Equal first authors', ko: '† 공동 제1저자' } as Text,
};

export type Project = {
  isNew?: boolean;
  slug: string;
  title: Text;
  period: Text;
  summary: Text;
  role: Text;
  stack: string;
  links: LinkItem[];
};

export const featured: Project = {
  slug: 'ai-health-guardian',
  isNew: true,
  title: { en: 'AI Health Guardian', ko: 'AI 건강지킴이' },
  period: { en: 'Jul 2026 – Nov 2026', ko: '2026.07 – 2026.11' },
  summary: {
    en: 'Our entry to the Gyeonggi Volunteer Center’s AI and public-data volunteer program, which won the Chairperson’s Award. We built a KakaoTalk service that checks health claims against papers and food-safety data, then taught older adults to use it at welfare centers.',
    ko: '경기도자원봉사센터 공모전에서 이사장상을 받은 프로젝트입니다. 건강정보를 논문과 식약처 데이터로 확인하는 카카오톡 서비스를 만들고, 복지관 어르신들께 직접 사용법을 알려드렸습니다.',
  },
  role: {
    en: 'Team lead. Planned and built the service.',
    ko: '팀장. 서비스 기획과 개발 전체 담당',
  },
  stack: 'Python, Docker, Fly.io, Liner API, Kakao Chatbot',
  links: [
    { label: { en: 'Open KakaoTalk channel', ko: '카카오톡 채널 열기' }, href: 'https://pf.kakao.com/_FZXrX' },
    { label: { en: 'View code', ko: '코드 보기' }, href: 'https://github.com/Kid7ho/yai_ai_health_check' },
    { label: { en: 'YAI × Liner overview', ko: 'YAI × Liner 산학협력 소개' }, href: 'https://github.com/Kid7ho/YAICON-YAI-Liner' },
  ],
};

// The entry with isNew fills the top slot on the Projects page and gets the New badge.
// To feature a new project, add it here with isNew: true and remove the flag from the old one.
export const projects: Project[] = [
  featured,
  {
    slug: 'yai-liner',
    title: { en: 'YAI × Liner Industry-Academia Collaboration', ko: 'YAI × Liner 산학협력' },
    period: { en: 'Jul 2026 – Nov 2026', ko: '2026.07 – 2026.11' },
    summary: {
      en: 'Liner asked us to find uses for its new API. We took it into both a contest and research: AI Health Guardian won the Gyeonggi Volunteer Center Chairperson’s Award, and two papers were presented orally at Korea AI 2026 and HCLT 2026. Presented at YAICON with the YAI 18th cohort.',
      ko: 'Liner가 새로 만든 API의 쓰임새를 찾아 달라는 요청에, 공모전(산업)과 학술대회(연구)에 함께 도전했습니다. AI 건강지킴이는 경기도자원봉사센터이사장상을 받았고, 논문 2편은 한국 인공지능 학술대회와 HCLT 2026에서 Oral로 발표했습니다. YAI 18기 YAICON에서 발표했습니다.',
    },
    role: {
      en: 'Contest team lead on a five-person team; co-author of both papers (co-built experimental data, reviewed the manuscripts)',
      ko: '5인 팀에서 공모전 팀장, 논문 2편 공저자(실험 데이터 공동 구축, 논문 검수)',
    },
    stack: 'Liner API (Academic Search, Search Agent, Model), Python',
    links: [
      { label: { en: 'Project overview', ko: '프로젝트 소개' }, href: 'https://github.com/Kid7ho/YAICON-YAI-Liner' },
      { label: { en: 'Contest code', ko: '공모전 코드' }, href: 'https://github.com/Kid7ho/yai_ai_health_check' },
      { label: { en: 'Paper 1 code', ko: '논문 1 코드' }, href: 'https://github.com/Riverwon2/koreaai-Liner' },
      { label: { en: 'Paper 2 code', ko: '논문 2 코드' }, href: 'https://github.com/choiyh592/How_You_Mark_It_Matters' },
    ],
  },
  {
    slug: 'mapmory',
    title: { en: 'Mapmory', ko: 'Mapmory' },
    period: { en: 'Jul 2026 – Sep 2026', ko: '2026.07 – 2026.09' },
    summary: {
      en: 'An iOS journal where photos unlock places on a custom vector map, with group sharing. Development finished; not released.',
      ko: '사진으로 지도를 해금하는 iOS 기록 앱입니다. 커스텀 벡터 지도와 그룹 공유를 구현했으며, 개발을 마쳤고 출시는 하지 않았습니다.',
    },
    role: { en: 'Developer on a two-person team', ko: '2인 팀 개발' },
    stack: 'SwiftUI, SwiftData, Supabase',
    links: [{ label: { en: 'Instagram', ko: 'Instagram' }, href: 'https://www.instagram.com/mapmory_official/' }],
  },
  {
    slug: 'real-fit',
    title: { en: 'Real Fit Recommendation System', ko: 'Real Fit Recommendation System' },
    period: { en: 'Apr 2026 – Jun 2026', ko: '2026.04 – 2026.06' },
    summary: {
      en: 'Measures the body from one photo, height, and weight, predicts whether a garment fits slim, regular, or loose, and aims for a virtual try-on that reflects that fit. Made at the 8th YAICON.',
      ko: '사진 한 장과 키, 체중으로 신체 치수를 재고 옷의 핏(slim, regular, loose)을 예측해, 그 핏을 반영한 가상 피팅을 목표로 했습니다. 제8회 YAICON에서 진행했습니다.',
    },
    role: {
      en: 'Built the pipeline and crawled Musinsa data on a six-person team: 6,858 reviews and 9,297 images',
      ko: '6인 팀에서 파이프라인 구축과 무신사 데이터 크롤링 담당: 리뷰 6,858건, 이미지 9,297장',
    },
    stack: 'Python, SHAPY, CatVTON, FLUX, Web Crawling',
    links: [{ label: { en: 'YAICON post', ko: 'YAICON 소개 게시물' }, href: 'https://www.instagram.com/p/Daj8mwtmJuM/' }],
  },
  {
    slug: 'market-direction',
    title: { en: 'LSTM vs. ResNet for Market Direction', ko: 'LSTM vs. ResNet 주가 방향 예측' },
    period: { en: 'Jan 2026 – Mar 2026', ko: '2026.01 – 2026.03' },
    summary: {
      en: 'A controlled comparison on 3-class market direction. Best observed test accuracy was 43.85% for LSTM and 41.22% for ResNet34, against 33.3% chance. ResNet overfit to 100% train accuracy.',
      ko: '3분류 주가 방향 예측 비교 실험입니다. 최고 테스트 정확도는 LSTM 43.85%, ResNet34 41.22%(무작위 33.3%)였고, ResNet은 학습 정확도 100%로 과적합되었습니다.',
    },
    role: { en: 'Built, trained, and analyzed the models on a three-person team', ko: '3인 팀에서 모델 구현, 학습, 결과 분석 담당' },
    stack: 'Python, PyTorch',
    links: [{ label: { en: 'Code', ko: '코드' }, href: 'https://github.com/Kid7ho/YAI-17_Toy-Project_Stock-Trading' }],
  },
  {
    slug: 'trash-workshop',
    title: { en: 'Trash Workshop', ko: '쓰레기 공작소' },
    period: { en: 'Jun 2023', ko: '2023.06' },
    summary: {
      en: 'A mobile web guide that classifies trash from a photo and shows local disposal rules from public data.',
      ko: '사진으로 쓰레기를 분류하고 공공데이터로 지역별 배출 정보를 알려 주는 모바일 웹입니다.',
    },
    role: { en: 'Front end, AI training, and preprocessing on a three-person team', ko: '3인 팀에서 프론트엔드, AI 학습, 전처리 담당' },
    stack: 'JavaScript, Web APIs',
    links: [],
  },
  {
    slug: 'unity-games',
    title: { en: 'Unity games', ko: 'Unity 게임 모음' },
    period: { en: '2017 – 2022', ko: '2017 – 2022' },
    summary: {
      en: 'Where I started programming: the Unity projects I have made since 2017, most of them playable in the browser.',
      ko: '프로그래밍을 시작한 곳입니다. 2017년부터 만든 Unity 프로젝트를 모았고, 대부분 브라우저에서 해 볼 수 있습니다.',
    },
    role: { en: 'Mostly solo; team lead on Tile Game, released on Google Play', ko: '대부분 개인 프로젝트. Tile Game은 팀장으로 Google Play 출시' },
    stack: 'Unity, C#',
    links: [{ label: { en: 'Play on itch.io', ko: 'itch.io에서 플레이' }, href: 'https://kid7ho.itch.io/' }],
  },
];

export const projectsPage = {
  title: { en: 'Projects', ko: '프로젝트' } as Text,
  lead: {
    en: 'Things I have built, from early games to services used by real people.',
    ko: '초기 게임부터 실제 사용자가 쓰는 서비스까지, 직접 만든 것들입니다.',
  } as Text,
  roleLabel: { en: 'My role', ko: '맡은 일' } as Text,
  stackLabel: { en: 'Stack', ko: '기술' } as Text,
};

export const caseStudy = {
  title: featured.title,
  lead: {
    en: 'A volunteer project that went from a public vote and an ideathon to sessions with older adults at welfare centers. Along the way we built AI Health Guardian, a KakaoTalk service that checks health claims.',
    ko: '공모전의 국민투표와 아이디어톤을 거쳐 수상하고, 그 과정에서 만든 AI 건강지킴이로 복지관 어르신들과 직접 현장 봉사까지 진행한 프로젝트입니다.',
  } as Text,
  glance: [
    { label: { en: 'Contest', ko: '공모전' }, value: { en: '2026 AI × Public and Social Data Volunteer Idea Program, Gyeonggi Volunteer Center', ko: '2026 AI×공공·사회 데이터 활용 자원봉사 실행 아이디어 지원 프로그램 (경기도자원봉사센터)' } },
    { label: { en: 'Result', ko: '결과' }, value: { en: 'Chairperson’s Award at the final (2026 Volunteer Ideathon); one of 10 teams funded', ko: '본선(2026 자원봉사 아이디어톤) 경기도자원봉사센터이사장상, 실행 지원 10팀 선정' } },
    { label: { en: 'Field work', ko: '현장 봉사' }, value: { en: 'Two sessions at the Goyang Senior Welfare Center, 46 older adults surveyed', ko: '고양시노인종합복지관 2회, 어르신 46명 설문' } },
  ] as { label: Text; value: Text }[],
  contest: {
    heading: { en: 'The contest', ko: '공모전' } as Text,
    body: {
      en: 'The Gyeonggi Volunteer Center ran this program to find volunteer activities that use AI and public data to tackle social problems. Teams that make it through the application, a public vote and a final ideathon receive funding and mentoring, then carry out their idea in Gyeonggi Province and report back at a results-sharing session. What gets judged is the volunteer activity, not a product, so we framed our service as a tool that volunteers bring to older adults.',
      ko: '경기도자원봉사센터가 AI와 공공·사회 데이터로 사회문제를 해결하는 자원봉사 아이디어를 찾는 프로그램입니다. 예선 접수와 국민투표, 본선 아이디어톤을 통과한 팀은 활동비와 멘토링을 받아 경기도 안에서 아이디어를 직접 실행하고, 성과공유회에서 결과를 발표합니다. 심사 대상은 제품이 아니라 봉사 활동이었기 때문에, 서비스는 봉사자가 어르신께 전하는 도구로 설계했습니다.',
    } as Text,
  },
  timelineHeading: { en: 'How it went', ko: '진행 과정' } as Text,
  timeline: [
    {
      date: { en: 'Jul 20', ko: '7.20' },
      title: { en: 'Team formed', ko: '팀 구성' },
      body: {
        en: 'At the YAI × Liner industry-university kickoff we formed a five-person team and chose to reshape an earlier idea, a health-information checker for older adults, for this contest.',
        ko: 'YAI × Liner 산학협력 킥오프에서 5인 팀을 꾸리고, 앞서 구상한 어르신 건강정보 확인 서비스를 이 공모전에 맞게 다시 설계하기로 했습니다.',
      },
    },
    {
      date: { en: 'Jul 24 – Aug 17', ko: '7.24 – 8.17' },
      title: { en: 'Application', ko: '예선 접수' },
      body: {
        en: 'We submitted a one-line pitch, three 300-character answers (problem, solution, expected outcome), the public datasets we would use, a thumbnail and five card-news images. With so little text allowed, the cards carried most of the proposal.',
        ko: '한 줄 소개, 문제발굴·해결활동·활동결과 각 300자, 활용할 공공데이터, 썸네일과 카드뉴스 5장을 제출했습니다. 글자 수가 적어 카드뉴스가 사실상 제안서 본문 역할을 했습니다.',
      },
    },
    {
      date: { en: 'Aug 24 – 31', ko: '8.24 – 8.31' },
      title: { en: 'Public vote', ko: '온라인 국민투표' },
      body: {
        en: 'The first round combined an internal review (70%) with an online public vote (30%). We asked for votes through the society’s network and social media and received 145 likes, 6th of 101 teams. 1,463 people took part in the vote.',
        ko: '1차 심사는 내부 심사 70%와 시민이 참여하는 온라인 국민투표 30%로 진행되었습니다. 학회 네트워크와 SNS로 투표를 부탁해 좋아요 145개, 101팀 중 6위를 기록했습니다. 국민투표에는 1,463명이 참여했습니다.',
      },
    },
    {
      date: { en: 'Early Sep', ko: '9월 초' },
      title: { en: 'Into the final', ko: '본선 진출' },
      body: {
        en: 'We were one of 15 teams, out of 101, selected for the final.',
        ko: '101팀 중 본선에 오른 15팀에 선정되었습니다.',
      },
    },
    {
      date: { en: 'Sep 12', ko: '9.12' },
      title: { en: 'Final: 2026 Volunteer Ideathon', ko: '본선: 2026 자원봉사 아이디어톤' },
      body: {
        en: 'The finalists got expert consulting in the morning and pitched in the afternoon. Each pitch was scored on five criteria worth 20 points each: fit to the problem, social impact, originality, feasibility as volunteer work, and sustainability. We placed 7th, joined the 10 teams funded to carry out their ideas, and received the Gyeonggi Volunteer Center Chairperson’s Award with ₩500,000 in activity funding.',
        ko: '본선 15팀이 전문가 컨설팅을 받은 뒤 최종 발표를 했고, 문제 적합성, 사회적 효과성, 창의성·차별성, 자원봉사 실행 가능성, 지속가능성·확산성 다섯 항목(각 20점)으로 심사받았습니다. 7위로 실행 지원 10팀에 들어 경기도자원봉사센터이사장상과 활동비 50만 원을 받았습니다.',
      },
      highlight: true,
    },
    {
      date: { en: 'Sep 12 – Oct 10', ko: '9.12 – 10.10' },
      title: { en: 'Building the service, mentoring', ko: '서비스 개발과 멘토링' },
      body: {
        en: 'I started building the day of the ideathon and launched the service as a KakaoTalk channel. At the program’s mentoring sessions (Sep 30, Oct 10) we presented the pipeline, the cost per check (about ₩42) and the volunteer plan. A neurology professor reviewed 20 real results and found the verdicts broadly appropriate.',
        ko: '아이디어톤 당일부터 개발을 시작해 카카오톡 채널로 서비스를 열었습니다. 프로그램 멘토링(9.30, 10.10)에서 파이프라인, 확인 1건당 비용(약 42원), 봉사 계획을 발표했고, 신경과 교수님께 실제 결과 20건을 검토받아 판정 체계가 전반적으로 적절하다는 의견을 받았습니다.',
      },
    },
    {
      date: { en: 'Oct 11 – 18', ko: '10.11 – 10.18' },
      title: { en: 'First user test', ko: '1차 테스트' },
      body: {
        en: 'Volunteer placements were slow to confirm, so we first tested with ten of our team members’ grandparents, all over 60: a survey, a short talk on why health claims need checking, hands-on practice, and a second survey. Their 11 pieces of feedback changed the poster, the talk and the service. For example, results now say “7 of 10 studies found an effect” instead of technical terms.',
        ko: '봉사처 연계가 늦어져 팀원들의 조부모님 10분(60세 이상)과 먼저 테스트했습니다. 사전 설문, 건강정보를 확인해야 하는 이유 교육, 사용 실습, 사후 설문 순서로 진행했고, 받은 피드백 11건을 포스터·교육·서비스에 모두 반영했습니다. 예를 들어 결과 문구를 “연구 10편 중 7편은 효과가 있다고 했어요”처럼 쉬운 말로 바꾸었습니다.',
      },
    },
    {
      date: { en: 'Oct 26', ko: '10.26' },
      title: { en: 'Finding a volunteer site', ko: '봉사처 섭외' },
      body: {
        en: 'By the third mentoring session we had contacted 17 places, including 13 senior welfare centers in Seoul, volunteer clubs and a volunteer center. Most had not replied; the volunteer center connected us to the Goyang Senior Welfare Center.',
        ko: '3차 멘토링까지 서울 노인복지관 13곳, 봉사 동아리, 자원봉사센터 등 17곳에 연락했습니다. 대부분 회신을 기다리는 상황이었고, 자원봉사센터를 통해 고양시노인종합복지관과 연계가 이루어졌습니다.',
      },
    },
    {
      date: { en: 'Nov 4', ko: '11.4' },
      title: { en: 'Session 1: Goyang Senior Welfare Center', ko: '1차 봉사: 고양시노인종합복지관' },
      body: {
        en: 'We sat with older adults to add the channel and try a real share together. 34 answered our survey and 20 said they would use the service; 12 more took the printed guide home.',
        ko: '어르신들과 함께 채널을 추가하고 실제로 영상을 공유해 보며 사용법을 알려드렸습니다. 설문에 응한 34명 중 20명이 사용 의향을 밝혔고, 12명은 안내문을 받아 가셨습니다.',
      },
    },
    {
      date: { en: 'Nov 6', ko: '11.6' },
      title: { en: 'Session 2: Goyang Senior Welfare Center', ko: '2차 봉사: 고양시노인종합복지관' },
      body: {
        en: 'A second session with a group that used phones less often. 12 answered the survey and 3 said they would use the service.',
        ko: '휴대폰 사용이 적은 어르신이 많았던 두 번째 봉사로, 설문에 응한 12명 중 3명이 사용 의향을 밝혔습니다.',
      },
    },
    {
      date: { en: 'Nov 10', ko: '11.10' },
      title: { en: 'Results-sharing session', ko: '성과공유회' },
      body: {
        en: 'The last step of the program. The ten funded teams, who together ran 32 activities with 166 volunteers, presented and exhibited their results. Each team received its certificate and medal from the Gyeonggi Volunteer Center here.',
        ko: '공모전의 마지막 단계입니다. 실행 10팀이 함께 진행한 활동 32회, 봉사자 166명의 결과를 발표하고 전시했고, 이 자리에서 경기도자원봉사센터이사장 표창장과 메달을 받았습니다.',
      },
    },
  ] as { date: Text; title: Text; body: Text; highlight?: boolean }[],
  submission: {
    heading: { en: 'What we submitted', ko: '제출한 아이디어' } as Text,
    note: {
      en: 'The thumbnail and five card-news images from the application, in Korean as submitted. Select an image to see it full size.',
      ko: '예선 접수 때 제출한 썸네일과 카드뉴스 5장입니다. 이미지를 누르면 크게 볼 수 있습니다.',
    } as Text,
    figures: [
      { src: '/projects/ai-health-guardian/thumbnail.jpg', alt: { en: 'Application thumbnail: an older woman and a student looking at a phone, titled “Is this information real?”', ko: '썸네일: 어르신과 학생이 함께 휴대폰을 보는 사진과 “이 정보 진짜예요?” 제목' }, caption: { en: 'Thumbnail: “Is this information real?”', ko: '썸네일: “이 정보 진짜예요?”' } },
      { src: '/projects/ai-health-guardian/card-1.jpg', alt: { en: 'Card 1: statistics on health-information literacy and AI-made health videos', ko: '카드 1: 건강정보 이해능력과 AI 제작 건강 영상 통계' }, caption: { en: '1. The problem: phones, but no way to tell what is real', ko: '1. 문제: 스마트폰은 있지만 진짜를 가릴 방법이 없음' } },
      { src: '/projects/ai-health-guardian/card-2.jpg', alt: { en: 'Card 2: a misleading video next to the service’s result card', ko: '카드 2: 허위 영상과 서비스 결과 화면 비교' }, caption: { en: '2. Before and after', ko: '2. 비포 & 애프터' } },
      { src: '/projects/ai-health-guardian/card-3.jpg', alt: { en: 'Card 3: the seven-step service pipeline', ko: '카드 3: 7단계 서비스 파이프라인' }, caption: { en: '3. The seven-step pipeline', ko: '3. 7단계 파이프라인' } },
      { src: '/projects/ai-health-guardian/card-4.jpg', alt: { en: 'Card 4: checking papers and public records at the same time', ko: '카드 4: 학술 연구와 공공데이터 이중 검증' }, caption: { en: '4. Papers and public records, checked together', ko: '4. 학술 연구와 공공데이터 이중 검증' } },
      { src: '/projects/ai-health-guardian/card-5.jpg', alt: { en: 'Card 5: volunteer role and how checking spreads', ko: '카드 5: 봉사자의 역할과 확산 구조' }, caption: { en: '5. Volunteers and how it spreads', ko: '5. 봉사와 확산 구조' } },
    ],
  },
  photos: {
    heading: { en: 'Photos and materials', ko: '현장 사진과 자료' } as Text,
    note: {
      en: 'From the call for entries to the final. Names of individual entrants on the results board are hidden. Select an image to see it full size.',
      ko: '모집부터 본선까지의 자료입니다. 결과 발표의 개인 참가자 이름은 가렸습니다. 이미지를 누르면 크게 볼 수 있습니다.',
    } as Text,
    documents: [
      { src: '/projects/ai-health-guardian/program-poster.jpg', alt: { en: 'Program poster with topic, fields, schedule and prizes', ko: '프로그램 포스터: 참여 주제, 분야, 주요 일정, 시상 내역' }, caption: { en: 'Call for entries: schedule and prizes', ko: '모집 포스터: 일정과 시상 내역' }, focus: 'top' },
      { src: '/projects/ai-health-guardian/final-selection.jpg', alt: { en: 'Final results: five Governor’s Award teams and five Chairperson’s Award teams, including YAI', ko: '최종 선정 발표: 경기도지사상 5팀과 경기도자원봉사센터이사장상 5팀, 그중 YAI' }, caption: { en: 'Final results: YAI among the Chairperson’s Award teams', ko: '최종 선정 발표: 이사장상 5팀 중 YAI' }, focus: 'center 62%' },
      { src: '/projects/ai-health-guardian/ideathon-banner.jpg', alt: { en: 'Our exhibition banner at the ideathon: AI health information check service for older adults', ko: '본선 전시 배너: 어르신들을 위한 AI 건강정보 확인 서비스' }, caption: { en: 'Our banner at the final', ko: '본선 전시 배너' }, focus: 'top' },
    ],
    scenes: [
      { src: '/projects/ai-health-guardian/ideathon-stage.jpg', alt: { en: 'Pitching on stage at the 2026 Volunteer Ideathon', ko: '2026 자원봉사 아이디어톤 무대에서 발표하는 모습' }, caption: { en: 'Pitching at the ideathon, Sep 12', ko: '아이디어톤 본선 발표 (9.12)' }, focus: 'center 70%' },
      { src: '/projects/ai-health-guardian/award-team.jpg', alt: { en: 'The team in front of the banners, holding the Chairperson’s Award plaque', ko: '배너 앞에서 이사장상 상패를 든 팀 사진' }, caption: { en: 'With the Chairperson’s Award', ko: '경기도자원봉사센터이사장상 수상' }, focus: 'center 30%' },
    ],
  },
  sharing: {
    heading: { en: 'Results-sharing session, Nov 10', ko: '성과공유회 (11.10)' } as Text,
    note: {
      en: 'The final event of the program, where the award was presented. Event photos: DEVFIVE, via Gaebal Ilbo.',
      ko: '공모전의 마지막 행사로, 이 자리에서 상을 받았습니다. 행사 사진 출처: 개발일보(데브파이브 제공).',
    } as Text,
    source: { href: 'https://devonestep.kr/12/1439', label: { en: 'Read the article (Korean)', ko: '기사 보기' } as Text },
    figures: [
      { src: '/projects/ai-health-guardian/medal-certificate.jpg', alt: { en: 'The Chairperson’s Award medal and certificate, dated November 10, 2026, issued to YAI', ko: '경기도자원봉사센터이사장 표창장과 메달 (2026.11.10, 연세대학교 인공지능학회 YAI)' }, caption: { en: 'The certificate and medal', ko: '이사장 표창장과 메달' } },
      { src: '/projects/ai-health-guardian/share-group.jpg', alt: { en: 'Award recipients holding certificates and medals', ko: '표창장과 메달을 든 수상자 단체 사진' }, caption: { en: 'Award recipients', ko: '수상자 기념 촬영' }, focus: 'center 40%' },
      { src: '/projects/ai-health-guardian/share-exhibit.jpg', alt: { en: 'Attendees listening at the exhibition, with the AI health information banner on the left', ko: '전시 설명을 듣는 참석자들, 왼쪽에 AI 건강정보 확인 서비스 배너' }, caption: { en: 'Exhibition walk-through', ko: '활동 사례 전시 설명' }, focus: 'center 70%' },
      { src: '/projects/ai-health-guardian/share-talk.jpg', alt: { en: 'A team presenting its results to the other teams', ko: '활동 결과를 발표하는 현장' }, caption: { en: 'Results presentations', ko: '활동 결과 발표' } },
    ],
  },
  serviceHeading: { en: 'The service: AI Health Guardian', ko: '만들어진 서비스: AI 건강지킴이' } as Text,
  serviceLead: {
    en: 'Health videos and messages spread faster than older adults can check them. AI Health Guardian makes checking as easy as sharing.',
    ko: '건강 영상과 메시지는 어르신이 확인하는 속도보다 빠르게 퍼집니다. AI 건강지킴이는 확인을 공유만큼 쉽게 만듭니다.',
  } as Text,
  sections: [
    {
      heading: { en: 'The problem', ko: '문제' } as Text,
      body: {
        en: 'Of the 100 most-viewed YouTube videos on senior health, 42 were made with generative AI, and 24 of those impersonated experts (Korea Health Promotion Institute). Many older adults forward such videos to family and friends without doubting them.',
        ko: '유튜브 노인 건강 영상 조회수 상위 100건 중 42건은 생성형 AI로 제작되었고, 그중 24건은 전문가를 사칭했습니다(한국건강증진개발원). 많은 어르신이 이런 영상을 의심 없이 가족과 지인에게 전달합니다.',
      } as Text,
    },
    {
      heading: { en: 'The approach', ko: '해결 방식' } as Text,
      body: {
        en: 'There is no new app to install. Older adults share a link or message to a KakaoTalk channel. The service extracts the claims, searches papers through Liner, checks Korean food-safety data, and returns a result card they can pass on. The scope is food and supplements. It never diagnoses.',
        ko: '새 앱을 설치할 필요가 없습니다. 카카오톡 채널에 링크나 메시지를 공유하면 주장을 추출하고, Liner로 논문을 찾고, 식약처 데이터를 대조해 공유 가능한 결과 카드로 답합니다. 범위는 음식과 건강기능식품이며, 진단은 하지 않습니다.',
      } as Text,
    },
  ],
  howItWorks: {
    heading: { en: 'How it is used', ko: '사용 방법' } as Text,
    figures: [
      { src: '/projects/ai-health-guardian/step-share.jpg', alt: { en: 'Tapping share on a video', ko: '영상에서 공유 버튼을 누르는 화면' }, caption: { en: '1. Tap share on the video.', ko: '1. 영상에서 공유를 누릅니다.' } },
      { src: '/projects/ai-health-guardian/step-copy.jpg', alt: { en: 'Choosing copy link', ko: '링크 복사를 고르는 화면' }, caption: { en: '2. Copy the link.', ko: '2. 링크를 복사합니다.' } },
      { src: '/projects/ai-health-guardian/step-paste.jpg', alt: { en: 'Pasting the link into the chat', ko: '채팅창에 링크를 붙여넣는 화면' }, caption: { en: '3. Paste it into the chat.', ko: '3. 채팅창에 붙여넣습니다.' } },
      { src: '/projects/ai-health-guardian/step-result.jpg', alt: { en: 'A result card', ko: '결과 카드' }, caption: { en: '4. Read the result card.', ko: '4. 결과 카드를 확인합니다.' } },
    ],
  },
  verdictHeading: { en: 'Four possible answers', ko: '네 가지 답변' } as Text,
  verdictNote: {
    en: 'A rule table makes the final call, so the same evidence always gets the same answer. When the evidence is weak, the service says it does not know.',
    ko: '최종 판정은 규칙표가 내리므로 같은 근거에는 항상 같은 답이 나옵니다. 근거가 부족하면 모른다고 답합니다.',
  } as Text,
  verdicts: [
    { en: 'Trustworthy', ko: '믿을 만해요', tone: 'good' },
    { en: 'Be careful', ko: '조심하세요', tone: 'mid' },
    { en: 'Warning', ko: '주의하세요', tone: 'bad' },
    { en: 'Unknown', ko: '알 수 없어요', tone: 'none' },
  ],
  resultsHeading: { en: 'How well it worked', ko: '서비스 성능' } as Text,
  results: [
    { en: 'Key-claim recall rose from 40% to about 80% on 45 real links after adding an LLM extractor.', ko: 'LLM 주장 추출을 도입해 실제 링크 45건에서 핵심 주장 재현율을 40%에서 약 80%로 높였습니다.' },
    { en: 'Paper stance classification reached 89% accuracy on 383 pairs.', ko: '논문 입장 분류는 383쌍에서 정확도 89%를 기록했습니다.' },
    { en: 'A neurology professor reviewed 20 cases and found the verdicts broadly appropriate.', ko: '신경과 교수님의 사례 20건 의료 자문에서 판정 체계가 전반적으로 적절하다는 의견을 받았습니다.' },
  ] as Text[],
  fieldHeading: { en: 'What we heard in the field', ko: '현장에서 들은 것' } as Text,
  field: {
    en: 'Across the two sessions, 23 of 46 surveyed older adults said they would use the service. The pitch that worked best was the simplest one: no new app, just the KakaoTalk they already use. The main complaints were that adding the channel was hard, the text was small, questions had to follow a fixed form, and it was hard to trust an AI’s answer. The first test had already warned us: “It’s not about accuracy, I send these to say hello,” and “Too many ‘Unknown’s. Then why use it?” An accurate tool is not the same as a tool people use.',
    ko: '두 차례 봉사에서 설문한 어르신 46명 중 23명이 사용 의향을 밝혔습니다. 가장 반응이 좋았던 설명은 “새 앱 없이 쓰던 카카오톡으로 바로 확인할 수 있다”였습니다. 반대로 채널 추가 과정이 어렵다, 글자가 작다, 질문 형식이 고정적이다, AI 답변을 믿기 어렵다는 의견이 나왔습니다. 1차 테스트에서 들은 “정확한지보다, 안부로 보내는 거지”, “알 수 없어요가 너무 많아. 그럼 왜 써?”라는 말도 같은 점을 가리켰습니다. 정확한 도구와 실제로 쓰이는 도구는 다르다는 것입니다.',
  } as Text,
  roleHeading: { en: 'My role', ko: '맡은 일' } as Text,
  role: {
    en: 'I led the five-person team and did all of the planning and development myself. Teammates supported the volunteer sessions and the final presentation at the ideathon. The project was carried out as part of the AX Industry-University Cooperation Project (AXP) run by Yonsei University’s AI-Centered University Program.',
    ko: '5인 팀을 이끌며 서비스 기획과 개발을 모두 직접 진행했습니다. 팀원들은 봉사 진행과 공모전 본선 발표 등을 도왔습니다. 이 프로젝트는 연세대학교 AI중심대학사업단의 AX 산학협력 프로젝트(AXP)로 수행했습니다.',
  } as Text,
  status: {
    en: 'Completed in November 2026. The KakaoTalk channel remains open.',
    ko: '2026.11에 종료했고, 카카오톡 채널은 계속 열어 두었습니다.',
  } as Text,
  stackHeading: { en: 'Built with', ko: '사용 기술' } as Text,
  stack: {
    en: 'Python, Kakao Chatbot, Liner Academic Search and Model APIs, Korean food-safety Open API, Docker, Fly.io',
    ko: 'Python, 카카오 챗봇, Liner Academic Search·Model API, 식약처 Open API, Docker, Fly.io',
  } as Text,
};

export const resumePage = {
  title: { en: 'Resume', ko: '이력서' } as Text,
  lead: {
    en: 'One page, in English and Korean.',
    ko: '영문과 국문 모두 한 페이지입니다.',
  } as Text,
  files: [
    { lang: 'en' as Lang, label: { en: 'Download English PDF', ko: '영문 PDF 내려받기' }, href: '/resume/Jin_Myoung_Hyun_Resume_EN.pdf', preview: '/resume/resume-en.png' },
    { lang: 'ko' as Lang, label: { en: 'Download Korean PDF', ko: '국문 PDF 내려받기' }, href: '/resume/Jin_Myoung_Hyun_Resume_KO.pdf', preview: '/resume/resume-ko.png' },
  ],
  previewTitle: { en: 'Resume preview', ko: '이력서 미리보기' } as Text,
};
