const intents=[
 [/점수|성적|비교|순위|대시보드/,'bar table rank statcard','학생별 수치를 나란히 비교할 수 있어요.'],
 [/추이|변화|성장|추세/,'line sparkline heatmap','시간에 따른 변화를 볼 수 있어요.'],
 [/면접|제한시간|타이머|카운트다운/,'countdown steps progress textarea','연습 시간과 답변 단계를 관리해요.'],
 [/제출|신청|접수|설문|입력 오류|폼/,'upload validation input wai-errors success','입력과 제출 결과를 확인해요.'],
 [/일정|마감|달력|날짜/,'calendar datepicker timeline','날짜별로 일정을 관리해요.'],
 [/모바일|휴대폰|스마트폰|반응형/,'grid sheet drawer tabbar','작은 화면에서 보기 편해요.'],
 [/진행|체크리스트|현황|할 일/,'kanban progress check statuspill','완료 여부와 남은 일을 구분해요.'],
 [/검색|필터|분류|찾기/,'search chips dropdown cmdk','항목을 빠르게 좁힐 수 있어요.'],
 [/키보드|접근성|스크린리더/,'wai-menu wai-errors','키보드와 보조기기 사용을 도와요.'],
 [/메뉴|길 찾기|이동/,'navbar breadcrumb wai-menu','화면 사이를 쉽게 이동해요.'],
 [/디자인|색감|꾸미|세련/,'frontend-design colorpick gradtext','색과 화면 구성을 다듬어요.'],
 [/게임|퀴즈|보상/,'confetti rank countdown','도전과 결과를 보여줘요.'],
 [/발표|슬라이드/,'pptx carousel fullscreen','발표 자료를 순서대로 보여줘요.']
];
function rankCard(c,q){
 let score=0,reason='';
 if(q){
 const name=(c.title+' '+c.en).toLowerCase(),body=[c.desc,c.use,c.cat,c.generic].join(' ').toLowerCase();
 if(name.includes(q))score+=60;
 for(const token of q.split(/\s+/)){const t=token.replace(/(에서|으로|하는|하고|하기|을|를|의)$/,'');if(t.length>1)score+=name.includes(t)?12:body.includes(t)?3:0}
 for(const [pattern,keys,why] of intents){const i=keys.split(' ').indexOf(c.key);if(i>=0&&pattern.test(q)){score+=30-i;reason=why}}
 }
 if(c.record && /생기부|학생부|학교생활기록부|세특|행발|행특|창체/.test(q)){score+=15;if((/행발|행특/.test(q)&&c.key==='student-record-2')||(/세특/.test(q)&&c.title.includes('세특')))score+=22;reason='학교생활기록부 업무에 사용할 수 있어요.'}
 if(c.cat==='교과 공통 세특' && /일반.*세특|공통.*세특|교과.*세특|^(세특)$|(?:국어|영어|사회|과학|음악|미술|체육|기술|역사).*세특/.test(q)){score+=45;reason='과목과 관찰 자료를 바꿔 적용할 수 있어요.'}
 return {score,reason:reason||'검색어가 카드 내용에 포함되어 있어요.'}
}
