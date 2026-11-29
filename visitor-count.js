(() => {
  'use strict';
  const endpoint='https://gtavi-cn-progress.rockyghost7.chatgpt.site/v1/visit';
  const prefix='gtavi-cn:visits:v1:';
  const sessionKey='gtavi-cn:v1:session';
  const valid=id=>typeof id==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
  const day=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
  const memory=new Map();
  function get(key){
    try{return localStorage.getItem(key) ?? memory.get(key);}
    catch{return memory.get(key);}
  }
  function put(key,value){
    memory.set(key,value);
    try{localStorage.setItem(key,value);}catch{}
  }
  function parsed(key){try{return JSON.parse(get(key));}catch{return null;}}
  function indexedId(){
    // A read-write transaction serializes first visits from simultaneous tabs.
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('gtavi-cn-visitor',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('profile');
      req.onerror=()=>reject(req.error);
      req.onblocked=()=>reject(Error('Storage busy'));
      req.onsuccess=()=>{
        const db=req.result,tx=db.transaction('profile','readwrite'),store=tx.objectStore('profile');
        const lookup=store.get('id');let id;
        lookup.onsuccess=()=>{
          id=valid(lookup.result)?lookup.result:crypto.randomUUID();
          if(id!==lookup.result)store.put(id,'id');
        };
        tx.oncomplete=()=>{db.close();resolve(id);};
        tx.onabort=()=>{db.close();reject(tx.error);};
      };
    });
  }
  let identity;
  async function createIdentity(){
    const key=prefix+'id';
    if(navigator.locks){
      try{
        return await navigator.locks.request(key,()=>{
          let id=localStorage.getItem(key);
          if(!valid(id)){id=crypto.randomUUID();localStorage.setItem(key,id);}
          return id;
        });
      }catch{}
    }
    try{return await indexedId();}catch{return null;}
  }
  function visitorId(){return identity ||= createIdentity();}
  function identityForAuth(){
    // Storage can be unavailable or stalled. Signing in must work in either case.
    return Promise.race([visitorId(),new Promise(resolve=>setTimeout(()=>resolve(null),500))]);
  }
  const ackKey=prefix+'ack',retryKey=prefix+'retry';
  let timer=0,running=false,again=false;
  function schedule(ms=0){
    clearTimeout(timer);
    if(!document.hidden && navigator.onLine!==false)timer=setTimeout(report,ms);
  }
  async function send(id,token){
    const headers={'Content-Type':'application/json'};
    if(token)headers.Authorization='Bearer '+token;
    return fetch(endpoint,{method:'POST',headers,body:JSON.stringify({visitorId:id}),credentials:'omit',
      referrerPolicy:'no-referrer',cache:'no-store',keepalive:true,signal:AbortSignal.timeout(8000)});
  }
  async function deliver(){
    const id=await visitorId();
    if(!id || document.hidden || navigator.onLine===false)return;
    const s=parsed(sessionKey),token=s?.token,who=token?s.user?.username || '':'',today=day();
    const matches=m=>m?.id===id && m.who===who && m.day===today;
    if(matches(parsed(ackKey)))return;
    const retry=parsed(retryKey);
    if(matches(retry) && retry.until>Date.now()){schedule(retry.until-Date.now());return;}
    try{
      let response=await send(id,token);
      let actor=who;
      if(response.status===401 && token){response=await send(id);actor='';}
      if(!response.ok)throw Error();
      const result=await response.json();
      if(!/^\d{4}-\d{2}-\d{2}$/.test(result.day))throw Error();
      put(ackKey,JSON.stringify({id,who:actor,day:today,serverDay:result.day}));
      put(retryKey,'null');
    }catch{
      const delay=matches(retry)?Math.min(retry.delay*2,300000):15000;
      put(retryKey,JSON.stringify({id,who,day:today,delay,until:Date.now()+delay}));
      schedule(delay);
    }
  }
  async function report(){
    if(document.hidden || navigator.onLine===false)return;
    if(running){again=true;return;}
    running=true;
    try{
      if(navigator.locks) await navigator.locks.request(prefix+'report',deliver).catch(deliver);
      else await deliver();
    }catch{}finally{running=false;if(again){again=false;schedule();}}
  }
  // Fresh foreground use after Beijing midnight belongs to the new day.
  let observedDay=day();
  function onUse(){const current=day();if(current!==observedDay){observedDay=current;schedule();}}
  for(const name of ['pointerdown','keydown','scroll'])window.addEventListener(name,onUse,{passive:true});
  window.addEventListener('online',()=>{put(retryKey,'null');schedule();});
  window.addEventListener('pageshow',()=>schedule());
  window.addEventListener('focus',()=>schedule());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
  window.addEventListener('storage',e=>{if(e.key===sessionKey || e.key===null)schedule();});
  window.atlasVisitor={identityForAuth,sessionChanged:()=>schedule()};
  schedule();
})();
