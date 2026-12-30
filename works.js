/* 작품 정보는 이 파일만 고치면 된다. line = 크랙에 등록된 한 줄 소개(tmp:1 이면 임시 문구) */
const C = 'https://crack.wrtn.ai/detail/';
const WORKS = [
  { id: 'dotchi', t: '돗치가 스키？', line: '멘헤라 지뢰계 쌍둥이의 사랑이란···', cast: ['yuu', 'akira'], glow: '#ff5c86', safe: C + '6a78577eacbba73451e8c525', un: C + '6a6f43186c120562a8b86901',
    say: ['검은 인형과 하얀 인형이 나란히 앉아 있다.', '하나만 집으려고 했는데, 둘 다 손에 딸려 왔다.'] },
  { id: 'summer', t: '여름이었다', line: '전학 첫날부터 아는 얼굴이 넷이나. 여름이었다.', cast: ['jh18', 'sh18', 'sw18', 'yj18'], glow: '#7fd0ff', safe: C + '6aa3008f82bfcd84564dd78e',
    say: ['교복 입은 인형 넷이 줄지어 앉아 있다.', '어디선가 매미 소리가 난다. 지금은 겨울인데.'] },
  { id: 'echo', t: '공명률 100%', line: '운명은 한 명이라며?', cast: ['taeyoon', 'doyoon', 'jaeha', 'ian', 'woojin'], glow: '#ffb35c', safe: C + '6b02af39416e3a89bf131b75', un: C + '6af16ca4b2ac591a22307243',
    say: ['손을 뻗자 인형 다섯이 동시에 이쪽을 봤다.', '운명이 다섯이면, 그건 그냥 줄 서기 아닌가?'] },
  { id: 'kyou', t: '쿄우모 스키？ ～영업은 완벽，연애는 불량！～', line: '사랑 파는 건 선수, 하는 건 초짜!', cast: ['kyou'], glow: '#ffd24a', un: C + '6af5f3c25f91f85387cca3bd',
    say: ['인형 앞에 작은 샴페인 잔이 놓여 있다.', '계산서도 놓여 있다. 못 본 걸로 했다.'] },
  { id: 'taomi', t: '곰에게서 살아남기：대숲편', line: '복숭아 주면 옆자리도 주지~?', cast: ['taomi'], glow: '#a6e06a', safe: C + '6b043a418758ad1685e3d554', un: C + '6b043818454f8d5479505703',
    say: ['삿갓 쓴 인형에게서 복숭아 냄새가 난다.', '살아남아야 하는 건 이쪽인데, 인형이 먼저 드러누웠다.'] },
  { id: 'winter', t: '겨울이 왔다', line: '9년 만의 동창회, 다시 만난 넷. 겨울이 왔다.', cast: ['jh27', 'sh27', 'sw27', 'yj27'], glow: '#cfe4ff', safe: C + '6b0f83e114e3f49bc8a2fdc5', un: C + '6b0f835adbb8cb17499a7db4',
    say: ['맞은편 교복 인형들과 얼굴이 똑같다.', '아홉 살 더 먹었을 뿐인데 다들 눈을 못 마주친다.'] },
  { id: 'omen', t: '트릴레마：오멘（흉조）', line: '눈먼 형과 말 없는 동생의 장부에 당신 이름이 적혔다.', cast: ['kyosuke', 'shizuma'], glow: '#ff5a4a', un: C + '6b14eab520eb2f5d3906cdd5',
    say: ['붉은 머리 인형 둘. 하나는 웃고, 하나는 말이 없다.', '발밑의 장부에 방금 내 이름이 적혔다.'] },
  { id: 'nocturne', t: '녹턴：NOCTURNE', line: '빛이 무기인 도시, 해가 지면 주인이 바뀐다.', cast: ['cipher', 'ember', 'vesper', 'saint', 'raze', 'vex', 'hex', 'moss', 'rift', 'ghost'], glow: '#8a6bff', safe: C + '6b1d70cc286b5d10eab1bd0a', un: C + '6b1ade317f54db6cd9d6723a',
    say: ['어둠 속에 웃는 입만 떠 있다.', '랜턴을 가까이 대자, 입이 한 걸음 물러났다.'] },
  { id: 'ilchon', t: '일촌 신청을 수락하시겠습니까？', line: '♡얼zzБ♡ ュ놈에게 일촌신청○l 왔⊂ト?! ○_○;;', cast: ['woobin'], glow: '#ff9a4a', safe: C + '6b242976a21c991b35ffbc08',
    say: ['빨간 목도리 인형이 딴청을 피우고 있다.', '손에 쥔 쪽지에 F5라고 열두 번 적혀 있다.'] },
  { id: 'jiok', t: '＝惡道＝지옥도：地獄道', line: '재판 열 번. 판사는 전부 죄인.', cast: ['jingwang', 'chogang', 'songje', 'ogwan', 'yeomra', 'byeonseong', 'taesan', 'pyeongdeung', 'dosi', 'odo'], glow: '#ff3d2e', wait: '1월 1일 자정 공개',
    say: ['인형 열이 순서대로 앉아 있다. 앞에는 「접수 전」 팻말.', '재판도 업무 시간이 있는 모양이다.'] }
];
/* 공지 게시판. 새 글은 맨 위에 더한다. k = 안내 / 일정 / 휴식 / 이벤트, d = 본문 한 줄씩('- ' 로 시작하면 점 목록)
   신작 공개는 작업 현황에 있으니 여기 쓰지 않는다. 휴식, 일정 변경, 이벤트 같은 소식용 */
const NOTICE = [
  { k: '안내', day: '2026.12.31', t: '갬24 상점 오픈', d: ['작품과 B컷, 작업 현황을 모아 둔 상점을 열었습니다.', '앞으로 이곳에는 아래 소식을 올립니다.', '- 휴식 및 작업 중단', '- 공개 일정 변경', '- 이벤트', "문의는 메뉴의 '문의하기'를 이용해 주세요."] }
];
/* 저장 기록 창 = 작업 현황 */
const SLOTS = [ /* p = 로딩바 0~100. safe / un = 나올 버전 마크. w = 갤러리 '작업 중'에서 이어질 그림 묶음 */
  { t: '＝惡道＝지옥도：地獄道', p: 100, s: '1월 1일 자정 공개', d: '다 만들었음. 문만 열면 됨', doll: 'jingwang', safe: 1, un: 1 },
  { t: '＝惡道＝아귀도：餓鬼道', p: 40, s: '만드는 중', d: '프롬 다듬고 그림 뽑는 중', doll: 'muyeon', safe: 1, un: 1, w: '아귀도' },
  { t: '＝惡道＝축생도：畜生道', p: 0, s: '아직 빈 파일', d: '아귀도 끝나면 얘 차례', safe: 1, un: 1, w: '축생도' }
];

/* 벽의 구멍 = 다음 작품. 새 작품을 준비할 때 여기만 바꾸면 된다
   gags: water 물 / bubble 물방울 / say 말풍선 / tentacle 촉수 / peek 눈이 두리번   says: [구멍 속 말, 개미 표정(없으면 '')] */
const NEXT = {
  id: 'agwi', eyes: '#7de8dc', gags: ['water', 'say', 'bubble', 'tentacle', 'say', 'peek'],
  /* 개미랑 하는 장난: stare 째려보기 / steal 포도 훔치기 / contest 눈싸움 / spit 물 뱉기 / beg 한 알만 / bump 시끄럽게 하기 / taste 개미 맛 / when 언제 나와 */
  duets: ['stare', 'steal', 'contest', 'spit', 'beg', 'bump', 'taste', 'when'],
  says: [['배고프다', 'look'], ['한 입만', 'sus'], ['......뭐 먹어?', 'look'], ['포도 냄새 난다', 'guard'], ['물 틀어놓은 거 나 아님', 'sus']]
};

/* 갤러리. 그림 파일을 gallery 폴더에 넣고 pics 에 한 줄 더하면 된다
   { src: 'gallery/파일.webp', t: '제목', w: '작품(여러 개면 작품별 버튼이 저절로 생김)', d: '한마디', href: '이어질 주소', go: '버튼 글자' }
   손님 누구나 보는 곳이라 세이프 그림만 넣는다 */
const GALLERY = [
  { t: '작업 중', fold: 1, pics: ['세류', '거화', '귀소', '산호', '적요', '무연'].map((n, i) => ({ s: '아귀도', src: `gallery/agwi-${i + 1}.webp`, t: n, w: '아귀도' })).concat({ s: '축생도', w: '축생도' }) }, /* src 가 없으면 '업로드 예정' */
  { t: '이벤트', pics: [ /* 새 해는 맨 위에 적는다 */
    { s: '2026년', src: 'gallery/xmas-2026.webp', t: '너를 만나러 가는 길', w: '크리스마스', d: '크리스마스 이브 저녁 6시. 오늘 밤, 누구를 만나러 갈까?', href: 'https://snowy-eve-romance.comfortinggranola4.chatgpt.site', go: '플레이하러 가기' }
  ] },
  { t: 'B컷', pics: [ /* s = 모음 제목. 같은 제목끼리 적힌 순서대로 묶인다 */
    { s: '바니복', src: 'gallery/b-jaehyuk-bunny.webp?v=df636d', t: '정재혁', w: '겨울이 왔다' },
    { s: '바니복', src: 'gallery/b-kyou-bunny.webp?v=99d922', t: '쿄우', w: '쿄우모 스키' },
    { s: '메이드복', src: 'gallery/b-08b19805-maid.webp?v=06bb1b', t: '카미시로 유우', w: '돗치가 스키' },
    { s: '메이드복', src: 'gallery/b-49e82a79-maid.webp?v=579a5e', t: '카미시로 아키라', w: '돗치가 스키' },
    { s: '메이드복', src: 'gallery/b-jaehyuk-maid.webp?v=984731', t: '정재혁', w: '겨울이 왔다' },
    { s: '메이드복', src: 'gallery/b-b37541ce-maid.webp?v=1f907c', t: '임시현', w: '겨울이 왔다' },
    { s: '메이드복', src: 'gallery/b-dba865c0-maid.webp?v=91b586', t: '임시우', w: '겨울이 왔다' },
    { s: '메이드복', src: 'gallery/b-20185a7c-maid.webp?v=b20a38', t: '한예지', w: '겨울이 왔다' },
    { s: '메이드복', src: 'gallery/b-3e7194a8-maid.webp?v=c47f0c', t: '강태윤', w: '공명률' },
    { s: '메이드복', src: 'gallery/b-cf601046-maid.webp?v=19e862', t: '최도윤', w: '공명률' },
    { s: '메이드복', src: 'gallery/b-fa41acb2-maid.webp?v=871b92', t: '윤재하', w: '공명률' },
    { s: '메이드복', src: 'gallery/b-2dd5c1b7-maid.webp?v=0343c0', t: '서이안', w: '공명률' },
    { s: '메이드복', src: 'gallery/b-434bb0d1-maid.webp?v=7bed97', t: '백우진', w: '공명률' },
    { s: '메이드복', src: 'gallery/b-kyou-maid.webp?v=dec75a', t: '쿄우', w: '쿄우모 스키' },
    { s: '메이드복', src: 'gallery/b-cd7f714c-maid.webp?v=3cf9ed', t: '타오미', w: '곰에게서 살아남기' },
    { s: '메이드복', src: 'gallery/b-ada2b1db-maid.webp?v=7dc7a5', t: '오니즈카 쿄스케', w: '오멘' },
    { s: '메이드복', src: 'gallery/b-c19a18f8-maid.webp?v=9bd88b', t: '오니즈카 시즈마', w: '오멘' },
    { s: '메이드복', src: 'gallery/b-cecc6fd5-maid.webp?v=4d255a', t: '사이퍼', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-8343df28-maid.webp?v=0eb4be', t: '엠버', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-vesper-maid.webp?v=537d31', t: '베스퍼', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-2f96be5b-maid.webp?v=02bcab', t: '세인트', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-raze-maid.webp?v=d0fee9', t: '레이즈', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-vex-maid.webp?v=c61bf0', t: '벡스', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-hex-maid.webp?v=d6d901', t: '헥스', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-47fd439b-maid.webp?v=ea7dd7', t: '모스', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-rift-maid.webp?v=e87ad7', t: '리프트', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-ghost-maid.webp?v=f2b141', t: '고스트', w: '녹턴' },
    { s: '메이드복', src: 'gallery/b-2b7692c5-maid.webp?v=2541cd', t: '반우빈', w: '일촌 신청' },
    { s: '메이드복', src: 'gallery/b-119524b8-maid.webp?v=a41f58', t: '진광대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-fe51436d-maid.webp?v=75c81b', t: '초강대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-790136b6-maid.webp?v=3cf682', t: '송제대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-3013640d-maid.webp?v=c5539a', t: '오관대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-56a9d42c-maid.webp?v=266130', t: '염라대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-2ba526c1-maid.webp?v=78ffdd', t: '변성대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-8441de2a-maid.webp?v=13634c', t: '태산대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-5a5c220a-maid.webp?v=d6a58d', t: '평등대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-42affe91-maid.webp?v=dc77d9', t: '도시대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-f45ed9a0-maid.webp?v=211a7e', t: '오도전륜대왕', w: '지옥도' },
    { s: '메이드복', src: 'gallery/b-759062f6-maid.webp?v=570286', t: '세류', w: '아귀도' },
    { s: '메이드복', src: 'gallery/b-8df0e8ab-maid.webp?v=33c9e5', t: '거화', w: '아귀도' },
    { s: '메이드복', src: 'gallery/b-cc24b298-maid.webp?v=62ae2b', t: '귀소', w: '아귀도' },
    { s: '메이드복', src: 'gallery/b-a04a6d4b-maid.webp?v=499bb0', t: '산호', w: '아귀도' },
    { s: '메이드복', src: 'gallery/b-6b30ce5f-maid.webp?v=4cce7d', t: '적요', w: '아귀도' },
    { s: '메이드복', src: 'gallery/b-fcc299e4-maid.webp?v=e0ae74', t: '무연', w: '아귀도' }
  ] }
];
