/* =====================================================
   파이트리.ai — 프로토타입 (데모 데이터 · localStorage)
   ===================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const KEY = {
    user: 'pitree.user',
    posts: 'pitree.userPosts',
    comments: 'pitree.comments',
    likes: 'pitree.likes',
    purchases: 'pitree.purchases',
    saves: 'pitree.saved',
  };

  const read = (k, fallback) => {
    try {
      const v = localStorage.getItem(k);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* ---------------------------------------------------
     데이터
     --------------------------------------------------- */
  const CATS = [
    { id: 'all', label: '전체' },
    { id: 'ai', label: 'AI·자동화 로그', cls: 'tag-ai' },
    { id: 'money', label: '돈 되는 IT 정보', cls: 'tag-money' },
    { id: 'qna', label: '질문·Q&A', cls: 'tag-qna' },
    { id: 'notice', label: '공지', cls: 'tag-notice' },
  ];
  const catOf = (id) => CATS.find(c => c.id === id) || CATS[0];

  const SEED_POSTS = [
    {
      id: 'p1', cat: 'notice', pinned: true,
      title: '파이트리.ai 베타 오픈 — 첫 100명에게 무료 자료 4종 전부',
      preview: '실제로 자동화를 돌려본 기록만 올리는 커뮤니티를 열었습니다. 규칙 세 가지와 첫 100명 혜택을 정리했습니다.',
      author: '파이트리 운영팀', date: '2026-12-15', views: 2480, likes: 96,
      body: `
        <p>안녕하세요. 파이트리.ai 운영팀입니다. 오늘부로 베타를 엽니다. 이곳은 “AI로 돈 벌었다”는 자랑이 아니라, <strong>어떤 도구로 어떤 순서로 돌렸고 어디서 깨졌는지</strong>를 남기는 공간입니다.</p>
        <h3>여기에 올라오는 글</h3>
        <ul>
          <li><strong>AI·자동화 로그</strong> — n8n, Make, GPT, 노션, 스크립트. 비용과 실패 지점까지.</li>
          <li><strong>돈 되는 IT 정보</strong> — 정산 내역이 붙은 수익화 기록, 승인·정산 체크리스트.</li>
          <li><strong>질문·Q&amp;A</strong> — 막힌 지점을 로그째로 붙이면 답이 빨리 붙습니다.</li>
        </ul>
        <h3>세 가지 규칙</h3>
        <ol>
          <li>숫자는 되도록 그대로 적습니다. 매출은 범위라도 좋습니다.</li>
          <li>도구 이름과 요금제를 적습니다. “자동화 툴”이라고만 쓰면 남에게 도움이 안 됩니다.</li>
          <li>광고·제휴 링크는 본문 맨 아래에 한 번만, 표시하고 씁니다.</li>
        </ol>
        <blockquote>첫 100명에게는 무료 자료 4종(체크리스트·프롬프트·대본 템플릿·점검표)을 전부 열어 드립니다. 가입만 하면 바로 받습니다.</blockquote>
        <p>운영 문의는 Q&amp;A 게시판에 남겨 주세요. 확인되는 대로 답변 드립니다.</p>`,
      comments: [
        { name: '오후3시', text: '기다렸습니다. 자동화 로그 카테고리부터 정독할게요.', at: '2026-12-15 21:04' },
        { name: '템플릿공장', text: '무료 자료 받았습니다. 체크리스트가 생각보다 빡빡해서 좋네요.', at: '2026-12-16 09:12' },
        { name: '예산3만원', text: 'Q&A에 n8n 질문 하나 올렸습니다. 답변 부탁드려요!', at: '2026-12-16 11:40' },
      ],
    },
    {
      id: 'p2', cat: 'ai',
      title: '뉴스레터 3개 → 요약 → 슬랙 자동 발송, 30일 돌려본 결과',
      preview: 'AI 뉴스레터를 읽는 데만 하루 40분을 쓰다가, 수집·요약·발송을 n8n으로 넘겼습니다. 30일간 성공 87%, 실패는 전부 한 곳에서 났습니다.',
      author: '자동화하는_김', date: '2026-12-16', views: 1284, likes: 74,
      body: `
        <p>매일 아침 뉴스레터 3개를 읽고 팀 슬랙에 요약을 올리는 일을 6개월쯤 했습니다. 하루 40분, 한 달이면 20시간입니다. 이걸 n8n으로 넘기고 30일간 로그를 남겼습니다.</p>
        <h3>스택과 비용</h3>
        <ul>
          <li>수집: Gmail 트리거 (라벨 <code>newsletter</code> 필터)</li>
          <li>요약: Claude API (Haiku) — 하루 3회 호출</li>
          <li>발송: Slack Incoming Webhook</li>
          <li>비용: n8n Cloud Starter 월 $24 + API 약 $1.8 → <strong>월 3만 5천 원 선</strong></li>
        </ul>
        <h3>워크플로 핵심 3줄</h3>
        <pre><code>if (items.length === 0) return [];        // 빈 날 조기 종료
const text = items.map(i =&gt; i.snippet).join("\n\n").slice(0, 12000);
const out = await callClaude("3줄 요약 + 실행 항목 2개", text);</code></pre>
        <h3>30일 결과</h3>
        <ul>
          <li>발송 성공 87/90회 (96.7%)</li>
          <li>실패 3건 — 전부 <strong>요약 API 타임아웃</strong>. 뉴스레터가 유난히 길었던 날입니다.</li>
          <li>사람이 손댄 시간: 하루 평균 4분 (검수만)</li>
        </ul>
        <p>타임아웃은 텍스트를 6천 자에서 잘라 재시도하도록 바꿔서 해결했습니다. 재시도는 2회, 30초 간격으로 두었습니다.</p>
        <blockquote>요약 프롬프트에 “광고 문구는 제외”를 넣지 않으면 스폰서 문장이 그대로 올라옵니다. 이거 하나로 품질이 확 달라집니다.</blockquote>
        <p>워크플로 JSON은 무료 자료실의 <strong>자동화 점검표</strong>에 첨부해 두었습니다. 그대로 import 해서 쓰셔도 됩니다.</p>`,
      comments: [
        { name: '1인사업러', text: '타임아웃 대처 부분이 제일 도움됐습니다. 저는 재시도 없이 걍 실패로 두고 있었어요.', at: '2026-12-16 10:22' },
        { name: '초보자A', text: 'Gmail 트리거가 라벨 기준으로 잡히나요? 필터를 새로 만들어야 하는지 궁금합니다.', at: '2026-12-16 12:05' },
      ],
    },
    {
      id: 'p3', cat: 'ai',
      title: '카페24 주문을 구글시트로 자동 적재 — 웹훅 끊겼을 때 대처까지',
      preview: '주문 알림을 복사·붙여넣기로 옮기다가 하루 30분을 날렸습니다. 웹훅으로 시트에 쌓고, 끊긴 주문은 15분마다 다시 훑는 구조로 바꿨습니다.',
      author: '오후3시', date: '2026-12-15', views: 962, likes: 61,
      body: `
        <p>1인 쇼핑몰을 운영하면 하루 주문이 5~30건 사이를 오갑니다. 이걸 수기로 시트에 옮기면 30분, 그리고 반드시 한두 건이 빠집니다.</p>
        <h3>구조</h3>
        <ol>
          <li>카페24 주문 알림 → 웹훅 수신 엔드포인트(n8n Webhook)</li>
          <li>주문번호 기준 중복 체크 후 구글시트 append</li>
          <li>15분마다 “오늘 주문 목록”을 다시 조회해 시트에 없는 건만 채움</li>
        </ol>
        <p>2번만 있으면 웹훅이 한 번 끊기는 순간 그 주문은 영원히 사라집니다. 3번이 안전망입니다.</p>
        <pre><code>// 중복 방지: 주문번호를 키로 사용
const key = row.orderNo;
const exists = sheetRows.some(r =&gt; r[0] === key);
return exists ? [] : [{ json: row }];</code></pre>
        <h3>3개월 운영 결과</h3>
        <ul>
          <li>누락 0건 (3번 안전망이 12건을 구제)</li>
          <li>하루 30분 → 2분(확인만)</li>
          <li>웹훅 자체는 2번 끊겼습니다. 둘 다 카페24 쪽 정기점검 시간대</li>
        </ul>
        <blockquote>정기점검이 있는 서비스는 “웹훅 오면 처리”만으로는 부족합니다. 주기 재조회를 한 겹 꼭 넣으세요.</blockquote>
        <p>시트 템플릿(주문번호·상품·금액·상태·수령일)은 무료 자료실에 올려 두었습니다.</p>`,
      comments: [
        { name: '자동화하는_김', text: '안전망 한 겹 더 두는 게 진짜 실무네요. 좋은 글 감사합니다.', at: '2026-12-15 18:30' },
      ],
    },
    {
      id: 'p4', cat: 'money',
      title: '노션 템플릿 하나로 월 47만 원, 6개월차 정산 공개',
      preview: '광고비 0원. 템플릿 1개를 6개월간 129건 팔았고, 환불 4건, 실수령 47만 원대입니다. 가격·채널·전환율을 전부 열어 봅니다.',
      author: '템플릿공장', date: '2026-12-15', views: 3140, likes: 187,
      body: `
        <p>“노션 템플릿 팔면 돈 된다”는 말만 있고 숫자가 없어서, 제 6개월치를 그대로 올립니다. 과장 없이 갑니다.</p>
        <h3>6개월 누적</h3>
        <ul>
          <li>판매 129건 · 정가 9,900원 (런칭 3일 4,900원)</li>
          <li>매출 1,074,900원 · 환불 4건 차감 후 <strong>약 1,035,000원</strong></li>
          <li>월 평균 17만 원 → 6개월차 47만 원</li>
          <li>광고비 0원 (전부 무료 채널)</li>
        </ul>
        <h3>어디서 팔렸나</h3>
        <ol>
          <li>스레드 — 전체 유입의 61%. “템플릿 안에 든 자동화 3개”를 캡처로 보여준 글 하나가 3주간 계속 팔았습니다.</li>
          <li>뉴스레터 — 22%. 구독자 480명, 오픈율 44%.</li>
          <li>블로그 검색 — 17%. “프로젝트 관리 노션 템플릿” 계열 롱테일.</li>
        </ol>
        <h3>전환율</h3>
        <p>상세페이지 방문 2,180 → 구매 129. 전환율 <strong>5.9%</strong>. 상세페이지에서 제일 많이 본 부분은 “이 템플릿이 안 맞는 사람” 항목이었습니다. 환불을 줄이는 데도 도움이 됐습니다.</p>
        <blockquote>템플릿은 기능이 아니라 “결과 화면”을 팔아야 합니다. 무엇이 자동으로 채워지는지 캡처 한 장이 가격표보다 셉니다.</blockquote>
        <p>가격 인상은 6개월차에 9,900 → 14,900으로 했고, 판매량은 12%만 줄었습니다.</p>`,
      comments: [
        { name: '리라이팅', text: '환불 4건이면 준수하네요. “안 맞는 사람” 항목 저도 넣어야겠습니다.', at: '2026-12-15 22:41' },
        { name: '예산3만원', text: '스레드 유입 61%가 부럽습니다. 어떤 형식으로 올리셨는지 여쭤도 될까요?', at: '2026-12-16 08:52' },
        { name: '템플릿공장', text: '@예산3만원 캡처 2장 + 결과 숫자 3줄, 링크는 댓글에만 두는 형식입니다.', at: '2026-12-16 09:10' },
      ],
    },
    {
      id: 'p5', cat: 'qna',
      title: '숏폼 자동 업로드, 지금도 API로 되나요?',
      preview: '인스타 릴스·유튜브 쇼츠를 예약 업로드까지 자동화하려는데, 작년 글들이 전부 막혔다고 해서요. 지금 실제로 되는 조합이 궁금합니다.',
      author: '초보자A', date: '2026-12-16', views: 412, likes: 12,
      body: `
        <p>숏폼을 매일 2편 올리는데, 업로드만 20분씩 잡아먹습니다. 예약 업로드까지 자동화하고 싶습니다.</p>
        <p>찾아보니 작년 글들은 “인스타 graph API로 릴스 업로드 가능”이라고 되어 있는데, 최근 글에는 반려됐다는 얘기도 있어서요.</p>
        <h3>궁금한 것</h3>
        <ul>
          <li>유튜브 쇼츠: Data API로 업로드 + 예약공개가 실제로 되는지</li>
          <li>인스타 릴스: 비즈니스 계정 연결로 지금도 되는지</li>
          <li>둘 다 안 되면, 사람이 마지막 버튼만 누르는 반자동이 현실적인지</li>
        </ul>
        <p>n8n으로 묶을 생각이고, 서버는 이미 있습니다. 경험 있으신 분 답변 부탁드립니다.</p>`,
      comments: [
        { name: '오후3시', text: '유튜브는 Data API 업로드 됩니다. 다만 신규 프로젝트는 심사 통과 전까지 하루 업로드 제한이 걸립니다.', at: '2026-12-16 13:02' },
      ],
    },
    {
      id: 'p6', cat: 'ai',
      title: '상품 상세페이지 200개 GPT로 다시 쓴 뒤 전환율 비교',
      preview: '같은 상품, 같은 가격, 문구만 바꿨습니다. 4주간 A/B로 돌린 결과와, AI 문구가 오히려 역효과였던 카테고리를 정리했습니다.',
      author: '리라이팅', date: '2026-12-14', views: 1890, likes: 133,
      body: `
        <p>상세페이지 200개를 GPT로 다시 썼습니다. “AI가 쓴 티가 나면 역효과”라는 말이 많아서, 절반은 그대로 두고 A/B로 비교했습니다.</p>
        <h3>조건</h3>
        <ul>
          <li>대상: 잡화 200종 (가격대 9,900~39,000원)</li>
          <li>기간: 4주, 트래픽은 광고로 균등 배분</li>
          <li>측정: 상세페이지 체류, 장바구니, 구매 전환</li>
        </ul>
        <h3>결과</h3>
        <ul>
          <li>전환율 2.8% → 3.1% (+0.3%p, 약 11% 상대 상승)</li>
          <li>장바구니율은 거의 변화 없음 (12.4% → 12.6%)</li>
          <li>체류시간은 오히려 8% 짧아짐 — 필요한 정보가 위로 올라온 효과</li>
        </ul>
        <h3>역효과였던 것</h3>
        <p>향·촉감처럼 <strong>직접 만져야 아는 카테고리</strong>는 AI 문구가 감점이었습니다(전환 -0.4%p). 형용사가 늘어나는데 신뢰가 안 붙습니다. 이런 상품은 실사용 후기 한 줄이 훨씬 셉니다.</p>
        <pre><code>프롬프트 골격:
1) 사실만: 스펙·사이즈·소재 (고치지 말 것)
2) 3줄 요약: 누구에게 맞는지 / 안 맞는지
3) 첫 문단에 결론 1줄, 그 아래 근거 3개
4) 금지어: 최고, 완벽, 압도적</code></pre>
        <blockquote>AI 문구는 “정보를 위로 올리는” 데 강하고, “감성을 만드는” 데 약합니다. 카테고리별로 나눠 쓰세요.</blockquote>`,
      comments: [
        { name: '템플릿공장', text: '금지어 목록이 핵심이네요. 저도 “완벽” 지우고 다시 돌려봐야겠습니다.', at: '2026-12-14 19:15' },
        { name: '1인사업러', text: '향 쪽은 진짜 그렇습니다. 저는 후기 캡처가 전환에 제일 컸어요.', at: '2026-12-15 07:48' },
      ],
    },
    {
      id: 'p7', cat: 'money',
      title: '애드센스 3번 떨어지고 통과한 체크리스트 (2026년 기준)',
      preview: '“콘텐츠 부족”으로 세 번 반려됐습니다. 결국 통과시킨 건 글 개수가 아니라 페이지 구조였습니다. 반려 사유별로 뭘 고쳤는지 남깁니다.',
      author: '애드센스생존자', date: '2026-12-14', views: 2260, likes: 158,
      body: `
        <p>블로그를 3년 운영하다 애드센스에 세 번 떨어졌습니다. 매번 사유는 “가치가 낮은 콘텐츠”. 마지막에 통과시킨 방법을 정리합니다.</p>
        <h3>반려 사유별로 실제로 고친 것</h3>
        <ol>
          <li><strong>1차</strong> — 글 12개, 전부 800자 내외. → 글 수를 30개로 늘렸지만 또 반려.</li>
          <li><strong>2차</strong> — 정책 페이지 부재. 개인정보처리방침·문의·소개를 만들었지만 또 반려.</li>
          <li><strong>3차</strong> — 검색으로 유입되는 글 0개. 여기서 문제를 알았습니다.</li>
        </ol>
        <h3>통과시킨 실제 변경</h3>
        <ul>
          <li>검색 유입이 있는 글 8개만 남기고 나머지를 비공개 처리</li>
          <li>그 8개를 2,500자 이상으로 보강 (직접 쓴 표·계산 포함)</li>
          <li>글마다 관련 글 3개 연결, 사이트맵 제출</li>
          <li>자동 생성 글 전부 삭제</li>
        </ul>
        <p>재심사 요청 후 <strong>6일 만에 승인</strong>됐습니다. 글 개수는 30개 → 8개로 줄었는데 통과했습니다.</p>
        <blockquote>심사는 “얼마나 많이 썼나”가 아니라 “검색에서 누가 실제로 찾아오나”를 봅니다. 유입 없는 글은 자산이 아니라 부채였습니다.</blockquote>
        <p>승인 후 RPM은 초기 2~3달러대, 6개월 뒤 4달러 후반까지 올라왔습니다.</p>`,
      comments: [
        { name: '초보자A', text: '저 지금 2차 반려 상태인데, 유입 0개 글부터 정리해봐야겠네요.', at: '2026-12-14 21:33' },
      ],
    },
    {
      id: 'p8', cat: 'qna',
      title: 'n8n 셀프호스팅 vs Make, 월 3만 원 예산이면 뭐가 낫나요?',
      preview: '워크플로 6개 정도 돌립니다. n8n은 무료지만 서버값이 들고, Make는 편하지만 실행 수가 금방 찹니다. 3만 원 예산에서 뭐가 나을까요.',
      author: '예산3만원', date: '2026-12-13', views: 733, likes: 29,
      body: `
        <p>지금 Make 무료 플랜으로 월 1,000 오퍼레이션을 쓰는데 12일 만에 다 씁니다. 6개 워크플로, 하루 실행 60~80회 정도입니다.</p>
        <h3>고민</h3>
        <ul>
          <li>n8n 셀프호스팅: 소프트웨어 무료, VPS 월 6~9천 원. 대신 업데이트·백업을 제가 해야 함</li>
          <li>Make Core: 월 $9. 실행 수는 넉넉하지만 이후 워크플로가 늘면 또 올려야 함</li>
          <li>n8n Cloud Starter: 월 $24 — 예산 초과</li>
        </ul>
        <p>서버는 처음 다뤄봅니다. 유지보수 스트레스가 어느 정도인지가 제일 궁금합니다.</p>`,
      comments: [
        { name: '자동화하는_김', text: '6개 워크플로면 VPS 한 대로 충분합니다. 다만 백업을 안 해두면 업데이트 한 번에 날립니다. 주 1회 export 자동화는 필수예요.', at: '2026-12-13 16:20' },
        { name: '오후3시', text: '처음이면 Make로 3개월 버티고, 뭐가 아쉬운지 확인한 뒤 옮기는 걸 추천합니다. 옮기는 건 하루면 됩니다.', at: '2026-12-13 18:02' },
      ],
    },
    {
      id: 'p9', cat: 'ai',
      title: 'GPTs로 CS 답변 초안 90% 자동화한 세팅 공유',
      preview: '하루 20건 문의에 40분씩 쓰던 시간이 5분으로 줄었습니다. 답변 품질이 떨어지지 않게 막은 장치 세 가지를 공유합니다.',
      author: '1인사업러', date: '2026-12-13', views: 1540, likes: 88,
      body: `
        <p>1인 쇼핑몰에서 하루 15~25건 문의를 받습니다. 전부 사람이 쓰면 40분, 그런데 그 40분이 매일 사라집니다.</p>
        <h3>세팅</h3>
        <ol>
          <li>문의 내용 + 주문 정보(상품·상태·수령일)를 한 프롬프트로 붙임</li>
          <li>GPTs에 <strong>답변 규칙 12개</strong>와 <strong>금지 표현 목록</strong>을 넣어둠</li>
          <li>초안을 슬랙으로 받아 검수 후 발송</li>
        </ol>
        <h3>품질이 안 떨어지게 막은 장치</h3>
        <ul>
          <li>없는 정보는 만들지 말고 “확인 후 안내” 문구로 고정</li>
          <li>환불·교환은 초안만 만들고 반드시 사람이 승인</li>
          <li>같은 문의 유형은 이전 답변을 참조로 넣어 톤 통일</li>
        </ul>
        <p>결과: 초안 채택률 90%, 수정이 필요한 건 주로 배송 지연 안내였습니다. 실제 문의 응대 시간은 40분 → 5분.</p>
        <blockquote>“모르면 모른다고 답하기” 규칙 하나가 CS 자동화의 90%입니다. 이걸 빼면 이상한 확신으로 답합니다.</blockquote>
        <p>GPTs 설정 텍스트는 무료 자료실의 프롬프트 모음집에 넣어두었습니다.</p>`,
      comments: [
        { name: '리라이팅', text: '환불만 사람 승인으로 남긴 게 현실적이네요. 저도 그렇게 나눠야겠습니다.', at: '2026-12-13 20:11' },
      ],
    },
  ];

  const BOOKS = [
    {
      id: 'b1', cover: 'cover-1',
      kicker: 'PiTree Playbook 01',
      title: '1인 사업자를 위한 AI·자동화 실전 파이프라인',
      sub: '주문·CS·콘텐츠를 하루 30분으로 줄인 12개 워크플로. 카페24·스마트스토어 기준.',
      price: 19000, was: 24000, pages: 128, updated: '2026.12',
      toc: [
        '자동화를 어디부터 손대야 하는가 — 30분 진단',
        '주문 수집: 웹훅 + 재조회 안전망 만들기',
        'CS 초안 자동화와 사람이 남겨야 할 지점',
        '콘텐츠 발행: 초안 생성부터 예약까지',
        '실패 로그 읽는 법 — 재시도·알림 설계',
        '월 비용 3만 원 이하로 유지하는 조합',
        '워크플로 12개 전체 도면과 JSON',
        '3개월 운영 후기와 손댄 부분',
      ],
      excerpt: '<strong>“자동화는 일을 줄이는 게 아니라, 실패를 눈에 보이게 만드는 일입니다.”</strong><br><br>1장에서는 하루 30분이 어디로 새는지부터 확인합니다. 대부분의 1인 사업자는 주문 수집(30%), CS(40%), 콘텐츠(30%) 순으로 시간을 씁니다. 이 중 자동화 효율이 가장 높은 건 주문 수집이고, 가장 위험한 건 CS입니다. CS는 잘못 자동화하면 고객이 먼저 알아챕니다.',
    },
    {
      id: 'b2', cover: 'cover-2',
      kicker: 'PiTree Playbook 02',
      title: '무자본 숏폼·블로그 자동화 세팅 가이드',
      sub: '계정 1개로 시작해 3개월 안에 트래픽을 만드는 순서. 초기 비용 0원 세팅.',
      price: 22000, was: 28000, pages: 96, updated: '2026.12',
      toc: [
        '무자본으로 시작할 때 버려야 할 것 3가지',
        '주제 선정: 경쟁이 아니라 “내 로그”에서 뽑기',
        '숏폼 1편을 12개 조각으로 쪼개는 법',
        '블로그 자동 발행 파이프라인 (초안·검수·예약)',
        '플랫폼별 반려 사유와 실제 대처',
        '3개월 트래픽 곡선과 손익분기',
        '광고·제휴를 붙이는 순서와 표기 규칙',
      ],
      excerpt: '<strong>“첫 3개월은 조회수가 아니라 ‘만들 수 있는 상태’를 목표로 잡습니다.”</strong><br><br>자동화 세팅이 끝나면 하루 20분으로 2편이 나갑니다. 그때부터가 진짜 시작입니다. 이 가이드는 세팅 그 자체보다, 세팅이 끝난 뒤 무엇을 측정하고 무엇을 버릴지를 다룹니다.',
    },
    {
      id: 'b3', cover: 'cover-3',
      kicker: 'PiTree Playbook 03',
      title: 'AI 커뮤니티 & 디지털 상품 수익화 플레이북',
      sub: '첫 100명을 모으고 첫 100만 원을 만드는 실전 런북. 게시판·무료자료·전자책 퍼널 설계.',
      price: 27000, was: 34000, pages: 152, updated: '2026.12',
      toc: [
        '왜 커뮤니티인가 — 재구매가 없는 상품의 한계',
        '게시판 구조 설계: 카테고리와 글 규칙',
        '첫 100명을 데려오는 4주 계획',
        '무료 자료 → 회원 → 유료 전환 설계',
        '전자책 가격·구성·검수 체크리스트',
        '운영 자동화: 알림·요약·모더레이션',
        'VIP 멤버십과 반복 수익 구조',
        '6개월 운영 회고와 실패한 시도들',
      ],
      excerpt: '<strong>“커뮤니티는 사람을 모으는 일이 아니라, 남길 이유를 만드는 일입니다.”</strong><br><br>첫 100명은 광고로 오지 않습니다. 이미 비슷한 문제를 겪는 사람이 모여 있는 곳에서, 그 문제를 실제로 푼 기록을 보여줄 때 옵니다. 이 플레이북은 4주 동안 무엇을 어떤 순서로 올릴지 날짜 단위로 정리합니다.',
    },
  ];

  const RESOURCES = [
    {
      id: 'r1', title: 'AI 자동화 체크리스트 42항목',
      desc: '지금 돌리는 자동화가 어디서 새는지 10분 만에 점검합니다. 실패 대처·백업·비용 항목 포함.',
      format: 'MD', size: '18KB', downloads: '1,204',
      content: `# AI 자동화 체크리스트 42항목 (파이트리.ai)

## A. 수집 단계
1. 트리거가 죽었을 때를 감지하는가?
2. 중복 처리를 막는 키(주문번호·메시지ID)가 있는가?
3. 빈 입력(빈 배열)일 때 조기 종료하는가?
4. 원본 데이터를 30일 이상 보관하는가?
5. 수집 실패 시 알림이 오는가?

## B. 처리 단계
6. 외부 API 타임아웃을 설정했는가? (10~30초)
7. 재시도는 2회, 간격은 두었는가?
8. 입력 텍스트 길이를 잘라 보내는가?
9. 프롬프트에 "모르면 모른다"를 넣었는가?
10. 결과 검증(스키마) 단계가 있는가?
11. 같은 입력을 다시 돌렸을 때 같은 결과인가? (멱등성)
12. 비용이 하루 얼마 나가는지 아는가?

## C. 발송 단계
13. 발송 실패 로그를 남기는가?
14. 사람이 마지막 확인을 하는 지점이 정해져 있는가?
15. 고객에게 나가는 문구는 검수 후 발송인가?
16. 야간 발송 제한 시간이 있는가?

## D. 안전망
17. 주기 재조회(15분~1시간)가 있는가?
18. 주 1회 워크플로 export 백업이 있는가?
19. 자격증명 만료일을 아는가?
20. 실패한 실행을 모아 보는 화면이 있는가?
21. 담당자가 없을 때 멈추는 조건이 있는가?

## E. 비용·운영
22. 월 고정비와 변동비를 나눠 적었는가?
23. 무료 한도 소진 시 동작이 정의되어 있는가?
24. 대체 도구 1개를 정해두었는가?
25. 문서화(누가 봐도 다시 세울 수 있는가)?

## F. 보안·개인정보
26. 고객 개인정보를 로그에 남기지 않는가?
27. API 키는 코드가 아니라 자격증명 저장소에 있는가?
28. 접근 권한이 최소인가?
29. 외부로 보내는 데이터 범위를 설명할 수 있는가?

## G. 측정
30. 절약된 시간을 숫자로 아는가?
31. 오류율을 주 단위로 보는가?
32. 사람이 손댄 비율을 보는가?

## H. 확장 준비
33. 워크플로가 6개를 넘으면 이름 규칙이 있는가?
34. 공통 로직을 서브워크플로로 뺐는가?
35. 환경(테스트/운영)을 나눴는가?

## I. 콘텐츠 자동화
36. 생성 문구에 금지어 목록이 있는가?
37. 사실 정보(가격·스펙)는 코드에서 주입하는가?
38. 예약 발행 실패 시 알림이 오는가?
39. 플랫폼별 반려 사유를 기록하는가?

## J. 정리
40. 안 쓰는 자동화를 끄는 날이 있는가?
41. 3개월마다 권한·키를 점검하는가?
42. 내가 없어도 3일은 돌아가는가?

---
파이트리.ai · 무료 자료 01
`,
    },
    {
      id: 'r2', title: '업무용 프롬프트 50선',
      desc: 'CS 답변, 상세페이지, 요약, 기획안까지. 그대로 붙여 쓰는 프롬프트와 금지어 목록.',
      format: 'MD', size: '26KB', downloads: '2,031',
      content: `# 업무용 프롬프트 50선 (파이트리.ai)

## 공통 규칙 (모든 프롬프트 앞에 붙이기)
- 모르는 정보는 만들지 말고 "확인 후 안내"로 답한다.
- 숫자·가격·날짜는 내가 준 값만 쓴다.
- 결과는 한국어, 3줄 요약 → 근거 순서로.

## 1. CS 답변 초안
다음 문의에 답하는 초안을 써줘.
[문의] {문의 내용}
[주문] 상품: {상품명} / 상태: {배송상태} / 주문일: {날짜}
조건: 200자 이내, 사과는 한 번만, 다음 행동을 마지막 줄에 명시.
환불·교환 요청이면 초안만 쓰고 "사람 승인 필요"를 맨 위에 표시해.

## 2. 상품 상세페이지 재작성
[상품] {상품명} / {스펙 나열}
1) 사실 정보는 그대로 유지
2) 첫 문단에 결론 1줄
3) 누구에게 맞는지 / 안 맞는지 각 3줄
4) 금지어: 최고, 완벽, 압도적, 혁신적

## 3. 뉴스레터 3줄 요약
다음 글을 3줄로 요약해줘. 광고·스폰서 문장은 제외.
마지막에 "오늘 할 일" 1개를 제안해줘.
[본문] {텍스트}

## 4. 회의록 → 액션 아이템
[회의록] {텍스트}
표로 정리: 담당 / 할 일 / 기한. 담당이 불명확하면 "미정"으로.

## 5. 블로그 글 구조 잡기
주제: {주제} / 독자: {독자}
구성: 도입(문제) - 본론 3개(각 근거 포함) - 결론(실행 3단계)
소제목만 먼저 뽑고, 내가 승인하면 본문을 써.

## 6~50
(이하 동일 형식으로 45개 수록: 숏폼 대본, 랜딩 카피, 가격 비교표,
이메일 팔로업, 반려 사유 대응, 고객 후기 요약, 상품명 20개,
경쟁사 분석, 채용 공고, 계약서 요약, 회의 초대 메일 등)

---
파이트리.ai · 무료 자료 02
`,
    },
    {
      id: 'r3', title: '숏폼 대본 템플릿 10종',
      desc: '3초 훅부터 마지막 CTA까지. 자동화 로그·정보형·질문형 등 포맷별 대본 뼈대.',
      format: 'MD', size: '14KB', downloads: '876',
      content: `# 숏폼 대본 템플릿 10종 (파이트리.ai)

## 템플릿 1 — 자동화 로그형
[0-3초 훅] "이거 손으로 하면 하루 40분입니다."
[3-10초] 문제 상황 화면 (Before)
[10-25초] 자동화 후 화면 (After) + 숫자 1개
[25-35초] 핵심 세팅 1가지만 설명
[35-45초] CTA: "전체 세팅은 프로필 링크"

## 템플릿 2 — 실패 공유형
[훅] "이 자동화, 3번 깨졌습니다."
[본문] 실패 원인 → 고친 것 → 결과
[CTA] "같은 데서 막히면 댓글 주세요"

## 템플릿 3 — 숫자 공개형
[훅] "6개월에 129건 팔았습니다. 실수령은 이렇습니다."
[본문] 매출 → 비용 → 실수령 → 배운 것

## 템플릿 4 — 비교형
[훅] "A vs B, 월 3만 원이면 뭐가 나을까요?"
[본문] 기준 3개로 비교 → 결론 1개

## 템플릿 5 — 체크리스트형
[훅] "이거 5개 중 2개만 해도 절반은 막습니다."
[본문] 5개 항목 빠르게

## 템플릿 6 — 질문 답변형
[훅] "Q. 숏폼 자동 업로드 지금도 되나요?"
[본문] 짧은 답 → 조건 → 예외

## 7~10
(가격 인상 후기형 / 도구 소개형 / 하루 루틴형 / 반박형)

---
파이트리.ai · 무료 자료 03
`,
    },
    {
      id: 'r4', title: '쇼핑몰 자동화 점검표 (카페24·스마트스토어)',
      desc: '주문 수집·재고·CS·정산까지. 주문이 늘어나기 전에 미리 막아야 하는 구멍 목록.',
      format: 'MD', size: '12KB', downloads: '642',
      content: `# 쇼핑몰 자동화 점검표 (파이트리.ai)

## 주문
- [ ] 주문 알림이 시트/ERP로 자동 적재되는가
- [ ] 웹훅 끊김을 대비한 주기 재조회가 있는가
- [ ] 주문번호 기준 중복 방지가 있는가
- [ ] 취소·환불 주문이 자동으로 상태 변경되는가

## 배송
- [ ] 운송장 등록이 자동인가
- [ ] 배송 지연 건이 따로 모이는가
- [ ] 수령일 기준 자동 안내 문자가 나가는가

## CS
- [ ] 문의 유형 분류가 되는가
- [ ] 초안 자동 생성 + 사람 승인 구조인가
- [ ] 환불·교환은 반드시 사람이 승인하는가

## 재고
- [ ] 안전재고 이하 알림이 있는가
- [ ] 품절 상품이 자동으로 숨김 처리되는가

## 정산
- [ ] 월 정산 내역을 자동으로 백업하는가
- [ ] 수수료·배송비를 항목별로 나눠 보는가

## 백업
- [ ] 주 1회 데이터 export
- [ ] 자동화 워크플로 export
- [ ] 계정 2단계 인증

---
파이트리.ai · 무료 자료 04
`,
    },
  ];

  /* ---------------------------------------------------
     상태
     --------------------------------------------------- */
  try {
    if (new URLSearchParams(location.search).has('reset')) {
      Object.values(KEY).forEach(k => localStorage.removeItem(k));
    }
  } catch (e) {}

  const state = {
    user: read(KEY.user, null),
    userPosts: read(KEY.posts, []),
    comments: read(KEY.comments, {}),
    likes: read(KEY.likes, []),
    purchases: read(KEY.purchases, []),
    savedRes: read(KEY.saves, []),
    viewDelta: {},
    cat: 'all',
    query: '',
    view: 'community',
  };

  const allPosts = () => [...state.userPosts, ...SEED_POSTS];

  const postById = (id) => allPosts().find(p => p.id === id);

  const commentsFor = (id) => {
    const seed = (SEED_POSTS.find(p => p.id === id) || {}).comments || [];
    return [...seed, ...(state.comments[id] || [])];
  };
  const commentCount = (id) => commentsFor(id).length;
  const likeCount = (id) => {
    const p = postById(id);
    return (p ? p.likes : 0) + (state.likes.includes(id) ? 1 : 0);
  };
  const viewCount = (id) => {
    const p = postById(id);
    return (p ? p.views : 0) + (state.viewDelta[id] || 0);
  };

  const timeAgo = (dateStr) => {
    const t = new Date(dateStr.replace(' ', 'T') + (dateStr.length <= 10 ? 'T00:00:00' : '')).getTime();
    const diff = Date.now() - t;
    if (isNaN(diff) || diff < 0) return dateStr;
    const m = Math.floor(diff / 60000);
    if (m < 1) return '방금 전';
    if (m < 60) return m + '분 전';
    const h = Math.floor(m / 60);
    if (h < 24) return h + '시간 전';
    const d = Math.floor(h / 24);
    if (d < 8) return d + '일 전';
    return dateStr.slice(0, 10).replace(/-/g, '.');
  };
  const fmtDate = (dateStr) => dateStr.slice(0, 10).replace(/-/g, '.');
  const fmtPrice = (n) => n.toLocaleString('ko-KR') + '원';
  const initial = (name) => (String(name || '?').trim()[0] || '?');

  /* ---------------------------------------------------
     라우팅
     --------------------------------------------------- */
  const VIEWS = ['community', 'books', 'free'];

  function setView(view) {
    if (!VIEWS.includes(view)) view = 'community';
    state.view = view;
    VIEWS.forEach(v => { $('#view-' + v).hidden = v !== view; });
    $$('.nav-link').forEach(a => a.classList.toggle('is-active', a.dataset.nav === view));
    document.title = view === 'community'
      ? '파이트리.ai — AI·자동화 실전 기록 커뮤니티'
      : view === 'books'
        ? '전자책 · 파이트리.ai'
        : '무료 자료 · 파이트리.ai';
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'auto' : 'auto' });
  }

  function route() {
    const h = (location.hash || '#community').replace('#', '').split('?')[0];
    setView(VIEWS.includes(h) ? h : 'community');
    if (!root.hidden) closeModal();
  }

  /* ---------------------------------------------------
     헤더 · 사이드바
     --------------------------------------------------- */
  function renderAuth() {
    const area = $('#authArea');
    if (!state.user) {
      area.innerHTML = '<button class="btn btn-primary" type="button" id="loginBtn">로그인 / 회원가입</button>';
      $('#loginBtn').addEventListener('click', () => openAuth('login'));
      return;
    }
    area.innerHTML = `
      <button class="user-chip" type="button" id="userChip" aria-haspopup="menu" aria-expanded="false">
        <span class="avatar">${esc(initial(state.user.nickname))}</span>
        <span class="chip-name">${esc(state.user.nickname)}</span>
      </button>`;
    const chip = $('#userChip');
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = $('.user-menu', area);
      if (open) { open.remove(); chip.setAttribute('aria-expanded', 'false'); return; }
      chip.setAttribute('aria-expanded', 'true');
      const menu = document.createElement('div');
      menu.className = 'user-menu';
      menu.setAttribute('role', 'menu');
      menu.innerHTML = `
        <div class="user-menu-head">
          <p class="user-menu-name">${esc(state.user.nickname)}</p>
          <p class="user-menu-mail">${esc(state.user.email)}</p>
        </div>
        <button type="button" data-act="library" role="menuitem">내 서재</button>
        <button type="button" data-act="free" role="menuitem">무료 자료</button>
        <button type="button" data-act="reset" role="menuitem">데모 초기화</button>
        <button type="button" data-act="logout" role="menuitem">로그아웃</button>`;
      area.appendChild(menu);
      menu.addEventListener('click', (ev) => {
        const act = ev.target.closest('button[data-act]');
        if (!act) return;
        menu.remove();
        chip.setAttribute('aria-expanded', 'false');
        if (act.dataset.act === 'logout') { logout(); }
        else if (act.dataset.act === 'library') { openLibrary(); }
        else if (act.dataset.act === 'free') { location.hash = '#free'; }
        else if (act.dataset.act === 'reset') { resetDemo(); }
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#authArea')) {
      const m = $('.user-menu');
      if (m) { m.remove(); const c = $('#userChip'); if (c) c.setAttribute('aria-expanded', 'false'); }
    }
  });

  function renderSideCta() {
    const box = $('#sideCta');
    if (!box) return;
    if (state.user) {
      box.innerHTML = `
        <div class="cta-user">
          <span class="avatar">${esc(initial(state.user.nickname))}</span>
          <div><strong>${esc(state.user.nickname)}님</strong><span>회원 전용 자료가 열려 있습니다</span></div>
        </div>
        <h3>전자책 3종을 회원가로 보고 계세요</h3>
        <p>무료 자료 4종은 이미 받을 수 있습니다. 전자책은 결제 후 내 서재에서 계속 열람됩니다.</p>
        <a class="btn btn-sm" href="#books">전자책 보기</a>`;
    } else {
      box.innerHTML = `
        <h3>3초 가입하면 무료 자료 4종이 바로 열립니다</h3>
        <p>체크리스트·프롬프트 50선·대본 템플릿·쇼핑몰 점검표. 카드 없이 가입만 하면 됩니다.</p>
        <button class="btn btn-sm" type="button" data-open-auth="signup">무료로 가입하기</button>`;
    }
  }

  function renderRank() {
    const list = $('#rankList');
    if (!list) return;
    const top = allPosts()
      .slice()
      .sort((a, b) => viewCount(b.id) - viewCount(a.id))
      .slice(0, 5);
    list.innerHTML = top.map(p => `<li><button type="button" data-open-post="${p.id}">${esc(p.title)}</button></li>`).join('');
  }

  /* ---------------------------------------------------
     커뮤니티 피드
     --------------------------------------------------- */
  function renderPills() {
    const box = $('#categoryPills');
    box.innerHTML = CATS.map(c => {
      const n = c.id === 'all' ? allPosts().length : allPosts().filter(p => p.cat === c.id).length;
      return `<button class="pill${state.cat === c.id ? ' is-active' : ''}" type="button" role="tab"
        aria-selected="${state.cat === c.id}" data-cat="${c.id}">${esc(c.label)}<span class="pill-count">${n}</span></button>`;
    }).join('');
  }

  function visiblePosts() {
    const q = state.query.trim().toLowerCase();
    let list = allPosts().filter(p => state.cat === 'all' || p.cat === state.cat);
    if (q) {
      list = list.filter(p =>
        (p.title + ' ' + p.preview + ' ' + (p.author || '') + ' ' + (p.body || '').replace(/<[^>]+>/g, ' '))
          .toLowerCase().includes(q));
    }
    return list.sort((a, b) => {
      if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
      return (b.date || '').localeCompare(a.date || '');
    });
  }

  const ICON_EYE = '<svg viewBox="0 0 20 20" fill="none"><path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z" stroke="currentColor" stroke-width="1.4"/><circle cx="10" cy="10" r="2.1" stroke="currentColor" stroke-width="1.4"/></svg>';
  const ICON_LIKE = '<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.5s-6-3.6-6-7.6A3.4 3.4 0 0 1 10 6.6a3.4 3.4 0 0 1 6 2.3c0 4-6 7.6-6 7.6Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  const ICON_COMMENT = '<svg viewBox="0 0 20 20" fill="none"><path d="M4 5.5h12v8H9l-3.6 2.6v-2.6H4v-8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';

  const AD_INLINE = `<div class="ad-slot ad-slot-inline" aria-label="광고 영역"><span class="ad-tag">AD</span><span>Google AdSense 광고 영역 · 피드 중간</span></div>`;

  function renderFeed() {
    const feed = $('#feed');
    const posts = visiblePosts();
    const cards = posts.map(p => {
      const cat = catOf(p.cat);
      return `
      <button class="post-card" type="button" data-open-post="${p.id}">
        <div class="post-top">
          <span class="tag ${cat.cls || 'tag-notice'}">${esc(cat.label)}</span>
          ${p.pinned ? '<span class="post-badge">고정</span>' : ''}
          ${p.mine ? '<span class="post-badge">내 글</span>' : ''}
        </div>
        <div class="post-title">${esc(p.title)}</div>
        <div class="post-preview">${esc(p.preview)}</div>
        <div class="post-meta">
          <span class="who"><span class="avatar">${esc(initial(p.author))}</span>${esc(p.author)}</span>
          <span class="meta-sep"></span>
          <span>${timeAgo(p.date)}</span>
          <span class="meta-sep"></span>
          <span class="meta-num">${ICON_EYE}${viewCount(p.id).toLocaleString('ko-KR')}</span>
          <span class="meta-num">${ICON_LIKE}${likeCount(p.id)}</span>
          <span class="meta-num">${ICON_COMMENT}${commentCount(p.id)}</span>
        </div>
      </button>`;
    });
    if (cards.length > 3) cards.splice(3, 0, AD_INLINE);
    feed.innerHTML = cards.join('');
    $('#feedEmpty').hidden = posts.length > 0;
  }

  function renderCommunity() {
    renderPills();
    renderFeed();
    renderRank();
    renderSideCta();
  }

  /* ---------------------------------------------------
     전자책
     --------------------------------------------------- */
  const NODES_SVG = `<svg class="cover-nodes" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 25.4v-6.8M14.4 12.6 9.6 9M17.6 12.6 22.4 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="16" cy="16" r="2.4" fill="currentColor"/>
      <circle cx="16" cy="25.4" r="1.8" fill="currentColor"/>
      <circle cx="9" cy="8" r="1.9" fill="currentColor"/>
      <circle cx="23" cy="8" r="1.9" fill="currentColor"/>
    </svg>`;

  const isOwned = (id) => state.purchases.includes(id);

  function renderBooks() {
    const grid = $('#bookGrid');
    if (!grid) return;
    grid.innerHTML = BOOKS.map(b => {
      const owned = isOwned(b.id);
      return `
      <article class="book-card" data-book="${b.id}">
        <div class="cover ${b.cover}">
          <div>
            <p class="cover-kicker">${esc(b.kicker)}</p>
            <p class="cover-title">${esc(b.title)}</p>
          </div>
          <div class="cover-foot">
            <span class="cover-brand">파이트리.ai</span>
            ${NODES_SVG}
          </div>
        </div>
        <div class="book-body">
          <div class="book-head">
            <span class="book-status${owned ? ' owned' : ''}">${owned ? '구매 완료' : '회원 전용'}</span>
            <span style="font-size:12px;color:var(--muted-2)">${b.pages}p · ${esc(b.updated)} 개정</span>
          </div>
          <h3 class="book-title">${esc(b.title)}</h3>
          <p class="book-sub">${esc(b.sub)}</p>
          <div class="book-price">
            <span class="price-now">${fmtPrice(b.price)}</span>
            <span class="price-was">${fmtPrice(b.was)}</span>
          </div>
          <div class="book-actions">
            <button class="btn btn-outline" type="button" data-preview="${b.id}">목차/미리보기</button>
            <button class="btn ${owned ? 'btn-dark' : 'btn-primary'}" type="button" data-buy="${b.id}">${owned ? '내 서재' : '구매하기'}</button>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------------------------------------------------
     무료 자료
     --------------------------------------------------- */
  const DOC_ICON = '<svg viewBox="0 0 24 24" fill="none"><path d="M7 3.5h7l4 4v13H7v-17Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 3.5v4h4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.6 12h6M9.6 15.2h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  function renderFree() {
    const grid = $('#freeGrid');
    if (!grid) return;
    grid.innerHTML = RESOURCES.map(r => {
      const got = state.savedRes.includes(r.id);
      return `
      <article class="free-card">
        <div class="free-icon">${DOC_ICON}</div>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.desc)}</p>
        <div class="free-meta">
          <span class="chip">${esc(r.format)}</span>
          <span>${esc(r.size)}</span>
          <span class="meta-sep"></span>
          <span>${esc(r.downloads)}명 받음</span>
        </div>
        <button class="btn ${got ? 'btn-outline' : 'btn-primary'} btn-sm" type="button" data-res="${r.id}">
          ${got ? '다시 받기' : (state.user ? '받기' : '로그인하고 받기')}
        </button>
      </article>`;
    }).join('');
  }

  /* ---------------------------------------------------
     모달
     --------------------------------------------------- */
  const root = $('#modalRoot');
  const panel = $('#modalPanel');
  let lastFocus = null;

  function openModal(html, opts = {}) {
    lastFocus = document.activeElement;
    panel.className = 'modal-panel' + (opts.size === 'wide' ? ' modal-wide' : opts.size === 'narrow' ? ' modal-narrow' : '');
    panel.innerHTML = `
      <button class="modal-close" type="button" aria-label="닫기" data-close-modal>
        <svg viewBox="0 0 20 20" fill="none"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      </button>
      ${html}`;
    root.hidden = false;
    document.body.style.overflow = 'hidden';
    panel.scrollTop = 0;
    const focusable = panel.querySelector('input, textarea, select, button:not(.modal-close), a[href]');
    if (opts.focus !== false && focusable) focusable.focus({ preventScroll: true });
    panel.focus({ preventScroll: true });
  }

  function closeModal() {
    root.hidden = true;
    panel.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !root.hidden) closeModal();
  });

  /* --- toast --- */
  function toast(msg, ok) {
    const wrap = $('#toastWrap');
    const el = document.createElement('div');
    el.className = 'toast' + (ok ? ' ok' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .25s'; el.style.opacity = '0'; }, 2400);
    setTimeout(() => el.remove(), 2750);
  }

  /* --- 로그인/회원가입 --- */
  function openAuth(mode = 'login', noticeText = '') {
    const isSignup = mode === 'signup';
    openModal(`
      <p class="modal-eyebrow">파이트리.ai 회원</p>
      <h2 class="modal-title" id="modalTitle">${isSignup ? '회원가입' : '로그인'}</h2>
      <p class="modal-sub">${isSignup ? '이메일과 닉네임만 있으면 3초면 끝납니다. 카드 정보는 필요 없습니다.' : '데모 계정으로 바로 들어와 커뮤니티와 전자책 흐름을 확인해 보세요.'}</p>
      ${noticeText ? `<div class="notice" style="margin-top:16px"><span aria-hidden="true">🔒</span><span>${esc(noticeText)}</span></div>` : ''}
      <div class="auth-tabs" role="tablist">
        <button class="auth-tab${isSignup ? '' : ' is-active'}" type="button" data-auth-tab="login">로그인</button>
        <button class="auth-tab${isSignup ? ' is-active' : ''}" type="button" data-auth-tab="signup">회원가입</button>
      </div>
      <form id="authForm" novalidate>
        <div class="field">
          <label for="authNick">닉네임</label>
          <input id="authNick" name="nickname" type="text" maxlength="16" placeholder="예: 자동화하는_김" autocomplete="nickname" required>
        </div>
        <div class="field">
          <label for="authEmail">이메일</label>
          <input id="authEmail" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
          <p class="field-hint">데모이므로 실제 메일은 발송되지 않습니다.</p>
        </div>
        <button class="btn btn-primary btn-block btn-lg" type="submit" style="margin-top:6px">${isSignup ? '가입하고 시작하기' : '로그인'}</button>
      </form>
      <div class="auth-divider">또는</div>
      <button class="btn btn-outline btn-block" type="button" id="demoBtn">데모 계정으로 1초 로그인</button>
      <p class="field-hint" style="margin-top:14px;text-align:center">로그인 정보는 이 브라우저(localStorage)에만 저장되는 데모입니다.</p>
    `, { size: 'narrow' });

    $$('[data-auth-tab]').forEach(t => t.addEventListener('click', () => {
      const tab = t.dataset.authTab;
      $$('.auth-tab').forEach(x => x.classList.toggle('is-active', x.dataset.authTab === tab));
      $('#modalTitle').textContent = tab === 'signup' ? '회원가입' : '로그인';
      if (tab === 'signup') openAuth('signup', noticeText);
    }));

    $('#demoBtn').addEventListener('click', () => {
      state.user = { nickname: '데모회원', email: 'demo@pitree.ai' };
      write(KEY.user, state.user);
      afterLogin('데모 계정으로 로그인했습니다');
    });

    $('#authForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nick = $('#authNick').value.trim();
      const email = $('#authEmail').value.trim();
      if (!nick) { $('#authNick').focus(); toast('닉네임을 입력해 주세요'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { $('#authEmail').focus(); toast('이메일 형식을 확인해 주세요'); return; }
      state.user = { nickname: nick, email };
      write(KEY.user, state.user);
      afterLogin(`${nick}님, 환영합니다`);
    });
  }

  function afterLogin(msg) {
    renderAuth();
    renderSideCta();
    renderFree();
    renderBooks();
    closeModal();
    toast(msg, true);
    const next = pendingAction;
    pendingAction = null;
    if (typeof next === 'function') setTimeout(next, 80);
  }

  function resetDemo() {
    Object.values(KEY).forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    try { localStorage.removeItem('pitree.seenIntro'); } catch (e) {}
    location.reload();
  }

  function logout() {
    state.user = null;
    write(KEY.user, null);
    renderAuth();
    renderSideCta();
    renderFree();
    renderBooks();
    toast('로그아웃했습니다');
  }

  let pendingAction = null;
  const requireLogin = (noticeText, resume) => {
    if (state.user) return true;
    pendingAction = resume || null;
    openAuth('signup', noticeText || '로그인 후 이용할 수 있습니다.');
    return false;
  };

  /* --- 글 상세 --- */
  function openPost(id) {
    const p = postById(id);
    if (!p) return;
    state.viewDelta[id] = (state.viewDelta[id] || 0) + 1;
    renderFeed();
    renderRank();
    const cat = catOf(p.cat);
    const liked = state.likes.includes(id);

    openModal(`
      <div class="post-top" style="margin-bottom:12px">
        <span class="tag ${cat.cls || 'tag-notice'}">${esc(cat.label)}</span>
        ${p.pinned ? '<span class="post-badge">고정</span>' : ''}
      </div>
      <h2 class="modal-title" id="modalTitle" style="padding-right:0">${esc(p.title)}</h2>
      <div class="detail-meta">
        <span class="who"><span class="avatar">${esc(initial(p.author))}</span>${esc(p.author)}</span>
        <span class="meta-sep"></span>
        <span>${fmtDate(p.date)}</span>
        <span class="meta-sep"></span>
        <span class="meta-num">${ICON_EYE}${viewCount(id).toLocaleString('ko-KR')}</span>
        <span class="meta-num">${ICON_LIKE}<span id="likeNum">${likeCount(id)}</span></span>
        <span class="meta-num">${ICON_COMMENT}${commentCount(id)}</span>
      </div>
      <div class="detail-body">${p.body || '<p>' + esc(p.preview) + '</p>'}</div>
      <div class="detail-foot">
        <button class="like-btn${liked ? ' is-on' : ''}" type="button" id="likeBtn">
          ${ICON_LIKE}<span>좋아요</span>
        </button>
        <button class="btn btn-quiet btn-sm" type="button" id="copyLink">링크 복사</button>
      </div>
      <div class="comments">
        <div class="comments-head">댓글 <span>${commentCount(id)}</span></div>
        <div id="commentList"></div>
        <form class="comment-form" id="commentForm">
          <input id="commentInput" type="text" maxlength="300" placeholder="${state.user ? '댓글을 남겨보세요' : '로그인 후 댓글을 쓸 수 있습니다'}" aria-label="댓글 입력">
          <button class="btn btn-primary btn-sm" type="submit" style="padding:8px 14px">등록</button>
        </form>
      </div>
    `, { size: 'wide', focus: false });

    const renderComments = () => {
      const list = commentsFor(id);
      $('#commentList').innerHTML = list.length
        ? list.map(c => `
          <div class="comment">
            <span class="avatar">${esc(initial(c.name))}</span>
            <div class="comment-body">
              <div class="comment-top"><strong>${esc(c.name)}</strong><time>${esc(c.at)}</time></div>
              <p class="comment-text">${esc(c.text)}</p>
            </div>
          </div>`).join('')
        : '<p class="field-hint" style="padding:8px 0 4px">아직 댓글이 없습니다. 첫 댓글을 남겨보세요.</p>';
    };
    renderComments();

    $('#likeBtn').addEventListener('click', () => {
      if (!requireLogin('좋아요는 로그인 후 누를 수 있습니다.')) return;
      if (state.likes.includes(id)) state.likes = state.likes.filter(x => x !== id);
      else state.likes.push(id);
      write(KEY.likes, state.likes);
      $('#likeBtn').classList.toggle('is-on', state.likes.includes(id));
      $('#likeNum').textContent = likeCount(id);
      renderFeed();
      toast(state.likes.includes(id) ? '좋아요를 눌렀습니다' : '좋아요를 취소했습니다');
    });

    $('#copyLink').addEventListener('click', () => {
      const url = location.origin + location.pathname + '#community';
      const done = () => toast('글 링크를 복사했습니다 (데모 주소)', true);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done).catch(done);
      else done();
    });

    $('#commentForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!requireLogin('댓글은 로그인 후 작성할 수 있습니다.')) return;
      const input = $('#commentInput');
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const at = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
      state.comments[id] = state.comments[id] || [];
      state.comments[id].push({ name: state.user.nickname, text, at });
      write(KEY.comments, state.comments);
      input.value = '';
      renderComments();
      renderFeed();
      $('.comments-head span').textContent = commentCount(id);
      toast('댓글을 등록했습니다', true);
    });
  }

  /* --- 글쓰기 --- */
  function openWrite() {
    if (!requireLogin('글쓰기는 로그인 후 가능합니다. 가입은 3초면 끝납니다.', openWrite)) return;
    openModal(`
      <p class="modal-eyebrow">새 글 작성</p>
      <h2 class="modal-title" id="modalTitle">경험을 기록으로 남기기</h2>
      <p class="modal-sub">도구 이름과 숫자를 적으면 다른 회원에게 훨씬 도움이 됩니다.</p>
      <form id="writeForm" style="margin-top:20px">
        <div class="field-row">
          <div class="field">
            <label for="writeCat">카테고리</label>
            <select id="writeCat">
              <option value="ai">AI·자동화 로그</option>
              <option value="money">돈 되는 IT 정보</option>
              <option value="qna">질문·Q&amp;A</option>
            </select>
          </div>
          <div class="field">
            <label for="writeAuthor">작성자</label>
            <input id="writeAuthor" type="text" value="${esc(state.user.nickname)}" readonly>
          </div>
        </div>
        <div class="field">
          <label for="writeTitle">제목</label>
          <input id="writeTitle" type="text" maxlength="80" placeholder="예: 웹훅 끊김 대비 재조회 넣은 후기" required>
        </div>
        <div class="field">
          <label for="writeBody">본문</label>
          <textarea id="writeBody" maxlength="4000" placeholder="무엇을 자동화했고, 어떤 도구를 썼고, 어디서 깨졌는지 적어 주세요." required></textarea>
          <p class="field-hint">데모이므로 이 브라우저에만 저장됩니다.</p>
        </div>
        <div class="book-actions" style="margin-top:6px">
          <button class="btn btn-outline" type="button" data-close-modal>취소</button>
          <button class="btn btn-primary" type="submit">게시하기</button>
        </div>
      </form>
    `, { size: 'wide' });

    $('#writeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#writeTitle').value.trim();
      const body = $('#writeBody').value.trim();
      const cat = $('#writeCat').value;
      if (!title) { $('#writeTitle').focus(); toast('제목을 입력해 주세요'); return; }
      if (body.length < 10) { $('#writeBody').focus(); toast('본문을 10자 이상 적어 주세요'); return; }
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const bodyHtml = body.split(/\n{2,}/).map(par => '<p>' + esc(par).replace(/\n/g, '<br>') + '</p>').join('');
      state.userPosts.unshift({
        id: 'u' + Date.now(),
        cat, title, body: bodyHtml,
        preview: body.replace(/\s+/g, ' ').slice(0, 140),
        author: state.user.nickname,
        date, views: 0, likes: 0, mine: true,
      });
      write(KEY.posts, state.userPosts);
      closeModal();
      state.cat = 'all';
      state.query = '';
      $('#searchInput').value = '';
      renderCommunity();
      location.hash = '#community';
      toast('글을 게시했습니다', true);
    });
  }

  /* --- 전자책 미리보기 --- */
  function openPreview(id) {
    const b = BOOKS.find(x => x.id === id);
    if (!b) return;
    const owned = isOwned(b.id);
    openModal(`
      <p class="modal-eyebrow">${esc(b.kicker)} · ${b.pages}p</p>
      <h2 class="modal-title" id="modalTitle">${esc(b.title)}</h2>
      <p class="modal-sub">${esc(b.sub)}</p>
      <div style="display:flex;gap:14px;align-items:center;margin:20px 0 6px">
        <span class="book-status${owned ? ' owned' : ''}">${owned ? '구매 완료' : '회원 전용'}</span>
        <span style="font-size:13px;color:var(--muted)">${esc(b.updated)} 개정 · ${b.pages}페이지 · PDF + MD</span>
      </div>
      <h3 style="font-size:15px;font-weight:750;margin:22px 0 10px">목차</h3>
      <ol class="toc">${b.toc.map((t, i) => `<li><span class="toc-num">${String(i + 1).padStart(2, '0')}</span><span>${esc(t)}</span></li>`).join('')}</ol>
      <h3 style="font-size:15px;font-weight:750;margin:22px 0 10px">미리보기</h3>
      <div class="excerpt">${b.excerpt}</div>
      <div class="book-price" style="margin:22px 0 16px">
        <span class="price-now">${fmtPrice(b.price)}</span>
        <span class="price-was">${fmtPrice(b.was)}</span>
        <span style="font-size:12.5px;color:var(--muted-2)">회원가 · 1회 결제</span>
      </div>
      <div class="book-actions">
        <button class="btn btn-outline" type="button" data-close-modal>닫기</button>
        <button class="btn btn-primary" type="button" data-buy="${b.id}">${owned ? '내 서재에서 열기' : '구매하기'}</button>
      </div>
    `, { size: 'wide' });
  }

  /* --- 구매 --- */
  function openCheckout(id) {
    const b = BOOKS.find(x => x.id === id);
    if (!b) return;
    if (isOwned(b.id)) { openLibrary(); return; }
    if (!requireLogin('전자책은 회원만 구매할 수 있습니다. 가입 후 바로 구매할 수 있어요.', () => openCheckout(id))) return;

    openModal(`
      <p class="modal-eyebrow">결제 확인</p>
      <h2 class="modal-title" id="modalTitle">구매 전 확인</h2>
      <div class="checkout-item" style="margin-top:18px">
        <div class="checkout-cover cover ${b.cover}" style="padding:8px"><span class="mini-no">${b.kicker.slice(-2)}</span></div>
        <div>
          <h4>${esc(b.title)}</h4>
          <p>${esc(b.kicker)} · PDF + MD · ${b.pages}페이지</p>
          <p style="margin-top:6px;color:var(--accent-strong);font-weight:700">${fmtPrice(b.price)}</p>
        </div>
      </div>
      <p style="font-size:13px;font-weight:700;margin-bottom:9px">결제 수단</p>
      <div class="pay-methods" id="payMethods">
        <button class="pay-method is-active" type="button" data-pay="card">신용·체크카드</button>
        <button class="pay-method" type="button" data-pay="kakao">카카오페이</button>
        <button class="pay-method" type="button" data-pay="transfer">계좌이체</button>
      </div>
      <div class="receipt">
        <div class="receipt-row"><span>정가</span><span>${fmtPrice(b.was)}</span></div>
        <div class="receipt-row"><span>회원 할인</span><span>−${fmtPrice(b.was - b.price)}</span></div>
        <div class="receipt-row"><span>부가세</span><span>포함</span></div>
        <div class="receipt-row total"><span>결제 금액</span><span>${fmtPrice(b.price)}</span></div>
      </div>
      <div class="notice" style="margin-top:16px">
        <span aria-hidden="true">ⓘ</span>
        <span>이 화면은 <strong>결제 데모</strong>입니다. 실제 결제는 이루어지지 않고 카드 정보도 받지 않습니다.</span>
      </div>
      <button class="btn btn-primary btn-block btn-lg" type="button" id="payBtn">${fmtPrice(b.price)} 결제하고 받기</button>
    `, { size: 'narrow' });

    $('#payMethods').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pay]');
      if (!btn) return;
      $$('.pay-method').forEach(m => m.classList.toggle('is-active', m === btn));
    });

    $('#payBtn').addEventListener('click', () => {
      state.purchases.push(b.id);
      write(KEY.purchases, state.purchases);
      renderBooks();
      openPurchaseSuccess(b);
    });
  }

  function openPurchaseSuccess(b) {
    openModal(`
      <div class="success-badge">
        <svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.3 4.2L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <h2 class="modal-title" id="modalTitle" style="text-align:center">구매가 완료되었습니다</h2>
      <p class="modal-sub" style="text-align:center">데모 결제로 처리되었습니다. 내 서재에 바로 담겼습니다.</p>
      <div class="checkout-item" style="margin-top:20px">
        <div class="checkout-cover cover ${b.cover}" style="padding:8px"><span class="mini-no">${b.kicker.slice(-2)}</span></div>
        <div>
          <h4>${esc(b.title)}</h4>
          <p>결제 금액 ${fmtPrice(b.price)} · 데모</p>
          <p style="margin-top:4px">PDF + MD · ${b.pages}페이지</p>
        </div>
      </div>
      <div class="book-actions" style="margin-top:18px">
        <button class="btn btn-outline" type="button" data-close-modal>나중에</button>
        <button class="btn btn-primary" type="button" id="goLibrary">내 서재로 가기</button>
      </div>
    `, { size: 'narrow' });
    $('#goLibrary').addEventListener('click', () => { openLibrary(); toast('내 서재에 담겼습니다', true); });
  }

  function openLibrary() {
    if (!state.user) { openAuth('login', '내 서재는 로그인 후 확인할 수 있습니다.'); return; }
    const owned = BOOKS.filter(b => isOwned(b.id));
    openModal(`
      <p class="modal-eyebrow">${esc(state.user.nickname)}님의 서재</p>
      <h2 class="modal-title" id="modalTitle">내 서재</h2>
      <p class="modal-sub">구매한 전자책은 계정에 남아 언제든 다시 열람할 수 있습니다.</p>
      ${owned.length ? owned.map(b => `
        <div class="checkout-item" style="margin-top:14px">
          <div class="checkout-cover cover ${b.cover}" style="padding:8px"><span class="mini-no">${b.kicker.slice(-2)}</span></div>
          <div>
            <h4>${esc(b.title)}</h4>
            <p>${esc(b.kicker)} · ${b.pages}페이지</p>
            <button class="btn btn-outline btn-sm" type="button" data-dl-book="${b.id}" style="margin-top:8px">PDF 내려받기 (데모)</button>
          </div>
        </div>`).join('') : `
        <div class="empty" style="margin-top:18px">
          <p class="empty-title">아직 구매한 전자책이 없습니다</p>
          <p class="empty-sub">전자책 3종을 둘러보세요. 회원가로 바로 구매할 수 있습니다.</p>
        </div>`}
      <div class="book-actions" style="margin-top:20px">
        <button class="btn btn-outline" type="button" data-close-modal>닫기</button>
        <button class="btn btn-primary" type="button" id="toBooks">전자책 둘러보기</button>
      </div>
    `);
    $('#toBooks').addEventListener('click', () => { closeModal(); location.hash = '#books'; });
    $$('[data-dl-book]').forEach(btn => btn.addEventListener('click', () => toast('데모: 실제 파일은 제공되지 않습니다')));
  }

  /* --- 무료 자료 --- */
  function download(filename, text) {
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function openResource(id) {
    const r = RESOURCES.find(x => x.id === id);
    if (!r) return;
    if (!requireLogin('무료 자료는 회원가입 후 바로 받을 수 있습니다.', () => openResource(id))) return;
    if (!state.savedRes.includes(r.id)) {
      state.savedRes.push(r.id);
      write(KEY.saves, state.savedRes);
      renderFree();
    }
    const preview = r.content.split('\n').slice(0, 14).join('\n');
    openModal(`
      <p class="modal-eyebrow">무료 자료 · ${esc(r.format)}</p>
      <h2 class="modal-title" id="modalTitle">${esc(r.title)}</h2>
      <p class="modal-sub">${esc(r.desc)}</p>
      <div class="free-meta" style="margin:18px 0 12px">
        <span class="chip">${esc(r.format)}</span>
        <span>${esc(r.size)}</span>
        <span class="meta-sep"></span>
        <span>${esc(r.downloads)}명 받음</span>
      </div>
      <pre class="excerpt" style="white-space:pre-wrap;font-family:var(--mono);font-size:12.4px;line-height:1.75;margin:0 0 6px;max-height:240px;overflow:auto">${esc(preview)}\n…</pre>
      <p class="field-hint">전체 내용은 내려받으면 바로 확인할 수 있습니다.</p>
      <div class="book-actions" style="margin-top:16px">
        <button class="btn btn-outline" type="button" id="copyRes">복사</button>
        <button class="btn btn-primary" type="button" id="dlRes">${esc(r.format)} 내려받기</button>
      </div>
    `);
    $('#copyRes').addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(r.content).then(() => toast('내용을 복사했습니다', true)).catch(() => toast('복사에 실패했습니다'));
      } else toast('복사를 지원하지 않는 환경입니다');
    });
    $('#dlRes').addEventListener('click', () => {
      download('pitree-' + r.id + '-' + r.title.replace(/\s+/g, '_') + '.md', r.content);
      toast('내려받기를 시작했습니다', true);
    });
  }

  /* ---------------------------------------------------
     이벤트 위임
     --------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const authBtn = e.target.closest('[data-open-auth]');
    if (authBtn) {
      if (state.user) { toast(state.user.nickname + '님, 이미 로그인되어 있습니다', true); return; }
      openAuth(authBtn.dataset.openAuth, '');
      return;
    }

    const postBtn = e.target.closest('[data-open-post]');
    if (postBtn) { openPost(postBtn.dataset.openPost); return; }

    const buyBtn = e.target.closest('[data-buy]');
    if (buyBtn) { openCheckout(buyBtn.dataset.buy); return; }

    const prevBtn = e.target.closest('[data-preview]');
    if (prevBtn) { openPreview(prevBtn.dataset.preview); return; }

    const resBtn = e.target.closest('[data-res]');
    if (resBtn) { openResource(resBtn.dataset.res); return; }

    const pill = e.target.closest('[data-cat]');
    if (pill) {
      state.cat = pill.dataset.cat;
      renderPills();
      renderFeed();
      return;
    }
  });

  const searchInput = $('#searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderFeed();
    });
  }

  $('#writeBtn').addEventListener('click', openWrite);

  window.addEventListener('hashchange', route);

  /* ---------------------------------------------------
     시작
     --------------------------------------------------- */
  renderAuth();
  renderCommunity();
  renderBooks();
  renderFree();
  route();
  if (!location.hash) location.replace('#community');

  // 데모 안내 1회
  if (!state.user && !read('pitree.seenIntro', false)) {
    write('pitree.seenIntro', true);
    setTimeout(() => {
      toast('데모 화면입니다. 로그인 없이 둘러보고, 글쓰기·구매는 로그인 후 진행됩니다.');
    }, 900);
  }
})();
