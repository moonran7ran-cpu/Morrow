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
    const [proactive,note,diary,together]=await Promise.all([
      safeJson(api('/api/proactive/status')),
      safeJson(api('/api/notes/latest')),
      safeJson(api('/api/diary/latest')),
      safeJson(api('/api/together-date')),
    ]);
    const pulse=$ia('#iaHomePulse');
    if(pulse) pulse.textContent=proactive?.unread_count ? `有 ${proactive.unread_count} 条新动静` : (proactive?.enabled ? '心潮在运行' : '今天很安静');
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
    syncBottom(name);
    if(name==='home')void loadHomeIa();
    if(name==='memory')queueMicrotask(()=>setIaMemorySection(localStorage.getItem('iaMemorySection')||'overview'));
  };

  function navigate(view,options={}){ if(typeof navigateMain==='function')navigateMain(view,options); }

  function initBottomNav(){
    $$ia('#iaBottomNav button').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.iaView)));
    $$ia('#view-home [data-ia-go]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.iaGo)));
    const home=$ia('#chatHomeBtn'); if(home)home.addEventListener('click',()=>navigate('home'));
  }

  function initMore(){
    $$ia('#view-more [data-more-view]').forEach(button=>button.addEventListener('click',()=>{
      const view=button.dataset.moreView,mode=button.dataset.moreMode;
      navigate(view,mode?{tidyMode:mode}:{});
    }));
  }

  function ensureMemoryShell(){
    const view=$ia('#view-memory'),shell=$ia('#view-memory .memory-shell'),context=$ia('#view-memory .memory-context');
    const we=$ia('#memoryWePanel'),nook=$ia('#memoryNookPanel'),ombre=$ia('#memoryOmbrePanel');
    if(!view||!shell||!context||!we||!nook||!ombre||$ia('#iaMemoryTabs'))return;
    const tabs=document.createElement('div');tabs.id='iaMemoryTabs';tabs.className='ia-memory-tabs';
    tabs.innerHTML=`<button type="button" data-ia-memory="overview">记忆</button><button type="button" data-ia-memory="about">关于我们</button><button type="button" data-ia-memory="recall">实验召回</button>`;
    context.insertAdjacentElement('afterend',tabs);
    const overview=document.createElement('div');overview.id='iaMemoryOverview';overview.className='ia-memory-overview';
    overview.innerHTML=`
      <div class="ia-memory-status"><strong>正式 Memory 接口还没搬进 B</strong><p>这里先把房间分好，不伪造数据。等 Context / Recall 接入后，真实内容直接落到这些位置。</p></div>
      <div class="ia-memory-domains">
        <div class="ia-memory-domain"><strong>Recent</strong><span>最近需要续接的小事、计划、状态。</span></div>
        <div class="ia-memory-domain"><strong>长期 Memory</strong><span>稳定事实、关系内容和会影响未来选择的理解。</span></div>
        <div class="ia-memory-domain"><strong>来时路</strong><span>完整事件、转折、第一次与重要共同经历。</span></div>
        <div class="ia-memory-domain"><strong>Recall</strong><span>这一轮真正被取回并交给模型的记忆。</span></div>
      </div>`;
    tabs.insertAdjacentElement('afterend',overview);
    we.classList.add('ia-memory-panel');nook.classList.add('ia-memory-panel');ombre.classList.add('ia-memory-panel');
    const note=document.createElement('div');note.className='ia-experiment-note';note.id='iaRecallNote';note.textContent='这里保留 Morrow / Ombre 原有召回界面作实验工具，不把它当正式 Memory 主库。';
    ombre.insertAdjacentElement('beforebegin',note);
    $$ia('#iaMemoryTabs button').forEach(button=>button.addEventListener('click',()=>setIaMemorySection(button.dataset.iaMemory)));
  }

  function setIaMemorySection(section){
    ensureMemoryShell();
    section=['overview','about','recall'].includes(section)?section:'overview';
    localStorage.setItem('iaMemorySection',section);
    const overview=$ia('#iaMemoryOverview'),we=$ia('#memoryWePanel'),nook=$ia('#memoryNookPanel'),ombre=$ia('#memoryOmbrePanel'),note=$ia('#iaRecallNote');
    if(!overview||!we||!nook||!ombre)return;
    overview.hidden=section!=='overview';
    we.hidden=true;
    nook.hidden=section!=='about';
    ombre.hidden=section!=='recall';
    if(note)note.hidden=section!=='recall';
    const title=$ia('#memoryModeTitle');
    if(title)title.textContent=section==='overview'?'Memory':section==='about'?'About us':'Recall lab';
    if(section==='about'){
      memoryMode='light';localStorage.setItem('memoryMode','light');
      void loadMemory().finally(()=>{we.hidden=true;nook.hidden=false;ombre.hidden=true;if(note)note.hidden=true;});
    }
    if(section==='recall')void loadOmbreMemory(false);
    $$ia('#iaMemoryTabs button').forEach(button=>button.classList.toggle('active',button.dataset.iaMemory===section));
  }

  window.setIaMemorySection=setIaMemorySection;

  function initChatDrawer(){
    const nav=$ia('#mainNavPage .main-nav-links');if(!nav||$ia('#iaChatQuickLinks'))return;
    nav.classList.add('ia-chat-links');
    const quick=document.createElement('div');quick.id='iaChatQuickLinks';quick.className='ia-chat-quick-links';
    quick.innerHTML=`
      <div class="ia-chat-drawer-title">Chat quick drawer</div>
      <button class="chat-drawer-item" type="button" data-chat-quick="home"><span>回到 Home</span><small>生活首页</small></button>
      <button class="chat-drawer-item" type="button" data-chat-quick="history"><span>会话</span><small>history</small></button>
      <button class="chat-drawer-item" type="button" data-chat-quick="saved"><span>收藏</span><small>saved</small></button>
      <button class="chat-drawer-item" type="button" data-chat-quick="moments"><span>聊天里的日子</span><small>moments</small></button>
      <button class="chat-drawer-item" type="button" data-chat-quick="chat-settings"><span>聊天设置</span><small>model · think · background</small></button>
      <button class="chat-drawer-item" type="button" data-chat-quick="more"><span>More</span><small>生活功能</small></button>
      <button class="chat-drawer-item" type="button" data-chat-quick="settings"><span>Settings</span><small>系统设置</small></button>`;
    nav.prepend(quick);
    quick.addEventListener('click',event=>{
      const button=event.target.closest('[data-chat-quick]');if(!button)return;
      const action=button.dataset.chatQuick;
      if(typeof closeMainNavigation==='function')closeMainNavigation();
      setTimeout(()=>{
        if(action==='home')navigate('home');
        else if(action==='more')navigate('more');
        else if(action==='settings')navigate('settings');
        else if(action==='history'&&typeof openHistory==='function')void openHistory();
        else if(action==='saved'&&typeof openFav==='function')void openFav();
        else if(action==='moments'&&typeof openMoments==='function')openMoments();
        else if(action==='chat-settings'&&typeof openChatSettings==='function')openChatSettings();
      },120);
    });
  }

  function init(){
    ensureMemoryShell();initBottomNav();initMore();initChatDrawer();localClock();setInterval(localClock,30000);
    const active=$ia('.view.active')?.id?.replace('view-','')||'home';window.syncIaShell(active);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
