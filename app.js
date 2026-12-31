const main=document.querySelector("#main"), nav=document.querySelector("#nav"), dialog=document.querySelector("#taskDialog");
let num=0;
const all=phases.flatMap((p,pi)=>p.tasks.map(t=>({id:String(++num).padStart(2,"0"),phase:pi,...Object.fromEntries(["title","work","output","status","note"].map((k,i)=>[k,t[i]]))})));
const states=["미착수","착수 예정","진행 중","1차 완료","완료"]; const key="f2-workspace-v1";
let local={};try{local=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{};
const esc=t=>String(t??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const status=t=>local[t.id]?.status||t.status;
const completed=t=>["1차 완료","완료"].includes(status(t));
function pill(s){return '<span class="pill '+(["완료","1차 완료"].includes(s)?"done":s==="진행 중"?"active":s==="착수 예정"?"next":"")+'">'+esc(s)+'</span>'}
const sectionHead=(title,extra="")=>'<div class="section-head"><h2>'+title+'</h2>'+extra+'</div>';
function taskLine(t){return '<div class="taskline"><span class="id">STEP '+t.id+'</span><button data-task="'+t.id+'">'+esc(t.title)+'</button>'+pill(status(t))+'</div>'}
function renderOverview(){
 const done=all.filter(completed).length, progress=all.filter(t=>status(t)==="진행 중").length;
 main.innerHTML='<div class="hero"><div class="eyebrow">F2 · AI NATIVE RESTAURANT OS</div><h1>외식업 AI 운영 혁신 프로젝트</h1><p>외식업체가 매일 경험하는 중요한 운영 문제를 해결하고, 매장 운영과 경영의 방식을 혁신하는 AI 기반 운영 OS를 구축한다.</p><div class="quote">F2를 사용하고 나면, 이전의 운영 방식으로 돌아가는 것을 상상하기 어려워야 한다.</div><div><a href="#roadmap" class="btn">마스터 플랜 보기</a></div></div>'+
 '<div class="grid g4"><div class="card stat"><span>추진 단계</span><strong>6개</strong></div><div class="card stat"><span>세부 과제</span><strong>20개</strong></div><div class="card stat"><span>1차 완료·완료</span><strong>'+done+' / 20</strong></div><div class="card stat"><span>핵심 벤치마킹</span><strong>10개사</strong></div></div>'+
 '<section class="section">'+sectionHead("당면 과제",'<a class="btn secondary" href="#roadmap">전체 과제</a>')+'<div class="tasklist">'+["01","03","04","05"].map(id=>taskLine(all.find(t=>t.id===id))).join("")+'</div></section>'+
 '<section class="section">'+sectionHead("전체 추진 구조")+'<div class="grid g3">'+phases.map((p,i)=>{let arr=all.filter(t=>t.phase===i), d=arr.filter(completed).length;return '<a class="card phase-card" href="#roadmap/phase-'+(i+1)+'"><span class="num">PHASE 0'+(i+1)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.goal)+'</p><div class="bottom"><span>'+d+' / '+arr.length+' 완료</span>'+pill(d===arr.length?"완료":arr.some(t=>["진행 중","1차 완료","완료"].includes(status(t)))?"진행 중":"준비")+'</div><div class="bar"><i style="width:'+(d/arr.length*100)+'%"></i></div></a>'}).join("")+'</div></section>'+
 '<section class="section">'+sectionHead("제품 개발 원칙")+'<div class="grid g3">'+principles.map(([a,b])=>'<article class="card"><h3>'+esc(a)+'</h3><p>'+esc(b)+'</p></article>').join("")+'</div></section>'+
 '<section class="section">'+sectionHead("검증할 초기 사업 가설")+'<article class="card outcome"><p>초기 고객 후보는 2~10개 매장을 운영하는 외식업체 및 중소 프랜차이즈다. 한국·호주의 실제 고객을 통해 중요하고 반복적인 문제, 경제적 손실, 기존 해결 방식의 한계 및 지불 의사를 검증하면서 시장 진입점을 결정한다. 장기적으로 매장 운영과 백오피스를 연결하는 OS를 지향하되, 초기 기능과 구현 범위는 검증을 통해 결정한다.</p></article></section>';
}
let filterPhase="all",filterStatus="",query="";
function renderRoadmap(phase){
 if(phase!==undefined)filterPhase=phase;
 main.innerHTML='<div class="intro"><h1>마스터 플랜</h1><p class="muted">6개 Phase · 20개 과제 · 단계별 주요 과제, 산출물 및 진행 기준</p></div><div class="tabs" id="phaseTabs"></div><div class="filters"><input id="find" type="search" placeholder="과제 또는 산출물 검색" aria-label="과제 또는 산출물 검색"><select id="statusFilter" aria-label="진행 상태"><option value="">전체 진행 상태</option>'+states.map(s=>'<option>'+s+'</option>').join("")+'</select><button class="btn secondary" id="export">진행 기록 내보내기</button></div><div id="roadmapRows"></div><div class="card"><h3>병행 추진 원칙</h3><p>고객 문제 검증, 창업팀·파트너십, 기술 검증, 투자자 네트워킹은 필요한 시점에 병행한다. 각 Phase의 판단 기준을 충족하는지 확인하며 범위와 우선순위를 수정한다.</p><p class="note-label">과제명을 눌러 세부 내용을 확인하고 상태와 메모를 기록할 수 있습니다. 직접 입력한 기록은 현재 브라우저에 저장되며 내보내기로 보관할 수 있습니다.</p></div>';
 document.querySelector("#find").value=query;document.querySelector("#statusFilter").value=filterStatus;
 document.querySelector("#find").oninput=e=>{query=e.target.value;updateRoadmap()};
 document.querySelector("#statusFilter").onchange=e=>{filterStatus=e.target.value;updateRoadmap()};
 document.querySelector("#export").onclick=()=>{const blob=new Blob([JSON.stringify({project:"F2",exportedAt:new Date().toISOString(),tasks:all.map(t=>({id:t.id,title:t.title,status:status(t),memo:local[t.id]?.memo||""}))},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="F2-project-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 updateRoadmap();
}
function updateRoadmap(){
 const tabs=document.querySelector("#phaseTabs"); if(!tabs)return;
 tabs.innerHTML=[["all","전체"],...phases.map((p,i)=>[String(i),"Phase "+(i+1)])].map(([v,l])=>'<button class="'+(String(filterPhase)===v?"selected":"")+'" data-phase="'+v+'">'+l+'</button>').join("");
 tabs.querySelectorAll("button").forEach(b=>b.onclick=()=>{filterPhase=b.dataset.phase;updateRoadmap()});
 const q=query.toLowerCase().trim();
 let html=phases.map((p,i)=>{
 if(filterPhase!=="all"&&Number(filterPhase)!==i)return "";
 const arr=all.filter(t=>t.phase===i).filter(t=>(!filterStatus||status(t)===filterStatus)&&(!q||[t.title,t.work,t.output,t.note].join(" ").toLowerCase().includes(q)));
 if(!arr.length)return "";
 return '<section class="phase"><div class="phase-header"><span class="num muted">PHASE 0'+(i+1)+'</span><h2>'+esc(p.name)+'</h2><p>'+esc(p.goal)+'</p></div><div class="table-wrap"><table><thead><tr><th>단계</th><th>과제</th><th>주요 업무</th><th>핵심 산출물</th><th>비고</th><th>상태</th></tr></thead><tbody>'+arr.map(t=>'<tr><td>'+t.id+'</td><td class="task"><button class="link" data-task="'+t.id+'">'+esc(t.title)+'</button></td><td>'+esc(t.work)+'</td><td>'+esc(t.output)+'</td><td>'+esc(t.note)+'</td><td>'+pill(status(t))+'</td></tr>').join("")+'</tbody></table></div><div class="gate"><b>단계 판단 기준</b>'+esc(p.gate)+'</div></section>'
 }).join("");
 document.querySelector("#roadmapRows").innerHTML=html||'<div class="card empty">조건에 해당하는 과제가 없습니다.</div>';
}
function renderBenchmark(){
 main.innerHTML='<div class="intro"><h1>글로벌 벤치마킹</h1><p class="muted">10개 핵심 사례의 서로 다른 경쟁력과 F2에 적용할 전략적 시사점</p></div><div class="benchmark-note">개별 기업 분석을 1차 완료했다. 아래는 핵심 시사점 요약이며, 기업별 심층 자료 및 횡단 비교 분석은 단계별로 정리한다.</div><div class="grid g2">'+bench.map(([n,c,f,d])=>'<article class="card bench-card"><span class="bench-group">'+esc(c)+'</span><h3>'+esc(n)+'</h3><p class="focus">'+esc(f)+'</p><p>'+esc(d)+'</p></article>').join("")+'</div><section class="section">'+sectionHead("다음 산출물")+'<div class="tasklist">'+taskLine(all.find(t=>t.id==="03"))+'</div><div class="card" style="margin-top:12px"><h3>종합 비교 분석의 핵심 질문</h3><ul class="list"><li>초기 MVP의 진입점과 고객이 실제 비용을 지불하는 이유는 무엇인가?</li><li>핵심 20%의 기능과 고객의 사용 지속성을 만드는 요소는 무엇인가?</li><li>수익 모델, 단위 경제성, 시장 검증 수준 및 잠재적 해자는 어떻게 다른가?</li><li>F2에 적용할 요소와 초기 MVP에서 제외할 요소는 무엇인가?</li></ul></div></section>';
}
function renderArea(id){const a=areaData[id];main.innerHTML='<div class="intro"><h1>'+esc(a.title)+'</h1><p class="muted">'+esc(a.intro)+'</p></div><section>'+sectionHead("단계별 주요 과제")+'<div class="tasklist">'+a.items.map(([id])=>taskLine(all.find(t=>t.id===id))).join("")+'</div></section><section class="section">'+sectionHead("핵심 검증 질문")+'<div class="card"><ul class="list">'+a.questions.map(q=>'<li>'+esc(q)+'</li>').join("")+'</ul></div></section><section class="section">'+sectionHead("산출물")+'<div class="grid g2">'+a.items.map(([id])=>{let t=all.find(x=>x.id===id);return '<article class="card"><div class="row"><span class="muted">STEP '+id+'</span>'+pill(status(t))+'</div><h3 style="margin-top:10px">'+esc(t.output)+'</h3><p>'+esc(t.work)+'</p></article>'}).join("")+'</div></section>'}
function route(){
 const [section,sub]=location.hash.slice(1).split("/");const id=sections.some(x=>x[0]===section)?section:"overview";
 nav.innerHTML=sections.map(([key,label])=>'<a class="'+(key===id?"active":"")+'" href="#'+key+'" '+(key===id?'aria-current="page"':"")+'>'+label+'</a>').join("");
 document.querySelector("#crumb").textContent=sections.find(x=>x[0]===id)[1];
 document.querySelector("#sidebar").classList.remove("open");document.querySelector("#menu").setAttribute("aria-expanded","false");
 if(id==="overview")renderOverview();else if(id==="roadmap"){query="";filterStatus="";renderRoadmap(sub?.startsWith("phase-")?String(Number(sub.slice(6))-1):"all")}else if(id==="benchmark")renderBenchmark();else renderArea(id);
 window.scrollTo(0,0);
}
function showTask(id){
 const t=all.find(t=>t.id===id); if(!t)return;
 document.querySelector("#dialogContent").innerHTML='<div class="row"><span class="muted">STEP '+t.id+' · Phase '+(t.phase+1)+'</span>'+pill(status(t))+'</div><h2>'+esc(t.title)+'</h2><dl><dt>주요 과제</dt><dd>'+esc(t.work)+'</dd><dt>핵심 산출물</dt><dd>'+esc(t.output)+'</dd><dt>비고</dt><dd>'+esc(t.note)+'</dd><dt>단계 판단 기준</dt><dd>'+esc(phases[t.phase].gate)+'</dd></dl><label for="editStatus">진행 상태</label><select id="editStatus" class="btn secondary">'+states.map(s=>'<option '+(s===status(t)?"selected":"")+'>'+s+'</option>').join("")+'</select><label for="memo" style="margin-top:14px">업무 메모 및 의사결정 기록</label><textarea id="memo" placeholder="다음 행동, 검증 결과 또는 결정 사항">'+esc(local[id]?.memo||"")+'</textarea><p class="note-label">이 브라우저에만 저장됩니다. 공통 기획 내용은 사이트 업데이트로 반영합니다.</p><button class="btn" id="saveTask">기록 저장</button>';
 document.querySelector("#saveTask").onclick=()=>{local[id]={status:document.querySelector("#editStatus").value,memo:document.querySelector("#memo").value};try{localStorage.setItem(key,JSON.stringify(local))}catch{alert("브라우저 저장소를 사용할 수 없습니다.");return}dialog.close();if(location.hash.startsWith("#roadmap"))updateRoadmap();else route()};
 dialog.showModal();
}
main.addEventListener("click",e=>{const b=e.target.closest("[data-task]");if(b)showTask(b.dataset.task)});
document.querySelector("#closeDialog").onclick=()=>dialog.close();
document.querySelector("#menu").onclick=()=>{const open=document.querySelector("#sidebar").classList.toggle("open");document.querySelector("#menu").setAttribute("aria-expanded",String(open))};
window.addEventListener("hashchange",route);route();
