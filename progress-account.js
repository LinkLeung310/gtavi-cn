(() => {
  'use strict';
  const api = 'https://gtavi-cn-progress.rockyghost7.chatgpt.site/v1';
  const root = new URL('.', document.currentScript.src);
  const prefix = 'gtavi-cn:v1:';
  const sessionKey = prefix+'session';
  const guestKey = prefix+'guest:';
  const valid = id => /^a-[a-f0-9]{24}$/.test(id);
  const ephemeral = new Map();
  let storage, storageProblem = false;
  try { storage = localStorage; storage.setItem(prefix+'probe','1'); storage.removeItem(prefix+'probe'); }
  catch { storage = null; storageProblem = true; }
  function get(k) { try { return ephemeral.has(k) ? ephemeral.get(k) : storage?.getItem(k); } catch { return ephemeral.get(k); } }
  function put(k,v) {
    try { if(!storage) throw Error(); v===null ? storage.removeItem(k) : storage.setItem(k,v); ephemeral.delete(k); }
    catch { storageProblem=true; ephemeral.set(k,v); }
  }
  function keys(start) {
    const all=new Set(ephemeral.keys());
    if(storage) for(let i=0;i<storage.length;i++) all.add(storage.key(i));
    return [...all].filter(k=>k?.startsWith(start) && get(k)!=null);
  }
  function read(k,fallback) { try { return JSON.parse(get(k)) ?? fallback; } catch { return fallback; } }
  const session=()=>read(sessionKey,null);
  const owner=s=>prefix+'user:'+encodeURIComponent(s.user.username.normalize('NFKC').toLowerCase())+':';
  const pending=s=>owner(s)+'edit:';
  let completed=new Set(), message='', lastSync=0, timer, running=false, rerun=false, busy=false;
  const panel=document.querySelector('[data-account]');
  const library=document.querySelector('[data-progress-library]');
  const $=sel=>document.querySelector(sel);
  function snapshot(){
    const s=session();
    if(!s)return new Set(keys(guestKey).map(k=>k.slice(guestKey.length)));
    const found=new Set(read(owner(s)+'saved',[])), edits=pending(s);
    for(const k of keys(edits)){ const v=read(k,null); if(v) v.collected?found.add(k.slice(edits.length)):found.delete(k.slice(edits.length)); }
    return found;
  }
  function styleButton(b){
    const done=completed.has(b.dataset.progressKey);
    b.setAttribute('aria-pressed',String(done));
    const label=b.dataset.progressLabel;
    b.textContent=(label?label+' · ':'')+(done?'✓ 已收集':'＋ 标为已收集');
    b.hidden=false;
  }
  function button(id,label){
    const b=document.createElement('button'); b.type='button'; b.className='collect-toggle'; b.dataset.progressKey=id;if(label)b.dataset.progressLabel=label;styleButton(b); return b;
  }
  window.collectionProgress={button,has:id=>completed.has(id)};
  function refresh(){
    const next=snapshot(),changed=next.size!==completed.size || [...next].some(k=>!completed.has(k));
    completed=next;
    document.querySelectorAll('button[data-progress-key]').forEach(styleButton);
    const s=session();
    for(const a of document.querySelectorAll('[data-progress-nav]')) a.title=s?'我的收集进度 · '+s.user.username:'打开收集清单或登录';
    if(panel) {
      const edits=s?keys(pending(s)).length:0;
      $('[data-account-title]').textContent=s?s.user.username+' 的进度':'访客进度';
      $('[data-account-status]').textContent=storageProblem?'浏览器存储不可用。关闭页面可能丢失尚未同步的记录。':s?
        (message || (edits?'有 '+edits+' 项更改等待同步':busy?'正在同步…':lastSync?'云端已同步 · '+new Date(lastSync).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'}):'正在读取云端进度…')):
        (message || '记录保存在这个浏览器。登录后可在其他设备继续。');
      $('[data-account-open]').hidden=!!s || !$('[data-account-form]').hidden;
      $('[data-account-refresh]').hidden=!s; $('[data-account-logout]').hidden=!s;
      $('[data-account-import]').hidden=!s || !keys(guestKey).length;
      if(s)$('[data-account-form]').hidden=true;
    }
    if(library) draw();
    if(changed) document.dispatchEvent(new Event('collection-progress-change'));
  }
  async function request(route,method='GET',body,token){
    const headers={};
    if(token)headers.Authorization='Bearer '+token;
    if(body!==undefined)headers['Content-Type']='application/json';
    const response=await fetch(api+route,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)});
    const json=await response.json().catch(()=>({}));
    if(!response.ok){const e=new Error(json.message || '服务暂时不可用');e.status=response.status;throw e;}
    return json;
  }
  function plan(ms=300){clearTimeout(timer);timer=setTimeout(sync,ms);}
  async function sync(){
    const s=session();
    if(!s)return;
    if(running){rerun=true;return;}
    running=true;busy=true;
    async function perform(){
      if(session()?.token!==s.token)return;
      const edits=pending(s);
      // Keep edits until both the write and the authoritative read succeed.
      const posted=[];
      const entries=keys(edits).map(k=>[k,get(k)]);
      for(let i=0;i<entries.length;i+=450){
        const batch=entries.slice(i,i+450);
        await request('/progress','PATCH',{changes:batch.map(([k,v])=>({id:k.slice(edits.length),collected:JSON.parse(v).collected}))},s.token);
        posted.push(...batch);
      }
      const result=await request('/progress','GET',undefined,s.token);
      if(!Array.isArray(result.items) || !result.items.every(valid))throw Error('数据格式异常');
      if(session()?.token!==s.token)return;
      put(owner(s)+'saved',JSON.stringify(result.items));
      for(const [k,v] of posted)if(get(k)===v)put(k,null);
      lastSync=Date.now();message='';
    }
    try {
      if(navigator.locks)await navigator.locks.request(owner(s)+'sync',perform); else await perform();
    } catch(e){
      if(session()?.token===s.token){
        if(e.status===401){put(sessionKey,null);message='登录已失效。如有待同步记录，请重新登录原账号。';}
        else {message='暂时连不上云端。更改已留在本机，恢复连接后会重试。';plan(45000);}
      }
    } finally {busy=false;running=false;refresh();if(rerun){rerun=false;plan(150);}}
  }
  function queue(s,id,collected){put(pending(s)+id,JSON.stringify({collected,nonce:crypto.randomUUID()}));}
  document.addEventListener('click',e=>{
    const b=e.target.closest('button[data-progress-key]');if(!b || !valid(b.dataset.progressKey))return;
    const id=b.dataset.progressKey,s=session(),value=!snapshot().has(id);
    if(s){queue(s,id,value);message='';plan();}else put(guestKey+id,value?'1':null);
    refresh();
  });
  window.addEventListener('storage',e=>{
    if(e.key && !e.key.startsWith(prefix))return;
    if(!e.key || e.key===sessionKey){message='';lastSync=0;plan();}
    refresh();
  });
  window.addEventListener('online',()=>plan());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && Date.now()-lastSync>60000)plan();});
  // Heartbeat only while the signed-in reader is using the foreground tab.
  let interaction=Date.now();
  for(const name of ['pointerdown','keydown','scroll'])window.addEventListener(name,()=>{interaction=Date.now();},{passive:true});
  setInterval(()=>{if(!document.hidden && session() && Date.now()-interaction<300000 && Date.now()-lastSync>240000)plan();},60000);
  let catalog=[],page=1,mode='login';
  function draw(){
    if(!library || !catalog.length)return;
    const query=$('[data-progress-query]').value.normalize('NFKC').toLowerCase().replaceAll('文身','纹身').trim(),group=$('[data-progress-group]').value,filter=$('[data-progress-filter]').value;
    let done=0;const visible=[];
    for(const item of catalog){
      const checked=completed.has(item.k); if(checked)done++;
      if(group && item.c!==group || filter==='done' && !checked || filter==='remaining' && checked)continue;
      if(query && ![item.n,item.l,item.r,item.c].join(' ').normalize('NFKC').toLowerCase().includes(query))continue;
      visible.push(item);
    }
    const pages=Math.max(1,Math.ceil(visible.length/18));page=Math.min(page,pages);
    library.querySelector('progress').max=catalog.length;library.querySelector('progress').value=done;
    $('[data-progress-total]').textContent='已收集 '+done+' / '+catalog.length+' 项';
    $('[data-progress-count]').textContent=visible.length?'共 '+visible.length+' 项 · 第 '+page+' / '+pages+' 页':'没有符合条件的物品';
    const list=$('[data-progress-list]');list.replaceChildren();
    for(const item of visible.slice((page-1)*18,page*18)){
      const li=document.createElement('li'),a=document.createElement('a'),small=document.createElement('small');
      a.href=item.u;a.textContent=item.n;small.textContent=item.c+(item.r?' · '+item.r:'');a.append(small);
      li.append(a,button(item.k));list.append(li);
    }
    const nav=$('[data-progress-pages]');nav.replaceChildren();
    for(const [label,n] of [['上一页',page-1],['下一页',page+1]])if(n>=1 && n<=pages){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{page=n;draw();library.scrollIntoView({block:'start'});};nav.append(b);}
  }
  if(panel){
    const form=$('[data-account-form]'),authMessage=$('[data-auth-message]');
    const backupFile=$('[data-backup-file]'),backupStatus=$('[data-backup-status]');
    $('[data-export-progress]').onclick=()=>{
      const blob=new Blob([JSON.stringify({format:'gtavi-cn-progress',version:1,items:[...snapshot()].sort()})],{type:'application/json'});
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='GTA-VI-收集进度-'+new Date().toISOString().slice(0,10)+'.json';
      document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
      backupStatus.textContent='已生成进度备份。';
    };
    $('[data-import-progress]').onclick=()=>backupFile.click();
    backupFile.onchange=async()=>{
      const file=backupFile.files[0];if(!file)return;
      try{
        if(file.size>2e6)throw Error();
        const data=JSON.parse(await file.text());
        if(data.format!=='gtavi-cn-progress'||data.version!==1||!Array.isArray(data.items)||!data.items.every(valid))throw Error();
        if(!catalog.length){backupStatus.textContent='收集清单还未加载，请稍后重试。';return;}
        const allowed=new Set(catalog.map(r=>r.k)),s=session(),found=snapshot();
        let added=0;
        for(const id of new Set(data.items))if(allowed.has(id) && !found.has(id)){if(s)queue(s,id,true);else put(guestKey+id,'1');added++;}
        backupStatus.textContent='已合并 '+added+' 项收集记录。';refresh();if(s && added)plan();
      }catch{backupStatus.textContent='无法读取这个文件，请选择由本站导出的进度备份。';}
      finally{backupFile.value='';}
    };
    function setMode(value){
      mode=value;for(const b of form.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
      form.elements.password.autocomplete=mode==='login'?'current-password':'new-password';
      form.querySelector('[type=submit]').textContent=mode==='login'?'登录':'创建账号';
      $('[data-auth-hint]').textContent=mode==='register'?'用户名可用中英文、数字、下划线或短横线。密码为 8 至 128 个字符。':'使用在本站注册的用户名和密码。';authMessage.textContent='';
    }
    form.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
    $('[data-account-open]').onclick=()=>{form.hidden=false;setMode('login');refresh();form.elements.username.focus();};
    $('[data-account-cancel]').onclick=()=>{form.hidden=true;form.reset();refresh();};
    form.onsubmit=async e=>{
      e.preventDefault();const submit=form.querySelector('[type=submit]');if(submit.disabled)return;
      submit.disabled=true;authMessage.textContent='正在连接账号服务…';
      try{
        const visitorId=await window.atlasVisitor?.identityForAuth();
        const data=await request('/'+mode,'POST',{username:form.elements.username.value.trim(),password:form.elements.password.value,...(visitorId?{visitorId}:{})});
        if(!data.user?.username || !data.token)throw Error('登录响应异常，请稍后再试。');
        put(sessionKey,JSON.stringify({user:{username:data.user.username},token:data.token}));
        window.atlasVisitor?.sessionChanged();
        form.reset();form.hidden=true;message='';lastSync=0;refresh();await sync();
      }catch(err){authMessage.textContent=err.status?err.message:'无法连接账号服务，请稍后重试。访客进度仍可使用。';}
      finally{submit.disabled=false;}
    };
    $('[data-account-refresh]').onclick=()=>{message='正在同步…';refresh();plan(0);};
    $('[data-account-import]').onclick=()=>{
      const s=session();if(!s)return;
      for(const k of keys(guestKey)){const id=k.slice(guestKey.length);if(valid(id)){queue(s,id,true);put(k,null);}}
      message='';refresh();plan(0);
    };
    $('[data-account-logout]').onclick=async()=>{
      const s=session();if(!s)return;
      put(sessionKey,null);message='已退出账号。';lastSync=0;refresh();
      try{await request('/logout','POST',undefined,s.token);}catch{if(!session()){message='本机已退出，云端会话将在到期后失效。';refresh();}}
    };
    for(const sel of ['[data-progress-query]','[data-progress-group]','[data-progress-filter]'])$(sel).addEventListener(sel.includes('query')?'input':'change',()=>{page=1;draw();});
    fetch(new URL('atlas-search.json?v=progress-1',root)).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{
      catalog=data.filter(row=>row.k && !row.ref).flatMap(row=>row.parts?row.parts.map(p=>({...row,k:p.key,n:row.n+' · '+p.label})):[row]);for(const name of new Set(catalog.map(r=>r.c)))$('[data-progress-group]').add(new Option(name,name));draw();
    }).catch(()=>{$('[data-progress-count]').textContent='清单加载失败，请刷新页面重试。';});
  }
  refresh();
  document.dispatchEvent(new Event('collection-progress-ready'));
  if(session() && !document.hidden) plan(0);
})();
