(function(){var P='919966196013';function wa(t){return 'https://wa.me/'+P+'?text='+encodeURIComponent(t)}
var b=document.getElementById('send');if(b){b.addEventListener('click',function(e){e.preventDefault();var a=[].slice.call(document.querySelectorAll('.chk input:checked')).map(function(i){return '- '+i.value});
var t='Hello VisionMatrix Tech, I took the leak check on your website.'+(a.length?' This sounds like my business:\n'+a.join('\n'):' I would like to talk about my business.');location.href=wa(t)})}
document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa(a.getAttribute('data-wa'))})})();
(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;var pg=document.getElementById('pg');if(pg)addEventListener('scroll',function(){var h=document.documentElement;pg.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
document.querySelectorAll('.sec .w:not(.two) > *:not(.rows):not(.steps), .sec .w.two > div, .rows a, .steps li').forEach(function(el){var i=[].indexOf.call(el.parentNode.children,el);el.classList.add('rv');el.style.transitionDelay=(i%6)*70+'ms';io.observe(el)})}
var ck=document.querySelectorAll('.chk input'),tc=document.getElementById('tc');ck.forEach(function(c){c.addEventListener('change',function(){tc.textContent=document.querySelectorAll('.chk input:checked').length+' of '+ck.length+' ticked'})});
var lane=document.getElementById('lane');if(!lane||rm)return;
var st=[].slice.call(lane.querySelectorAll('.st')),mode='off',S={a:0,l:0,k:0},vis=true,ca=document.getElementById('ca'),cl=document.getElementById('cl'),ckp=document.getElementById('ck');
function upd(){ca.textContent=S.a;cl.textContent=S.l;ckp.textContent=S.k}
function X(){return st.map(function(s){return s.offsetLeft+s.offsetWidth/2-9})}
function spawn(){if(document.hidden||!vis)return;var x=X(),d=document.createElement('div'),drop=-1;d.className='d';lane.appendChild(d);S.a++;upd();
if(mode==='off'){if(Math.random()<.45)drop=1;else if(Math.random()<.5)drop=2}
var tx=drop>-1?x[drop]:x[3],a=d.animate([{transform:'translateX('+x[0]+'px)'},{transform:'translateX('+tx+'px)'}],{duration:Math.max(500,5000*(tx-x[0])/(x[3]-x[0])),easing:'linear',fill:'forwards'});
a.onfinish=function(){if(drop>-1){d.classList.add('lost');st[drop].classList.add('hit');setTimeout(function(){st[drop].classList.remove('hit')},500);S.l++;
var f=d.animate([{transform:'translateX('+tx+'px) translateY(0)',opacity:1},{transform:'translateX('+tx+'px) translateY(120px)',opacity:0}],{duration:900,easing:'ease-in',fill:'forwards'});f.onfinish=function(){d.remove();upd()}}
else{S.k++;st[3].classList.remove('pop');void st[3].offsetWidth;st[3].classList.add('pop');d.remove();upd()}}}
setInterval(spawn,700);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(lane);
document.querySelectorAll('.tg button').forEach(function(b){b.addEventListener('click',function(){mode=b.getAttribute('data-m');S={a:0,l:0,k:0};upd();document.querySelectorAll('.tg button').forEach(function(o){o.classList.toggle('on',o===b)})})})})();

(function(){var P='919966196013',rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function wa(t){return 'https://wa.me/'+P+'?text='+encodeURIComponent(t)}
var D={'appointment-care':{n:'clinic',w:'a clinic or salon',l:['Found','Booked','Reminded','Returns'],m:[['c','Hi, can I get an appointment tomorrow?'],['b','Hello! Happy to help. Morning or evening slot?'],['c','Evening please'],['b','Booked for 6:30 pm tomorrow. We will remind you.'],['t','Next day, 9:00 am'],['b','Reminder: your appointment is today at 6:30 pm.']]},
'sales-dealership':{n:'dealership',w:'a dealership or showroom',l:['Enquiry','Contacted','Followed up','Closed'],m:[['c','Interested in the 2019 SUV you listed.'],['b','Thanks! May we call you? Any budget range in mind?'],['c','Mid range. Call tomorrow.'],['b','Noted. Test drive on Saturday at 11 am?'],['t','Next day'],['b','Reminder: your test drive is Saturday at 11 am.']]},
'education-enrollment':{n:'school',w:'a school or institute',l:['Enquiry','Counselled','Visited','Admitted'],m:[['c','Are admissions open for Class 3?'],['b','Yes! May we have the child\u2019s name and your number?'],['c','Aarav. Number shared above.'],['b','Thank you. Campus visit on Saturday at 10 am?'],['t','Next day'],['b','Following up: shall we confirm Saturday\u2019s visit?']]},
'retail-commerce':{n:'shop',w:'a shop or boutique',l:['Discovers','Enquires','Buys','Returns'],m:[['c','Is the blue kurta available in M?'],['b','Yes, in stock! Visit us or order here?'],['c','I will visit tomorrow.'],['b','Great. We are holding it for you till 7 pm.'],['t','Next week'],['b','New arrivals are in. Want a preview?']]},
'local-service':{n:'service',w:'a repair or service business',l:['Calls','Job created','Completed','Rebooked'],m:[['c','Fridge not cooling. Can someone come today?'],['b','Sorry about that! Your area and a good time?'],['c','Kolar, after 4 pm.'],['b','Technician assigned. Arriving at 4:30 pm.'],['t','Two days later'],['b','Hope the repair went well. Share a quick review?']]},
'professional-b2b':{n:'professional',w:'a professional firm',l:['Finds you','Consultation','Proposal','Retained'],m:[['c','Need help with GST filing for my firm.'],['b','Happy to help. Your turnover range and deadline?'],['c','Small firm, due Friday.'],['b','Consultation booked tomorrow at 11 am.'],['t','Next day'],['b','Proposal sent. Any questions before we proceed?']]},
'hospitality-guest':{n:'hospitality',w:'a restaurant or hotel',l:['Discovers','Enquires','Books','Returns'],m:[['c','Banquet for 150 guests on 14 Dec?'],['b','Lovely! Is it a wedding or a corporate event?'],['c','A wedding.'],['b','Site visit booked Sunday at 4 pm. Quote to follow.'],['t','Two days later'],['b','Quote sent. Shall we hold the date for you?']]},
'personal-brand-pr':{n:'personal brand',w:'a public profile',l:['Searched','Trusted','Contacts','Handled'],m:[['c','Can we invite you as chief guest at our event?'],['b','Thank you! Date, venue and expected audience?'],['c','20 Jan, Kolar, about 400 guests.'],['b','Noted and shared with the team. We will confirm soon.'],['t','Next day'],['b','Update: request reviewed. Confirmation call today.']]}};
var chips=[].slice.call(document.querySelectorAll('.ch button')),hw=document.getElementById('hw'),ix=document.getElementById('ix'),wd=document.getElementById('wd'),chat=document.getElementById('chat'),tk=[].slice.call(document.querySelectorAll('#tk li')),pn=document.getElementById('pn'),rp=document.getElementById('rp');
if(!chat)return;var run=0,vis=true,cur='appointment-care',lane=document.getElementById('lane');
function sl(t){return new Promise(function(r){setTimeout(r,t)})}
function add(c,t){var d=document.createElement('div');d.className='bb '+c;d.textContent=t;chat.appendChild(d);return d}
var TK={0:0,1:1,3:2,5:3};
async function play(k){var my=++run,m=D[k].m;chat.innerHTML='';tk.forEach(function(x){x.classList.remove('on')});pn.textContent='Sample: '+D[k].n+' enquiry';
for(var i=0;i<m.length;i++){if(my!==run)return;var it=m[i];
if(rm){add(it[0],it[1]);if(TK[i]!==undefined)tk[TK[i]].classList.add('on');continue}
if(it[0]==='b'){var ty=add('b ty','');ty.innerHTML='<i></i><i></i><i></i>';await sl(900);ty.remove()}else await sl(i?800:400);
if(my!==run)return;add(it[0],it[1]);if(TK[i]!==undefined)tk[TK[i]].classList.add('on');await sl(it[0]==='t'?500:900)}
if(rm)return;await sl(5000);while(!vis&&my===run)await sl(500);if(my===run)play(k)}
function sel(k){cur=k;chips.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-k')===k)});var d=D[k];
if(lane)[].slice.call(lane.querySelectorAll('.st b')).forEach(function(b,i){b.textContent=d.l[i]});
if(hw)hw.href=wa(k==='personal-brand-pr'?'Hello VisionMatrix Tech, I would like to talk about a personal brand and PR system.':'Hello VisionMatrix Tech, I run '+d.w+' and would like to talk about a system for it.');
if(ix){ix.hidden=false;ix.textContent='See the '+d.n+' system';ix.href=k+'.html'}if(wd)wd.hidden=false;play(k)}
chips.forEach(function(b){b.addEventListener('click',function(){sel(b.getAttribute('data-k'))})});
if(rp)rp.addEventListener('click',function(){play(cur)});
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(chat);play(cur)})();

(function(){
  var KEY='vm_ny2027_welcomed';
  try{
    if(sessionStorage.getItem(KEY)==='1') return;
    sessionStorage.setItem(KEY,'1');
  }catch(e){}

  var modal=document.createElement('div');
  modal.className='ny-modal';
  modal.id='ny-modal';
  modal.setAttribute('role','dialog');
  modal.setAttribute('aria-modal','true');
  modal.setAttribute('aria-labelledby','ny-title');
  modal.innerHTML=
    '<canvas id="ny-fw" aria-hidden="true"></canvas>'+
    '<div class="ny-card">'+
      '<button type="button" class="ny-close" id="ny-close" aria-label="Close welcome poster">&times;</button>'+
      '<div class="ny-brand"><img src="visionmatrix-mark.png" alt="VisionMatrix Tech" width="28" height="28"><span>VisionMatrix Tech</span></div>'+
      '<div><span class="ny-badge">&#10022; Grand Welcome &#10022;</span></div>'+
      '<p class="ny-kicker" id="ny-title">Happy New Year</p>'+
      '<div class="ny-year">2027</div>'+
      '<p class="ny-msg">Wishing you &amp; your business unstoppable growth, thriving customers, and a prosperous year ahead! May every enquiry turn into a loyal customer.</p>'+
      '<p class="ny-kn kn" lang="kn">ಹೊಸ ವರ್ಷ 2027 ರ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!</p>'+
      '<button type="button" class="ny-cta" id="ny-enter">Celebrate &amp; Enter Website &rarr;</button>'+
      '<p class="ny-hint">Tap outside or press Esc to continue</p>'+
    '</div>';

  document.body.appendChild(modal);
  var prevOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';

  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var canvas=document.getElementById('ny-fw');
  var ctx=canvas.getContext('2d');
  var rafId=0,timers=[],closed=false;
  var dpr=Math.min(devicePixelRatio||1,2),W=0,H=0;
  var rockets=[],sparks=[],rings=[];
  var COLORS=['#ffd166','#ff4d6d','#01d7fd','#ff9f1c','#c77dff','#2ec4b6','#ffffff','#ff006e'];

  function resize(){
    W=canvas.width=Math.floor(innerWidth*dpr);
    H=canvas.height=Math.floor(innerHeight*dpr);
  }
  resize();
  addEventListener('resize',resize);

  function rand(a,b){return a+Math.random()*(b-a)}
  function pick(arr){return arr[Math.random()*arr.length|0]}

  function explode(x,y,primaryColor){
    var count=Math.floor(rand(46,68));
    var c1=primaryColor||pick(COLORS);
    var c2=pick(COLORS);
    rings.push({x:x,y:y,r:4*dpr,maxR:rand(55,95)*dpr,alpha:.85,color:c1});
    for(var i=0;i<count;i++){
      var angle=(Math.PI*2*i/count)+rand(-0.08,0.08);
      var speed=rand(2.2,8.4)*dpr;
      sparks.push({
        x:x,y:y,
        vx:Math.cos(angle)*speed,
        vy:Math.sin(angle)*speed,
        size:rand(1.8,3.6)*dpr,
        color:i%3===0?'#fff7cc':(i%2===0?c1:c2),
        alpha:1,
        decay:rand(0.011,0.021),
        twinkle:Math.random()<0.45
      });
    }
  }

  function launchRocket(){
    if(closed||document.hidden) return;
    rockets.push({
      x:rand(W*0.1,W*0.9),
      y:H+10*dpr,
      vx:rand(-1.2,1.2)*dpr,
      vy:-rand(9.5,14.5)*dpr,
      targetY:rand(H*0.12,H*0.48),
      color:pick(COLORS),
      trail:[]
    });
  }

  function tick(){
    if(closed) return;
    ctx.globalCompositeOperation='destination-out';
    ctx.fillStyle='rgba(0,0,0,0.22)';
    ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';

    for(var i=rockets.length-1;i>=0;i--){
      var r=rockets[i];
      r.trail.push({x:r.x,y:r.y});
      if(r.trail.length>7) r.trail.shift();
      r.x+=r.vx;
      r.y+=r.vy;
      r.vy+=0.14*dpr;

      for(var t=0;t<r.trail.length;t++){
        var pt=r.trail[t];
        ctx.globalAlpha=(t+1)/r.trail.length*0.8;
        ctx.fillStyle=r.color;
        ctx.beginPath();
        ctx.arc(pt.x,pt.y,(1.2+t*0.28)*dpr,0,Math.PI*2);
        ctx.fill();
      }
      if(r.y<=r.targetY||r.vy>=0){
        explode(r.x,r.y,r.color);
        rockets.splice(i,1);
      }
    }

    for(var j=rings.length-1;j>=0;j--){
      var rg=rings[j];
      rg.r+=(rg.maxR-rg.r)*0.14;
      rg.alpha-=0.045;
      if(rg.alpha<=0){rings.splice(j,1);continue}
      ctx.globalAlpha=rg.alpha;
      ctx.strokeStyle=rg.color;
      ctx.lineWidth=2*dpr;
      ctx.beginPath();
      ctx.arc(rg.x,rg.y,rg.r,0,Math.PI*2);
      ctx.stroke();
    }

    for(var k=sparks.length-1;k>=0;k--){
      var s=sparks[k];
      s.vx*=0.972;
      s.vy*=0.972;
      s.vy+=0.085*dpr;
      s.x+=s.vx;
      s.y+=s.vy;
      s.alpha-=s.decay;
      if(s.alpha<=0){sparks.splice(k,1);continue}
      var flicker=s.twinkle?(Math.random()>0.3?1:0.35):1;
      ctx.globalAlpha=Math.max(0,s.alpha*flicker);
      ctx.fillStyle=s.color;
      ctx.beginPath();
      ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
      ctx.fill();
    }

    ctx.globalAlpha=1;
    rafId=requestAnimationFrame(tick);
  }

  if(!rm){
    rafId=requestAnimationFrame(tick);
    timers.push(setTimeout(function(){explode(W*0.22,H*0.24,'#ffd166')},90));
    timers.push(setTimeout(function(){explode(W*0.78,H*0.22,'#ff4d6d')},340));
    timers.push(setTimeout(function(){explode(W*0.50,H*0.16,'#01d7fd')},620));
    timers.push(setTimeout(function(){explode(W*0.16,H*0.76,'#c77dff')},900));
    timers.push(setTimeout(function(){explode(W*0.84,H*0.74,'#ff9f1c')},1150));
    timers.push(setInterval(launchRocket,850));
  }

  function closeModal(){
    if(closed) return;
    closed=true;
    if(rafId) cancelAnimationFrame(rafId);
    timers.forEach(function(id){clearTimeout(id);clearInterval(id)});
    removeEventListener('resize',resize);
    document.removeEventListener('keydown',onKey);
    modal.classList.add('closing');
    document.body.style.overflow=prevOverflow;
    setTimeout(function(){if(modal.parentNode) modal.parentNode.removeChild(modal)},320);
  }

  function onKey(e){if(e.key==='Escape') closeModal()}
  document.addEventListener('keydown',onKey);
  document.getElementById('ny-close').addEventListener('click',closeModal);
  document.getElementById('ny-enter').addEventListener('click',closeModal);
  modal.addEventListener('click',function(e){if(e.target===modal) closeModal()});
})();
(function(){var P='919966196013',F={a:['Get found on Google','local-seo.html','Local SEO and a Google Business Profile put you on Maps and in near me searches.','I want to get found on Google in my area.'],b:['Fix the enquiry gap','whatsapp-automation-crm.html','WhatsApp auto-replies answer in seconds, even when you are busy or closed.','Enquiries to my business go unanswered.'],c:['Get more enquiries','lead-generation.html','Ads, local SEO and WhatsApp follow-up work together to bring the right people in.','I want more enquiries for my business.'],d:['Stop forgetting leads','whatsapp-automation-crm.html','A simple CRM with reminders so every lead has an owner and a next step.','My leads get forgotten after the first call.'],e:['POS and billing setup','retail-commerce.html','Billing and POS set up with tools you already use, connected to your customer list.','I need POS and billing setup for my shop.']};
var fr=document.getElementById('fr');if(fr)document.querySelectorAll('.fd button').forEach(function(b){b.addEventListener('click',function(){var v=F[b.getAttribute('data-k')];document.querySelectorAll('.fd button').forEach(function(o){o.classList.toggle('on',o===b)});document.getElementById('ft').textContent=v[2];var l=document.getElementById('fl');l.href=v[1];l.textContent='See: '+v[0];document.getElementById('fw').href='https://wa.me/'+P+'?text='+encodeURIComponent('Hello VisionMatrix Tech, '+v[3]);fr.hidden=false})});
var cn=document.querySelectorAll('.cn');if(cn.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);var t=e.target,m=+t.getAttribute('data-n'),s=null;function st(ts){s=s||ts;var p=Math.min((ts-s)/1200,1);t.textContent=Math.round(m*p);if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)})},{threshold:.5});cn.forEach(function(e){e.textContent=0;o.observe(e)})}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'',t=h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('tel:')===0?'call_click':'';if(!t)return;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:t,page:location.pathname});if(window.gtag)gtag('event',t,{page_path:location.pathname})})})();
