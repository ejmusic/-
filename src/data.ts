import { Restaurant } from "./types";

export const RESTAURANTS: Restaurant[] = [
  {
    id: "solsot",
    name: "Solsot Daehangno",
    nameKo: "솔솥 대학로점",
    category: "Korean",
    tagline: "건강함과 맛을 담아 정성껏 지은 한 그릇 솥밥",
    description: "전통적인 가마솥 공법의 맛을 재현한 퓨전 솥밥 브랜드입니다. 고슬고슬 갓 지은 밥 위에 신선하게 손질한 최고급 고명(스테이크, 도미 관자 등)을 올려 한 그릇 가득 대접합니다. 돌솥의 뜨거운 기운을 느낀 뒤 밥을 비벼 덜어내어 먹고, 준비된 누룽지와 특제 온수를 넣어 구수한 누룽지 숭늉까지 코스로 즐길 수 있는 특별한 보양 한 끼를 선물합니다.",
    location: "서울 종로구 대학로11길 34 (혜화역 4번 출구에서 260m)",
    rating: 4.8,
    reviewCount: 384,
    distance: 210,
    durationWalking: 3,
    phone: "02-747-1230",
    operatingHours: "매일 11:30 - 21:00 (Break Time 15:00 - 17:00, Last Order 20:30)",
    averagePrice: "₩16,000 - ₩17,000",
    heroImage: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=1200",
    additionalImages: [
      "https://images.unsplash.com/photo-1621996346565-e3bb627add25?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
    ],
    menu: [
      {
        name: "스테이크 솥밥",
        price: 16000,
        description: "최고급 와규 살치살을 엄선하여 고소하고 촉촉하게 구워내고, 노른자와 수제 소스를 곁들여 풍미를 극대화한 시그니처 대표 솥밥.",
        image: "https://images.unsplash.com/photo-1621996346565-e3bb627add25?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "도미관자 솥밥",
        price: 16000,
        description: "매일 아침 입고되는 신선한 참도미의 살코기와 통통하고 쫄깃한 키조개 관자를 올려 바다의 신선하고 담백함을 솥밥에 담아냈습니다.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "민물장어 솥밥",
        price: 25000,
        description: "육질이 튼실하고 쫄깃한 장어를 비법 데리야키 양념에 구워 고명으로 한 마리를 가득 올린 활력 충전 건강 솥밥.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "꼬막 솥밥",
        price: 14000,
        description: "탱글한 남해안 꼬막을 특제 매콤한 양념장에 양념하여 은은한 쪽파 향과 환상의 조화를 이루는 감칠맛 일품 솥밥.",
        image: "https://images.unsplash.com/photo-1608500218900-88f321867c4a?auto=format&fit=crop&q=80&w=400"
      }
    ],
    features: ["정갈한 1인 트레이", "누룽지 서비스", "점심 든든한 한끼", "따뜻한 나무 인테리어"],
    reviews: [
      {
        id: "r1",
        user: "김민재 (정화예대 미용예술학부)",
        rating: 5,
        comment: "스테이크 솥밥 정말 너무 맛있어요! 고기 부드럽고 밥 다 퍼낸담에 물 부어서 숭늉 만들어먹는게 완전 별미예요. 매주 점심에 출근 도장 찍고 있습니다.",
        date: "2026-05-18",
        profilePic: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100"
      },
      {
        id: "r2",
        user: "박지성",
        rating: 4,
        comment: "부모님 모시고 갔는데 도미관자 솥밥이 담백해서 정말 만족하셨어요. 웨이팅은 평일 정오에 20분 정도 있었네요.",
        date: "2026-05-12",
        profilePic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
      }
    ],
    mapCoords: { x: 55, y: 35 }
  },
  {
    id: "jeongdon",
    name: "Jeongdon Daehangno Main",
    nameKo: "정돈 대학로본점",
    category: "Japanese",
    tagline: "전통 방식과 엄선된 고기가 빚어내는 궁극의 돈카츠",
    description: "수요미식회 등 공신력 높은 매체에서 극찬을 받은 대한민국 대표 일본식 프리미엄 돈카츠 전문점입니다. 냉동하지 않은 국내산 최고급 돼지 단일 등급의 뼈 등심, 안심 부위를 엄선하여 400시간 저온 숙성합니다. 고온에서 저온까지 총 2단계 튀김 솥에서 정밀하게 조리하여 겉은 눈부시게 바삭하고, 속은 미오글로빈 성분 덕에 붉고 연한 핑크빛 육즙이 가득 머무는 궁극의 안심 돈카츠를 구현해냅니다.",
    location: "서울 종로구 대학로9길 12 (혜화역 3번 출구에서 150m)",
    rating: 4.9,
    reviewCount: 1420,
    distance: 120,
    durationWalking: 2,
    phone: "02-987-0925",
    operatingHours: "매일 11:30 - 21:30 (Break Time 14:00 - 17:00, Last Order 21:00)",
    averagePrice: "₩15,000 - ₩22,000",
    heroImage: "https://images.unsplash.com/photo-1599043259837-7f520b224c65?auto=format&fit=crop&q=80&w=1200",
    additionalImages: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800"
    ],
    menu: [
      {
        name: "안심 돈카츠 (Tenderloin)",
        price: 17000,
        description: "정돈의 정체성. 동그랗고 도톰하게 잘려 핑크빛 윤기가 차오른 최고급 돼지 안심. 입안에 넣는 순간 사르르 녹아내리는 육향과 무한 쫄깃함.",
        image: "https://images.unsplash.com/photo-1599043259837-7f520b224c65?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "등심 돈카츠 (Loin)",
        price: 15000,
        description: "고기 본연의 씹는 식감을 온전히 살리고 적정량의 지방층을 붙여 기름진 풍미와 촉촉하고 담백한 육즙의 결합이 예술인 정통 등심 카츠.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "믹스 돈카츠 (Loin + Tenderloin)",
        price: 21000,
        description: "정돈의 양대 축인 환상적인 안심과 육즙 가득 등심 부위를 모두 맛볼 수 있어 실속과 맛을 모두 채운 종합 카츠 플레이트.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "새우+안심 돈카츠 세트",
        price: 23000,
        description: "거대한 크기의 타이거 쉬림프 튀김과 안심 돈카츠의 풍족한 한 그릇. 특제 와사비마요 소스와 정갈한 화이트 트러플 소금을 제공합니다.",
        image: "https://images.unsplash.com/photo-1608500218900-88f321867c4a?auto=format&fit=crop&q=80&w=400"
      }
    ],
    features: ["웨이팅 핫플레이스", "인생 돈카츠", "트러플 소금 제공", "모던 미니멀리즘 인테리어"],
    reviews: [
      {
        id: "r3",
        user: "이소연 (정화예대 방송예술학부)",
        rating: 5,
        comment: "진짜 제 인생 돈까스 집이에요... 한 입 씹을 때 퍼지는 핑크빛 육즙이 차원이 다릅니다. 레몬소금에 콕 찍어먹으면 헤어 나오질 못해요. 친구들 대학로 놀러 오면 1순위로 무조건 데려갑니다.",
        date: "2026-05-19",
        profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
      },
      {
        id: "r4",
        user: "정우진",
        rating: 5,
        comment: "명불허전 정돈입니다. 본래의 고품격 맛 그대로 유지가 잘 되고 있어요. 안심 카츠 세트 극락 추천합니다. 웨이팅은 늘 있으니 감안해서 미리 앱 등록하고 필수 방문하세요!",
        date: "2026-05-15",
        profilePic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
      }
    ],
    mapCoords: { x: 35, y: 48 }
  },
  {
    id: "emary",
    name: "E-Mary (이매리)",
    nameKo: "이매리",
    category: "Western",
    tagline: "레트로 빈티지 감성의 다이닝 바 & 캐주얼 양식 비스트로",
    description: "Daehangno의 한 켠, 편안하면서도 아기자기한 빈티지 유러피언 인테리어와 흘러나오는 재즈 음악이 아름다운 양식 레스토랑입니다. 손수 으깨서 빚어 아낌없이 치즈를 넣은 수제 크림 뇨끼와 아메리칸 스타일의 버터 플랫 브레드, 정교하게 알덴테로 조리된 감베리 오일 파스타가 일품입니다. 아늑하고 고풍스러운 어스톤 분위기와 식탁 스탠드 등이 어우러져 소개팅이나 연인과의 데이트, 소중한 동기 모임의 완벽한 캔버스가 됩니다.",
    location: "서울 종로구 창경궁로35길 19 1층 (혜화역 4번 출구 골목 400m)",
    rating: 4.7,
    reviewCount: 198,
    distance: 380,
    durationWalking: 6,
    phone: "070-4321-5050",
    operatingHours: "화~일 12:00 - 22:00 (Break Time 15:30 - 17:00, 월요일 휴무)",
    averagePrice: "₩14,000 - ₩26,000",
    heroImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200",
    additionalImages: [
      "https://images.unsplash.com/photo-1547928500-4729f6b96c80?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=800"
    ],
    menu: [
      {
        name: "트러플 버섯 크림 뇨끼",
        price: 18000,
        description: "국산 감자를 으깨어 밀가루를 최소화하고 치즈와 함께 노릇하고 바삭하게 구워내, 트러플 향 가득한 버섯 크림에 적셔 먹는 시그니처 뇨끼.",
        image: "https://images.unsplash.com/photo-1547928500-4729f6b96c80?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "부채살 수비드 스테이크",
        price: 26000,
        description: "최상급 부채살 부위를 60도 저온 수비드로 12시간 진공 숙성 후 고열로 시어링하여 겉바속촉함의 극치인 시그니처 스테이크.",
        image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "감베리 갈릭 오일 파스타",
        price: 15000,
        description: "엑스트라 버진 올리브오일에 알싸한 통마늘과 통통한 블랙 타이거 새우를 볶아 감칠맛을 폭발시킨 링귀니 파스타.",
        image: "https://images.unsplash.com/photo-1621996346565-e3bb627add25?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "라구 보스카이올라 토마토 링귀니",
        price: 16000,
        description: "다진 쇠고기가 가득 들어가 4시간 끓인 수제 라구 소스에 버섯을 잔뜩 가미해 걸쭉하고 진한 아메리칸 스타일 레드 파스타.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400"
      }
    ],
    features: ["재즈 음악 감성", "유럽풍 데이트", "트러플 뇨끼 유명", "와인&칵테일 동반"],
    reviews: [
      {
        id: "r5",
        user: "윤서연 (정화예대 실용음악학부)",
        rating: 5,
        comment: "학교 주변에 이런 보석 같은 데이트 스팟이 생겼다니 대박이에요. 트러플 뇨끼 한입 먹고 소름 돋았습니다. 가게 분위기가 진짜 아기자기하고 재즈 선곡이 최고예요.",
        date: "2026-05-16",
        profilePic: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
      },
      {
        id: "r6",
        user: "한철민",
        rating: 4.5,
        comment: "기념일에 여친이랑 수비드 스테이크 예약해서 먹었는데 여친이 분위기 좋다고 엄청 좋아했습니다. 감자 뇨끼는 무조건 필수로 가치 주문하세요. 후회 없음!",
        date: "2026-05-11",
        profilePic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100"
      }
    ],
    mapCoords: { x: 25, y: 20 }
  },
  {
    id: "memilhyang",
    name: "Buckwheat Scent House (메밀향 그집)",
    nameKo: "메밀향 그집",
    category: "Korean",
    tagline: "향긋한 수제 메밀전과 매콤 닭볶음탕의 기가 막힌 조화",
    description: "혜화동 로컬 직장인들과 대학가 청년들의 소울 푸드로 정평 난 전통 매콤 닭볶음탕 명가입니다. 매콤하고 자작하게 끓여낸 중독성 강한 닭볶음탕과 함께, 손수 얇고 평평하게 지져낸 시그니처 100% 한라산 메밀전이 트레이 가이드로 함께 조화를 이룹니다. 매콤한 양념 닭고기를 구수한 메밀전에 도르르 싸서 먹는 독보적인 식사 방식으로 극찬을 받는 친근하고 정감 넘치는 편안한 밥집입니다.",
    location: "서울 종로구 대학로11길 18 1층 (해화역 4번 출구에서 150m)",
    rating: 4.6,
    reviewCount: 412,
    distance: 140,
    durationWalking: 2,
    phone: "02-741-9253",
    operatingHours: "매일 11:30 - 22:30 (휴무일 없음, 포장 및 배달 가능)",
    averagePrice: "₩25,000 - ₩35,000 (2~3인 세트 기준)",
    heroImage: "https://images.unsplash.com/photo-1608500218900-88f321867c4a?auto=format&fit=crop&q=80&w=1200",
    additionalImages: [
      "https://images.unsplash.com/photo-1583024076249-57c17914b120?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1593001874117-1f9e73a430b2?auto=format&fit=crop&q=80&w=800"
    ],
    menu: [
      {
        name: "매콤 메밀향 닭볶음탕 (2인 세트)",
        price: 28000,
        description: "매콤달콤한 비법 양념장과 감자, 쫄깃한 가래떡, 영계 한 마리를 압력솥에 통째 담아 끓이고 양배추와 구수한 대형 100% 수제 메밀전이 세트로 제공되는 명물.",
        image: "https://images.unsplash.com/photo-1608500218900-88f321867c4a?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "치즈폭탄 매콤 닭볶음탕",
        price: 32000,
        description: "닭볶음탕 위에 자연산 모짜렐라 치즈를 양껏 덮어 화력 오븐으로 구워 고소함과 환상의 매콤 소스가 실처럼 엉키는 요리.",
        image: "https://images.unsplash.com/photo-1583024076249-57c17914b120?auto=format&fit=crop&q=80&w=400",
        isSignature: false
      },
      {
        name: "한라산 구수 메밀전 (추가)",
        price: 6000,
        description: "정화예대 학생들이 가장 애정하는 메뉴. 구수한 메밀 향을 통째로 구워 기름기 쏙 빼 담백 바삭한 전통 크레페.",
        image: "https://images.unsplash.com/photo-1593001874117-1f9e73a430b2?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "볶음밥 (날치알 가득)",
        price: 3000,
        description: "풍족히 먹은 양념장에 날치알과 톡톡 튀는 치즈, 김가루를 두껍게 누룽지처럼 타박하여 먹는 최고의 닭볶음탕 파이널.",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=400"
      }
    ],
    features: ["노포 감성", "대창사골 닭볶음탕 인기", "메밀전에 고기 쌈", "동기들과 뒷풀이 장소"],
    reviews: [
      {
        id: "r7",
        user: "최수호 (정화예대 연기예술학부)",
        rating: 5,
        comment: "축제나 연극 연습 끝나고 동기들이랑 대창 닭볶음탕이랑 술 한잔 걸치기 딱 좋은 노포맛집이에요. 메밀전에 매콤달콤한 닭고기 싸서 특제 무쌈이랑 먹으면 피로가 싹 가십니다.",
        date: "2026-05-14",
        profilePic: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&q=80&w=100"
      },
      {
        id: "r8",
        user: "이지원",
        rating: 4,
        comment: "기분 좋게 매콤하고 국물이 깊어서 밥 비벼 먹기 환상적이에요. 주인 할머니 친절하시고 넉넉한 인심이 느껴져서 정화 가득 채워오게 만드는 곳이에요.",
        date: "2026-05-09",
        profilePic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
      }
    ],
    mapCoords: { x: 45, y: 40 }
  },
  {
    id: "jinachun",
    name: "Jin-a-chun (진아춘)",
    nameKo: "진아춘",
    category: "Chinese",
    tagline: "백 년의 역사가 흐르는 혜화동 전통 화상(華商) 중식명가",
    description: "1925년 문을 열고 경성 시절부터 지금까지 한결같이 대명길을 누려온 대한민국 살아있는 역사, 대학로 원조 정화 중식당입니다. 4대째 가업을 계승하여 전통 화교 웍 쿠킹 기법을 한 치 오차 없이 구현합니다. 자장면의 원형을 소박하게 계승한 수제 유니짜장과 얇은 전분 옷으로 고소함을 가두고 새콤달콤 맑은 소스를 부어 내는 탕수육은 대학 교수들과 정화예대 문화예술인들의 역사적인 사색의 산실입니다.",
    location: "서울 종로구 대명길 19-4 (혜화역 4번 출구에서 100m)",
    rating: 4.8,
    reviewCount: 612,
    distance: 90,
    durationWalking: 1,
    phone: "02-763-1115",
    operatingHours: "매일 11:30 - 21:00 (Break Time 15:00 - 17:00, 설/추석 당일 휴무)",
    averagePrice: "₩8,000 - ₩22,050",
    heroImage: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=1200",
    additionalImages: [
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800"
    ],
    menu: [
      {
        name: "진아춘 수제 탕수육",
        price: 22000,
        description: "전통 배합 전분 앙금으로 고기 튀김을 정렬하여, 옛날식 투명하고 맑은 식초 단맛 소스를 부어 바삭 쫄깃함을 지켜내는 시그니처 탕수육.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "역사 유니짜장",
        price: 8000,
        description: "잘게 간 국산 생돈육과 호박, 양파를 춘장에 폭발적인 웍파이어로 볶아 춘장 특유의 풍부하고 달지 않은 전통 기풍 짜장면.",
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=400",
        isSignature: true
      },
      {
        name: "진아춘 삼선짬뽕",
        price: 11000,
        description: "진한 고기 육수에 각종 오징어, 소라, 신선한 야채와 가리비 주꾸미를 잔뜩 집어넣어 한 그릇 뚝딱 끓여낸 정갈하고 얼큼 시원한 명품 해물 짬뽕.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "어향가지 덮밥",
        price: 12000,
        description: "겉은 촉촉하고 내부는 수분 가득 지진 가지를 달콤 짭조름하고 매콤한 두반장 어향 소스에 센 웍으로 볶아 밥 위에 올린 최고 덮밥.",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=400"
      }
    ],
    features: ["1925년 창업", "화교 4대 가업", "전설의 옛날식 탕수육", "룸 예약 완비 / 격식 회식"],
    reviews: [
      {
        id: "r9",
        user: "김철호 교수 (정화예대 미디어아트)",
        rating: 5,
        comment: "학교 앞 백년 전통 진아춘입니다. 옛 세월부터 대학 교수들과 연극인들의 고고한 토론의 장이었던 식당으로, 단맛을 배제한 깊고 진중한 유니짜장과 맑은 소스의 옛날식 탕수육은 정화예대 근처 최고 명수입니다.",
        date: "2026-05-17",
        profilePic: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"
      },
      {
        id: "r10",
        user: "윤나래",
        rating: 4.8,
        comment: "탕수육 부먹으로 나오는데 전혀 눅눅하지 않고 튀김 결이 살아있어요. 요새 자극적인 중식들과 격이 다르고 소화도 정말 잘 되는 귀한 화상 음식입니다.",
        date: "2026-05-10",
        profilePic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100"
      }
    ],
    mapCoords: { x: 42, y: 55 }
  }
];
