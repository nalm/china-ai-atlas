import { ConglomerateGroup } from '../types/atlas';

export const CONGLOMERATE_GROUPS: ConglomerateGroup[] = [
  {
    id: 'grp_alibaba',
    companyId: 'alibaba',
    nameKo: '알리바바 · 앤트 그룹 생태계',
    nameEn: 'Alibaba & Ant Group Ecosystem',
    nameZh: '阿里巴巴 · 蚂蚁生态',
    tagline: '오픈소스 LLM(Qwen) + 클라우드 + 자체 AI 칩(T-Head) + 최다 AI 투자망',
    hqCity: '항저우',
    tickerOrVal: 'BABA / 9988.HK (~$240B+)',
    architectureSummaryBeginner: '알리바바는 클라우드 위에 세계 1위 오픈소스 모델 Qwen을 올리고, 자체 AI 칩(핑터우거)까지 만들며 중국 AI 스타트업 전반에 투자하는 거대한 AI 제국입니다.',
    architectureSummaryExpert: '2026년 CEO 우융밍 직속 "Alibaba Token Hub"로 클라우드·통이연구소를 수직 통합하고 핑터우거(T-Head) 홍콩 분사 상장을 추진 중이며, 관계사 앤트그룹은 1조 파라미터 Ling/Ring 모델을 병행 전개합니다.',
    branches: [
      {
        category: '핵심 AI 연구소 & 파운데이션 모델',
        units: [
          { nameKo: 'Alibaba Token Hub / 통이연구소', nameEn: 'Tongyi Lab (Qwen)', role: 'Qwen3.8 / Qwen4-Max (2.4T MoE), Qwen-Coder, CosyVoice', status: 'CEO 직할 통합 (2026.03)', linkedCompanyId: 'alibaba' },
          { nameKo: '다모 아카데미', nameEn: 'DAMO Academy', role: '기초 AI, 의사결정 지능, 임바디드 AI, 양자컴퓨팅', status: '원천 연구소' },
          { nameKo: '앤트 그룹 InclusionAI / Bailing', nameEn: 'Ant Group AI', role: 'Ling-2.5-1T, Ring 추론모델, Ming 멀티모달, 금융 AI', status: '관계사', linkedCompanyId: 'ant_group' },
        ],
      },
      {
        category: '반도체 & 클라우드 인프라',
        units: [
          { nameKo: '핑터우거 반도체 (T-Head)', nameEn: 'T-Head Semiconductor', role: 'Zhenwu M890/V900 AI 칩, Yitian ARM CPU, Xuantie RISC-V', status: '2026.11 HKEX 심사 통과', linkedCompanyId: 'thead' },
          { nameKo: '알리바바 클라우드', nameEn: 'Alibaba Cloud', role: '중국 1위 클라우드 · MaaS · Bailian 플랫폼', status: '핵심 캐시카우' },
        ],
      },
      {
        category: '플랫폼 & 공간/물류 AI 계열사',
        units: [
          { nameKo: '딩톡 (DingTalk)', nameEn: 'DingTalk', role: '중국 최대 기업 협업 툴 · 워크플레이스 AI 에이전트' },
          { nameKo: '가오더 지도 (AutoNavi)', nameEn: 'Amap / AutoNavi', role: '공간 지능 · 내비게이션 · 자율주행 지도 AI' },
          { nameKo: '차이냐오 (Cainiao)', nameEn: 'Cainiao Network', role: '스마트 물류 · 자율 배송차량 및 창고 자동화' },
        ],
      },
      {
        category: '주요 전략 피투자사 (교차 투자)',
        units: [
          { nameKo: 'AI 6소룡 전원 투자', nameEn: 'Moonshot·Zhipu·MiniMax·Baichuan·01.AI', role: '중국 프론티어 LLM 스타트업 5곳 동시 주주', linkedCompanyId: 'moonshot' },
          { nameKo: '영상 AI 3강 투자', nameEn: 'Vidu · PixVerse · Kling', role: '성수테크·에이스피어 리드 + 커링 공동투자', linkedCompanyId: 'aisphere' },
          { nameKo: '피지컬 AI 포트폴리오', nameEn: 'Unitree · X-Square · XPeng Robotics', role: '유니트리·X-Square(리드)·림엑스·로봇에라·샤오펑IRON', linkedCompanyId: 'x_square' },
        ],
      },
    ],
  },
  {
    id: 'grp_tencent',
    companyId: 'tencent',
    nameKo: '텐센트 그룹 & AI 투자 제국',
    nameEn: 'Tencent Holdings Ecosystem',
    nameZh: '腾讯生态',
    tagline: '14억 위챗 유통망 + 자체 훈위안/Robotics X + 딥시크·엔플레임·휴머노이드 투자',
    hqCity: '선전',
    tickerOrVal: '0700.HK (~$520B+)',
    architectureSummaryBeginner: '국민 앱 위챗과 게임을 무기로 자체 AI와 외부 최고 AI(딥시크)를 자유자재로 결합하며, 반도체(엔플레임)와 로봇까지 막대한 자본을 배치했습니다.',
    architectureSummaryExpert: '전 OpenAI 야오순위 수석 AI 과학자 영입으로 내부 AGI 연구를 쇄신하고, 위챗 내 미니프로그램 호출형 AI 에이전트를 배포하는 한편 JD·메이투안 매각 자금을 AI 칩·LLM·휴머노이드로 재배치했습니다.',
    branches: [
      {
        category: '내부 AI 모델 & 연구소',
        units: [
          { nameKo: '훈위안 (Hunyuan) 모델팀', nameEn: 'Tencent Hunyuan', role: '범용/멀티모달 LLM · 3D 생성 (야오순위 수석과학자 합류)', status: '핵심 엔진', linkedCompanyId: 'tencent' },
          { nameKo: 'Tencent AI Lab & Robotics X', nameEn: 'Robotics X Lab', role: '장정유 소장 총괄 · 임바디드 플랫폼 Tairos · 로봇손', status: '원천 연구' },
          { nameKo: '위챗 AI & 위안바오(Yuanbao)', nameEn: 'WeChat AI / Yuanbao', role: '14억 MAU 위챗 내 DeepSeek 통합 및 미니프로그램 에이전트', status: '최강 유통망' },
        ],
      },
      {
        category: '핵심 AI 칩 & 인프라 계열 투자',
        units: [
          { nameKo: '엔플레임 (최대주주 17~20%)', nameEn: 'Enflame Technology', role: '텐센트 클라우드 핵심 AI 가속기 파트너', status: '2026.09 과창판 상장', linkedCompanyId: 'enflame' },
          { nameKo: '무어스레드 · 호라이즌 · 블랙세서미', nameEn: 'GPU & Auto SoC Stakes', role: '국내 GPU 및 자율주행 칩 다중 베팅', linkedCompanyId: 'moore_threads' },
        ],
      },
      {
        category: '외부 LLM · 에이전트 · 로봇 핵심 지분',
        units: [
          { nameKo: '딥시크 & AI 6소룡 + 마누스', nameEn: 'DeepSeek·Zhipu·MiniMax·Manus', role: '2026 딥시크 라운드 + 마누스 Meta 지분 되사기 백기사', linkedCompanyId: 'deepseek' },
          { nameKo: '휴머노이드 4대장 동시 투자', nameEn: 'Unitree·AgiBot·UBTECH·Galbot', role: '로봇 하드웨어 + 게임엔진 시뮬레이션·클라우드 공급', linkedCompanyId: 'agibot' },
        ],
      },
    ],
  },
  {
    id: 'grp_huawei',
    companyId: 'huawei',
    nameKo: '화웨이 풀스택 기술 자립 제국',
    nameEn: 'Huawei Full-Stack Ecosystem',
    nameZh: '华为全栈生态',
    tagline: 'Ascend AI 칩 · CloudMatrix · Pangu LLM · HarmonyOS NEXT · Yinwang 자율주행',
    hqCity: '선전',
    tickerOrVal: '비상장 종업원지주 (매출 $110B+)',
    architectureSummaryBeginner: '반도체 설계부터 클라우드, AI 모델, 스마트폰 OS, 자동차 자율주행까지 미국 기술 없이 혼자서 모든 층위를 완성한 중국 유일의 수직 통합 거인입니다.',
    architectureSummaryExpert: '하이실리콘(Ascend 910C/950·CloudMatrix 384)을 중심으로 중국 AI 컴퓨팅 표준을 장악하고, 차량 사업부 인왕(Yinwang)을 완성차 공동 출자 티어1으로 분사, 허블 투자로 반도체·임바디드 공급망을 방어합니다.',
    branches: [
      {
        category: '반도체 & 슈퍼클러스터',
        units: [
          { nameKo: '하이실리콘 (HiSilicon)', nameEn: 'Ascend / Kirin / Kunpeng', role: 'Ascend 910C/920/950(자체 HBM), CloudMatrix 384, Atlas 950', status: '100% 자회사', linkedCompanyId: 'hisilicon' },
          { nameKo: 'CANN & MindSpore', nameEn: 'Domestic CUDA Alternative', role: '엔비디아 CUDA에 대항하는 화웨이 독자 AI SW 스택' },
        ],
      },
      {
        category: '클라우드 · 모델 · OS',
        units: [
          { nameKo: '화웨이 클라우드 & 노아의방주', nameEn: 'Pangu 5.5 Models', role: '산업·기상(Pangu-Weather)·과학 특화 100% 승텅 학습 LLM', linkedCompanyId: 'huawei' },
          { nameKo: '하모니OS NEXT (HarmonyOS)', nameEn: 'Pure-Blood HarmonyOS', role: '안드로이드 완전 결별 · Celia 네이티브 AI OS' },
        ],
      },
      {
        category: '스마트카 합작 & 전략 투자',
        units: [
          { nameKo: '인왕 (Yinwang / HIMA)', nameEn: 'Shenzhen Yinwang', role: 'Qiankun ADS 4.0 자율주행 (세레스·아바타 각 10% 출자)', status: '가치 1,150억 위안', linkedCompanyId: 'huawei_yinwang' },
          { nameKo: '허블 투자 (Hubble)', nameEn: 'Huawei Hubble VC', role: '국산 EDA·소재·패키징 + 미엔비(MiniCPM)·스피릿AI 투자', linkedCompanyId: 'spirit_ai' },
        ],
      },
    ],
  },
  {
    id: 'grp_bytedance',
    companyId: 'bytedance',
    nameKo: '바이트댄스 (Seed · 화산엔진)',
    nameEn: 'ByteDance AI Ecosystem',
    nameZh: '字节跳动生态',
    tagline: '소비자 AI 1위 더우바오 + 딥마인드 출신 Seed Lab + 기업가치 $400B',
    hqCity: '베이징 / 싱가포르',
    tickerOrVal: '비상장 $400B (2026.11)',
    architectureSummaryBeginner: '외부 투자보다 자체 연구개발(Seed Lab)과 틱톡·더우인 유통망에 올인하여 중국 1위 AI 챗봇과 최정상급 영상 생성 AI를 만들어냈습니다.',
    architectureSummaryExpert: '전 구글 딥마인드 VP 우융후이 영입으로 기초 연구 역량을 끌어올리고, 화산엔진(Volcano Engine)을 중국 최대 토큰 소비 클라우드로 키우며 자체 칩·임바디드 AI까지 내재화 중입니다.',
    branches: [
      {
        category: '기초 연구 & 멀티모달 엔진',
        units: [
          { nameKo: 'Seed Lab (기초연구부)', nameEn: 'ByteDance Seed', role: '우융후이 총괄 · Seed-Coder · Seedream(이미지) · Seedance(영상/월드)', linkedCompanyId: 'bytedance' },
          { nameKo: '화산엔진 (Volcano Engine)', nameEn: 'Volcano Engine Cloud', role: '기업용 MaaS · Doubao/Seedance API 초고속 성장' },
        ],
      },
      {
        category: '글로벌 소비자 AI 앱 & 하드웨어',
        units: [
          { nameKo: '더우바오 (Doubao) & Cici', nameEn: 'Doubao / Cici', role: '중국 1위 소비자 AI 챗봇 (수억 명 MAU) 및 해외판 Cici' },
          { nameKo: '지멍 (Jimeng / Dreamina)', nameEn: 'Dreamina Video AI', role: 'Seedance 기반 영상·이미지 크리에이티브 스튜디오' },
          { nameKo: '코즈 (Coze) & 피코 (Pico)', nameEn: 'Coze / Pico XR', role: '노코드 멀티에이전트 빌더 및 XR/공간 컴퓨팅 기기' },
        ],
      },
      {
        category: '생태계 투자 & 출신 스핀아웃',
        units: [
          { nameKo: '무어스레드 · X-Square 투자', nameEn: 'Strategic Stakes', role: '국산 GPU 및 임바디드 AI 전략 투자', linkedCompanyId: 'moore_threads' },
          { nameKo: '바이트댄스 출신 유니콘', nameEn: 'AIsphere · LiblibAI · Booster', role: '왕창후(PixVerse)·천몐(Liblib)·청하오(Booster) 등 배출', linkedCompanyId: 'liblibai' },
        ],
      },
    ],
  },
  {
    id: 'grp_baidu',
    companyId: 'baidu',
    nameKo: '바이두 4대 풀스택 그룹',
    nameEn: 'Baidu Full-Stack AI Group',
    nameZh: '百度生态',
    tagline: 'ERNIE LLM + 아폴로 고 로보택시 + 쿤룬신 AI 칩 + 패들패들',
    hqCity: '베이징',
    tickerOrVal: 'BIDU / 9888.HK (~$22B)',
    architectureSummaryBeginner: '검색 엔진에서 출발해 중국 최초로 딥러닝·자율주행 로보택시·자체 AI 칩을 모두 키웠으며, 수많은 중국 자율주행·칩 창업자를 배출한 "중국 AI 사관학교"입니다.',
    architectureSummaryExpert: '2025년 ERNIE 오픈소스 전환, 아폴로 고 누적 2,000만 탑승 및 해외(두바이·서울·런던) 확장, 쿤룬신 3만 카드 슈퍼클러스터 및 홍콩/과창판 분사 상장으로 재도약을 모색 중입니다.',
    branches: [
      {
        category: '파운데이션 모델 & 클라우드',
        units: [
          { nameKo: 'ERNIE (원신) & Qianfan 클라우드', nameEn: 'ERNIE 4.5 / X1 / 5.0', role: '오픈소스 전환 LLM 및 기업용 AI 클라우드 플랫폼', linkedCompanyId: 'baidu' },
          { nameKo: '패들패들 (PaddlePaddle)', nameEn: 'PaddlePaddle Framework', role: '중국 최대 오픈소스 딥러닝 프레임워크' },
        ],
      },
      {
        category: '피지컬 AI & 반도체 핵심 자회사',
        units: [
          { nameKo: '아폴로 고 (뤄보콰이파오)', nameEn: 'Apollo Go Robotaxi', role: '누적 2,000만+ 탑승 · RT6 흑자 모델 · 글로벌 확장', status: '글로벌 2강 (vs Waymo)' },
          { nameKo: '쿤룬신 (Kunlunxin)', nameEn: 'Kunlunxin AI Chips', role: 'P800 3만장 슈퍼클러스터 가동', status: 'HKEX/STAR 분사 추진', linkedCompanyId: 'kunlunxin' },
          { nameKo: '샤오두 (Xiaodu)', nameEn: 'Xiaodu Smart Devices', role: '대화형 AI 스마트 스피커·홈 IoT 하드웨어' },
        ],
      },
    ],
  },
  {
    id: 'grp_xiaomi',
    companyId: 'xiaomi',
    nameKo: '샤오미 · 킹소프트 · 순웨이 (레이쥔 생태계)',
    nameEn: 'Xiaomi & Kingsoft (Lei Jun) Ecosystem',
    nameZh: '小米 · 金山 · 顺为生态',
    tagline: '인간×차×집(HyperOS) + MiMo LLM + WPS AI + 순웨이캐피탈',
    hqCity: '베이징',
    tickerOrVal: '1810.HK (~$92B) + 킹소프트 (~$24B)',
    architectureSummaryBeginner: '레이쥔 회장을 정점으로 샤오미(폰·EV·로봇), 킹소프트(WPS 오피스 AI·클라우드), 순웨이캐피탈(유니트리·로보락·블랙세서미 투자)이 하나로 얽힌 초대형 하드웨어+SW 연합입니다.',
    architectureSummaryExpert: 'DeepSeek-V2 출신 뤄푸리가 이끄는 MiMo-V2.6 모델과 Xiaomi EV·CyberOne 공장 로봇이 킹소프트 클라우드 GPU 인프라 위에서 유기적으로 결합되어 있습니다.',
    branches: [
      {
        category: '샤오미 핵심 AI & 모빌리티',
        units: [
          { nameKo: '샤오미 AI Lab (MiMo 팀)', nameEn: 'Xiaomi MiMo', role: '뤄푸리 총괄 · MiMo-V2.6 추론/온디바이스 모델', linkedCompanyId: 'xiaomi' },
          { nameKo: '샤오미 EV & CyberOne', nameEn: 'Xiaomi SU7/YU7 & Robotics', role: 'Xiaomi HAD 엔드투엔드 자율주행 & 공장 휴머노이드' },
        ],
      },
      {
        category: '킹소프트 형제 상장사 그룹',
        units: [
          { nameKo: '킹소프트 오피스 (WPS AI)', nameEn: 'Kingsoft Office (688111.SS)', role: '중국 1위 오피스 SW · 멀티에이전트 WPS AI', linkedCompanyId: 'kingsoft' },
          { nameKo: '킹소프트 클라우드 (3896.HK)', nameEn: 'Kingsoft Cloud', role: '샤오미 EV·AI 및 스타트업용 GPU 클라우드 핵심 공급' },
        ],
      },
      {
        category: '순웨이 & 생태계 핵심 투자사',
        units: [
          { nameKo: '유니트리 · 로보락 · 매니코어', nameEn: 'Robotics & Spatial Winners', role: '초기 발굴·인큐베이팅 후 초대형 IPO 결실', linkedCompanyId: 'unitree' },
          { nameKo: '블랙세서미 · 즈푸 · 리브립AI', nameEn: 'Chips & GenAI Stakes', role: '차량 SoC 및 생성형 AI 핵심 포트폴리오', linkedCompanyId: 'black_sesame' },
        ],
      },
    ],
  },
  {
    id: 'grp_deepseek',
    companyId: 'deepseek',
    nameKo: '환팡량화 · 딥시크 진영',
    nameEn: 'High-Flyer Quant & DeepSeek',
    nameZh: '幻方量化 · 深度求索',
    tagline: '퀀트 헤지펀드 GPU 자본 → 글로벌 오픈웨이트 1위 → 유니트리 로봇 결합',
    hqCity: '항저우',
    tickerOrVal: '딥시크 $90B+ (2026.10)',
    architectureSummaryBeginner: '저장대 출신 량원펑이 AI 주식투자 펀드(환팡량화)로 모은 초대형 GPU 클러스터에서 분사시킨 딥시크가 세계 AI 판도를 바꿨습니다.',
    architectureSummaryExpert: '2026년 외부 메가라운드(텐센트·CATL·차이나모바일·메이투안)로 900억 달러+ 가치를 달성함과 동시에, 동향의 항저우 6소룡 유니트리 지분 ~2%를 확보하며 피지컬 AI 파운데이션 모델로 영토를 넓혔습니다.',
    branches: [
      {
        category: '모회사 & AI 연구 핵심',
        units: [
          { nameKo: '환팡량화 (High-Flyer Quant)', nameEn: 'High-Flyer AI Quant', role: '모회사 · Fire-Flyer 2 1만장 A100 클러스터 구축 기반' },
          { nameKo: '딥시크 (DeepSeek)', nameEn: 'DeepSeek AI', role: 'DeepSeek-V3 / R1 / V4 · MIT 오픈웨이트 글로벌 혁명', status: '2027 STAR 상장 목표', linkedCompanyId: 'deepseek' },
        ],
      },
      {
        category: '전략적 동맹 & 확장',
        units: [
          { nameKo: '유니트리 로보틱스 (~2% 지분)', nameEn: 'Unitree Strategic Stake', role: '휴머노이드 범용 두뇌 파운데이션 모델 공동 개발', linkedCompanyId: 'unitree' },
          { nameKo: '2026 전략 주주 연합', nameEn: 'Tencent · CATL · China Mobile · Meituan', role: '초대형 외부 자본 + 클라우드/통신/배터리 생태계 결합' },
        ],
      },
    ],
  },
  {
    id: 'grp_geely',
    companyId: 'geely',
    nameKo: '지리 · 지커 · 천리테크 · 스텝펀 연합',
    nameEn: 'Geely / Qianli / StepFun Alliance',
    nameZh: '吉利 · 千里 · 阶跃联盟',
    tagline: '완성차(지리·지커) + 비전AI(메그비/천리) + 멀티모달 LLM(스텝펀) + 벤츠',
    hqCity: '항저우 / 충칭 / 상하이',
    tickerOrVal: '0175.HK (~$16.5B) + 601777.SH',
    architectureSummaryBeginner: '지리자동차가 메그비 창업자 인치 회장을 축으로 차량 AI 상장사 천리테크(벤츠 투자)와 멀티모달 LLM 기업 스텝펀까지 묶어 만든 독창적 "AI+자동차 동맹"입니다.',
    architectureSummaryExpert: '인치 회장이 천리테크(구 리판)와 스텝펀 회장을 동시에 겸임하면서 지리·지커의 G-Pilot H9(L3), 호라이즌·블랙세서미 칩, 유니트리·로봇에라 투자까지 피지컬 AI 전 영역을 연결했습니다.',
    branches: [
      {
        category: '완성차 & L3 자율주행',
        units: [
          { nameKo: '지리 · 지커 (Geely / Zeekr)', nameEn: 'G-Pilot H9 (1,400 TOPS)', role: '듀얼 Thor 칩 기반 L3 Zeekr 9X 양산', linkedCompanyId: 'geely' },
          { nameKo: '천리테크 (601777.SH / 구 메그비·리판)', nameEn: 'Qianli Technology', role: '인치 회장 주도 · 메르세데스-벤츠 3% 출자 · 차량 AI', linkedCompanyId: 'megvii' },
        ],
      },
      {
        category: 'LLM & 로보틱스·칩 동맹',
        units: [
          { nameKo: '스텝펀 (StepFun)', nameEn: 'StepFun Multimodal LLM', role: '인치 회장 겸임 · 차량/스마트폰 네이티브 멀티모달 AI', linkedCompanyId: 'stepfun' },
          { nameKo: '유니트리 · 로봇에라 · 호라이즌', nameEn: 'Robotics & Chip Stakes', role: '지리캐피탈의 휴머노이드·자율주행 칩 광범위 투자', linkedCompanyId: 'robotera' },
        ],
      },
    ],
  },
  {
    id: 'grp_meituan_jd',
    companyId: 'meituan',
    nameKo: '메이투안 & 징둥 (로컬·물류 피지컬 AI 양강)',
    nameEn: 'Meituan & JD Physical AI Powerhouses',
    nameZh: '美团 · 京东 具身智能阵营',
    tagline: '배달·물류 현장 데이터 + 중국 휴머노이드·VLA 스타트업 양대 자금줄',
    hqCity: '베이징',
    tickerOrVal: '메이투안 $105B / 징둥 $55B',
    architectureSummaryBeginner: '배달(메이투안)과 물류(징둥)라는 가장 방대한 현실 세계(Physical World) 현장을 가진 두 기업이 중국 휴머노이드 스타트업 대부분에 집중 투자하고 있습니다.',
    architectureSummaryExpert: '메이투안은 유니트리(최대 외부주주)·갤봇·타스·문샷AI·딥시크에, 징둥은 2025~2026년 애지봇·스피릿AI·림엑스·팍시니·엔진AI 6개사에 연쇄 투자하며 자체 모델(LongCat / JoyAI)과 현장 배치를 연결 중입니다.',
    branches: [
      {
        category: '메이투안 AI & 로봇 생태계',
        units: [
          { nameKo: 'LongCat 2.5 & 자율배송/드론', nameEn: 'Meituan AI & Delivery', role: '광년지외 인수 기반 1T 모델 + 도심 무인배송망', linkedCompanyId: 'meituan' },
          { nameKo: '메이투안 핵심 포트폴리오', nameEn: 'Unitree · Galbot · Tars · Moonshot', role: '유니트리 최대 외부주주 + 2026 문샷AI 리드', linkedCompanyId: 'galbot' },
        ],
      },
      {
        category: '징둥닷컴 AI & 임바디드 AI 싹쓸이',
        units: [
          { nameKo: 'JoyAI / JoyInside / JD Logistics', nameEn: 'JD Embodied Platform', role: '1,000만 시간 임바디드 데이터센터 및 무인창고', linkedCompanyId: 'jd' },
          { nameKo: '2025~2026 연쇄 투자 6인방', nameEn: 'AgiBot·Spirit·LimX·PaXini·EngineAI', role: '단기간 내 중국 1티어 로봇 기업 대거 지분 확보', linkedCompanyId: 'paxini' },
        ],
      },
    ],
  },
  {
    id: 'grp_byd_xpeng',
    companyId: 'byd',
    nameKo: 'BYD & 샤오펑 (스마트 EV → 휴머노이드 확장)',
    nameEn: 'BYD & XPeng Vertical Physical AI',
    nameZh: '比亚迪 · 小鹏 物理AI生态',
    tagline: '전기차 부품 60~85% 공유 → 자체 칩 + VLA + 휴머노이드 수직 통합',
    hqCity: '선전 / 광저우',
    tickerOrVal: 'BYD ~$500B / 샤오펑 + IRON $14B+',
    architectureSummaryBeginner: '전기차의 모터·배터리·센서·AI 칩은 휴머노이드 로봇 부품과 최대 85% 겹칩니다. BYD와 샤오펑은 이 제조력을 무기로 테슬라에 정면 도전합니다.',
    architectureSummaryExpert: 'BYD는 "천신의 눈" 전차종 확산과 4nm 칩 개발·호라이즌/애지봇/팍시니 투자로, 샤오펑은 자체 튜링칩+VLA를 공유하는 IRON 휴머노이드($6.3B 분사)로 테슬라 FSD+Optimus 구도를 복제·추격합니다.',
    branches: [
      {
        category: 'BYD 피지컬 AI 제국',
        units: [
          { nameKo: 'BYD 천신의 눈 & 4nm 칩 R&D', nameEn: 'BYD God’s Eye', role: '보급형까지 자율주행 대중화 + 자체 칩 투자', linkedCompanyId: 'byd' },
          { nameKo: 'BYD 핵심 AI/로봇 투자사', nameEn: 'Horizon · AgiBot · PaXini · RoboSense', role: '자율주행 칩·라이다·공장 휴머노이드 전방위 포석', linkedCompanyId: 'horizon' },
        ],
      },
      {
        category: '샤오펑 풀스택 피지컬 AI',
        units: [
          { nameKo: '샤오펑 EV & 튜링 AI 칩', nameEn: 'XPeng Motors & Turing Chip', role: '자동차·로봇·플라잉카 공용 자체 AI 칩 + VLA', linkedCompanyId: 'xpeng' },
          { nameKo: '샤오펑 로보틱스 (IRON)', nameEn: 'XPeng IRON (Dogotix)', role: '2026.08 $6.3B 가치 분사 (알리·텐센트 투자)', status: '2027.01 양산 목표', linkedCompanyId: 'xpeng_robotics' },
        ],
      },
    ],
  },
  {
    id: 'grp_kuaishou_dji',
    companyId: 'kuaishou',
    nameKo: '특화 분사 거인: 콰이쇼우(Kling) · DJI(줘위) · 디디',
    nameEn: 'Specialized Spin-Off Powerhouses',
    nameZh: '快手可灵 · 大疆卓驭 · 滴滴',
    tagline: '모회사의 핵심 AI 부서를 독립 분사해 글로벌 데카콘으로 키운 모델',
    hqCity: '베이징 / 선전 / 상하이',
    tickerOrVal: 'Kling $18B · DJI $25B+ · 디디자율 $5B+',
    architectureSummaryBeginner: '기존 플랫폼·하드웨어 강자들이 AI 핵심 부서를 과감히 분사해 외부 빅테크·완성차 자본을 수혈받으며 초대형 유니콘으로 키워낸 대표 사례들입니다.',
    architectureSummaryExpert: '콰이쇼우는 Kling AI($18B, 알리·텐센트·바이두 공동투자)를, DJI는 차량 사업부 줘위(100억 위안+, FAW·BYD 투자)를, 디디는 디디 자율주행($5B+, GAC 합작)을 분사시켜 가치 재평가를 이끌어냈습니다.',
    branches: [
      {
        category: '영상 AI 분사: 콰이쇼우 → Kling AI',
        units: [
          { nameKo: '커링 AI (Kling AI)', nameEn: 'Beijing Keling', role: 'ARR ~$500M · 알리·텐센트·바이두 공동투자 · HKEX 준비', status: '가치 $18B', linkedCompanyId: 'kuaishou' },
        ],
      },
      {
        category: '피지컬 AI 분사: DJI → 줘위 & 디디 → 디디 자율주행',
        units: [
          { nameKo: 'DJI (다장) & ROMO 로봇', nameEn: 'DJI Innovations', role: '글로벌 드론 70%+ 독점 + 가정용 청소로봇 확장', linkedCompanyId: 'dji' },
          { nameKo: '줘위 (구 DJI 차량사업부)', nameEn: 'Zhuoyu Technology', role: 'FAW 36억 위안 투자 → 100억 위안+ 유니콘', linkedCompanyId: 'zhuoyu' },
          { nameKo: '디디 자율주행 (GAC 합작)', nameEn: 'DiDi Autonomous Driving', role: '기업가치 $5B+ · R2 양산형 로보택시 배치', linkedCompanyId: 'didi_auto' },
        ],
      },
    ],
  },
];
