/* DEMO ONLY — shows the librarian and teacher panels without a real server.
   Replaces Supabase with an in-memory stand-in: nothing is saved anywhere, a reload resets everything.
   Opened through demo-panel.html; the real site (index.html) never loads this file. */
(function(){
  const params=new URLSearchParams(location.search);
  const role=['librarian','teacher','reader'].includes(params.get('role'))?params.get('role'):'librarian';
  const uid='00000000-0000-0000-0000-0000000000d0';
  const today=new Date().toISOString().slice(0,10);
  const DB={
    profiles:[{id:uid,username:role==='librarian'?'kitaphanashy':role==='teacher'?'mugalim':'oqushy',role}],
    user_state:[],lib_books:[],lib_settings:[],
    lib_news:[{id:'demo-news-1',type:'meeting',date:today,title:{ru:'Пример новости из панели',kk:'Панельден қосылған жаңалық мысалы',en:'Example news added in the panel'},text:{ru:'Так выглядит новость, которую библиотекарь добавил через панель.',kk:'Кітапханашы панель арқылы қосқан жаңалық осылай көрінеді.',en:'This is how a news item added through the panel looks.'},image_url:null,link:null,published:true}],
    class_lists:[{id:'demo-list-1',owner:role==='teacher'?uid:'someone-else',grade:5,class_letter:'А',title:'Пример: летнее чтение',teacher_name:'Учитель (пример)',note:'Так выглядит список, который учитель собрал для своего класса.',book_ids:['s017','s011','s018'],published:true,updated_at:new Date().toISOString()}]
  };
  /* «Выдача книг»: sample classes, stock and loans (names are made up for the demo) */
  (function(){
    const dago=n=>{const z=new Date(Date.now()-n*864e5);return new Date(z-z.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
    const id=p=>p+'-'+Math.random().toString(36).slice(2,10);
    const cls=[[1,'Б',['Айгерім Серікқызы','Нұрислам Әбенов','Медина Қайратқызы','Алихан Төлеуов','Інжу Мұратқызы','Ерасыл Бекболатов','Томирис Асанқызы','Дамир Жұмабаев','Аружан Нұрланқызы','Санжар Ермеков','Әмина Болатқызы','Ислам Қасымов','Зере Дәулетқызы','Ахмет Оспанов']],
               [5,'А',['Ақниет Сағынқызы','Бексұлтан Мұқанов','Дана Ерланқызы','Әли Нұрпейісов','Камила Жанатқызы','Нұрәлі Сейітов','Мадина Әскерқызы','Абылай Тұрсынов','Жансая Қанатқызы','Ерхан Байжанов']]];
    DB.lib_students=[];cls.forEach(([g,l,names])=>names.forEach(n=>DB.lib_students.push({id:id('st'),grade:g,class_letter:l,full_name:n})));
    const stock=[['Әліппе',null,'textbook',30],['Ана тілі',null,'textbook',30],['Математика 1-бөлім',null,'textbook',30],['Математика 2-бөлім',null,'textbook',30],['Дүниетану',null,'textbook',30],['Жаратылыстану',null,'textbook',30],['Музыка',null,'textbook',28],
                 ['Гауһар тас','s001','book',5],['Дермене','s004','book',4],['Алғашқы ұстаз','s018','book',6],['Менің атым Қожа','s043','book',8],['Мейірімді Асқар','s042','book',3],['Нағыз әже қайда?','s051','book',3]];
    DB.lib_stock=stock.map(([title,book_id,kind,total])=>({id:id('sk'),title,book_id,kind,total}));
    const sk=t=>DB.lib_stock.find(s=>s.title===t).id;
    DB.lib_loans=[];
    const loan=(sid,t,ago,back)=>DB.lib_loans.push({id:id('ln'),student_id:sid,stock_id:sk(t),issued_at:dago(ago),returned_at:back==null?null:dago(back)});
    const g1=DB.lib_students.filter(s=>s.grade===1),g5=DB.lib_students.filter(s=>s.grade===5);
    g1.forEach((s,i)=>{loan(s.id,'Әліппе',95);loan(s.id,'Ана тілі',95);loan(s.id,'Математика 1-бөлім',95,i<3?10:null);});
    loan(g1[4].id,'Мейірімді Асқар',6);loan(g1[7].id,'Нағыз әже қайда?',3);
    loan(g5[0].id,'Менің атым Қожа',12);loan(g5[0].id,'Алғашқы ұстаз',12);loan(g5[2].id,'Менің атым Қожа',5);loan(g5[3].id,'Гауһар тас',48);
    loan(g5[5].id,'Менің атым Қожа',20,4);loan(g5[6].id,'Дермене',9);loan(g5[8].id,'Алғашқы ұстаз',2);
  })();
  /* «Жұмыс күнделігі»: sample diary numbers from 1 September to today, and a few events (demo only) */
  (function(){
    let seed=7;const rnd=(a,b)=>{seed=(seed*9301+49297)%233280;return a+Math.floor(seed/233280*(b-a+1));};
    const pad=n=>String(n).padStart(2,'0');const now=new Date();const y0=now.getMonth()>=8?now.getFullYear():now.getFullYear()-1;
    DB.lib_diary=[];
    for(let d=new Date(y0,8,1);d<=now;d.setDate(d.getDate()+1)){
      const wd=d.getDay();if(wd===0||wd===6)continue;
      const day=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
      const r={rereg:rnd(0,3),new:rnd(0,2),g14:rnd(3,12),g58:rnd(4,14),g911:rnd(1,8),teach:rnd(0,4),other:rnd(0,1)};r.visits=r.g14+r.g58+r.g911+r.teach+r.other+rnd(0,6);r.oral=rnd(1,6);r.written=rnd(0,2);
      DB.lib_diary.push({id:'readers:'+day,kind:'readers',day,data:r});
      const books=rnd(4,16),kk=Math.round(books*.7),ru=Math.max(0,books-kk-rnd(0,1));
      DB.lib_diary.push({id:'issues:'+day,kind:'issues',day,data:{books,emedia:rnd(0,3),period:rnd(0,2),fic:Math.round(books*.6),ling:rnd(0,2),nat:rnd(0,2),soc:rnd(0,1),psy:rnd(0,1),uni:rnd(0,1),lkk:kk,lru:ru,lfl:books-kk-ru}});
    }
    const ym=`${now.getFullYear()}-${pad(now.getMonth()+1)}`;
    const ev=(day,title,group,count,who)=>DB.lib_diary.push({id:'event:'+Math.random().toString(36).slice(2,10),kind:'event',day,data:{title,group,count,who,note:''}});
    ev(ym+'-02','Кітап көрмесі «Қысқы ертегілер» (мысал)','1–4 сыныптар','','Кітапханашы');
    ev(ym+'-04','Дауыстап оқу сағаты (мысал)','2 сынып',24,'Кітапханашы');
    ev(ym+'-05','Оқырман конференциясы (мысал)','9–11 сыныптар',31,'Кітапханашы, әдебиет мұғалімі');
  })();
  const LOAN_TABLES=['lib_students','lib_stock','lib_loans','lib_diary'];
  const DEF={class_lists:{owner:uid,published:true,book_ids:[],note:'',teacher_name:'',class_letter:''},lib_books:{in_library:true,hidden:false,about:{},author:'',section:'II',lang:'kk'},lib_news:{published:true,text:{}}};
  const user={id:uid,email:role+'@demo.local',user_metadata:{username:DB.profiles[0].username}};
  function q(table){
    const st={op:'select',filters:[],single:false,row:null};
    const run=()=>{
      const rows=DB[table];const match=r=>st.filters.every(([k,v])=>r[k]===v);
      if(st.op==='select'){let out=rows.filter(match).map(r=>({...r}));
        if(table==='class_lists')out=out.filter(r=>r.published||r.owner===uid||role==='librarian');
        if(table==='lib_news')out=out.filter(r=>r.published||role==='librarian').sort((a,b)=>String(b.date).localeCompare(a.date));
        if(LOAN_TABLES.includes(table)&&role!=='librarian')out=[];
        return {data:st.single?(out[0]||null):out,error:null};}
      if(role==='reader'&&table!=='user_state')return {data:null,error:{message:'demo: no rights'}};
      if(LOAN_TABLES.includes(table)&&role!=='librarian')return {data:null,error:{message:'demo: no rights'}};
      if(st.op==='insert'){const add=(Array.isArray(st.row)?st.row:[st.row]).map(x=>({id:crypto.randomUUID(),...(DEF[table]||{}),...x}));rows.push(...add);return {data:add.map(r=>({...r})),error:null};}
      if(st.op==='update'){rows.filter(match).forEach(r=>Object.assign(r,st.row));return {data:null,error:null};}
      if(st.op==='delete'){DB[table]=rows.filter(r=>!match(r));return {data:null,error:null};}
      if(st.op==='upsert'){const key=table==='lib_settings'?'key':table==='user_state'?'user_id':'id';const ex=rows.find(r=>r[key]===st.row[key]);if(ex)Object.assign(ex,st.row);else rows.push({...st.row});return {data:null,error:null};}
    };
    const api={select(){return api;},order(){return api;},eq(k,v){st.filters.push([k,v]);return api;},maybeSingle(){st.single=true;return api;},
      insert(r){st.op='insert';st.row=r;return api;},update(r){st.op='update';st.row=r;return api;},delete(){st.op='delete';return api;},upsert(r){st.op='upsert';st.row=r;return api;},
      then(res,rej){return Promise.resolve().then(run).then(res,rej);}};
    return api;
  }
  const files={};
  window.supabase={createClient(){return {
    auth:{onAuthStateChange(){return {data:{subscription:{unsubscribe(){}}}};},async getSession(){return {data:{session:{user}}};},async signOut(){return {};},
      async signInWithPassword(){return {error:{message:'demo'}};},async signUp(){return {error:{message:'demo'}};}},
    from:q,rpc:async()=>({data:true,error:null}),
    storage:{from(){return {async upload(path,file){files[path]=URL.createObjectURL(file)+'#'+path;return {data:{path},error:null};},getPublicUrl(path){return {data:{publicUrl:files[path]}};}};}}
  };}};
  window.SUPABASE_CONFIG={url:'https://demo.invalid',anonKey:'demo'};
  window.QYT_DEMO=true;

  /* the demo panel opens after the librarian code (same check as «Панель библиотекаря» in the sign-in window).
     It only guards the way in to sample data — there is no real data in the demo. */
  const STAFF_HASH='9b7db63b1e95c2891660533fdcc7e5300af42e36966247b4928db477cd5a0f77';
  const staffOk=()=>{try{return sessionStorage.getItem('qytaphana69-staff')==='1';}catch{return false;}};
  async function codeOk(code){if(!code||!crypto.subtle)return false;const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code));return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')===STAFF_HASH;}
  function staffGate(){
    if(staffOk())return;
    const g=document.createElement('div');g.className='demo-gate';
    g.innerHTML=`<form class="demo-gate-card"><img src="assets/emblem-69.jpg" alt=""><h2>Панель библиотекаря</h2><p>Введите код библиотекаря</p>
      <input type="password" inputmode="numeric" maxlength="12" autocomplete="off" aria-label="Код библиотекаря" required>
      <button class="btn btn-primary" type="submit">Войти в панель</button><p class="demo-gate-msg" role="status"></p><a href="index.html">← На сайт</a></form>`;
    document.body.append(g);document.body.classList.add('no-scroll');
    const inp=g.querySelector('input');setTimeout(()=>inp.focus(),50);
    g.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();
      if(await codeOk(inp.value.trim())){try{sessionStorage.setItem('qytaphana69-staff','1');}catch{}g.remove();document.body.classList.remove('no-scroll');}
      else{g.querySelector('.demo-gate-msg').textContent='Неверный код. Попробуйте ещё раз.';inp.value='';inp.focus();}});
  }

  /* demo bar */
  const names={librarian:'Библиотекарь',teacher:'Учитель',reader:'Ученик'};
  const start={librarian:'#/admin/loans',teacher:'#/teacher',reader:'#/'};
  addEventListener('DOMContentLoaded',()=>{
    const bar=document.createElement('div');bar.className='demo-bar';
    bar.innerHTML=`<b>ДЕМО</b><span>Вы смотрите как: <strong>${names[role]}</strong>. Ничего не сохраняется — после перезагрузки всё сбросится.</span>
      <nav>${Object.keys(names).map(r=>`<a href="?role=${r}${start[r]}" class="${r===role?'is-on':''}">${names[r]}</a>`).join('')}</nav>`;
    document.body.append(bar);
    // skip the opening animation in the demo
    const skip=()=>{const art=document.querySelector('.mk-art');if(document.body.classList.contains('intro')&&art){art.click();}};
    setTimeout(skip,400);
    staffGate();
  });
})();
