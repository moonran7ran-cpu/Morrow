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
    tabs.innerHTML=`
      <button type="button" data-ia-memory="overview">记忆</button>
      <button type="button" data-ia-memory="journey">来时路</button>
      <button type="button" data-ia-memory-view="diary">日记</button>
      <button type="button" data-ia-memory-view="notes">信箱</button>
      <button type="button" data-ia-memory="album">相册</button>
      <button type="button" data-ia-memory="about">关于我们</button>`;
    context.insertAdjacentElement('afterend',tabs);

    const overview=document.createElement('div');overview.id='iaMemoryOverview';overview.className='ia-memory-overview';
    overview.innerHTML=`
      <div class="ia-memory-status"><strong>正式 Memory 接口还没搬进 B</strong><p>这里先把房间分好，不伪造数据。正式 Supabase Memory 接入后，真实内容直接落到这些位置。</p></div>
      <div class="ia-memory-domains">
        <div class="ia-memory-domain"><strong>Recent</strong><span>最近需要续接的小事、计划、状态。</span></div>
        <div class="ia-memory-domain"><strong>长期 Memory</strong><span>稳定事实、关系内容和会影响未来选择的理解。</span></div>
        <button class="ia-memory-domain ia-domain-button" type="button" id="iaRecallOpen"><strong>Recall</strong><span>查看当前实验召回；以后这里接正式 Recall。</span></button>
      </div>`;
    tabs.insertAdjacentElement('afterend',overview);

    const journey=document.createElement('div');journey.id='iaMemoryJourney';journey.className='ia-memory-overview';journey.hidden=true;
    journey.innerHTML='<div class="ia-memory-status"><strong>来时路</strong><p>完整事件、第一次、旅行、关系节点和重要转折会住这里。正式 Episode / 来时路接口还没接进 B，所以现在只保留正确的房间，不造假记录。</p></div>';
    overview.insertAdjacentElement('afterend',journey);

    const album=document.createElement('div');album.id='iaMemoryAlbum';album.className='ia-memory-overview';album.hidden=true;
    album.innerHTML='<div class="ia-memory-status"><strong>相册</strong><p>这里以后接我们的 Album。Morrow 的 Keepsake 暂时仍保留在 More，不把两种不同的数据硬当成同一个东西。</p></div>';
    journey.insertAdjacentElement('afterend',album);

    we.classList.add('ia-memory-panel');nook.classList.add('ia-memory-panel');ombre.classList.add('ia-memory-panel');
    const note=document.createElement('div');note.className='ia-experiment-note';note.id='iaRecallNote';note.textContent='当前显示的是 Morrow / Ombre 实验召回界面，只作测试，不是正式 Memory 主库。';
    ombre.insertAdjacentElement('beforebegin',note);

    $$ia('#iaMemoryTabs [data-ia-memory]').forEach(button=>button.addEventListener('click',()=>setIaMemorySection(button.dataset.iaMemory)));
    $$ia('#iaMemoryTabs [data-ia-memory-view]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.iaMemoryView)));
    $ia('#iaRecallOpen')?.addEventListener('click',()=>setIaMemorySection('recall'));
  }

  function setIaMemorySection(section){
    ensureMemoryShell();
    section=['overview','journey','album','about','recall'].includes(section)?section:'overview';
    localStorage.setItem('iaMemorySection',section==='recall'?'overview':section);
    const overview=$ia('#iaMemoryOverview'),journey=$ia('#iaMemoryJourney'),album=$ia('#iaMemoryAlbum');
    const we=$ia('#memoryWePanel'),nook=$ia('#memoryNookPanel'),ombre=$ia('#memoryOmbrePanel'),note=$ia('#iaRecallNote');
    if(!overview||!journey||!album||!we||!nook||!ombre)return;
    overview.hidden=section!=='overview';journey.hidden=section!=='journey';album.hidden=section!=='album';
    we.hidden=true;nook.hidden=section!=='about';ombre.hidden=section!=='recall';if(note)note.hidden=section!=='recall';
    const title=$ia('#memoryModeTitle');
    if(title)title.textContent=section==='overview'?'Memory':section==='journey'?'来时路':section==='album'?'相册':section==='about'?'About us':'Recall lab';
    if(section==='about'){
      memoryMode='light';localStorage.setItem('memoryMode','light');
      void loadMemory().finally(()=>{we.hidden=true;nook.hidden=false;ombre.hidden=true;if(note)note.hidden=true;});
    }
    if(section==='recall')void loadOmbreMemory(false);
    $$ia('#iaMemoryTabs [data-ia-memory]').forEach(button=>button.classList.toggle('active',button.dataset.iaMemory===section));
    $$ia('#iaMemoryTabs [data-ia-memory-view]').forEach(button=>button.classList.remove('active'));
  }

  window.setIaMemorySection=setIaMemorySection;

  function initChatDrawer(){}

  function init(){
    ensureMemoryShell();initBottomNav();initMore();initChatDrawer();localClock();setInterval(localClock,30000);
    const active=$ia('.view.active')?.id?.replace('view-','')||'home';window.syncIaShell(active);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
