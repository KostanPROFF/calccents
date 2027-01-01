/**
 * 사이트의 모든 사용자 표시용 문자열(영어).
 *
 * 이 파일은 사이트 문구의 원본입니다. 같은 폴더에 있는 러시아어 및
 * 스페인어 사전도 동일한 형태를 가지며, 이 객체의 타입은 해당 사전들이
 * 검증되는 기준이 됩니다. 따라서 키가 누락되거나 이름이 변경되면
 * 번역이 완료되지 않은 페이지가 배포되는 대신 빌드가 실패합니다.
 *
 * 가이드 자체에 포함된 문자열은 여기에 없습니다. 해당 문자열은
 * `src/content/guides/<locale>/` 하위의 MDX 파일에 위치합니다. 가이드는
 * 하나의 기사이며, 기사는 별도의 파일을 가지기 때문입니다.
  */

export const ko = {
  /** 해당 언어로 표기된 이 언어의 이름입니다.  */
  localeName: '한국어',

  /** 구조화된 데이터 및 메타 태그에 사용되는 사이트에 대한 짧은 설명입니다.  */
  tagline: '계산 과정을 보여주는 금융 계산기',
  description:
    '주택 담보 대출, 임대 대 구매, 복리, 실수령액, 연방 세금 및 부채 상환을 위한 무료 금융 계산기입니다. 모든 공식이 공개되어 있습니다.',

  author: {
    role: '작성자',
    bio: '클라우드, CI/CD, 코드형 인프라(IaC) 등 검증되지 않은 변경 사항은 배포하지 않는 IT 인프라 분야에서 일합니다. 클라우드 환경을 효율적으로 유지하고 배포 파이프라인을 빠르게 만드는 것이 본업이며, 이 사이트에도 동일한 기준이 적용됩니다. 산술 연산은 한곳에서 이루어지며, 공식은 공시된 대출 수치를 기준으로 단위 테스트를 거칩니다. 외부에서 가져온 모든 수치는 출처와 확인 날짜를 명시합니다. 가이드를 작성하고 계산 엔진을 유지 관리합니다.',
  },

  reviewer: {
    role: '금융 검토자',
    bio: '가이드가 게시되기 전에 수치, 그 이면의 가정, 출처 등 금융 콘텐츠를 검토합니다. 작성자가 계산 엔진을 구축하면, 검토자는 코드보다는 돈을 다루는 사람의 입장에서 결과를 확인합니다. 검토자의 이름은 검토한 가이드에만 표시됩니다.',
  },

  nav: {
    tools: '도구',
    guides: '가이드',
    sources: '출처',
    about: '소개',
  },

  footer: {
    taglineNote:
      '모든 공식은 명시되어 있으며, 모든 가정은 귀하의 몫입니다.',
    calculatorsHeading: '계산기',
    siteHeading: '사이트',
    calculators: {
      'mortgage-payment': '주택 담보 대출 상환금',
      'amortization-calculator': '상환 일정표',
      'rent-vs-buy': '임대 vs 매매',
      'compound-interest': '복리',
      'net-pay': '실수령액',
      'income-tax': '연방 소득세',
      'debt-payoff': '부채 상환',
      'debt-snowball': '스노우볼',
      'debt-avalanche': '아발란치',
    },
    links: {
      guides: '가이드',
      sources: '출처',
      'editorial-team': '편집팀',
      about: '소개',
      contact: '문의',
      privacy: '개인정보 보호',
      terms: '약관',
    },
    cookieSettings: '쿠키 설정',
    note:
      '{name}은(는) 계산 결과와 설명을 제공할 뿐, 재정적 조언을 제공하지 않습니다. 이 도구들은 숫자의 산술적 근거와 그 산술의 전제 조건을 보여줍니다. 사용자의 상황을 평가하거나 특정 행동을 권장하지 않습니다. 도구가 산출하는 모든 수치는 사용자가 입력한 값에 따라 달라지므로, 결과를 신뢰하기 전에 전제 조건을 확인하십시오. © {founded}–{year} {name}.',
  },

  /** 여러 페이지에 걸쳐 나타나는 문자열입니다.  */
  ui: {
    skipToContent: '본문으로 바로가기',
    home: '홈',
    breadcrumb: '탐색 경로',
    primaryNav: '기본',
    lastChecked: '최종 확인일',
    by: '작성자',
    whereNumbersComeFrom: '수치의 출처',
    minRead: '{n}분 분량',
    guidesCount: (n: number) => `${n} 가이드`,
    calculate: '계산',
    open: '열기',
    allGuides: '모든 가이드 →',
    readTheGuide: '가이드 읽기',
    guidesThatGoDeeper: '더 자세한 가이드',
    commonQuestions: '자주 묻는 질문',
    howThisIsCalculated: '계산 방식',
    whatThisCalculatorDoesNotDo: '이 계산기가 다루지 않는 내용',
    sources: '출처',
    sourcesNote: '이 가이드의 수치와 계산 방식의 근거가 되는 주요 출처입니다.',
    calculatorsBehindThisGuide: '이 가이드와 관련된 계산기',
    relatedGuides: '같은 주제의 다른 가이드',
    relatedCalculators: '관련 계산기',
    published: '게시일',
    lastReviewed: '최종 검토일',
    reviewedBy: '검토자',
    language: '언어',
    languageSuggest: '이 페이지는 한국어로도 볼 수 있습니다.',
    languageSuggestSwitch: '한국어로 보기',
    languageSuggestDismiss: '닫기',
    switchTheme: '테마 변경',
    switchToLight: '라이트 모드로 변경',
    switchToDark: '다크 테마로 전환',
    /*
      Shown under a field the site filled in from the region the request came
      from. The state is a default, not a fact about the reader, and the
      sentence says so.
    */
    detectedFromIp:
      '주소는 IP 주소를 기준으로 감지되므로 부정확할 수 있습니다. VPN, 프록시 또는 모바일 네트워크를 사용하면 다른 주로 표시될 수 있습니다. 이 필드는 편집할 수 있습니다.',
  },

  newsletter: {
    emailAddress: '이메일 주소',
    note: '모든 메일에서 한 번의 클릭으로 구독을 취소할 수 있습니다. 주소는 이 뉴스레터에만 사용됩니다.',
    placeholder: 'you@example.com',
    subscribe: '구독',
  },

  home: {
    title: 'Calccents — 계산 과정을 보여주는 금융 계산기',
    description:
      '주택 담보 대출, 임대 대 구매, 복리, 실수령액, 연방 세금 및 부채 상환을 위한 무료 금융 계산기입니다. 모든 공식이 공개되어 있습니다.',
    socialDescription:
      '주택 담보 대출, 임대 대 구매, 복리, 실수령액, 세금, 부채 상환 무료 계산기. 모든 공식 공개.',
    eyebrow: '금융 계산기',
    heading: '결정하기 전에 숫자를 확인하세요',
    lede: 'Calccents는 주택 담보 대출 상환액, 상환 일정표, 임대 대 구매, 복리, 실수령액, 연방 소득세, 부채 상환, 스노우볼, 아발란치 등 아홉 가지 무료 금융 계산기와 그 뒤의 계산 원리를 설명하는 가이드를 제공합니다. 모든 공식이 명시되어 있고, 모든 가정은 사용자가 정하며, 결과로 무엇을 하라고 지시하는 페이지는 없습니다.',
    cta: '계산기 둘러보기',
    calculatorsEyebrow: '계산기',
    calculatorsHeading: '어떤 계산기를 사용할 수 있나요?',
    workHeading: '각 수치는 계산 과정을 어떻게 보여주나요?',
    workPoints: [
      '공식은 답변 옆에 평이한 언어와 기호로 표시됩니다.',
      '모든 숫자는 출처와 날짜를 명시합니다.',
      '모든 도구는 결과 바로 아래에 동일한 문구로 해당 도구가 수행하지 않는 기능을 명시합니다.',
    ],
    workLink: '사이트 구축 방식 →',
    sampleMonthlyPayment: '월별 납입액',
    samplePrincipalAndInterest: '원금 및 이자',
    samplePropertyTax: '재산세',
    sampleTotalInterest: '총 이자',
    calcTitle: '체험하기: 월 주택담보대출 상환금',
    calcHomePrice: '주택 가격',
    calcDown: '계약금',
    calcRate: '이자율',
    calcTerm: '대출 기간',
    calcYears: '{n}년',
    calcMonthly: '월 원금 및 이자',
    calcLoan: '대출 금액',
    calcTotalInterest: '총 이자',
    calcOpen: '전체 계산기 열기',
    calcNote: '원금과 이자만 포함됩니다. 재산세, 보험료, HOA는 전체 계산기에서 확인할 수 있습니다.',
    statCalculators: '계산기',
    statGuides: '계산 과정이 포함된 가이드',
    statLanguages: '언어',
    statSignups: '사용을 위한 가입',
    guidesEyebrow: '가이드',
    guidesHeading: '가이드는 무엇을 설명하나요?',
    newsletterHeading: '계산 소식을 이메일로 받아보시겠어요?',
    newsletterLede:
      '새 계산기가 출시되거나 기존 계산기가 검토될 때 보내드리는 짧은 편지입니다.',
    tldrLabel: '요약:',
    faqHeading: '독자들이 가장 자주 묻는 질문은 무엇인가요?',
    faq: [
      {
        q: 'Calccents는 무엇인가요?',
        a: 'Calccents는 아홉 가지 금융 계산기(주택 담보 대출 상환액, 상환 일정표, 임대 대 구매, 복리, 실수령액, 연방 소득세, 부채 상환, 스노우볼, 아발란치)와 그 뒤의 계산 원리를 설명하는 가이드를 제공하는 무료 웹사이트입니다. 각 도구는 공식, 가정, 출처를 보여줍니다.',
      },
      {
        q: '계산기는 유료이거나 계정이 필요한가요?',
        a: '아니요. 모든 계산기와 가이드는 무료이며 가입이나 계정이 필요 없습니다. 사이트는 디스플레이 광고로 운영되며, 계산기에 입력한 숫자는 사용자의 브라우저에만 남습니다.',
      },
      {
        q: 'Calccents는 금융 조언을 제공하나요?',
        a: '아니요. 이 사이트는 추천이 아니라 계산과 설명을 게시합니다. 도구는 숫자 뒤의 계산과 그 계산 뒤의 가정을 보여줄 뿐, 사용자의 상황을 평가하거나 어떤 선택지를 고를지 말하지 않습니다.',
      },
      {
        q: '숫자는 어디에서 오나요?',
        a: '모든 공식은 결과 옆에 적혀 있고, 세율 구간이나 금리처럼 사이트 외부에서 가져온 모든 수치에는 1차 출처와 확인 날짜가 표시됩니다. 출처 페이지에 모두 정리되어 있습니다.',
      },
      {
        q: '가이드는 누가 쓰고 검토하나요?',
        a: '각 가이드에는 저자, 게시일, 최종 검토일이 표시되며, 재무 검토자가 읽은 가이드에는 검토자 이름도 표시됩니다. 편집팀 페이지에서 누가 무엇을 확인하는지 볼 수 있습니다.',
      },
    ],
  },

  /*
   * The key visual in the hero and the illustration on each calculator card.
   *
   * The illustrations are drawn as inline SVG from the design tokens, so
   * they follow the light and the dark theme and carry no image request.
   * The alt text is here because the illustration is a picture of a chart,
   * and a screen reader needs to be told what the chart is about.
   */
  illustration: {
    mortgagePayment: '시간이 지남에 따라 줄어드는 주택 담보 대출 잔액과 함께 지불된 이자',
    rentVsBuy: '교차하는 두 선: 임대 비용과 소유 비용 비교',
    compoundInterest: '복리 효과로 인해 점점 더 빠르게 증가하는 잔액',
    netPay: '총 급여 막대 그래프: 실수령액과 공제 항목으로 구분',
    incomeTax: '위로 갈수록 더 넓어지는 세금 구간들의 쌓임',
    debtPayoff: '부채를 정리할 수 있는 두 가지 순서 각각에 대한 막대 그래프',
    amortizationSchedule: '시간에 따라 줄어드는 대출 잔액과 그 옆의 이자와 원금',
    debtSnowball: '나란히 놓인 네 개의 잔액, 가장 작은 잔액이 먼저 표시됨',
    debtAvalanche: '나란히 놓인 네 개의 잔액, 이자가 가장 높은 잔액이 먼저 표시됨',
  },

  heroVisual: {
    label: '월별 납입액',
    caption: '계산기가 보여주는 방식대로 그린 예시',
  },

  /*
   * The labels around a result chart.
   *
   * The chart itself is drawn as inline SVG from the numbers the calculator
   * has already worked out, so nothing is re-computed for the picture and
   * the picture cannot disagree with the figures above it.
   */
  chart: {
    months: '개월',
    years: '년',
    start: '지금',
    end: '종료',
    empty: '수치가 입력되면 차트가 채워집니다.',
  },

  toolsIndex: {
    title: '무료 재정 계산기',
    description:
      '무료 계산기 9종: 주택담보대출 상환액, 상환 일정표, 임대 대 구매, 복리, 실수령액, 연방 소득세, 부채 상환. 모두 사용한 공식을 보여줍니다.',
    heading: '무료 재정 계산기',
    lede: '각 계산기는 사용하는 공식을 보여주고, 결과의 근거가 되는 가정을 나열하며, 무엇을 하지 않는지 명확하게 명시합니다. 어떤 결과도 이메일 주소나 가입을 요구하지 않습니다.',
    whatTheseAre: '이 도구들은 무엇인가요',
    whatTheseAreBody: [
      '이것은 산술 도구입니다. 제공된 숫자를 받아 게시된 공식을 적용하고, 계산 과정을 첨부하여 결과를 돌려줍니다. 여기의 주택 담보 대출 계산기는 귀하의 신용 점수, 소득 또는 이번 주에 어떤 대출 기관이 무엇을 제공하는지 알지 못하며, 추측하려고 하지도 않습니다.',
      '이유는 간단합니다. 누군가 대신 정해준 숫자보다 직접 확인할 수 있는 숫자가 더 가치 있기 때문입니다. 이곳의 모든 도구는 수식을 기호로 보여주고, 해당 계산 방식의 근거가 되는 주요 출처로 연결하며, 마지막으로 검토된 날짜를 표시하여 언제 확인되었는지 알 수 있게 합니다.',
    ],
  },

  guidesIndex: {
    title: '가이드',
    description:
      '주택담보대출, 임대 대 구매, 복리, 급여, 소득세, 부채의 계산 원리를 다룬 가이드 {guideCount}편. 각 가이드에 공식, 가정, 출처가 있습니다.',
    heading: '가이드',
    lede: '계산기 뒤에 숨겨진 산술적 원리와 가정에 대한 심층적인 설명입니다. 모든 가이드는 공식을 보여주고, 주요 출처로 연결하며, 검토 날짜를 표시합니다.',
    missingHeading: '찾으시는 내용이 없나요?',
    missingBody:
      '가이드는 독자들이 이해하기 가장 어려워하는 산술적 내용을 중심으로 작성되었습니다. 다루지 않은 금융 개념이 있다면 어떤 주제인지, 어떤 부분이 혼란스러운지 알려주세요.',
    suggestTopic: '주제 제안하기',
    groups: {
      home: '주택 및 모기지',
      money: '급여, 세금, 부채',
      renting: '임대 및 자가 보유',
      investing: '투자',
    },
  },

  guide: {
    sourcesTitle: '출처',
    sourcesNote: '이 가이드의 수치와 계산 방식의 근거가 되는 주요 출처입니다.',
  },

  about: {
    title: '소개',
    description:
      '이 사이트의 목적과 구축 방식, 그리고 모든 숫자를 검증할 수 있도록 준수하는 원칙에 대한 설명입니다.',
    heading: '{name} 정보',
    lede: '{name}은 금융 계산기와 그에 대한 설명을 게시합니다. 이 사이트는 검증 가능한 수치를 산출하고 그 수치가 도출된 계산 과정을 보여준다는 명확한 목적을 가진 작은 사이트입니다.',
    isHeading: '이 사이트의 목적',
    isBody: [
      '9개의 계산기, {guideCount}개의 가이드, 그리고 그 근거가 되는 주요 출처를 제공합니다. 계산기는 귀하가 입력한 숫자에 공식(주택 담보 대출 상환 공식과 대출 상환 일정, 임대와 매매의 월별 현금 흐름 비교, 저축 잔액에 대한 복리 공식, 두 가지 순서의 부채 상환, 소득세 및 실수령액 계산)을 적용합니다.',
      '이 사이트는 디스플레이 광고로 운영되며, 이것이 사이트의 구조를 결정합니다. 페이지는 빠르게 로드되고 JavaScript가 적어서 오래된 휴대폰에서도 컴퓨터만큼 빠르게 계산 결과가 나옵니다. 이메일 주소를 요구하는 계산기는 없으며, 가입해야 볼 수 있는 결과도 없습니다.',
    ],
    isNotHeading: '이 사이트가 하지 않는 것',
    isNotBody: [
      '이 사이트는 중개업체가 아니며, 신청서를 받지 않고, 클릭을 통해 어떠한 수수료도 받지 않습니다. 스폰서 광고, 제휴 링크, 리드 양식은 없습니다. 광고는 오직 디스플레이 광고뿐이며, 이는 독자의 방문이 독자의 주의력에 대한 대가로만 수익을 창출함을 의미합니다.',
      '이곳의 어떤 도구도 귀하의 상황을 평가하지 않습니다. 예를 들어, 주택 담보 대출 계산기가 "20퍼센트를 선납하세요"라는 결과를 제시한다면 대부분의 경우 틀린 조언이 될 것입니다. 올바른 답변은 귀하의 다른 저축액, 직업, 경제적 어려움에 대한 감내 수준 등 이 페이지에서 알 수 없는 요소들에 달려 있기 때문입니다. 따라서 모든 도구는 계산까지만 수행하고 멈춥니다.',
    ],
    rulesHeading: '이 사이트가 따르는 원칙',
    rules: [
      {
        label: '모든 도구는 그 한계를 명시합니다.',
        body: '각 결과 아래에는 해당 도구가 수행하지 않는 작업이 모든 페이지에서 동일한 문구로 나열되어 있습니다.',
      },
      {
        label: '외부에서 가져온 모든 수치에는 출처가 있습니다.',
        body: '가이드는 주요 출처로 연결되며 데이터가 확인된 날짜를 표시합니다. 사이트 자체의 계산 과정은 모두 공개됩니다.',
      },
      {
        label: '모든 페이지에는 검토 날짜가 표시됩니다.',
        body: '오랫동안 업데이트되지 않은 가이드에는 해당 사실이 명시됩니다.',
      },
      {
        label: 'AI 초안, 사람의 검토.',
        body: '초안 작성 도구는 문구 작성을 돕습니다. 게시된 모든 페이지는 산술, 단위, 주장을 확인한 사람이 읽었습니다.',
      },
    ],
    whoHeading: '운영자',
    whoBody:
      '{name}. {bio} {reviewerName}은 가이드의 금융 콘텐츠가 게시되기 전에 이를 검토합니다. {whoEditorialLink}는 페이지가 게시되기 전에 검토하는 내용을 명시하며, {whoCodeLink}는 수식, 단위 테스트, 그리고 페이지 오류가 있을 경우 릴리스를 차단하는 검사 항목을 다룹니다.',
    whoEditorialLink: '편집 페이지',
    whoCodeLink: '코드는 공개되어 있습니다',
    howHeading: '계산기 작동 방식',
    howBody:
      '산술 연산은 브라우저에서 실행됩니다. 귀하가 입력한 숫자를 받는 서버는 없으며, 계산과 관련된 어떤 정보도 누구에게도 전송되지 않습니다. 수식은 한 곳에서 한 번 구현되며, 알려진 게시된 대출 수치 및 수학적으로 요구되는 불변량(상환 일정의 합계가 대출 금액과 일치함, 대출 잔액이 정확히 0으로 종료됨, 무이자 잔액이 예금만으로 증가함)에 대해 단위 테스트를 거칩니다.',
    correctionsHeading: '수정 사항',
    correctionsBody:
      '수치가 잘못되었거나, 출처 링크가 끊겼거나, 페이지 내용이 모순되는 경우 이는 결함이므로 수정되어야 합니다. {contactLink}에서 신고 방법을 안내하며, 모든 수정 사항은 조용한 편집이 아닌 검토 날짜 변경으로 이어집니다.',
    contactLink: '문의 페이지',
  },

  contact: {
    title: '문의',
    emailLine: '이메일 {email}.',
    description:
      '잘못된 수치, 끊어진 링크, 누락된 주제 또는 광고 문제에 대해 사이트에 연락하는 방법.',
    heading: '문의',
    lede: '한 개의 주소이며, 사람이 직접 읽습니다. 회신은 며칠이 걸리며, 페이지가 게시된 후 첫 몇 주 동안은 보통 더 오래 걸립니다.',
    worthHeading: '작성할 가치가 있는 내용',
    worth: [
      {
        label: '잘못된 숫자.',
        body: '페이지의 수치가 귀하의 계산과 일치하지 않으면, 사용한 입력값과 얻은 수치를 보내주십시오. 이는 결함이므로 검토될 것입니다.',
      },
      {
        label: '깨지거나 연결되지 않는 출처 링크.',
        body: '출처는 일정에 따라 확인되지만, 확인 주기 사이에 링크가 손상될 수 있습니다.',
      },
      {
        label: '누락된 주제.',
        body: '가이드는 독자가 가장 어려워하는 계산을 중심으로 작성되므로, 공백은 보통 해당 계산의 누락을 의미합니다.',
      },
      {
        label: '광고 문제.',
        body: '오해의 소지가 있거나, 페이지를 깨뜨리거나, 콘텐츠를 가리는 광고는 신고할 가치가 있습니다. 이 사이트는 디스플레이 광고로 운영되므로 이러한 유형의 신고는 진지하게 처리됩니다.',
      },
    ],
    nextHeading: '다음 단계',
    nextBody:
      '신고된 수치는 출처와 대조하여 확인되며, 수치가 잘못된 경우 페이지가 수정됩니다. 콘텐츠가 확인되면 변경 여부와 관계없이 페이지의 검토 날짜가 업데이트되므로, 이 날짜를 통해 마지막으로 사람이 페이지를 읽은 시점을 알 수 있습니다.',
  },

  /**
   * The contact form.
   *
   * The statuses are keyed rather than ordered, because the script picks
   * one by key and the page carries all of them.
   */
  contactForm: {
    heading: '메시지 작성',
    lede: '이 양식은 이 사이트를 운영하는 사람에게 메시지를 보내며, 회신은 여기에 작성한 주소로 발송됩니다.',
    nameLabel: '귀하의 이름',
    emailLabel: '귀하의 이메일 주소',
    subjectLabel: '문의 내용',
    messageLabel: '메시지',
    submit: '메시지 보내기',
    note: '메시지는 이메일로 전송되며 담당자가 확인합니다.',
    statuses: [
      { key: 'sent', text: '메시지가 전송되었습니다. 입력하신 주소로 답변을 드립니다.' },
      { key: 'email', text: '이메일 주소가 올바르지 않습니다. 확인 후 다시 보내주세요.' },
      { key: 'fields', text: '모든 필드를 입력해야 합니다.' },
      { key: 'rate', text: '짧은 시간 동안 이 주소에서 너무 많은 메시지가 전송되었습니다. 잠시 후 다시 시도해 주세요.' },
      { key: 'failed', text: '메시지가 전송되지 않았습니다. 대신 위 주소로 이메일을 보내주세요.' },
    ],
  },

  sourcesPage: {
    title: '출처',
    description:
      '이 사이트가 수치와 계산 방식을 도출하는 데 사용하는 모든 1차 출처와 그 이유입니다.',
    heading: '출처',
    lede: '이 사이트의 모든 수치는 아래 기관 중 한 곳에서 가져오거나 사이트에서 전체 과정을 보여주는 산술 계산을 통해 도출되었습니다. 블로그 게시물, 요약본 또는 2차 재구성된 글은 인용하지 않습니다.',
    whyHeading: '출처 목록이 존재하는 이유',
    whyBody: [
      '출처가 없는 숫자는 단순한 주장에 불과합니다. 이 페이지는 직접 산술 계산을 확인하려는 사용자를 위해 작성되었으며, 이는 원본 데이터를 클릭 한 번으로 확인할 수 있을 때만 가능합니다. 따라서 각 가이드에는 자체 출처 목록이 포함되어 있으며, 이 페이지는 그 모든 출처의 색인입니다.',
      '이 사이트가 따르는 규칙은 의도적으로 엄격하게 제한되어 있습니다. 정부 기관, 증권 규제 기관, 중앙 은행 및 주택담보대출 관련 정부 후원 기업(GSE)만을 출처로 합니다. 수치가 상업적 조사에서 나온 경우, 해당 페이지에 이를 명시하고 조사 기관명을 밝힙니다.',
    ],
    howHeading: '출처 사용 방식',
    how: [
      {
        label: '방법 및 공식',
        body: '해당 방법을 게시하는 기관에서 가져옵니다. 상환 공식은 CFPB(미국 소비자금융보호국)의 자체 지침에 명시되어 있고, 복리 계산 빈도 규칙은 SEC(미국 증권거래위원회) 용어집에서 가져왔으며, 세금 기준액은 IRS(미국 국세청)의 연간 물가 상승률 조정치를 따릅니다.',
      },
      {
        label: '발표된 통계',
        body: '해당 통계를 생산한 통계 기관에서 가져오며, 수치를 확인한 날짜가 함께 표시됩니다.',
      },
      {
        label: '시장 금리',
        body: '금리를 발표하는 조사 기관에서 가져오며, 다른 달의 금리는 다른 수치를 의미하므로 페이지에 날짜가 명시되어 있습니다.',
      },
      {
        label: '주별 수치',
        body: '세금재정재단에서 가져옵니다. 이 기관은 각 주의 법령과 서식으로 소득세 세율 구간을 정리하고, 자신이 공개한 미국 공동체 조사로 재산세율을 정리합니다. 가구주 표, 연방소득세 납부액에 대한 공제, 그리고 주별 세금 공제는 각 주의 신고서와 안내문 자체에서 가져옵니다.',
      },
    ],
    sources: [
      {
        label: '미국 소비자금융보호국(CFPB) — 주택담보대출, 소비자 신용',
        url: 'https://www.consumerfinance.gov/',
      },
      {
        label: '미국 국세청(IRS) — 세율 구간, 인플레이션 조정, 은퇴 규정',
        url: 'https://www.irs.gov/',
      },
      {
        label: '미국 사회보장국(SSA) — 급여세율, 임금 기준액, 연간 한도',
        url: 'https://www.ssa.gov/',
      },
      {
        label: 'Freddie Mac — 주담대차 시장조사',
        url: 'https://www.freddiemac.com/pmms',
      },
      {
        label: 'Fannie Mae — 연구 및 시장 분석',
        url: 'https://www.fanniemae.com/research-and-insights',
      },
      {
        label: '주택 및 도시개발부(HUD) — FHA, HECM, 공정한 주택',
        url: 'https://www.hud.gov/',
      },
      {
        label: '미국 노동통계국(BLS) — 소비자물가지수',
        url: 'https://www.bls.gov/cpi/',
      },
      {
        label: '연방준비제도 이사회 — 금리 데이터(H.15)',
        url: 'https://www.federalreserve.gov/releases/h15/',
      },
      {
        label: 'Securities and Exchange Commission (SEC) — Investor.gov',
        url: 'https://www.investor.gov/',
      },
      {
        label: '세인트루이스 연방준비은행(FRED) — 경제 데이터 시리즈',
        url: 'https://fred.stlouisfed.org/',
      },
      {
        label: '노동통계국 — CPI 계산기 및 데이터 표',
        url: 'https://www.bls.gov/data/',
      },
      {
        label: 'Tax Foundation — 주 개인소득세 세율과 세율구간, 2026',
        url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
      },
      {
        label: 'Tax Foundation — 주 및 카운티별 재산세, 2026',
        url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
      },
      {
        label: 'Tax Foundation — Facts & Figures 2026, 2026년 4월 28일 기준 주 개인소득세 세율',
        url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
      },
      {
        label: '전국주입법회의(NCSL) — 주별 근로소득세액공제 및 자녀세액공제',
        url: 'https://www.ncsl.org/human-services/',
      },
      {
        label: 'Tax Policy Center — 주별 소득세 세율 및 공제',
        url: 'https://taxpolicycenter.org/',
      },
      {
        label: 'Prenatal-to-3 Policy Impact Center — 주별 어린이 세액 공제 정책',
        url: 'https://pn3policy.org/',
      },
    ],
  },

  editorial: {
    title: '편집팀',
    description:
      '가이드를 작성하는 사람, 검토하는 사람, 그리고 페이지가 게시되기 전에 실제로 검토하는 내용입니다.',
    heading: '편집팀',
    lede: '한 사람이 가이드를 작성합니다. 다른 한 사람이 각 가이드가 게시되기 전에 금융 콘텐츠를 검토합니다. 이 페이지는 그들이 누구인지, 검토 내용이 무엇인지, 그리고 당신이 직접 무엇을 확인할 수 있는지 설명합니다.',
    authorEyebrow: '작성자',
    reviewerEyebrow: '금융 검토자',
    checkEyebrow: '확인할 수 있는 내용',
    checkHeading: '공개된 산술 방식',
    checkBody:
      '모든 계산기의 코드는 공개 저장소에 있으며, 구현된 공식, 알려진 공표 수치와 비교하여 검토하는 단위 테스트, 그리고 오류가 있는 페이지의 게시를 차단하는 검사 기능이 포함되어 있습니다. 당신은 숫자를 맹목적으로 신뢰할 필요가 없으며, 따로 물어볼 필요도 없습니다.',
    openRepository: '저장소 열기',
    twoNamesHeading: '두 명의 이름, 두 가지 역할',
    twoNamesBody: [
      '한 명은 가이드를 작성하고 계산 엔진을 유지 관리합니다. 다른 한 명은 가이드가 게시되기 전에 금융 콘텐츠를 읽고 수치, 그 이면의 가정, 그리고 출처를 확인합니다. 이 두 역할은 의도적으로 분리되어 있습니다. 가이드를 작성하는 사람과 최종 검토를 하는 사람은 서로 다른 사람입니다.',
      '가이드에 검토자의 이름이 명시된 경우, 해당 인물이 검토를 수행했음을 의미하며, 그 이름은 해당 가이드에만 표시됩니다. 검토는 특정 페이지에 대한 의견이므로 사이트 전체가 아닌 해당 페이지에 귀속됩니다.',
      '이 페이지의 나머지 내용은 검토 항목과 독자가 누구에게도 묻지 않고 직접 확인할 수 있는 사항을 설명합니다.',
    ],
    reviewHeading: '검토 항목',
    reviewIntro:
      '가이드가 게시되기 전, 검토자는 매번 다음 목록을 확인합니다:',
    review: [
      {
        label: '산술 계산.',
        body: '모든 공식은 출처와 대조하여 확인하며, 본문의 예시 계산은 처음부터 다시 계산합니다. 코드에 수치가 나타나는 경우, 두 값을 비교합니다.',
      },
      {
        label: '단위.',
        body: '백분율과 소수, 월과 연, 달러와 천 단위. 금융 문서에서 발생하는 대부분의 실수는 단위 오류입니다.',
      },
      {
        label: '예외 사례.',
        body: '0% 이율, 0 기간, 음수 값. 각 항목은 오류 메시지 대신 합리적인 답변을 도출하는지 확인합니다.',
      },
      {
        label: '문구.',
        body: '페이지는 독자에게 무엇을 해야 할지 지시해서는 안 됩니다. 숫자가 무엇을 의미하고 무엇에 의존하는지 설명하는 것에서 멈춰야 합니다. 특정 행동을 권장하는 가이드는 다시 작성됩니다.',
      },
      {
        label: '출처.',
        body: '각 링크는 열람되어 연결된 주장의 근거를 확인하고 날짜가 기록됩니다.',
      },
    ],
    toolsHeading: '작성 도구 사용 방법',
    toolsBody: [
      '작성 도구는 글쓰기를 돕습니다. 도구가 페이지의 내용을 결정하지는 않습니다. 모든 수치, 공식, 주장은 사람이 직접 작성하거나 검토하며, 위와 같은 검토 과정을 거치지 않은 페이지는 게시되지 않습니다. 그럴듯한 숫자를 생성하는 도구는 바로 이 과정이 걸러내고자 하는 대상입니다.',
      '오류를 잡아내는 것은 사람뿐만이 아닙니다. 계산 엔진에는 모든 변경 사항에 대해 실행되는 단위 테스트가 있으며, 수치가 변하면 릴리스를 차단합니다. 상환 일정의 합계는 대출 금액과 일치해야 하고, 대출 잔액은 정확히 0으로 끝나야 하며, 기간별 예상치는 모든 복리 빈도에서 폐쇄형 공식과 일치해야 합니다. 산문은 이런 식으로 오류가 발생할 수 없지만, 공식은 그럴 수 있으며 오류 발생 시 빌드가 중단됩니다.',
    ],
    datesHeading: '검토 날짜',
    datesBody:
      '모든 가이드에는 마지막으로 검토된 날짜가 표시됩니다. 외부 데이터에 의존하는 콘텐츠를 담은 가이드는 최소 연 2회 검토하며, 산술을 설명하는 가이드는 그 기반이 되는 공식이 변경될 때, 또는 최소 연 1회 검토합니다. 페이지가 검토되면 텍스트 변경 여부와 관계없이 날짜가 갱신되므로, 이 날짜를 통해 마지막으로 사람이 페이지를 읽은 시점을 알 수 있습니다.',
    correctionsHeading: '수정 사항',
    correctionsBody:
      '수정 사항은 공개적으로 이루어집니다. 수정된 페이지는 검토 날짜가 업데이트되며, 수정 내용은 해당 요청이 들어온 문의 스레드에 기술됩니다. 잘못된 수치가 포함된 가이드는 작성상의 문제가 아니라 검토상의 결함이며, 이에 따라 검토 프로세스가 변경됩니다.',
    contactLink: '문의',
  },

  privacy: {
    title: '개인정보 보호',
    description:
      '이 사이트가 수집하는 정보와 수집하지 않는 정보, 그리고 페이지에 표시되는 광고 및 분석 제공업체에 대한 내용입니다.',
    heading: '개인정보 보호',
    lede: '요약하자면, 계산기에 입력하는 숫자는 브라우저에만 머무르며, 사이트 자체는 추적 쿠키를 저장하지 않습니다.',
    calculatorsHeading: '계산기가 입력값을 처리하는 방식',
    calculatorsBody:
      '없습니다. 계산은 페이지와 함께 다운로드되는 JavaScript를 사용해 브라우저에서 실행됩니다. 입력한 값은 어디로도 전송되지 않고, 저장되지 않으며, 사이트나 다른 누구에게도 표시되지 않습니다. 탭을 닫으면 해당 값은 삭제됩니다.',
    stateHeading: '귀하의 주',
    stateBody:
      '두 계산기에는 주의 값이 필요합니다. 연방 Income Tax Calculator는 연방 세율에 State Income Tax를 더하고, Rent Versus Buy Calculator는 주택 보유 비용에 Property Tax를 반영합니다. 해당 페이지 중 하나를 열면 이 사이트에 요청이 어느 주에서 왔는지 묻습니다. 답은 사이트가 제공되는 네트워크에서 오며, 요청 주소에서 주를 읽어와 한 필드를 채우는 데 사용됩니다. 그 외에는 아무 일도 하지 않습니다. 답은 저장되지 않고, 쿠키에 기록되지 않으며, Google이나 호스팅 제공업체의 페이지 분석 도구로도 전송되지 않습니다. 주의 값은 근사치입니다. VPN, 프록시 또는 모바일 네트워크를 사용하면 다른 주로 잘못 인식될 수 있습니다. 채워진 필드는 변경하거나 지울 수 있으며, 이 경우 페이지에는 직접 입력한 값이 유지됩니다.',
    cookiesHeading: '쿠키',
    cookiesBody:
      '{name}은 자체적으로 쿠키를 설정하지 않습니다. 사이트 자체의 분석 도구는 Google Analytics 4를 사용하며, Google은 자체 도메인에서 이를 제공합니다. 한 방문과 다음 방문을 구분할 수 있도록 브라우저에 First-Party Identifier를 저장합니다. 이 식별자는 광고에 사용되지 않으며 다른 사이트와 공유되지 않습니다. 호스팅 제공업체의 페이지 분석 도구는 브라우저에 아무것도 저장하지 않습니다. 쿠키, 로컬 저장소 또는 어떤 식별자도 저장하지 않습니다.',
    advertisingHeading: '광고',
    advertisingBody:
      '이 사이트는 Google AdSense를 통해 제공되는 디스플레이 광고로 수익을 얻습니다. Google과 그 파트너는 쿠키를 설정하거나 유사한 기술을 사용하여 광고를 제공하고 측정할 수 있으며, 이 사이트나 다른 웹사이트를 이전에 방문한 내역을 바탕으로 광고를 제공할 수도 있습니다. {adsSettingsLink}에서 선택 사항을 확인하고 변경할 수 있으며, Google 자체 서비스인 사이트와 앱에서 데이터를 사용하는 방법에 대한 Google의 설명은 {policiesLink}에서 확인할 수 있습니다.',
    adsSettingsLink: 'Google Ads Settings',
    policiesLink: 'policies.google.com',
    analyticsPoliciesLink: 'policies.google.com',
    analyticsHeading: '분석',
    analyticsBody:
      '페이지 조회수는 Google Analytics 4로 기록되며, Google이 googletagmanager.com에서 제공합니다. 사용되는 데이터는 페이지, 유입 경로, 그리고 대략적인 국가 또는 도시 수준 위치로 제한됩니다. IP 주소는 전체적으로 저장하지 않고 잘라서 처리합니다. 방문 횟수와 읽은 페이지를 확인하는 데 사용됩니다. Google의 서비스 이용 사이트와 앱에서 데이터를 사용하는 방법에 대한 Google의 설명은 {analyticsPoliciesLink}에 있습니다. 스크립트는 모든 페이지에서 동의 모드(Consent Mode)로 실행됩니다. 유럽 경제 지역, 영국 또는 스위스의 독자에게는 쿠키가 꺼진 상태로 시작합니다. Google의 동의 메시지에서 동의하기 전이나 거부한 후에는 쿠키를 설정하거나 읽지 않으며, 한 방문을 다음 방문과 연결하는 식별자 없이 페이지가 조회되었다는 쿠키 없는 신호만 Google에 보냅니다. Google은 이 신호로 직접 셀 수 없는 방문을 추정합니다. 동의하면 분석 쿠키가 켜집니다. 그 밖의 국가에서는 첫 페이지부터 분석 쿠키가 켜져 있습니다.',
    hostingAnalyticsHeading: '호스팅 및 페이지 성능',
    hostingAnalyticsBody:
      '이 사이트는 Cloudflare에서 호스팅되며 모든 페이지에서 Cloudflare의 Web Analytics가 실행됩니다. static.cloudflareinsights.com에서 제공되는 소규모 스크립트가 페이지 조회를 측정합니다. 열린 페이지, 방문 유입 경로, 사용된 브라우저와 운영체제, 요청이 이루어진 국가, 페이지 로딩 시간을 측정합니다. IP 주소는 국가를 파악하기 위해 Cloudflare의 Edge에서 사용되며, 전체적으로 저장하지 않고 그곳에서 폐기됩니다. 이 스크립트는 쿠키를 설정하지 않고, 로컬 저장소에 아무것도 기록하지 않으며, 한 페이지에서 다음 페이지로 따라갈 수 있는 식별자를 만들지 않습니다. 결과로 나오는 것은 페이지 조회수와 방문 횟수, 그리고 페이지 로딩 속도입니다. 아무것도 저장하지 않으므로 쿠키 질문을 기다리지 않습니다. European Union의 독자는 전혀 집계되지 않습니다. 해당 독자에게는 스크립트가 로드되지 않습니다.',
    newsletterHeading: '뉴스레터',
    newsletterBody:
      '뉴스레터에 구독하면 입력한 이메일 주소가 메일을 보내는 서비스인 Buttondown으로 전송되고, 뉴스레터를 발송할 수 있도록 그곳에 저장됩니다. 해당 주소는 뉴스레터에만 사용되며 다른 용도로는 사용되지 않습니다. 모든 호에는 구독 취소 링크가 포함됩니다.',
    appHeading: '모바일 앱',
    appBody:
      '{name}는 Android 및 iPhone용 앱으로도 제공되며, 같은 계산기와 가이드가 들어 있습니다. 계산은 인터넷 연결 없이 휴대전화에서 실행되며, 입력한 값은 어디로도 전송되지 않고 저장되지도 않습니다. 앱에는 광고와 분석 도구가 없고, 계정을 요구하지 않으며, 위치를 요청하지 않고, 귀하의 주를 조회하지 않습니다. 앱은 선택한 언어와 밝은 테마 또는 어두운 테마라는 두 가지 설정을 휴대전화에 보관하며, 이 설정은 저희에게 전송되지 않습니다. 문의 양식이나 이 정책처럼 앱에 없는 페이지로 가는 링크는 브라우저에서 이 웹사이트를 열며, 그곳에서는 이 페이지의 나머지 내용이 적용됩니다. 귀하의 주, 쿠키, 광고, 분석, 호스팅에 관한 항목은 앱이 아니라 웹사이트를 설명합니다.',
    contactHeading: '문의 양식',
    contactBody:
      'Contact Form을 통해 메시지를 작성하면 이름, 이메일 주소, 제목, 메시지 내용이 이메일로 사이트 운영자에게 전송되어 해당 메일함에 보관됩니다. Form은 이 사이트에서 제공되며, 회신은 작성한 주소로 보내므로 대화를 계속할 수 있습니다. Form은 Google로 아무것도 전송하지 않고 자체적으로 쿠키를 설정하지 않습니다. 위에서 설명한 광고와 분석은 페이지 전체에 속하며, 아래에 설명된 선택에 따라 작동합니다. 입력한 내용은 사이트 자체에 저장되지 않으며, 메시지는 다른 누구에게도 전달되지 않습니다.',
    thirdPartyHeading: '제3자 링크',
    thirdPartyBody:
      '가이드는 정부 기관, SEC, 연방준비제도와 같은 1차 출처로 연결됩니다. 해당 사이트에는 자체 개인정보 처리방침이 있으며, 이 사이트는 이를 통제하지 않으며 귀하를 대신하여 읽지 않습니다.',
    changesHeading: '변경 사항',
    changesBody:
      '위의 제공업체가 변경되면 이 페이지도 함께 변경됩니다. 페이지 하단의 날짜는 이 텍스트를 마지막으로 검토한 날짜입니다.',
    consentHeading: '귀하의 선택',
    consentBody:
      '쿠키 질문은 IAB Transparency and Consent Framework 인증을 받은 동의 관리 플랫폼인 Google의 동의 메시지가 묻으며, 법이 요구하는 곳에서만 표시됩니다: 유럽 경제 지역, 영국, 스위스. 이 지역에서는 답하기 전까지 Google Analytics가 쿠키를 설정하지 않으며, Google은 답변에 따라 광고를 게재합니다. 답변은 Google의 메시지가 브라우저에 저장하며, 푸터의 “쿠키 설정” 링크로 다시 열 수 있습니다. 그 밖의 지역에서는 질문하지 않습니다: 광고와 분석 쿠키가 첫 페이지부터 작동하며, Google이 광고를 맞춤화하는 방식은 Google 광고 설정에서 바꿀 수 있습니다. 호스팅 제공업체의 페이지 분석은 어떤 경우에도 European Union의 독자에게는 로드되지 않습니다. 위에서 설명한 주(州) 정보는 두 계산기 페이지에서만 읽히며 이 선택에 포함되지 않습니다: 이를 위한 쿠키는 설정되지 않고, 이에 관한 어떤 정보도 분석 제공업체에 전달되지 않습니다.',
    lastReviewed: '마지막 검토일: {date}.',
  },

  terms: {
    title: '약관',
    description:
      '이 사이트가 게시되는 조건, 계산기가 다루는 범위와 다루지 않는 범위, 그리고 약속할 수 있는 사항의 한계.',
    heading: '이용 약관',
    lede: '권장 사항이 아닌 계산 결과를 게시하는 사이트에 대한 명확한 약관.',
    providesHeading: '이 사이트가 제공하는 것',
    providesBody:
      '{name}은(는) 계산기와 그 이면의 산술적 원리에 대한 서면 설명을 게시합니다. 계산기는 귀하가 제공한 값에 게시된 공식을 적용하여 계산 과정과 함께 결과를 반환합니다. 이것이 서비스의 전부입니다.',
    notProvidesHeading: '이 사이트가 제공하지 않는 것',
    notProvidesBody: [
      '이곳의 어떠한 내용도 재무, 세무, 법률 또는 투자 자문이 아니며, 매수, 매도, 보유, 임대, 소유, 재융자 또는 어떠한 계약 체결에 대한 권고가 아닙니다. 결과는 귀하가 입력한 값과 해당 페이지의 공식에 따라 산출됩니다. 입력값을 변경하면 결과도 달라집니다. 이것이 바로 계산기가 결론이 아닌 계산을 제공하는 이유입니다.',
      '계산기는 귀하의 재정 상태, 소득, 신용, 투자 기간 또는 위험 감수 성향을 알 수 없으며 이를 추측하지도 않습니다. 동일한 입력값을 가진 두 사람이라도 처한 상황이 다르면 서로 다른 결론에 도달하게 되며, 계산기는 그중 누가 옳은지 판단할 수 없습니다.',
    ],
    figuresHeading: '수치, 출처 및 날짜',
    figuresBody:
      '수치가 외부 출처에서 나온 경우, 해당 페이지는 그 출처로 연결되는 링크를 제공하며 확인한 날짜를 명시합니다. 외부 데이터는 변경될 수 있습니다. 세금 기준, 공시 이율 및 공식 통계는 모두 개정됩니다. 페이지의 수치는 해당 페이지의 검토 날짜까지만 정확하며, 검토 날짜가 표시된 이유는 귀하가 정보의 최신성을 확인할 수 있도록 하기 위함입니다.',
    errorsHeading: '오류',
    errorsBody:
      '계산식은 한 곳에서 구현되어 테스트를 거쳤습니다. 그럼에도 불구하고 오류가 발생할 가능성은 있습니다. 오류를 발견하시면 문의 페이지를 통해 신고 방법을 확인해 주십시오. 신고된 결함은 수정되며 검토 날짜가 업데이트됩니다.',
    advertisingHeading: '광고',
    advertisingBody:
      '이 사이트는 디스플레이 광고를 통해 운영됩니다. 광고는 제3자에 의해 제공되며 사이트가 통제하지 않습니다. 광고는 별도로 표시되며 사이트 자체 콘텐츠와 구분됩니다. 어떠한 광고주도 페이지, 광고 위치, 검색 결과 내 배치 또는 가이드 내 제품 언급에 대해 비용을 지불하지 않습니다.',
    useHeading: '사이트 이용',
    useBody:
      '이 사이트는 개인적인 용도로 게시됩니다. 귀하는 이 사이트를 읽고, 인쇄하고, 링크할 수 있습니다. 가이드의 상당 부분을 자신의 저작물인 것처럼 재게시하거나, 이 사이트와 경쟁하는 제품을 만들기 위해 계산기를 사용할 수 없습니다.',
    changesHeading: '변경 사항',
    changesBody:
      '이 약관은 사이트 변경에 따라 변경될 수 있습니다. 아래의 검토 날짜는 이 텍스트를 마지막으로 확인한 날짜입니다.',
    lastReviewed: '마지막 검토일: {date}.',
    contactLink: '문의 페이지',
  },

  notFound: {
    title: '페이지를 찾을 수 없습니다',
    description: '이 사이트에는 해당 페이지가 존재하지 않습니다. 사이트의 모든 콘텐츠는 여기에서 확인하실 수 있습니다.',
    heading: '페이지를 찾을 수 없습니다',
    lede: '해당 URL은 존재하지 않습니다. 이 사이트에서 제공하는 모든 콘텐츠는 9가지 계산기, 관련 가이드, 또는 수치의 산출 근거를 설명하는 페이지로 구성되어 있습니다.',
    calculators: {
      title: '계산기',
      text: '주택 담보 대출 상환금, 임대와 매매 비교, 복리 계산기입니다.',
    },
    guides: {
      title: '가이드',
      text: '각 계산기의 산출 근거를 상세히 설명합니다.',
    },
    sources: {
      title: '출처',
      text: '이 사이트가 참조하는 모든 1차 출처입니다.',
    },
    contact: {
      title: '문의',
      text: '누락되었거나 잘못된 정보를 알려주세요.',
    },
  },

  /**
   * The three calculators.
   *
   * The `tools` key in `src/config/tools.ts` holds the parts that never
   * change (the slug, the category). Everything a reader sees comes from
   * here.
   */
  tool: {
    'mortgage-payment': {
      name: '주택 담보 대출 상환금 계산기',
      title: '상환 일정이 포함된 주택 담보 대출 상환금 계산기',
      description:
        '월 주택 담보 대출 상환금, 총 PITI 비용 및 전체 상환 일정을 계산하세요. 이자 비용과 추가 상환 시 대출 상환일이 어떻게 앞당겨지는지 모든 금액을 확인하실 수 있습니다.',
      short: '월별 원리금(P&I), 총 주택 비용(PITI), 상환 일정 및 추가 납입의 효과입니다.',
      category: '홈',
      methodNote:
        '납입 공식, 상환 일정 및 추가 납입이 적용되는 방식은 아래와 같습니다. 이 페이지의 어떠한 내용도 실시간 시장 견적이 아닙니다.',
      fields: {
        homePrice: '주택 가격',
        downPayment: '계약금',
        percentOfPrice: '가격의 퍼센트',
        interestRate: '이자율',
        annualFixed: '연간, 고정',
        loanTerm: '대출 기간',
        propertyTax: '재산세',
        percentOfPricePerYear: '연간 가격의 %',
        homeInsurance: '주택 보험',
        perYear: '연간',
        hoaFee: '주택 소유자 협회(HOA) 또는 콘도 관리비',
        perMonth: '매월',
        extraPrincipal: '추가 원금',
        firstPayment: '첫 납입금',
        month: '월',
        seeAmortization: '연도별 상환 일정 보기',
      },
      terms: {
        years: (n: number) => `${n} 년`,
      },
      table: {
        year: '연도',
        principal: '원금',
        interest: '이자',
        balance: '잔액',
      },
      result: {
        headlineLabel: '총 월 납입금 (PITI)',
        principalAndInterest: '원금 및 이자',
        propertyTax: '재산세',
        insurance: '보험료',
        hoa: 'HOA',
        totalInterest: '총 이자',
        paidOff: '상환 완료',
        note: '입력하신 숫자를 사용한 원금, 이자, 재산세, 보험료 및 주택관리비(HOA)입니다.',
      },
      resultNote:
        '필드를 변경하면 입력하는 즉시 수치가 업데이트됩니다. 데이터는 어디로도 전송되지 않으며, 모든 계산은 이 페이지 내에서 이루어집니다.',
      chart: {
        title: '연도별 잔액 및 이자',
        note: '대출금을 상환함에 따라 잔액이 줄어들며, 매년 지불하는 이자도 함께 감소합니다.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: '잔액' },
          { key: 'interest', label: '지불 이자' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        '예정된 월 상환액은 표준 상환 공식에 따라 산출됩니다:',
        'P는 대출받은 금액이며, 이 페이지는 주택 가격에서 Down Payment를 뺀 값으로 계산합니다. r은 입력한 연율을 12로 나눈 값이고, n은 개월 단위 기간입니다. 이 한 값을 바탕으로 계산기는 월별 상환 계획을 작성합니다. 월 초 시점의 남은 원금에 이자가 부과되고, 그 이자를 제외한 상환액은 원금을 줄입니다.',
        '총 월 상환액은 원금 및 이자 금액에 재산세를 12로 나눈 값, 보험료를 12로 나눈 값, 그리고 주택관리비(HOA)를 합산한 것입니다. 이 세 가지 항목은 직접 설정하셔야 합니다. 계산기는 귀하의 지역 평가액이나 보험료가 얼마인지 알 수 없으며, 이를 대신 추측하지 않습니다.',
        '추가 월 상환액은 원금 상환에 적용되므로, 다음 달 이자가 부과되는 잔액을 낮춰줍니다. 예정된 상환액은 변하지 않으며, 대출이 더 빨리 종료되고 총 이자 비용이 줄어듭니다.',
      ],
      limits: [
        '이 계산기는 귀하의 대출 자격 여부를 확인하지 않으며, 신용 점수, 소득, 부채 상환 비율(DTI) 또는 대출 기관의 심사 규정을 고려하지 않습니다.',
        '이 계산기는 귀하의 우편번호에 대한 현재 시장 금리를 제공하지 않습니다. 귀하가 입력한 이자율이 적용되는 금리이며, 이 페이지의 어떤 내용도 실시간 정보가 아닙니다.',
        '이 계산기는 민간 모기지 보험, 포인트, 대출 취급 수수료, 마감 비용 또는 세금 고지서가 부과되는 달을 결정하는 에스크로 시기를 모델링하지 않습니다.',
        '이 계산기는 주택 구매 여부를 조언하지 않습니다. 단지 결과값과 그 산출 근거를 보여줄 뿐입니다.',
      ],
      faq: [
        {
          q: 'PITI는 무엇을 의미하나요?',
          a: '원금(Principal), 이자(Interest), 세금(Taxes), 보험(Insurance)을 의미합니다. 이는 월 주택 상환금의 네 가지 구성 요소로, 대출 원금 상환액, 대출 이자, 재산세, 주택 보험료를 말합니다. 이 계산기는 각 항목을 별도로 표시하여 총액이 어떻게 구성되는지 보여줍니다.',
        },
        {
          q: '월 원금 및 이자 상환액은 어떻게 계산되나요?',
          a: '표준 Amortization 공식입니다. M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), 여기서 P는 대출받은 금액, r은 월 이자율, n은 월별 상환 횟수입니다. 그다음 제시되는 상환 계획은 매달 이자를 줄이고 원금을 늘리므로, 초기 상환금은 대부분 이자로 구성됩니다.',
        },
        {
          q: '마지막 상환액은 어떻게 처리되나요?',
          a: '정해진 상환액은 가장 가까운 센트 단위로 반올림되므로 대출 기간 종료 시 몇 센트의 잔액이 남을 수 있습니다. 대출 기관이 최종 상환액을 조정하는 방식과 동일하게, 마지막 상환액을 조정하여 대출 잔액이 정확히 0이 되도록 합니다.',
        },
        {
          q: '추가 상환을 하면 대출 기간이 단축되나요, 아니면 상환액이 줄어드나요?',
          a: '대출 기간이 단축됩니다. 추가 상환금은 원금에 적용되어 다음 달 이자가 계산되는 잔액을 낮춥니다. 정해진 월 상환액은 그대로 유지되며, 대출이 더 빨리 종료되어 총 이자 비용이 줄어듭니다.',
        },
        {
          q: '총 이자 금액이 세금 및 보험 입력값에 영향을 받나요?',
          a: '아니요. 총 이자는 대출에 대해서만 계산됩니다. 재산세, 보험료, 관리비(HOA)는 대출 상환 후에도 계속 발생하는 주택 비용이므로, 이 계산기는 총 주택 비용을 별도로 보고합니다.',
        },
        {
          q: '이 계산기는 인플레이션을 고려하나요?',
          a: '아니요. 모든 수치는 귀하가 입력한 금액 기준입니다. 30년 후의 모기지 상환액은 오늘날의 동일한 금액보다 소득에서 차지하는 비중이 훨씬 작지만, 이 페이지의 수치는 이를 반영하여 조정되지 않습니다.',
        },
      ],
      sources: [
        {
          label: 'CFPB — 주택담보대출 상환액 계산 방법',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
        {
          label: 'Freddie Mac — 주택담보대출 시장 조사(금리 산정 방식)',
          url: 'https://www.freddiemac.com/pmms',
        },
        {
          label: 'HUD — FHA 대출 요건 및 모기지 보험',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — 소비자 물가 지수(인플레이션, 실질 가치 참고용)',
          url: 'https://www.bls.gov/cpi/',
        },
      ],
      relatedGuides: [
        { slug: 'mortgage-payment-calculator-explained', title: '주택담보대출 상환액 계산기 설명' },
        { slug: 'how-mortgage-amortization-works', title: '주택담보대출 원리금 균등 상환의 원리' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: '주택 담보 대출의 월 상환액과 총비용 비교' },
        { slug: 'extra-mortgage-payments-math', title: '추가 모기지 상환의 계산 원리' },
        { slug: 'how-to-read-an-amortization-schedule', title: '상환 일정표를 읽는 방법' },
      ],
    },

    'rent-vs-buy': {
      name: '임대 vs 구매 계산기',
      title: '임대 vs 구매 계산기: 실제 비용 비교',
      description:
        '월 비용, 초기 지출, 자산 가치, 그리고 두 방식의 비용이 교차하는 시점을 수치로 비교합니다. 결론은 내리지 않으며, 오직 계산 결과만을 보여줍니다.',
      short: '월 비용, 초기 지출, 자산 형성 및 교차 시점.',
      category: '홈',
      methodNote:
        '이 비교는 현금 유출과 자산 가치를 기준으로 합니다. 의도적으로 결론을 내리지 않으며, 교차 시점은 귀하가 입력한 수치에 따른 사실일 뿐 권장 사항이 아닙니다.',
      sections: {
        theHome: '주택',
        theRent: '임대',
        runningCosts: '운영 비용',
        assumptions: '가정',
      },
      fields: {
        purchasePrice: '구매 가격',
        downPayment: '계약금',
        percentOfPrice: '가격의 퍼센트',
        mortgageRate: '주택 담보 대출 금리',
        annualFixed: '연간, 고정',
        loanTerm: '대출 기간',
        monthlyRent: '월 임대료',
        rentersInsurance: "세입자 보험",
        perMonth: '매월',
        propertyTax: '재산세',
        percentOfPricePerYear: '연간 가격의 %',
        homeInsurance: '주택 보험',
        perYear: '연간',
        hoaFee: '주택 소유자 협회(HOA) 또는 콘도 관리비',
        maintenance: '유지 보수 비용',
        annualChangeInValue: '연간 가치 변동',
        negativeModelsAFall: '음수는 하락을 모델링합니다',
        compareOver: '다음 기간 비교',
        closingCosts: '클로징 비용',
        percentOfPriceOnce: '가격의 %, 1회',
        sellingCosts: '매도 비용',
        percentOfFinalValue: '최종 가치의 %',
      },
      terms: {
        years: (n: number) => `${n} 년`,
      },
      result: {
        headlineLabel: '월별 차액 (자가 보유 비용 - 임대 비용)',
        monthlyRent: '월 임대료',
        monthlyOwnership: '월별 소유 비용',
        monthlyOwnershipAfterLoan: '대출 상환 후 월별 소유 비용',
        upfrontOutlay: '초기 지출',
        equityBuilt: '형성된 자산',
        homeValueAtHorizon: '시점의 주택 가치',
        sellingCostsAtHorizon: '시점의 매도 비용',
        netCostAtHorizon: '시점의 순 소유 비용',
        crossover: '교차점',
        note: '주택을 소유하면 대출 기간 동안 모기지 상환금을 납부하며, 이후에는 재산세, 보험료, 주택관리비(HOA) 및 유지보수 비용을 부담합니다. 자산 가치는 주택 가격에서 대출 잔액을 뺀 금액이며, 여기서 해당 시점에 매각할 경우 발생하는 매각 비용을 차감합니다.',
      },
      resultNote:
        '교차점은 소유에 따른 순비용(지출한 현금에서 매각 시 남는 자산 가치를 뺀 금액)이 임대 시 지출하는 현금 비용보다 낮아지는 첫 번째 달입니다. 이는 수치에 기반한 사실일 뿐, 권장 사항이 아닙니다.',
      chart: {
        title: '임대 비용과 소유 비용 비교',
        note: '두 선은 누적 현금 흐름을 나타냅니다. 임대는 지불한 임대료이며, 소유는 주택에 지출한 금액에서 형성된 자산 가치를 차감하고 해당 시점의 매각 비용을 반영한 순액입니다.',
        xAxis: 'years',
        series: [
          { key: 'rent', label: '지불한 임대료' },
          { key: 'ownership', label: '소유 순비용' },
        ],
      },
      method: [
        '계산기는 매달 두 가지 장부를 나란히 비교합니다. 임대 장부에는 임대료와 세입자 보험료가 합산됩니다. 소유 장부에는 표준 상환 공식에 따른 모기지 상환금, 재산세, 보험료, 주택관리비(HOA), 유지보수 충당금이 포함되며, 첫 달에는 계약금과 마감 비용이 추가됩니다. 모기지 상환은 대출이 완납되면 종료되지만, 다른 운영 비용은 주택을 소유하는 동안 계속 발생합니다.',
        "두 번째 장부와 함께 주택 가치의 변화(입력한 연간 비율에 따라 매달 증가 또는 감소)와 대출 잔액을 추적합니다. 두 금액의 차이가 귀하의 자산 가치입니다:",
        '소유 순비용은 귀하가 지불한 현금에서 형성된 자산 가치를 빼고, 해당 시점에 매각할 경우 발생하는 매각 비용을 더한 금액입니다. 교차점은 이 수치가 같은 기간 동안 지불했을 임대료보다 낮아지는 첫 번째 달입니다. 매각 비용은 매각 시점에 발생하므로 월별 상환금에는 포함되지 않으며, 매각이 이루어지는 자산 가치 항목에 반영됩니다.',
      ],
      formula: 'equity = 주택 가치 − 남은 대출 원금',
      limits: [
        '어떤 선택이 더 나은지는 알려드리지 않습니다. 귀하가 제공한 수치를 바탕으로 두 경로를 비교하여 교차점만을 제시할 뿐입니다.',
        '매각에 따른 세금 처리, 모기지 이자 공제, 또는 시간에 따른 부동산 가치 하락은 모델에 포함되지 않습니다.',
        '특정 대출의 가격을 책정하지 않습니다. 입력하신 모기지 금리가 사용되는 금리이며, 이 페이지는 실시간 견적이나 대출 기관 정보를 제공하지 않습니다.',
        '주택 가격을 예측하지 않습니다. 입력하신 연간 가치 변동률이 전체 기간 동안 매달 적용되며, 음수를 입력하면 양방향으로 적용됩니다.',
        '임대 주택에서 이사하는 비용은 모델링하지 않습니다. 보증금, 중개 수수료, 이사 비용은 임대 측면의 비교에서 제외됩니다.',
        '특정 카운티나 도시의 세율을 사용하지 않습니다. 이 페이지에서 채울 수 있는 재산세율은 주 평균이며, 재산세는 지역별로 설정되므로 관할 구역마다 세율이 다른 경우가 많습니다.',
      ],
      faq: [
        {
          q: '전환점은 어떤 의미인가요?',
          a: '이는 주택 소유의 순비용(지불한 현금에서 형성된 자산을 빼고 해당 시점의 매도 비용을 더한 금액)이 같은 기간 동안 지불했을 임대료보다 낮아지는 첫 번째 달입니다. 그 시점 이전에는 현금 측면에서 임대가 더 저렴합니다. 그 이후에는 자산을 고려했을 때 소유가 더 저렴합니다.',
        },
        {
          q: '계산에 유지 보수 비용이 포함되는 이유는 무엇인가요?',
          a: '주택 담보 대출 유무와 관계없이 주택을 유지 보수하는 데는 비용이 들며, 이 비용은 어떠한 결산 명세서에도 나타나지 않습니다. 이 계산기는 매년 구입 가격의 일정 비율을 유지 보수 비용으로 적용하며, 해당 비율은 귀하가 직접 설정하는 입력값입니다.',
        },
        {
          q: '계산에서 주택 가치는 어떻게 처리되나요?',
          a: '주택 가치는 귀하가 입력한 연간 비율에 따라 매달 증가하거나 감소하며, 남은 대출 잔액과 비교하여 자기 자본 수치를 산출합니다. 음수 비율은 하락장을, 0% 비율은 가격 변동이 없는 상태를 모델링합니다.',
        },
        {
          q: '매도 비용이 포함되어 있나요?',
          a: '네. 매도 비용은 매각 시점의 주택 가격에 부과되므로 월 납입금에는 포함되지 않습니다. 이 비용은 매각 후 귀하에게 남는 자기 자본을 줄이므로, 주택 소유의 순비용 및 손익분기점에 포함됩니다. 해당 수치는 기간 종료 시점에 별도로 보고됩니다.',
        },
        {
          q: '대출을 모두 상환한 후의 주택 담보 대출 납입금은 어떻게 되나요?',
          a: '납입이 종료됩니다. 대출 원금과 이자는 대출 상환과 함께 끝나지만, 재산세, 보험료, 주택 관리비(HOA) 및 유지 보수 비용은 주택을 소유하는 동안 계속 발생합니다. 비교 기간이 대출 만기 이후까지 이어질 경우, 만기 이후의 월별 비용에는 운영 비용만 포함됩니다.',
        },
        {
          q: '총 임대료와 주택 소유 순비용의 차이는 무엇인가요?',
          a: '총 임대료는 매달 지불하는 임대료에 개월 수를 곱한 값입니다. 주택 소유의 순비용은 모기지, 세금, 보험료, 주택관리비(HOA) 및 유지보수 비용에 초기 지출액을 더하고, 축적된 자산 가치를 뺀 뒤 매각 비용을 더한 금액입니다. 두 번째 수치가 음수라면 지불한 금액보다 더 많은 자산을 형성했음을 의미합니다.',
        },
        {
          q: '주택 매각에 따른 세금 영향이 포함되어 있나요?',
          a: '아니요. 매각으로 인한 차익과 이에 적용되는 공제 항목은 이 도구의 범위를 벗어납니다. 이 비교는 세금 비교가 아닌 현금 및 자산 가치 비교입니다.',
        },
        {
          q: '재산세율은 어디에서 가져오나요?',
          a: '사용자가 입력하는 값입니다. 네트워크를 통해 요청이 발생한 주를 파악할 수 있는 경우, 2024년 미국 지역사회 조사(American Community Survey)를 바탕으로 2026년 조세 재단(Tax Foundation)이 발표한 해당 주의 평균 실효 재산세율을 필드에 자동으로 채웁니다. 재산세는 지방 정부가 결정하므로 특정 카운티나 도시의 세율은 보통 주 평균과 다르며, 해당 필드는 언제든 수정할 수 있습니다.',
        },
      ],
      sources: [
        {
          label: 'CFPB — 주거 비용, 임대 및 소유',
          url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/',
        },
        {
          label: 'HUD — 주택 비용, 재산세 및 보험 안내',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — 소비자 물가 지수 (가치 상승 참고용 인플레이션)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'FRED — 장기 가격 변동을 위해 사용된 주택 가격 지수 시리즈',
          url: 'https://fred.stlouisfed.org/series/HPINUS',
        },
        {
          label: 'Tax Foundation — 주 및 카운티별 재산세, 2026',
          url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
        },
      ],
      relatedGuides: [
        { slug: 'rent-vs-buy-calculator-explained', title: '임대와 매매 계산기 설명' },
        { slug: 'rent-vs-buy-common-mistakes', title: '임대와 매매 비교 시 흔히 하는 실수' },
        { slug: 'estimating-property-tax-and-home-insurance', title: '재산세 및 주택 보험 추정' },
        { slug: 'down-payment-and-closing-costs-explained', title: '계약금 및 마감 비용 설명' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: '주택 담보 대출의 월 상환액과 총비용 비교' },
      ],
      script: {
        notWithinHorizon: '범위 기간 내 해당 없음',
        month: '{n}개월',
        propertyTaxDetected: '{state}로 채워짐: 해당 주의 평균 실효 재산세율입니다.',
      },
    },

    'compound-interest': {
      name: '복리 계산기',
      title: '월 납입금을 포함한 복리 계산기',
      description:
        "정기적인 납입으로 잔액을 예측하고, 복리 계산 빈도를 선택한 뒤 인플레이션을 반영한 현재 가치 기준의 결과를 확인하세요. 계산 공식이 제공됩니다.",
      short: '잔액, 납입금, 발생 이자 및 인플레이션 조정 가치.',
      category: '투자',
      methodNote:
        '예측은 한 기간씩 순차적으로 계산되므로, 연간 표는 최종 수치를 산출하는 것과 동일한 산술 방식을 따릅니다.',
      fields: {
        startingBalance: '시작 잔액',
        today: '오늘',
        monthlyContribution: '월 납입금',
        addedEachMonth: '매월 추가',
        interestRate: '이자율',
        annualNominal: '연간, 명목',
        time: '기간',
        years: '년',
        compounding: '복리',
        contributionTiming: '납입 시점',
        inflation: '인플레이션',
        annualForRealValue: '연간, 실질 가치 수치 기준',
        seeBalance: '연도별 잔액 보기',
      },
      frequencies: {
        monthly: '월간',
        quarterly: '분기별',
        twiceAYear: '연 2회',
        annually: '연간',
        everyTwoMonths: '격월',
        everyFourMonths: '4개월마다',
      },
      timing: {
        endOfMonth: '월말',
        startOfMonth: '월초',
      },
      table: {
        year: '연도',
        balance: '잔액',
        contributed: '납입액',
        interest: '이자',
        inTodaysDollars: "현재 가치 기준",
      },
      result: {
        headlineLabel: '기간 말 잔액',
        totalContributions: '총 납입액',
        interestEarned: '발생 이자',
        inTodaysDollars: "현재 가치 기준",
        effectiveAnnualRate: '실효 연이율',
        realAnnualRate: '실질 연이율',
        horizon: '기간',
        note: '잔액은 입력하신 금액 기준입니다. 물가 상승률을 반영한 수치는 이를 시작 연도의 구매력으로 환산한 것입니다.',
      },
      resultNote:
        '입력하신 이율은 전체 기간 동안 그대로 적용됩니다. 이 페이지는 시장 금리를 조회하지 않습니다.',
      chart: {
        title: '잔액 구성 요소',
        note: '선은 잔액을 나타냅니다. 선 아래의 영역은 납입 원금이 아닌 이자로 발생한 부분을 나타냅니다.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: '잔액' },
          { key: 'contributed', label: '납입액' },
        ],
      },
      method: [
        '이 예측은 복리 기간을 한 번에 하나씩 진행합니다. 각 기간에 잔액은 해당 기간의 이율로 이자를 얻으며, 설정에 따라 기간 말 또는 기간 초에 해당 기간의 납입액이 추가됩니다. 하나의 닫힌 수식을 사용하는 대신 기간을 순차적으로 계산하여 연도별 표가 생성되며, 최종 잔액은 어느 쪽으로 계산하든 동일합니다.',
        '닫힌 형식으로 나타낸 동일한 결과는 다음과 같습니다:',
        '여기서 P는 시작 원금, r은 연간 이자율을 1년 동안의 복리 계산 횟수로 나눈 값, n은 계산 횟수, PMT는 각 계산 기간에 납입하는 금액입니다. 기간 시작 시점에 납입한 금액은 그 전체 기간에 대한 이자를 발생시키므로, 이 경우 납입액 항에 (1 + r)을 곱합니다.',
        '실질 수치는 두 가지 조정을 통해 산출됩니다. 실효 연이율은 (1 + r)을 연간 복리 횟수만큼 거듭제곱한 값으로, 이는 7 %의 명목 이율이 월 복리로 1년 적용되었을 때 실제로 변하는 이율입니다. 실질 이율은 이 실효 이율을 인플레이션 계수로 나눈 값이며, 현재 가치로 환산한 잔액은 명목 잔액을 동일 기간 동안의 인플레이션으로 복리 계산하여 나눈 값입니다.',
      ],
      formula: 'FV = P(1 + r)ⁿ + PMT · ((1 + r)ⁿ − 1) / r',
      limits: [
        '이 계산기는 수익을 예측하지 않습니다. 입력하신 이율은 전체 기간 동안 입력된 그대로 사용되며, 과거 평균, 전망치 또는 시장 데이터는 이 페이지에 반영되지 않습니다.',
        "세금, 수수료 또는 계좌 비용은 모델링하지 않습니다. 실제 계좌 잔액은 금융기관이 부과하는 비용에 따라 달라집니다.",
        '시장 변동성은 모델링하지 않습니다. 실제 시장이 하락하는 해에는 실제 잔액도 감소하며, 고정 이율로는 이를 반영할 수 없습니다.',
        '이 계산기는 투자 방법이나 저축 여부를 알려주지 않습니다. 귀하가 제공한 가정하에 수치를 예측할 뿐입니다.',
      ],
      faq: [
        {
          q: '복리 빈도를 1, 2, 3, 4, 6 또는 12로만 설정할 수 있는 이유는 무엇인가요?',
          a: '여기서는 납입이 매월 이루어지며, 계산기는 복리 기간과 납입 기간을 동일하게 유지하기 때문입니다. 12를 나누어 떨어지게 하는 빈도를 사용해야 산술적으로 근사치가 아닌 정확한 계산이 가능합니다. 실제로는 이 6가지 빈도가 매월 입금에 대한 일일 복리부터 연 복리까지를 모두 포괄합니다.',
        },
        {
          q: '명목 이율과 실효 연이율의 차이는 무엇인가요?',
          a: '명목 이율은 계좌에 표시된 숫자(예: 7 %)입니다. 실효 이율은 1년 동안 복리가 적용된 후 잔액이 실제로 얻는 수익률로, 7 %를 월 복리로 계산하면 7.229 %가 됩니다. 긴 기간 동안에는 이 차이가 중요하기 때문에 페이지에 두 수치를 모두 표시합니다.',
        },
        {
          q: '실질 가치는 무엇을 의미하나요?',
          a: '이는 시작 연도의 구매력으로 환산한 최종 잔액입니다. 이 계산은 명목 잔액을 같은 기간 동안 복리로 계산된 인플레이션율로 나누며, 이를 통해 잔액 중 얼마가 실질적인 성장분이고 얼마가 동일한 금액의 가치 변화분인지 보여줍니다.',
        },
        {
          q: '납입 시기가 결과에 영향을 미치나요?',
          a: '네, 이 페이지에서 두 경우를 모두 확인할 수 있습니다. 각 기간의 시작 시점에 납입한 금액은 해당 기간 전체에 대해 이자가 붙으므로, 기간 말에 납입한 동일한 금액보다 더 많은 금액이 됩니다. 납입 시 차이는 작지만 수십 년에 걸쳐 복리로 불어납니다.',
        },
        {
          q: '이자율이 0%일 때는 어떻게 되나요?',
          a: '잔액은 이자 없이 납입 원금만으로 증가합니다. 계산기는 0으로 나누는 오류 대신 이 경우를 명시적으로 처리하므로, 수치는 정확히 납입한 총액과 같습니다.',
        },
        {
          q: '정기적인 납입이 필수인가요?',
          a: '아니요. 월 납입액을 0으로 설정하면 계산은 시작 잔액에 대한 단순 복리 계산으로 전환되며, 이는 이미 투자된 일시금에 적합한 모델입니다.',
        },
      ],
      sources: [
        {
          label: 'SEC — Investor.gov: 복리와 수수료의 비용',
          url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
        },
        {
          label: 'BLS — 소비자 물가 지수 (인플레이션 조정 수치용)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: '연방준비제도(Federal Reserve) — 정기 예금 및 저축 금리 데이터',
          url: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — 복리와 전통적 IRA의 성장',
          url: 'https://www.irs.gov/retirement-plans/traditional-iras',
        },
      ],
      relatedGuides: [
        { slug: 'compound-interest-calculator-explained', title: '복리 계산기 설명' },
        { slug: 'compound-vs-simple-interest', title: '복리와 단리 비교' },
        { slug: 'how-compounding-frequency-changes-results', title: '복리 빈도가 결과에 미치는 영향' },
        { slug: 'inflation-and-real-returns-explained', title: '인플레이션 및 실질 수익률 설명' },
        { slug: 'understanding-apr', title: 'APR(연간 이자율) 이해하기' },
      ],
      script: {
        yearsOne: '1년',
        yearsOther: '{n}년',
      },
    },
    'net-pay': {
      name: '실수령액 계산기',
      title: '2026년도 세금 기준 실수령액 계산기',
      description:
        '연방 소득세, 사회보장세, 메디케어 및 주세를 공제한 후의 급여 실수령액을 모든 공제 항목과 함께 급여 기간별로 계산합니다.',
      short: '연방세, 급여세, 주세를 공제한 후의 급여입니다.',
      category: '지급액',
      methodNote:
        '이 수치는 2026년 과세 연도 기준입니다. 연방 소득세 구간 및 표준 공제액은 Rev. Proc. 2025-32를, 급여세 한도는 사회보장국(Social Security Administration)의 자료를 따랐습니다. 이 페이지의 내용은 급여 관리 업체의 견적이 아닙니다.',
      fields: {
        grossPay: '총 급여',
        payPeriod: '급여 지급 주기',
        filingStatus: '신고 상태',
        stateRate: '주 소득세율',
        stateRateHint: '해당 과세 구간의 세율',
        retirementContribution: '401(k) 또는 403(b) 기여금',
        retirementHint: '연간 — 급여세 부과 대상',
        healthContribution: 'HSA 또는 FSA 기여금',
        healthHint: '연간 — 급여세 비과세 대상',
        perYear: '연간',
        debtName: '부채',
        balance: '잔액',
        rate: '금리',
        minimum: '최소 상환액',
      },
      terms: {
        payPeriods: {
          year: '연간',
          month: '월간',
          week: '주간',
          day: '일간',
          hour: '시간당',
        },
        filingStatuses: {
          single: '독신',
          married: '부부 공동 신고',
          head: '세대주',
        },
      },
      result: {
        headlineLabel: '실수령액',
        annualGross: '연간 총 급여',
        federalTax: '연방 소득세',
        socialSecurity: 'Social Security',
        medicare: 'Medicare',
        additionalMedicare: '추가 메디케어 세금',
        stateTax: '주 소득세',
        totalTax: '총 세금',
        netPerMonth: '월 실수령액',
        effectiveRate: '실효 세율',
        note:
          '실수령액은 총 급여에서 위 공제액을 뺀 금액을 연간 급여 횟수로 나눈 값입니다.',
        negativeNote:
          '공제액이 총 급여만큼 크더라도 급여세는 여전히 부과되므로 실수령액이 0 미만이 됩니다. 기여금에 대한 연간 한도는 여기서 확인하지 않습니다.',
      },
      resultNote:
        '급여 시스템은 W-4의 원천징수 선택 사항과 연중 이미 원천징수된 금액을 사용하므로, 실제 급여 명세서상의 수치는 매달 조금씩 달라집니다.',
      chart: {
        title: '총 급여의 사용처',
        note: '연간 총액을 나타내는 막대 하나를 실수령액 부분과 공제액 부분으로 나눈 것입니다.',
        xAxis: 'none',
        series: [
          { key: 'net', label: '실수령액' },
          { key: 'federal', label: '연방 소득세' },
          { key: 'socialSecurity', label: 'Social Security' },
          { key: 'medicare', label: 'Medicare' },
          { key: 'state', label: '주 소득세' },
        ],
      },
      formula:
        'take-home = 총급여 − 세전 공제 − 연방 Income Tax − Social Security − Medicare − State Income Tax',
      method: [
        '계산은 총 급여에서 시작하여 급여 시스템이 적용하는 순서대로 공제 항목을 역산합니다. 401(k) 또는 건강 계좌에 대한 기여금은 과세 전 급여에서 공제되므로 세전 공제액이 가장 먼저 차감됩니다. 남은 금액이 과세 대상 급여입니다.',
        '두 공제 항목은 다르게 처리됩니다. 401(k) 또는 403(b) 기여금은 소득에서 제외되지만 사회보장세 및 메디케어 산정 시에는 여전히 급여에 포함되므로, 연방 소득세는 낮추지만 급여세에는 영향을 주지 않습니다. 급여에서 공제되는 HSA 또는 FSA 기여금은 소득 및 사회보장세 산정 급여에서 모두 제외되므로 두 세금 모두를 낮춥니다.',
        '연방 소득세는 해당 과세 대상 급여를 기준으로 계산됩니다. 신고 상태에 따른 표준 공제액을 차감한 후, 그 결과에 2026년 세율 구간표를 적용합니다. 각 구간은 고정 세액에 해당 구간 하한액을 초과하는 소득의 일정 비율을 더하는 방식으로, 이는 IRS가 표를 게시하는 방식과 같습니다.',
        '다음으로 급여세가 계산됩니다. 401(k) 기여금은 이 목적의 급여에 포함된 상태로 유지되므로, HSA 또는 FSA 기여금을 제외한 급여를 기준으로 산출됩니다. 사회보장세는 2026년 과세 대상 상한액인 $184,500까지 급여의 6.2%입니다. 메디케어는 상한선 없이 전체 급여의 1.45%이며, 추가 메디케어세는 독신 신고자의 경우 $200,000, 부부 공동 신고자의 경우 $250,000를 초과하는 소득 부분에 대해 0.9%가 부과됩니다.',
        '주 소득세는 귀하가 입력한 세율을 과세 대상 소득에 적용하여 계산합니다. 이는 추정치입니다. 대부분의 주는 구간별로 과세하므로, 전체 소득에 하나의 세율을 적용하면 실제 납부액보다 높게 계산될 수 있습니다. 최종 금액은 남은 금액을 연간 급여 지급 횟수로 나눈 값입니다.',
      ],
      limits: [
        '이 계산은 세액 공제를 반영하지 않습니다. 자녀 세액 공제, 근로 소득 세액 공제 및 교육비 세액 공제는 최종 금액을 변경하지만 계산에 포함되지 않습니다.',
        '이 계산은 자본 이득, 자영업 소득 또는 사회보장세 과세 기준액을 초과하는 소득에 대한 처리를 반영하지 않습니다. 해당 소득에는 메디케어는 계속 적용되지만 사회보장세는 적용되지 않습니다.',
        '이 계산은 지방세를 반영하지 않습니다. 시 및 카운티 소득세는 주 세율과 별개입니다.',
        '급여 기간 산정은 12개월, 52주, 260 근무일 또는 주당 40시간씩 52주 근무 기준 2,080시간이라는 관례를 따릅니다. 다른 일정으로 급여를 받는 경우 연간 금액을 직접 입력할 수 있습니다.',
        'HSA 및 FSA 기여금은 급여에서 공제되는 급여 삭감으로 처리되며, 이로 인해 사회보장세 및 메디케어세가 면제됩니다. 은행 계좌에서 직접 이체되는 HSA 기여금은 사회보장세 부과 대상인 임금으로 간주되므로 이 계산에는 포함되지 않습니다.',
        '2026년 연간 한도를 초과하는 401(k) 기여금은 일부 다시 급여세 부과 대상이 되며, 이 계산기는 전체 기여금에 대해 급여세를 부과합니다.',
        '이 계산기는 기여금의 연간 한도를 확인하지 않습니다. 급여 전액을 401(k)나 HSA에 기여할 경우 급여세가 여전히 부과되므로 실수령액이 0 미만이 될 수 있습니다.',
      ],
      faq: [
        {
          q: '왜 제 실수령액이 총급여에서 소득세를 뺀 금액보다 낮은가요?',
          a: '소득세가 계산되기 전에 사회보장세와 메디케어세가 임금에서 먼저 공제되기 때문입니다. 이는 급여명세서상의 소득세와는 별개로 근로 자체에 부과되는 급여세입니다.',
        },
        {
          q: '401(k) 기여금을 내면 사회보장세와 메디케어세가 줄어드나요?',
          a: '아니요. 401(k) 기여금은 연방 소득세 산정 전 임금에서 공제되지만, 급여세 산정 시에는 여전히 임금으로 간주되어 사회보장세와 메디케어세가 부과됩니다. 급여에서 공제되는 HSA 또는 FSA 기여금은 이와 달리 해당 세금의 과세 표준에서도 제외됩니다. 이것이 두 항목을 별도로 입력하는 이유입니다.',
        },
        {
          q: '이 계산기는 제 실제 과세 표준 구간을 사용하나요?',
          a: '2026년 과세 표준표와 신고 상태에 따른 표준 공제액을 사용하므로, 다른 소득이 없는 근로자의 급여 시스템 계산 결과와 유사합니다. 세액 공제, 기타 공제 또는 다른 소득에 대해서는 고려하지 않습니다.',
        },
        {
          q: '실효 세율과 한계 세율의 차이는 무엇인가요?',
          a: '한계 세율은 과세 대상 소득의 다음 1달러에 적용되는 세율로, 소득이 도달하는 가장 높은 과세 구간을 의미합니다. 실효 세율은 총 세금을 전체 소득으로 나눈 값이며, 높은 세율 구간은 해당 구간을 초과하는 소득 부분에만 적용되기 때문에 한계 세율보다 낮습니다.',
        },
        {
          q: '어떤 주 세율을 사용해야 하나요?',
          a: '귀하의 주에서 귀하의 소득 구간에 적용되는 세율을 사용하십시오. 대부분의 주는 구간별로 과세하므로 실효 세율이 최고 세율보다 낮습니다. 단일 세율을 적용하는 주나 소득세가 없는 주에서는 하나의 숫자가 정확하게 적용됩니다.',
        },
        {
          q: '왜 사회보장세에는 상한선이 있고 메디케어세에는 없나요?',
          a: '사회보장세에는 매년 정해지는 과세 상한액이 있으며, 2026년 기준 $184,500를 초과하는 소득에는 사회보장세가 부과되지 않습니다. 메디케어세에는 상한액이 없으므로 모든 급여액에 적용됩니다.',
        },
        {
          q: '이 계산기를 사용하여 세금을 계산할 수 있나요?',
          a: '아니요. 이 계산기는 급여에서 원천징수되는 세금을 계산합니다. 세금 신고는 다른 계산 방식이 적용됩니다. 여기에는 기타 소득, 공제, 세액 공제 및 이미 납부한 세금이 포함되며, 급여 기간마다 계산하는 것이 아니라 1년에 한 번 신고합니다.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, 2026년 세율 연도 물가 조정',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: '사회보장국 — 2026년 임금 기준액 및 물가 연동 조정(COLA)',
          url: 'https://www.ssa.gov/cola/',
        },
        {
          label: '사회보장국 — 간행물 15, 고용주 세금 가이드',
          url: 'https://www.ssa.gov/pubs/EN-05-10035.pdf',
        },
        {
          label: '국세청(IRS) — 세금 주제 401, 임금 및 급여',
          url: 'https://www.irs.gov/taxtopics/tc401',
        },
        {
          label: '사회보보험청 — POMS RS 01402.038, 세액 혜택 건강보험',
          url: 'https://secure.ssa.gov/poms.nsf/lnx/0301402038',
        },
        {
          label: '국세청(IRS) — 세금 주제 511, 원천징수',
          url: 'https://www.irs.gov/taxtopics/tc511',
        },
      ],
      relatedGuides: [
        {
          slug: 'net-pay-calculator-explained',
          title: '실수령액 계산 방법',
        },
      ],
    },

    'income-tax': {
      name: '연방 소득세 계산기',
      title: '2026년 귀속 연방 소득세 계산기',
      description:
        '연간 소득에 대한 2026년 연방 소득세를 계산합니다. 주 소득세는 해당 주의 세율 구간, 신고 상태, 공제액을 기준으로 산출되며, 실효 세율과 한계 세율을 나란히 보여줍니다.',
      short: '연간 소득에 대한 연방 및 주 소득세와 두 세율을 모두 표시합니다.',
      category: '지급액',
      methodNote:
        '연방 소득세 구간과 표준 공제액은 2025년 11월 3일에 발표된 Rev. Proc. 2025-32의 2026년 수치입니다. 주 소득세는 2026년 4월 28일 Tax Foundation 표를 기준으로 선택하신 주의 2026년 소득세 구간, 표준 공제액, 인적 공제 및 세액 공제를 적용하여 산출됩니다. 세대주용 표, 연방 소득세 공제 및 주 세액 공제는 각 주에서 발행한 양식을 따릅니다. 급여에서 공제되는 급여세는 이 계산에 포함되지 않으며, 실수령액 계산기에서 확인하실 수 있습니다.',
      script: {
        stateDetected: '채워진 {state}: 귀하의 요청이 발생한 주입니다.',
        childrenTotal: '부양 자녀 총수: {count}',
      },
      fields: {
        grossIncome: '연간 총소득',
        filingStatus: '신고 상태',
        itemisedDeduction: '항목별 공제',
        standardDeduction: '표준 공제',
        useStandard: '표준 공제 사용',
        state: '주',
        stateHint: '주 소득세',
        stateNone: '주 없음',
        children: '부양 자녀',
        childrenHint: '과세 연도 말 기준 연령',
        childBand: '{range}세 연령의 자녀',
        stateTaxOverride: '본인의 주 소득세',
        stateTaxOverrideHint: '모델을 사용하려면 비워 두세요',
        preTax: '세전 공제액',
        preTaxHint: '연간 401(k), HSA, FSA',
        perYear: '연간',
      },
      terms: {
        filingStatuses: {
          single: '독신',
          married: '부부 공동 신고',
          head: '세대주',
        },
      },
      result: {
        headlineLabel: '연방 소득세',
        taxableIncome: '과세 대상 소득',
        deductionApplied: '적용된 공제',
        standardDeduction: '표준 공제',
        itemisedDeduction: '항목별 공제',
        federalTax: '연방 소득세',
        stateTaxableIncome: '주 과세 대상 소득',
        stateCredits: '주 세액 공제',
        stateChildCredit: '주 자녀 세액 공제',
        federalTaxDeducted: '원천징수된 연방세',
        stateTax: '주 소득세',
        totalTax: '총 세금',
        effectiveRate: '실효 세율',
        marginalRate: '한계 세율',
        afterTax: '세후 소득',
        note:
          '적용된 공제는 신고 상태에 따른 표준 공제와 왼쪽에 입력한 항목별 공제 중 더 큰 금액입니다. 주 세금은 선택한 주를 기준으로 계산됩니다.',
      },
      resultNote:
        '이 수치는 세금 부채이며, 급여에서 원천징수되는 금액이 아닙니다. 연방 수치에는 연방 세액 공제나 연도 중에 이미 납부한 금액이 포함되지 않으며, 주 수치에는 모델이 적용하는 주 세액 공제가 포함됩니다.',
      chart: {
        title: '남은 소득',
        note: '1년 치를 나타내는 막대 하나가 귀하가 보유하는 부분과 세금으로 나가는 부분으로 나뉩니다.',
        xAxis: 'none',
        series: [
          { key: 'afterTax', label: '세후 소득' },
          { key: 'federal', label: '연방 소득세' },
          { key: 'state', label: '주 소득세' },
        ],
      },
      formula:
        '과세 Income = 총소득 − 세전 공제액 − 공제 세액; 세금 = 과세 Income에 세율 구간표 적용; 주세 = 조정 총소득에서 주 표준공제액과 면제 세액을 차감한 금액에 주 세율 구간표를 적용한 세액에서, 주가 연방 소득세를 공제해 주는 경우 해당 납부 세액을 차감하고 주 세액 공제를 차감한 금액',
      method: [
        '계산은 연간 총소득에서 시작하여 세전 공제액을 차감합니다. 401(k) 기여금이나 건강 계좌 기여금은 소득으로 과세되지 않기 때문입니다.',
        '다음으로 공제액이 적용됩니다. 귀하가 항목별 공제를 입력하지 않는 한 신고 상태에 따른 표준 공제액이 사용되며, 둘 중 더 큰 금액이 적용됩니다. 2026년 표준 공제액은 독신 신고자 $16,100, 부부 공동 신고 $32,200, 세대주 $24,150입니다.',
        '남은 금액이 과세 대상 소득이며, 여기에 2026년 세율표를 적용하여 세금을 산출합니다. 각 세율 구간은 IRS가 발표하는 방식에 따라 고정 세액에 해당 구간 하한선을 초과하는 소득의 일정 비율을 더한 금액입니다.',
        '두 세율은 서로 다른 질문에 답합니다. 한계 세율은 다음 1달러의 과세 대상 소득에 부과되는 세율로, 소득이 도달하는 가장 높은 구간입니다. 실효 세율은 총 세금을 전체 소득으로 나눈 값이며, 높은 세율 구간은 해당 구간을 초과하는 소득 부분에만 적용되므로 실효 세율은 더 낮습니다.',
        '주 소득세는 별도로 계산됩니다. 주 정부는 조정 총소득에서 시작하여, 자체 표준 공제 및 인적 공제 항목을 제외하고, 구간별로 세율을 적용한 뒤, 지급하는 세액 공제를 차감합니다. 공제나 표준 공제를 세액 공제 형태로 제공하는 주에서는 이를 세금에서 직접 차감하며, 해당 항목들이 세액 공제로 계산됩니다.',
        '귀 신고자격 표가 사용됩니다. 자체 세대주 표를 공개하는 주는 해당 주의 서식에서 가져온 표를 여기에 제공하며, 자체 표를 공개하지 않는 주는 단독 신고자 표에서 계산합니다.',
        '앨라배마, 미주리, 오리건 등 3개 주는 납세자가 납부한 연방 소득세를 공제할 수 있도록 허용합니다. 해당 주에서는 주 소득세 구간을 적용하기 전에 각 주가 설정한 한도와 비율에 따라 소득에서 이 금액을 공제합니다.',
        '주 세액 공제는 자녀의 연령에 따라 계산됩니다. 뉴욕주는 4세 미만 자녀에게 1,000달러, 4세 이상 16세 이하 자녀에게 500달러를 지급하며, 미네소타주는 18세 미만 자녀에게 1,800달러를 지급합니다. 일부 주에서는 특정 연령을 초과한 자녀에 대해 아무런 혜택을 제공하지 않습니다.',
      ],
      limits: [
        '연방 세액 공제는 모델에 포함되지 않습니다. 연방 자녀 세액 공제, 연방 근로소득 세액 공제, 교육 세액 공제는 세금을 줄여주지만 본 계산에는 포함되지 않습니다.',
        '자본 이득과 일반 소득의 구분을 모델링하지 않으므로, 투자 소득이 있는 연도의 세금은 일반 소득 세율로 계산됩니다.',
        '고령자 공제나 왼쪽에 입력된 표준 공제 및 항목별 공제 외의 다른 공제는 모델링하지 않습니다.',
        '자영업자의 순이익에 부과되며 별도의 기준과 세율을 가진 자영업세는 모델링하지 않습니다.',
        '많은 주에서 항목별 공제 내에 허용하는 주 및 지방 소득세 공제는 모델링하지 않습니다.',
        '자본 이득 세율, 일부 주에서 고소득자에게 부과하는 추가세, 시 및 카운티 정부의 세금은 모델링하지 않습니다.',
        '2026년 세율이 예비 수치로 발표된 버몬트주의 세대주 표는 사용하지 않으므로, 버몬트주 세대주의 세금은 단독 신고자 표를 기준으로 계산됩니다.',
        '모든 주 세액 공제를 포함하지는 않습니다. 주 근로소득 세액 공제는 연방 공제의 일정 비율로 설정된 주와 자체적으로 계산하는 3개 주에 대해 적용되며, 자녀 세액 공제는 자녀 연령에 따라 결정되는 주에 대해 적용됩니다. 다른 주의 세액 공제는 포함되지 않습니다.',
      ],
      faq: [
        {
          q: '어떤 공제를 사용해야 하나요?',
          a: '항목별 공제 합계가 더 크지 않은 이상 표준 공제를 사용하십시오. 계산기는 신고 상태에 따른 표준 공제액과 항목별 공제액을 나란히 보여주므로 한눈에 비교할 수 있습니다.',
        },
        {
          q: '실효 세율과 한계 세율의 차이는 무엇인가요?',
          a: '한계 세율은 다음 1달러의 과세 소득에 적용되는 세율입니다. 실효 세율은 총 세금을 전체 소득으로 나눈 값이며, 첫 번째 구간을 초과하는 소득에 대해서만 더 높은 세율이 적용되기 때문에 한계 세율보다 낮습니다.',
        },
        {
          q: '특정 소득 수준에서 세금이 급격히 오르는 이유는 무엇인가요?',
          a: '그것은 과세 구간의 경계이기 때문입니다. 그 경계를 넘어서는 1달러부터는 다음 세율이 적용되므로, 소득보다 세금이 더 빠르게 증가합니다. 한계 세율은 해당 소득이 어느 구간에 속하는지를 알려줍니다.',
        },
        {
          q: '여기에 사회보장세와 메디케어세가 포함되나요?',
          a: '아니요. 이는 급여에 부과되는 급여세로 별도의 상한선이 있으며, `take-home pay` 계산기에서 계산됩니다.',
        },
        {
          q: '주 소득세 수치는 무엇인가요?',
          a: '해당 주에서 자체적으로 부과하는 세금으로, 해당 주의 2026년 과세 구간, 표준 공제, 인적 공제 및 세액 공제를 기준으로 산출됩니다. 주는 목록에서 선택할 수 있으며, 네트워크를 통해 위치 확인이 가능한 경우 페이지가 자동으로 해당 주의 정보를 채워 넣습니다. 주를 변경하면 전체 수치도 함께 변경됩니다.',
        },
        {
          q: '제 주 소득세를 직접 입력할 수 있나요?',
          a: '네. 주 항목 아래의 필드에 수치를 입력하면 계산된 값 대신 해당 수치가 적용됩니다. 기본적으로 비어 있으며, 비어 있는 동안에는 페이지에서 계산한 값이 표시됩니다.',
        },
        {
          q: '페이지에서 자녀의 나이를 묻는 이유는 무엇인가요?',
          a: '주별 자녀 세액 공제는 자녀의 나이에 따라 달라지기 때문입니다. 뉴욕주는 4세 미만 자녀에게 1,000달러, 4세에서 16세 자녀에게 500달러를 지급하고, 미네소타주는 18세 미만 자녀에게 1,800달러를 지급하며, 일부 주에서는 특정 연령이 지난 자녀에게는 아무것도 지급하지 않습니다. 구간은 각 주가 정한 연령 기준이며, 해당 구간의 자녀 수는 근로소득 세액 공제 계산에도 포함됩니다.',
        },
        {
          q: '이 금액이 제가 납부해야 할 세금인가요?',
          a: '이는 세액 공제 및 연중 이미 납부한 세금을 제외한 세액입니다. 세금 신고 시에는 세액 공제 항목을 더하고, 급여를 통해 원천징수되지 않은 기타 소득을 합산한 뒤, 이미 납부한 세금을 차감하게 됩니다.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, 2026년 세율 연도 물가 조정',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'IRS — 세금 주제 505, 원천징수 및 추정 세금 납부',
          url: 'https://www.irs.gov/taxtopics/tc505',
        },
        {
          label: 'IRS — 세금 주제 611, 소득세',
          url: 'https://www.irs.gov/taxtopics/tc611',
        },
        {
          label: 'Tax Foundation — 주 개인소득세 세율과 세율구간, 2026',
          url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
        },
        {
          label: 'Tax Foundation — Facts & Figures 2026, 2026년 4월 28일 기준 주 개인소득세 세율',
          url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
        },
      ],
      relatedGuides: [
        {
          slug: 'income-tax-calculator-explained',
          title: '연방 소득세 계산 방법',
        },
      ],
    },

    'debt-payoff': {
      name: '부채 상환 계산기',
      title: '부채 상환 계산기: 아발란스와 눈덩이',
      description:
        '여러 부채를 한꺼번에 상환하는 방법을 비교해 보세요: 최소 금액만 납부하는 경우, 눈사태 방식, 눈덩이 방식을 비교하여 부채를 완전히 갚기까지 걸리는 기간과 절약되는 이자를 확인합니다.',
      short: '여러 부채를 한꺼번에 상환하고 상환 순서를 비교하세요.',
      category: '부채',
      methodNote:
        '이 모델은 월별 시뮬레이션입니다. 월초 잔액에 이자가 발생하며, 유지 중인 모든 부채에 대해 최소 상환액이 각각 적용되고, 나머지 금액은 사용자가 선택한 부채 상환에 사용됩니다.',
      fields: {
        debtName: '부채',
        balance: '잔액',
        rate: '이자율',
        minimum: '최소 상환액',
        addDebt: '부채 추가',
        removeDebt: '이 부채 삭제',
        extraPayment: '추가 월 상환액',
        extraPaymentHint: '모든 최소 상환액 외에 추가로',
      },
      terms: {
        strategies: {
          minimum: '최소 금액만 납부',
          avalanche: '아발란치',
          snowball: '스노우볼',
        },
        orderHints: {
          avalanche: '이자율이 높은 순서',
          snowball: '잔액이 적은 순서',
        },
      },
      result: {
        headlineLabel: '절약된 이자',
        interestSaved: '최소 납부액 대비 절감된 이자',
        monthsToFree: '빚을 모두 갚기까지 걸리는 개월 수',
        totalInterest: '총 이자',
        totalPaid: '총 납부액',
        minimumOnly: '최소 금액만 납부',
        avalanche: '아발란치',
        snowball: '스노우볼',
        minimumsNeverCover: '상환 불가',
        minimumsNeverCoverNote:
          '이 부채 중 최소 하나는 월 납부액보다 발생하는 이자가 더 많아 잔액이 줄어들지 않고 오히려 늘어납니다. 부채를 모두 상환하지 못하는 시뮬레이션은 완료 일정이 없으므로 개월 수와 이자가 표시되지 않습니다. 해당 수치는 부채가 아닌 시뮬레이션 종료 시점을 나타내기 때문입니다.',
        note:
          '애벌랜치 방식은 이자율이 가장 높은 부채를 먼저 상환하여 이자 비용을 최소화합니다. 스노우볼 방식은 잔액이 가장 적은 부채를 먼저 상환하여 해당 부채를 더 빨리 정리합니다. 두 방식의 차이는 상환 순서에 따른 비용 차이입니다.',
      },
      resultNote:
        '세 가지 방식 모두 동일한 부채와 동일한 추가 납부액을 사용합니다. 유일한 차이점은 추가 납부액이 투입되는 순서입니다.',
      chart: {
        title: '각 방식에 따른 잔액',
        note: '부채를 모두 상환하지 못하는 방식은 제외되었습니다. 잔액이 줄어들지 않고 늘어나기 때문에 해당 선의 모양은 상환 일정이 아닌 시뮬레이션 종료 시점을 나타내게 됩니다. 추가 납부액에 대한 선은 0에 도달합니다.',
        xAxis: 'years',
        series: [
          { key: 'avalanche', label: '아발란치' },
          { key: 'snowball', label: '스노우볼' },
          { key: 'minimumOnly', label: '최소 금액만 납부' },
        ],
      },
      formula:
        '월 이자 = 월 초 잔액 × 연이율 ÷ 12; 미상환 채무마다 별도의 최소 상환액이 적용되며, 먼저 이자, 그다음 원금을 상환함; 남은 금액은 순서에 따라 지정된 채무에 사용함',
      method: [
        '이 계산은 월 단위 시뮬레이션입니다. 매달 초 잔액에 이자가 부과되어 잔액에 합산됩니다. 해당 월에 사용 가능한 금액은 모든 최소 납부액과 왼쪽에 입력한 추가 납부액의 합계입니다. 잔액이 남아 있는 모든 부채는 각자의 최소 납부액을 지불하며, 이 금액으로 이자를 먼저 상환하고 원금을 나중에 상환합니다.',
        '상환이 완료된 부채는 더 이상 최소 납부액이 발생하지 않으며, 해당 금액은 다음 부채를 상환하는 데 합산됩니다. 이것이 상환 순서에 따른 차이의 원리입니다. 동일한 월 납부액을 다른 부채에 사용함으로써 서로 다른 잔액을 더 빨리 상환하게 됩니다.',
        '애벌랜치 순서는 추가 금액을 이자율이 가장 높은 부채에 먼저 할당합니다. 가장 비싼 이자를 먼저 제거하므로 전체 이자 비용이 가장 적게 듭니다.',
        '스노우볼 순서는 추가 금액을 잔액이 가장 적은 부채에 먼저 할당합니다. 전체 이자 비용은 더 많이 들지만 하나의 계좌를 더 빨리 정리할 수 있다는 점에서 다른 결과를 가져옵니다. 이 계산기는 두 가지 방식을 모두 보여주고 각각의 경우 절약되는 이자를 계산하므로, 동일한 수치를 기준으로 두 방식을 비교할 수 있습니다.',
      ],
      limits: [
        '변동 금리는 모델링하지 않습니다. 변동 금리가 적용되는 신용카드는 지수 변동에 따라 이자가 달라지지만, 이 일정표는 입력된 금리가 유지된다고 가정합니다.',
        '수수료는 모델링하지 않습니다. 연체료, 잔액 이체 수수료, 연회비는 합계에 포함되지 않습니다.',
        '이자는 월 단위로 부과됩니다. 일 단위로 복리가 적용되는 신용카드는 1년 동안 이자가 조금 더 발생하므로, 실제 카드 잔액은 이 계산 결과보다 약간 더 높을 수 있습니다.',
        '이자 비용에 대한 세금 처리는 모델링하지 않습니다. 일부 부채의 이자는 공제 대상이 될 수 있고 다른 부채는 그렇지 않을 수 있습니다.',
        '최소 납부액의 변경은 모델링하지 않습니다. 대출 기관은 경제적 어려움에 따라 최소 납부액을 낮추거나 잔액 감소에 따라 이를 인상하기도 합니다.',
      ],
      faq: [
        {
          q: '아발란치와 스노우볼의 차이는 무엇인가요?',
          a: '순서의 차이뿐입니다. 어밸런스 방식은 추가 자금을 이자율이 가장 높은 부채에 먼저 상환하고, 스노우볼 방식은 잔액이 가장 적은 부채에 먼저 상환합니다. 부채 총액, 최소 상환액, 추가 상환액은 두 방식 모두 동일합니다.',
        },
        {
          q: '어떤 방식이 돈을 더 절약할 수 있나요?',
          a: '이자 측면에서는 어밸런스 방식입니다. 추가 자금을 가장 이자 비용이 높은 부채에 먼저 투입하므로 부채 상환 기간 동안 발생하는 총 이자가 줄어듭니다. 계산기는 각 방식에 따라 절약되는 이자 차이를 보여줍니다.',
        },
        {
          q: '비용이 더 많이 드는데도 스노우볼 방식이 존재하는 이유는 무엇인가요?',
          a: '잔액이 가장 적은 부채를 먼저 청산하여 부채 하나를 더 빨리 없앨 수 있기 때문입니다. 이는 이자 비용과는 다른 결과이며, 계산기는 두 방식을 동일한 수치로 비교할 수 있도록 모두 보여줍니다.',
        },
        {
          q: '이자는 어떻게 계산되나요?',
          a: '매월 초 잔액을 기준으로 연이율을 12로 나눈 값을 적용하여 잔액에 더합니다. 상환액은 먼저 이자에 충당되고 나머지는 원금 상환에 사용됩니다.',
        },
        {
          q: '청산된 부채의 최소 상환액은 어떻게 되나요?',
          a: '다음 부채 상환에 추가되므로 부채에 투입되는 월 상환액은 줄어들지 않습니다. 이것이 개별 상환 일정의 합보다 전체 상환 기간이 단축되는 이유입니다.',
        },
        {
          q: '신용카드의 일일 복리 계산이 반영되나요?',
          a: '아니요. 이 모델은 한 달에 한 번 이자를 부과합니다. 매일 복리로 이자가 붙는 카드는 1년 동안 조금 더 많은 이자가 발생하므로, 실제 카드 잔액은 여기에서 계산된 수치보다 보통 약간 더 높습니다.',
        },
      ],
      sources: [
        {
          label: 'CFPB — CFPB에 문의하기, 소비자 질문과 답변',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — 신용카드 도구 및 소비자 가이드',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: '여러 부채를 상환하는 방법',
        },
      ],
    },

    'debt-snowball': {
      name: '스노우볼 부채 상환 계산기',
      title: '스노우볼 상환 계산기: 잔액이 적은 부채부터',
      description:
        '스노우볼 방식으로 여러 부채를 갚는 계산기입니다. 여유 자금이 잔액이 적은 부채부터 들어가며, 부채를 모두 갚는 개월 수와 이 순서의 이자가 표시됩니다.',
      short: '잔액이 적은 부채부터 갚고, 빚을 모두 갚기까지의 개월 수를 봅니다.',
      category: '부채',
      methodNote:
        '모델은 사이트가 모든 상환 순서에 쓰는 월 단위 시뮬레이션입니다. 스노우볼은 그중 하나의 순서이며, 부채 상환 계산기는 같은 부채를 두 순서로 각각 계산합니다.',
      fields: {
        debtName: '부채',
        balance: '잔액',
        rate: '이자율',
        minimum: '최소 상환액',
        addDebt: '부채 추가',
        removeDebt: '이 부채 삭제',
        extraPayment: '추가 월 상환액',
        extraPaymentHint: '모든 최소 상환액 외에 추가로',
      },
      result: {
        headlineLabel: '최소 금액만 납부할 때보다 절약되는 이자',
        monthsToFree: '빚을 모두 갚기까지 걸리는 개월 수',
        totalInterest: '총 이자',
        totalPaid: '총 납부액',
        minimumOnly: '최소 금액만 납부',
        minimumsNeverCover: '상환 불가',
        minimumsNeverCoverNote:
          '이 부채 중 최소 하나는 월 납부액보다 발생하는 이자가 더 많아 잔액이 줄어들지 않고 오히려 늘어납니다. 부채를 모두 상환하지 못하는 시뮬레이션은 완료 일정이 없으므로 개월 수와 이자가 표시되지 않습니다. 해당 수치는 부채가 아닌 시뮬레이션 종료 시점을 나타내기 때문입니다.',
        note: '입력하신 부채와 추가 상환액으로 계산한 스노우볼 순서입니다.',
      },
      resultNote:
        '두 선은 같은 부채와 같은 추가 상환액을 사용합니다. 달라지는 것은 추가 자금이 어디로 가는지뿐입니다.',
      chart: {
        title: '스노우볼 순서에 따른 잔액',
        note: '부채를 모두 상환하지 못하는 방식은 제외되었습니다. 잔액이 줄어들지 않고 늘어나기 때문입니다. 추가 납부액에 대한 선은 0에 도달합니다.',
        xAxis: 'years',
        series: [
          { key: 'order', label: '스노우볼' },
          { key: 'minimumOnly', label: '최소 금액만 납부' },
        ],
      },
      formula:
        '월 이자 = 월초 잔액 × 연 이자율 ÷ 12; 상환 중인 각 부채가 자기 최소 상환액을 먼저 가져가고; 남은 금액은 잔액이 적은 부채로 가고, 상환되면 다음 부채로 넘어간다',
      method: [
        '계산은 월 단위 시뮬레이션입니다. 매달 초에 잔액에 이자가 부과되어 잔액에 더해집니다. 그 달에 쓸 수 있는 돈은 모든 최소 상환액의 합계에 왼쪽에 입력한 추가 상환액을 더한 금액입니다.',
        '스노우볼에서는 추가 자금이 잔액이 적은 부채로 갑니다. 상환액은 먼저 그 달의 이자를 덮고, 남는 금액으로 잔액을 줄입니다. 부채가 상환되면 그 부채의 최소 상환액이 다음으로 잔액이 적은 부채로 가는 돈에 합류하므로, 매달 부채로 나가는 금액은 줄지 않습니다.',
        '아발란치 순서와의 차이는 이것이 전부입니다. 같은 월 합계를 다른 부채에 향하게 할 뿐입니다. 잔액이 적은 부채는 더 빨리 0이 되고, 같은 숫자에서 계획 전체의 이자는 아발란치보다 많습니다.',
      ],
      limits: [
        '변동 금리는 모델링하지 않습니다. 변동 금리가 적용되는 신용카드는 지수 변동에 따라 이자가 달라지지만, 이 일정표는 입력된 금리가 유지된다고 가정합니다.',
        '수수료는 모델링하지 않습니다. 연체료, 잔액 이체 수수료, 연회비는 합계에 포함되지 않습니다.',
        '이자는 월 단위로 부과됩니다. 일 단위로 복리가 적용되는 신용카드는 1년 동안 이자가 조금 더 발생하므로, 실제 카드 잔액은 이 계산 결과보다 약간 더 높을 수 있습니다.',
        '최소 상환액의 변동은 모델링하지 않습니다. 대출 기관은 어려움을 겪는 차주에게 이를 낮추기도 하고, 잔액이 줄면서 올리기도 합니다.',
      ],
      faq: [
        {
          q: '스노우볼 순서란 무엇인가요?',
          a: '각 부채가 자기 최소 상환액을 가져가고, 추가 자금은 잔액이 적은 부채로 가서 상환될 때까지 향합니다. 이후 그 부채의 최소 상환액이 다음으로 잔액이 적은 부채로 가는 돈에 합류합니다.',
        },
        {
          q: '스노우볼이 부채를 더 빨리 갚는 이유는 무엇인가요?',
          a: '추가 자금이 가장 적은 금액으로 없어지는 잔액으로 향하기 때문입니다. 가장 작은 부채는 첫 몇 달 안에 0이 되고, 그 부채로 가던 상환액이 다음 부채를 위해 비워집니다.',
        },
        {
          q: '스노우볼은 아발란치보다 이자가 얼마나 더 드나요?',
          a: '같은 부채와 같은 추가 상환액에서 총 이자가 더 많습니다. 추가 자금이 비싼 부채가 아니라 잔액이 적은 부채를 먼저 멈추기 때문에, 그 사이에도 비싼 이자가 계속 붙습니다. 부채 상환 계산기가 두 계산의 차이를 달러로 표시합니다.',
        },
        {
          q: '여기서 이자는 어떻게 계산하나요?',
          a: '매달 초 잔액에 연 이자율을 12로 나눈 값을 적용해 계산하고, 그 이자를 잔액에 더합니다. 상환액은 먼저 그 이자를 덮고 그다음 원금을 줄입니다.',
        },
      ],
      sources: [
        {
          label: 'CFPB — CFPB에 문의하기, 소비자 질문과 답변',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — 신용카드 도구 및 소비자 가이드',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: '여러 부채를 상환하는 방법',
        },
      ],
    },

    'debt-avalanche': {
      name: '아발란치 부채 상환 계산기',
      title: '아발란치 상환 계산기: 이자율이 높은 부채부터',
      description:
        '아발란치 방식으로 여러 부채를 갚는 계산기입니다. 여유 자금이 이자율이 높은 부채부터 들어가며, 부채를 모두 갚는 개월 수와 이 순서가 아끼는 이자가 표시됩니다.',
      short: '이자율이 높은 부채부터 갚고, 이 순서가 아끼는 이자를 봅니다.',
      category: '부채',
      methodNote:
        '모델은 사이트가 모든 상환 순서에 쓰는 월 단위 시뮬레이션입니다. 아발란치는 그중 하나의 순서이며, 부채 상환 계산기는 같은 부채를 두 순서로 각각 계산합니다.',
      fields: {
        debtName: '부채',
        balance: '잔액',
        rate: '이자율',
        minimum: '최소 상환액',
        addDebt: '부채 추가',
        removeDebt: '이 부채 삭제',
        extraPayment: '추가 월 상환액',
        extraPaymentHint: '모든 최소 상환액 외에 추가로',
      },
      result: {
        headlineLabel: '최소 금액만 납부할 때보다 절약되는 이자',
        monthsToFree: '빚을 모두 갚기까지 걸리는 개월 수',
        totalInterest: '총 이자',
        totalPaid: '총 납부액',
        minimumOnly: '최소 금액만 납부',
        minimumsNeverCover: '상환 불가',
        minimumsNeverCoverNote:
          '이 부채 중 최소 하나는 월 납부액보다 발생하는 이자가 더 많아 잔액이 줄어들지 않고 오히려 늘어납니다. 부채를 모두 상환하지 못하는 시뮬레이션은 완료 일정이 없으므로 개월 수와 이자가 표시되지 않습니다. 해당 수치는 부채가 아닌 시뮬레이션 종료 시점을 나타내기 때문입니다.',
        note: '입력하신 부채와 추가 상환액으로 계산한 아발란치 순서입니다.',
      },
      resultNote:
        '두 선은 같은 부채와 같은 추가 상환액을 사용합니다. 달라지는 것은 추가 자금이 어디로 가는지뿐입니다.',
      chart: {
        title: '아발란치 순서에 따른 잔액',
        note: '부채를 모두 상환하지 못하는 방식은 제외되었습니다. 잔액이 줄어들지 않고 늘어나기 때문입니다. 추가 납부액에 대한 선은 0에 도달합니다.',
        xAxis: 'years',
        series: [
          { key: 'order', label: '아발란치' },
          { key: 'minimumOnly', label: '최소 금액만 납부' },
        ],
      },
      formula:
        '월 이자 = 월초 잔액 × 연 이자율 ÷ 12; 상환 중인 각 부채가 자기 최소 상환액을 먼저 가져가고; 남은 금액은 이자율이 높은 부채로 가고, 상환되면 다음 부채로 넘어간다',
      method: [
        '계산은 월 단위 시뮬레이션입니다. 매달 초에 잔액에 이자가 부과되어 잔액에 더해집니다. 그 달에 쓸 수 있는 돈은 모든 최소 상환액의 합계에 왼쪽에 입력한 추가 상환액을 더한 금액입니다.',
        '아발란치에서는 추가 자금이 이자율이 높은 부채로 갑니다. 상환액은 먼저 그 달의 이자를 덮고, 남는 금액으로 잔액을 줄입니다. 부채가 상환되면 그 부채의 최소 상환액이 다음으로 이자율이 높은 부채로 가는 돈에 합류하므로, 매달 부채로 나가는 금액은 줄지 않습니다.',
        '이 순서는 가장 비싼 이자를 먼저 멈추도록 정해져 있어서, 같은 부채와 같은 추가 상환액이라면 두 순서 가운데 이자가 적게 붙습니다. 스노우볼처럼 잔액을 일찍 0으로 만들지는 못하며, 계산기는 두 경우 모두 개월 수를 보여줍니다.',
      ],
      limits: [
        '변동 금리는 모델링하지 않습니다. 변동 금리가 적용되는 신용카드는 지수 변동에 따라 이자가 달라지지만, 이 일정표는 입력된 금리가 유지된다고 가정합니다.',
        '수수료는 모델링하지 않습니다. 연체료, 잔액 이체 수수료, 연회비는 합계에 포함되지 않습니다.',
        '이자는 월 단위로 부과됩니다. 일 단위로 복리가 적용되는 신용카드는 1년 동안 이자가 조금 더 발생하므로, 실제 카드 잔액은 이 계산 결과보다 약간 더 높을 수 있습니다.',
        '최소 상환액의 변동은 모델링하지 않습니다. 대출 기관은 어려움을 겪는 차주에게 이를 낮추기도 하고, 잔액이 줄면서 올리기도 합니다.',
      ],
      faq: [
        {
          q: '아발란치 순서란 무엇인가요?',
          a: '각 부채가 자기 최소 상환액을 가져가고, 추가 자금은 이자율이 높은 부채로 가서 상환될 때까지 향합니다. 이후 그 부채의 최소 상환액이 다음으로 이자율이 높은 부채로 가는 돈에 합류합니다.',
        },
        {
          q: '아발란치가 이자를 덜 내는 이유는 무엇인가요?',
          a: '추가 자금이 매달 가장 비싸게 부과되는 잔액에 떨어지기 때문입니다. 그 잔액에서 원금 1달러를 줄일 때마다 계획 안에서 이자율이 높은 부분이 멈추므로, 부채 기간 동안 이자가 덜 쌓입니다.',
        },
        {
          q: '아발란치는 최소 금액만 낼 때보다 얼마를 아끼나요?',
          a: '계산기는 아발란치 계산과 같은 부채를 최소 금액만으로 갚는 경우의 차이를 보여줍니다. 입력하신 숫자에 대한 달러 금액이며, 최소 상환액으로 부채가 전혀 갚히지 않으면 이 칸은 비어 있습니다.',
        },
        {
          q: '여기서 이자는 어떻게 계산하나요?',
          a: '매달 초 잔액에 연 이자율을 12로 나눈 값을 적용해 계산하고, 그 이자를 잔액에 더합니다. 상환액은 먼저 그 이자를 덮고 그다음 원금을 줄입니다.',
        },
      ],
      sources: [
        {
          label: 'CFPB — CFPB에 문의하기, 소비자 질문과 답변',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — 신용카드 도구 및 소비자 가이드',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: '여러 부채를 상환하는 방법',
        },
      ],
    },

    'amortization-calculator': {
      name: '상환 일정표 계산기',
      title: '상환 일정표 계산기: 연도별 대출 상환표',
      description:
        '고정 금리 대출의 상환 일정표를 계산합니다. 월 납입금, 총 이자, 그리고 해마다의 원금과 이자, 남은 잔액을 보여줍니다.',
      short: '한 건의 대출에 대한 월 납입금, 총 이자, 연도별 상환표.',
      category: '홈',
      methodNote:
        '납입금, 일정표, 추가 원금의 효과는 아래에서 설명합니다. 이 페이지는 대출 자체만 다룹니다. 재산세, 주택 보험, HOA 비용은 포함되지 않습니다.',
      fields: {
        loanAmount: '대출 금액',
        interestRate: '이자율',
        annualFixed: '연간, 고정',
        loanTerm: '대출 기간',
        extraPrincipal: '추가 원금',
        perMonth: '매월',
        firstPayment: '첫 납입금',
        month: '월',
      },
      terms: {
        years: (n: number) => `${n}년`,
      },
      table: {
        heading: '연도별 상환 일정표',
        year: '연도',
        principal: '원금',
        interest: '이자',
        balance: '잔액',
      },
      result: {
        headlineLabel: '월 납입금(원금과 이자)',
        totalInterest: '총 이자',
        totalPaid: '총 납부액',
        paidOff: '상환 완료',
        note: '입력하신 숫자를 사용한 납입금, 이자, 잔액입니다.',
      },
      resultNote:
        '항목을 바꾸면 입력하는 즉시 일정표가 다시 만들어집니다. 계산은 이 페이지에서 실행되며 어디로도 전송되지 않습니다.',
      chart: {
        title: '연도별 잔액과 이자',
        note: '잔액은 대출을 갚아 나가면서 줄어들고, 해마다 발생하는 이자도 함께 줄어듭니다.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: '잔액' },
          { key: 'interest', label: '지불 이자' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        '월 납입금은 표준 상환 공식에서 나오며, 대출 기관이 쓰는 공식과 같습니다:',
        'P는 대출 금액, r은 연 이자율을 12로 나눈 값, n은 개월 단위 기간입니다. 이 하나의 숫자에서 일정표가 매달 만들어집니다. 이자는 그 달 초에 남아 있는 잔액에 부과되고, 납입금에서 이자를 뺀 나머지가 잔액을 줄입니다.',
        '표는 월을 연도로 묶습니다. 각 행은 1년치 납입입니다. 얼마가 잔액으로 갔는지, 얼마가 이자로 부과됐는지, 그리고 그 해 말에 남은 잔액입니다.',
        '매달 추가 원금은 원금으로 들어가므로 다음 달 이자가 부과되는 잔액을 줄입니다. 예정된 납입금은 그대로이고, 대출은 더 일찍 끝나며 총 이자는 줄어듭니다.',
      ],
      limits: [
        '고정 금리만 모델링합니다. 변동 금리 대출이나 신용 한도는 지수에 따라 이자가 달라지지만, 이 일정표는 입력한 금리가 유지된다고 가정합니다.',
        '대출만 다룹니다. 재산세, 주택 보험, HOA 비용은 대출 옆의 비용이며 이 수치에 들어 있지 않습니다.',
        '수수료는 포함되지 않습니다. 취급 수수료, 포인트, 거래 종결 비용, 연체료는 합계에 없습니다.',
        '매달 빠짐없이 제때 납입하고, 대출이 끝나기 전까지 금리가 변하지 않는다고 가정합니다.',
      ],
      faq: [
        {
          q: '상환 일정표란 무엇인가요?',
          a: '대출을 납입 한 번씩 풀어 쓴 것입니다. 각 납입금 중 얼마가 이자이고 얼마가 잔액을 줄이며, 그 후에 얼마가 남는지를 보여줍니다. 이 페이지의 표는 같은 일정표를 연도별로 묶은 것입니다.',
        },
        {
          q: '월 납입금은 어떻게 계산되나요?',
          a: '표준 상환 공식 M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)을 씁니다. P는 대출 금액, r은 월 이자율, n은 납입 횟수입니다. 납입금은 일정하고, 이자와 원금 사이의 배분만 바뀝니다.',
        },
        {
          q: '초기 납입금에서 이자 비중이 큰 이유는 무엇인가요?',
          a: '이자는 그 달 초에 남아 있는 잔액에 부과되는데, 첫해에는 그 잔액이 대출 금액 전체에 가깝습니다. 그래서 이자가 납입금의 대부분을 차지하고 원금 몫은 작으며, 기간이 지나면서 둘이 뒤바뀝니다.',
        },
        {
          q: '$320,000을 연 6.5%로 30년간 빌리면 월 납입금은 얼마인가요?',
          a: '월 $2,022.62이고, 대출 기간 전체의 이자는 $408,140.64입니다. 빌린 $320,000에 더해 모두 $728,140.64를 갚게 됩니다.',
        },
        {
          q: '마지막 납입금은 왜 다른가요?',
          a: '센트 단위로 반올림한 월 납입금은 기간 끝에 몇 센트를 남기므로, 마지막 납입금을 조정해 대출이 정확히 0으로 끝나게 합니다. 대출 기관도 같은 방식으로 마지막 납입금을 조정합니다.',
        },
        {
          q: '추가 납입은 기간을 줄이나요, 납입금을 줄이나요?',
          a: '기간을 줄입니다. 추가 금액은 원금으로 들어가 다음 달 이자가 부과되는 잔액이 작아지고, 예정된 납입금은 그대로입니다. 대출은 더 일찍 끝나고 총 이자는 줄어듭니다.',
        },
      ],
      sources: [
        {
          label: 'CFPB — 주택담보대출 상환액 계산 방법',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
      ],
      relatedGuides: [
        {
          slug: 'how-to-read-an-amortization-schedule',
          title: '상환 일정표 읽는 방법',
        },
        {
          slug: 'how-mortgage-amortization-works',
          title: '주금 상환 방식의 작동 원리',
        },
      ],
    },

  },
};
