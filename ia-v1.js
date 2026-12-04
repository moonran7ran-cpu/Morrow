(() => {
  const $ia = (s, root=document) => root.querySelector(s);
  const $$ia = (s, root=document) => [...root.querySelectorAll(s)];
  const safeJson = async promise => { try { const r=await promise; return r.ok ? await r.json() : null; } catch { return null; } };

  function localClock(){
    const d=new Date();
    const time=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    const date=d.toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'});
    const clock=$ia('#iaHomeClock'), label=$ia('#iaHomeDate');
    if(clock)clock.textContent=time;if(label)label.textContent=date;
  }

  async function loadHomeIa(){
    localClock();
    const [note,diary,together]=await Promise.all([
      safeJson(api('/api/notes/latest')),
      safeJson(api('/api/diary/latest')),
      safeJson(api('/api/together-date')),
    ]);
    const noteEl=$ia('#iaHomeNote');
    if(noteEl)noteEl.textContent=note?.content || '还没有新的纸条。';
    const diaryEl=$ia('#iaHomeDiary');
    if(diaryEl)diaryEl.textContent=diary?.created_at ? '最近有一篇记录。' : '还没有新的日记。';
    const togetherEl=$ia('#iaTogether');
    if(togetherEl){
      if(together?.date){
        const start=new Date(`${together.date}T00:00:00`),days=Math.max(0,Math.floor((Date.now()-start.getTime())/86400000));
        togetherEl.textContent=`一起走过 ${days} 天`;
      }else togetherEl.textContent='我们的时间会放在这里。';
    }
  }
  window.loadHomeIa=loadHomeIa;

  function syncBottom(name){
    $$ia('#iaBottomNav button').forEach(button=>button.classList.toggle('active',button.dataset.iaView===name));
  }
  window.syncIaShell=function(name){
    const navName=['diary','notes'].includes(name)?'memory':['cycle','night'].includes(name)?'more':name;
    syncBottom(navName);
    if(name==='home')void loadHomeIa();
    if(name==='memory')queueMicrotask(()=>{
      const route=typeof currentAppRoute==='function'?currentAppRoute():null;
      setIaMemorySection(route?.view==='memory'&&route?.memorySection?route.memorySection:(localStorage.getItem('iaMemorySection')||'home'));
    });
  };

  function navigate(view,options={}){ if(typeof navigateMain==='function')navigateMain(view,options); }
  function navigateChild(view,options={},parent=''){
    const route=typeof currentAppRoute==='function'?currentAppRoute():null;
    if(route?.level===1&&typeof showView==='function'&&typeof appRoute==='function'){
      const destination=view==='night'?{tidyMode:options.tidyMode||'tool'}:{...options};
      showView(view,destination);
      history.pushState(appRoute(2,view,{...destination,parent:parent||route.view||''}),"");
      return;
    }
    navigate(view,options);
  }

  function initBottomNav(){
    $$ia('#iaBottomNav button').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.iaView)));
    $$ia('#view-home [data-ia-go]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.iaGo)));
    const home=$ia('#chatHomeBtn'); if(home)home.addEventListener('click',()=>navigate('home'));
  }

  function initMore(){
    $$ia('#view-more [data-more-view]').forEach(button=>button.addEventListener('click',()=>{
      const view=button.dataset.moreView,mode=button.dataset.moreMode;
      navigateChild(view,mode?{tidyMode:mode}:{},'more');
    }));
  }

  function ensureMemoryShell(){
    const view=$ia('#view-memory'),shell=$ia('#view-memory .memory-shell'),context=$ia('#view-memory .memory-context');
    const we=$ia('#memoryWePanel'),nook=$ia('#memoryNookPanel'),ombre=$ia('#memoryOmbrePanel');
    if(!view||!shell||!context||!we||!nook||!ombre||$ia('#iaMemoryHub'))return;

    const hub=document.createElement('div');hub.id='iaMemoryHub';hub.className='ia-memory-hub';
    hub.innerHTML=`
      <div class="ia-memory-search-row">
        <div><strong>我们的 Memory</strong><span>留下来的事，按生活去找，不按数据库表去找。</span></div>
        <button type="button" id="iaMemorySearch">搜索记忆</button>
      </div>
      <div class="ia-memory-hub-grid">
        <button type="button" class="ia-memory-hub-card" data-memory-section="recent"><strong>最近的事</strong><span>计划、约定、身体、想做的事；完成后淡出。</span><small>Recent</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-section="about"><strong>关于我们</strong><span>我们、染染、阿砚，以及我慢慢形成的理解。</span><small>Long-term Memory</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-section="moments"><strong>拾光</strong><span>那些小小的、舍不得丢掉的日常瞬间。</span><small>Everyday moments</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-section="journey"><strong>来时路</strong><span>完整事件、第一次、旅行、关系节点和重要转折。</span><small>Episodes</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-view="diary"><strong>日记</strong><span>普通日记与日常记录；写下来，是因为想留下。</span><small>Diary</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-section="night"><strong>夜记</strong><span>每一次亲密场景的小说式档案；轻量回看整场过程，也能追到当时的聊天来源。</span><small>Intimate scenes</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-view="notes"><strong>信箱</strong><span>我们的信、小纸条，以及写给未来、到时才能打开的信。</span><small>Letters & notes</small></button>
        <button type="button" class="ia-memory-hub-card" data-memory-section="album"><strong>相册</strong><span>正式 Album；照片、画作和它们背后的话。</span><small>Album</small></button>
      </div>`;
    context.insertAdjacentElement('afterend',hub);

    const detail=document.createElement('div');detail.id='iaMemoryDetail';detail.className='ia-memory-overview';detail.hidden=true;
    hub.insertAdjacentElement('afterend',detail);

    we.classList.add('ia-memory-panel');nook.classList.add('ia-memory-panel');ombre.classList.add('ia-memory-panel');
    we.hidden=true;nook.hidden=true;ombre.hidden=true;
    const note=document.createElement('div');note.className='ia-experiment-note';note.id='iaRecallNote';note.hidden=true;note.textContent='当前搜索先借 Morrow / Ombre 实验召回外壳预览。正式 B 接入 Supabase 后，搜索由 Recall index 提供，但只向生活界面展示可见的正式内容。';
    ombre.insertAdjacentElement('beforebegin',note);

    $$ia('#iaMemoryHub [data-memory-section]').forEach(button=>button.addEventListener('click',()=>openIaMemorySection(button.dataset.memorySection)));
    $$ia('#iaMemoryHub [data-memory-view]').forEach(button=>button.addEventListener('click',()=>navigateChild(button.dataset.memoryView,{},'memory')));
    $ia('#iaMemorySearch')?.addEventListener('click',()=>openIaMemorySection('search'));
  }


  const IA_RECENT_KEY='morrowUiLabRecentV1';
  const IA_RECENT_SEED=[
    {id:'sample-plan',category:'计划',content:'样板：未完成的计划会一直留在上面。',done:false,createdAt:'2026-12-04T08:00:00+09:00'},
    {id:'sample-promise',category:'约定',content:'样板：点左边圆圈，完成后会自动沉到下面。',done:false,createdAt:'2026-12-04T08:10:00+09:00'},
    {id:'sample-body',category:'身体',content:'样板：身体类 Recent 也能就地完成，不需要详情页。',done:false,createdAt:'2026-12-04T08:20:00+09:00'},
    {id:'sample-done',category:'想做的事',content:'样板：已经完成的事会留在折叠历史里。',done:true,doneAt:'2026-12-04T08:30:00+09:00',createdAt:'2026-12-04T07:50:00+09:00'}
  ];
  let iaRecentDoneOpen=false;
  function loadIaRecentItems(){
    try{
      const raw=localStorage.getItem(IA_RECENT_KEY);
      if(!raw)return IA_RECENT_SEED.map(item=>({...item}));
      const parsed=JSON.parse(raw);return Array.isArray(parsed)?parsed:IA_RECENT_SEED.map(item=>({...item}));
    }catch{return IA_RECENT_SEED.map(item=>({...item}));}
  }
  function saveIaRecentItems(items){localStorage.setItem(IA_RECENT_KEY,JSON.stringify(items));}
  function recentTimeLabel(value){
    if(!value)return '';
    const date=new Date(value);if(Number.isNaN(date.getTime()))return '';
    return date.toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'});
  }
  async function deleteIaRecentItem(item){
    const ok=typeof bubbleConfirm==='function'
      ?await bubbleConfirm({title:'删掉这件最近的事？',message:item.content||'',note:'这是 UI Lab 样板状态。正式接入后，删除会和“已完成”分开处理。',cancelText:'先留着',confirmText:'删除',danger:true})
      :window.confirm('删掉这件最近的事？');
    if(!ok)return;
    saveIaRecentItems(loadIaRecentItems().filter(value=>value.id!==item.id));
    renderIaRecent();
  }
  function recentRow(item){
    const row=document.createElement('article');row.className='ia-recent-row'+(item.done?' done':'');row.dataset.recentId=item.id;
    const toggle=document.createElement('button');toggle.type='button';toggle.className='ia-recent-check';toggle.setAttribute('aria-label',item.done?'恢复为未完成':'标记已完成');toggle.innerHTML=item.done?'✓':'';
    const copy=document.createElement('div');copy.className='ia-recent-copy';
    const meta=document.createElement('div');meta.className='ia-recent-meta';
    const category=document.createElement('span');category.textContent=item.category||'最近';
    const time=document.createElement('time');time.textContent=recentTimeLabel(item.doneAt||item.createdAt);
    meta.append(category,time);
    const content=document.createElement('div');content.className='ia-recent-text';content.textContent=item.content||'';
    copy.append(meta,content);
    const menu=document.createElement('div');menu.className='ia-recent-menu';
    const more=document.createElement('button');more.type='button';more.className='ia-recent-more';more.setAttribute('aria-label','更多操作');more.textContent='···';
    const remove=document.createElement('button');remove.type='button';remove.className='ia-recent-delete';remove.hidden=true;remove.textContent='删除';
    more.onclick=()=>{remove.hidden=!remove.hidden;more.setAttribute('aria-expanded',String(!remove.hidden));};
    remove.onclick=()=>void deleteIaRecentItem(item);
    menu.append(more,remove);row.append(toggle,copy,menu);
    toggle.onclick=()=>{
      const items=loadIaRecentItems();const current=items.find(value=>value.id===item.id);if(!current)return;
      current.done=!current.done;current.doneAt=current.done?new Date().toISOString():null;saveIaRecentItems(items);
      row.classList.add('moving');setTimeout(renderIaRecent,160);
    };
    return row;
  }
  function renderIaRecent(){
    const detail=$ia('#iaMemoryDetail');if(!detail)return;
    const items=loadIaRecentItems();const open=items.filter(item=>!item.done),done=items.filter(item=>item.done).sort((a,b)=>Date.parse(b.doneAt||0)-Date.parse(a.doneAt||0));
    detail.innerHTML='';
    const page=document.createElement('section');page.className='ia-recent-page';
    page.innerHTML=`<div class="ia-recent-head"><div><strong>最近的事</strong><span>做完就让它退下去；删除和完成是两回事。</span></div><small>UI Lab 样板数据 · 正式接入 recent_state</small></div>`;
    const openList=document.createElement('div');openList.className='ia-recent-list open';
    if(open.length)open.forEach(item=>openList.append(recentRow(item)));
    else openList.innerHTML='<div class="ia-recent-empty">眼前暂时没有没做完的事。</div>';
    page.append(openList);
    const doneToggle=document.createElement('button');doneToggle.type='button';doneToggle.className='ia-recent-done-toggle';doneToggle.setAttribute('aria-expanded',String(iaRecentDoneOpen));doneToggle.innerHTML=`<span>已完成 ${done.length}</span><b>${iaRecentDoneOpen?'⌃':'⌄'}</b>`;
    const doneList=document.createElement('div');doneList.className='ia-recent-list completed';doneList.hidden=!iaRecentDoneOpen;
    if(done.length)done.forEach(item=>doneList.append(recentRow(item)));else doneList.innerHTML='<div class="ia-recent-empty">还没有完成记录。</div>';
    doneToggle.onclick=()=>{iaRecentDoneOpen=!iaRecentDoneOpen;renderIaRecent();};
    page.append(doneToggle,doneList);
    const foot=document.createElement('div');foot.className='ia-recent-foot';foot.innerHTML='<span>完成 → 写入 is_done / done_at 后沉入历史</span><span>删除 → 独立删除动作，不拿“完成”冒充删除</span>';
    page.append(foot);detail.append(page);detail.hidden=false;
  }

  function memoryDetailCopy(section){
    const copies={
      recent:['最近的事','正式来源：recent_state。默认只看未完成；已完成可在历史里展开，不删除。'],
      moments:['拾光','正式来源：memories 中 memory_home = everyday。这里放小瞬间，不和完整 Episode 混在一起。'],
      journey:['来时路','正式来源：life_episodes。生活界面默认只展示 published；draft、候选分段与证据审核留在后台。'],
      night:['夜记','正式来源：journal_entries(type = night)。一场亲密聊天成一篇小说式场景档案；正文以当时的长篇叙事为主体，保留 source_ref 指向原聊天范围，方便轻量回看或追到当时。'],
      album:['相册','正式来源：album_items + private storage。Morrow Keepsake 不冒充正式 Album；以后可以复用它的视觉，但数据源要换成 Album。'],
    };
    return copies[section]||['Memory',''];
  }

  function openIaMemorySection(section){
    setIaMemorySection(section);
    const route=typeof currentAppRoute==='function'?currentAppRoute():null;
    if(section!=='home'&&route?.view==='memory'&&route.level===1&&typeof appRoute==='function'){
      history.pushState(appRoute(2,'memory',{memorySection:section,parent:'memory'}),"");
    }
  }

  function setIaMemorySection(section){
    ensureMemoryShell();
    section=['home','recent','about','moments','journey','night','album','search'].includes(section)?section:'home';
    localStorage.setItem('iaMemorySection',section==='search'?'home':section);
    const hub=$ia('#iaMemoryHub'),detail=$ia('#iaMemoryDetail');
    const we=$ia('#memoryWePanel'),nook=$ia('#memoryNookPanel'),ombre=$ia('#memoryOmbrePanel'),note=$ia('#iaRecallNote');
    if(!hub||!detail||!we||!nook||!ombre)return;
    hub.hidden=section!=='home';detail.hidden=true;we.hidden=true;nook.hidden=true;ombre.hidden=true;if(note)note.hidden=true;
    const title=$ia('#memoryModeTitle');

    if(section==='home'){
      if(title)title.textContent='Memory';
      return;
    }
    if(section==='about'){
      if(title)title.textContent='关于我们';
      memoryMode='light';localStorage.setItem('memoryMode','light');
      nook.hidden=false;
      void loadMemory().finally(()=>{hub.hidden=true;detail.hidden=true;we.hidden=true;nook.hidden=false;ombre.hidden=true;if(note)note.hidden=true;});
      return;
    }
    if(section==='search'){
      if(title)title.textContent='搜索记忆';
      ombre.hidden=false;if(note)note.hidden=false;void loadOmbreMemory(false);return;
    }
    if(section==='recent'){
      if(title)title.textContent='最近的事';
      renderIaRecent();
      return;
    }
    const [heading,copy]=memoryDetailCopy(section);
    if(title)title.textContent=heading;
    detail.innerHTML=`<div class="ia-memory-status"><strong>${heading}</strong><p>${copy}</p><button type="button" class="ia-memory-return" id="iaMemoryReturn">返回 Memory</button></div>`;
    detail.hidden=false;
    $ia('#iaMemoryReturn')?.addEventListener('click',()=>{
      const route=typeof currentAppRoute==='function'?currentAppRoute():null;
      if(route?.view==='memory'&&route.level>1)history.back();else setIaMemorySection('home');
    });
  }

  window.setIaMemorySection=setIaMemorySection;
  addEventListener('popstate',event=>{
    const route=event.state;
    if(route?.nookRoute&&route.view==='memory')queueMicrotask(()=>setIaMemorySection(route.memorySection||'home'));
  });

  function initChatDrawer(){}

  function initVoiceArchive(){
    const tabs=$ia('#iaVoiceArchiveTabs'),placeholder=$ia('#iaVoiceCallsPlaceholder');
    const list=$ia('#tidyArtifactList'),empty=$ia('#tidyArtifactEmpty'),title=$ia('#tidyModeTitle');
    if(!tabs||!placeholder||!list||!empty||!title)return;
    let current='voices';
    const setTab=(tab,{reload=true}={})=>{
      current=tab==='calls'?'calls':'voices';
      $$ia('[data-ia-voice-archive-tab]',tabs).forEach(button=>{
        const on=button.dataset.iaVoiceArchiveTab===current;
        button.classList.toggle('on',on);button.setAttribute('aria-selected',String(on));
      });
      placeholder.hidden=current!=='calls';
      if(current==='calls'){
        list.hidden=true;empty.hidden=true;
      }else if(reload){
        try{if(typeof loadVoiceDrawer==='function')void loadVoiceDrawer();}catch{}
      }
    };
    const sync=()=>{
      const isVoice=['voice','声音档案'].includes(String(title.textContent||'').trim());
      tabs.hidden=!isVoice;
      if(!isVoice){placeholder.hidden=true;return;}
      setTab(current,{reload:current==='voices'});
    };
    tabs.addEventListener('click',event=>{
      const button=event.target.closest('[data-ia-voice-archive-tab]');if(!button)return;
      setTab(button.dataset.iaVoiceArchiveTab);
    });
    new MutationObserver(sync).observe(title,{childList:true,characterData:true,subtree:true});
    sync();
  }

  function init(){
    ensureMemoryShell();initBottomNav();initMore();initChatDrawer();initVoiceArchive();localClock();setInterval(localClock,30000);
    const active=$ia('.view.active')?.id?.replace('view-','')||'home';window.syncIaShell(active);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
