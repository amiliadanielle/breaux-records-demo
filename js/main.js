/* ===== IMAGES ===== */
const IMGS={
 "moon-river": "images/moon-river.jpg",
 "provider": "images/provider.jpg",
 "biking": "images/biking.jpg",
 "blonde": "images/blonde.jpg",
 "in-my-room": "images/in-my-room.jpg",
 "novocane": "images/novocane.jpg",
 "channel-orange": "images/channel-orange.jpg",
 "endless": "images/endless.jpg",
 "nostalgia-ultra": "images/nostalgia-ultra.jpg",
 "swim-good": "images/swim-good.jpg",
 "vbg": "images/vbg.jpg",
 "hero_home": "images/hero-home.jpg",
 "hero": "images/hero.jpg",
 "logo_icon": "images/logo-icon.png",
 "word_dark": "images/word-dark.png",
 "word_light": "images/word-light.png"
};

/* ===== DATA ===== */
const PRODUCTS=[
 {id:'moon-river',title:'Moon River',type:'Single',year:2018,price:1500,desc:'A tender, late-night reading of a classic, pressed on vinyl.'},
 {id:'provider',title:'Provider',type:'Single',year:2017,price:1500,desc:'A hazy, pastel-toned single with a dreamy pressing.'},
 {id:'biking',title:'Biking',type:'Single',year:2017,price:1500,desc:'A breezy collaborative single, perfect for slow summer spins.'},
 {id:'blonde',title:'Blonde',type:'Album',year:2016,price:1500,best:true,desc:'A sprawling, intimate album, widely loved and endlessly replayed.'},
 {id:'in-my-room',title:'In My Room',type:'Single',year:2019,price:1500,desc:'A warm, low-lit single with a clean, minimal sleeve.'},
 {id:'novocane',title:'Novocane',type:'Single',year:2011,price:1500,desc:'An early fan favourite, smooth and numb in the best way.'},
 {id:'channel-orange',title:'channel ORANGE',type:'Album',year:2012,price:1500,best:true,desc:'The breakout debut album, bright, soulful and a collector essential.'},
 {id:'endless',title:'ENDLESS',type:'Album',year:2016,price:1799,best:true,desc:'A black-and-white visual album, pressed for deep, uninterrupted listening.'},
 {id:'nostalgia-ultra',title:'nostalgia, ULTRA',type:'Album',year:2011,price:1799,best:true,desc:'The mixtape that started it all, now a must-have on wax.'},
 {id:'swim-good',title:'Swim Good',type:'Single',year:2011,price:1500,desc:'A cinematic early single with a splash of colour.'}
];
const FEATURED=['moon-river','provider','biking','blonde','in-my-room','novocane','channel-orange','endless','nostalgia-ultra','swim-good'];
const BEST=['nostalgia-ultra','channel-orange','blonde','endless'];
const FRESH=['moon-river','provider','biking','in-my-room'];
const SHIP=150,FREE_SHIP=5000;
const PROMOS={BREAUX10:.10};

/* ===== HELPERS ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>'₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const byId=id=>PRODUCTS.find(p=>p.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lsOK=true;
try{localStorage.setItem('__bx','1');localStorage.removeItem('__bx')}catch(e){lsOK=false}
const wnRead=()=>{try{if(window.name.indexOf('bx:')===0)return JSON.parse(window.name.slice(3))||{}}catch(e){}return {}};
function load(k,d){
  if(lsOK){try{const r=localStorage.getItem(k);if(r!==null){const v=JSON.parse(r);return v??d}}catch(e){}}
  const o=wnRead();return k in o?(o[k]??d):d;
}
function save(k,v){
  if(lsOK){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){}}
  try{const o=wnRead();o[k]=v;window.name='bx:'+JSON.stringify(o)}catch(e){}
  return false;
}

let cart=load('breaux_cart',{});
let promo=load('breaux_promo',null);
let accounts=load('breaux_accounts',[]);
let user=accounts.find(a=>a.id===load('breaux_session',null))||null;
let lastPage='home';
let state={f:'all',sort:'feat',q:''};

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}

function sleeve(p,tag){
  return `<div class="sleeve">${tag?`<span class="tag">${tag}</span>`:''}<div class="cv"><img src="${IMGS[p.id]}" alt="${esc(p.title)} vinyl cover" loading="lazy"></div><div class="disc"></div></div>`;
}
function cardHTML(p,showYear){
  return `<article class="card" data-open="${p.id}" tabindex="0">
    ${sleeve(p,p.best?'BEST SELLER':'')}
    <div class="ci">
    <h3>${esc(p.title)}</h3>
    ${showYear?`<div class="meta">${p.year}</div>`:`<div class="price">${money(p.price)}</div>`}
    <button class="add" data-add="${p.id}"><svg class="ct" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2 10h10.5l2-7.5H6.4"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/><path d="M12.5 7.5v4M10.5 9.5h4"/></svg><svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="lbl">Add to cart</span></button>
    </div>
  </article>`;
}

/* ===== CART LOGIC ===== */
const cartCount=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const subtotal=()=>Object.entries(cart).reduce((s,[id,q])=>s+byId(id).price*q,0);
const discount=()=>promo&&PROMOS[promo]?Math.round(subtotal()*PROMOS[promo]*100)/100:0;
const shipping=()=>subtotal()===0?0:(subtotal()-discount()>=FREE_SHIP?0:SHIP);
const total=()=>subtotal()-discount()+shipping();

function setQty(id,q){ if(q<=0)delete cart[id]; else cart[id]=Math.min(q,20); save('breaux_cart',cart); refresh() }
function addToCart(id,n=1){ cart[id]=Math.min((cart[id]||0)+n,20); save('breaux_cart',cart); refresh(); toast(`Added “${byId(id).title}” to cart`) }

function refresh(){
  $('#cnt').textContent=cartCount();
  renderMini();
  if(currentPage()==='cart')renderCart();
  if(currentPage()==='checkout')renderCheckout();
}

function renderMini(){
  const ids=Object.keys(cart);
  $('#mini').innerHTML=ids.length?`<h4>YOUR CART</h4>`+ids.map(id=>{const p=byId(id);return `<div class="mini-row"><img src="${IMGS[id]}" alt=""><div class="i"><b>${esc(p.title)}</b><br>${cart[id]} × ${money(p.price)}</div></div>`}).join('')+
   `<div class="tot"><span>Subtotal</span><span>${money(subtotal())}</span></div><a class="btn sm" href="#cart">VIEW CART</a><a class="btn sm dark" href="#checkout">CHECKOUT</a>`
   :`<h4>YOUR CART</h4><p style="font-size:13px;color:#555">Your cart is empty. Time to dig for records!</p><a class="btn sm" href="#vinyls" style="margin-top:10px">BROWSE VINYLS</a>`;
}

function itemsHTML(){
  const ids=Object.keys(cart);
  if(!ids.length)return '';
  return `<div class="sitems"><h4>ITEMS IN YOUR ORDER <span>(${cartCount()})</span></h4>`+ids.map(id=>{
    const p=byId(id),q=cart[id];
    return `<div class="sitem"><div class="sthumb"><img src="${IMGS[id]}" alt="${esc(p.title)}"><span class="sq">${q}</span></div><div class="sinfo"><b>${esc(p.title)}</b><small>${p.type} · ${p.year}</small><small>${q} × ${money(p.price)}</small></div><span class="sline">${money(p.price*q)}</span></div>`;
  }).join('')+`<a class="slink" href="#cart">Edit cart</a></div>`;
}

function summaryHTML(withBtn){
  const d=discount(),s=shipping();
  return `<aside class="summary"><h3>ORDER SUMMARY</h3>
    <div class="srow"><span>Subtotal</span><span>${money(subtotal())}</span></div>
    ${d?`<div class="srow ok"><span>Promo (${promo})</span><span>−${money(d)}</span></div>`:''}
    <div class="srow"><span>Shipping</span><span>${s?money(s):'FREE'}</span></div>
    <div class="srow total"><span>Total</span><span>${money(total())}</span></div>
    ${withBtn?`<form class="promo" id="promoForm"><input id="promoIn" placeholder="Promo code" value="${promo||''}" aria-label="Promo code"><button class="btn sm dark">APPLY</button></form><div class="note" id="promoMsg">${promo?'<span class="ok">Code applied.</span>':'Try BREAUX10 for 10% off.'}</div>
    <div class="note">Free shipping on orders of ₱5,000 and up.</div>
    <a class="btn" href="#checkout">PROCEED TO CHECKOUT</a>`:itemsHTML()}
  </aside>`;
}

function renderCart(){
  const ids=Object.keys(cart);
  if(!ids.length){
    $('#cartBody').innerHTML=`<div class="cart-empty"><div class="rec"></div><h3>NOTHING SPINNING YET</h3><p style="color:var(--muted);margin-bottom:18px">Your cart is empty.</p><a class="btn" href="#vinyls">BROWSE OUR VINYLS</a></div>`;
    return;
  }
  $('#cartBody').innerHTML=`<div class="cart-grid"><div>
    ${ids.map(id=>{const p=byId(id);return `<div class="line">
      <img src="${IMGS[id]}" alt="${esc(p.title)}">
      <div><h4>${esc(p.title)}</h4><small>${p.type} · ${p.year} · ${money(p.price)} each</small><br>
        <div class="qty"><button data-dec="${id}" aria-label="Decrease">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="Increase">+</button></div></div>
      <div class="lp"><b>${money(p.price*cart[id])}</b><button class="rm" data-rm="${id}">Remove</button></div>
    </div>`}).join('')}
    <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><a class="btn ghost sm" href="#vinyls">← CONTINUE SHOPPING</a><button class="btn ghost sm" id="clearCart">CLEAR CART</button></div>
  </div>${summaryHTML(true)}</div>`;
}

const PAYS=[
 {v:'Cash on Delivery',t:'Cash on Delivery',s:'Pay when it arrives',note:'Prepare the exact amount for the courier. Orders are confirmed by text before shipping.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/></svg>'},
 {v:'GCash',t:'GCash',s:'Pay with your e-wallet',note:'You will get a GCash number and reference code by email after placing your order.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>'},
 {v:'Bank Transfer',t:'Bank Transfer',s:'Send from your bank app',note:'Bank details are sent by email. Please include your order number as the transfer reference.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 4l9 5.5"/><path d="M5 10v7M9.5 10v7M14.5 10v7M19 10v7"/><path d="M3.5 20h17"/></svg>'},
 {v:'Credit/Debit Card',t:'Credit / Debit Card',s:'Visa, Mastercard',note:'Demo store: no card details are collected and nothing is charged.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>'}
];

function renderCheckout(){
  if(renderCheckout.done)return;
  if(!cartCount()){
    $('#checkoutBody').innerHTML=`<div class="cart-empty"><div class="rec"></div><h3>YOUR CART IS EMPTY</h3><a class="btn" href="#vinyls">BROWSE OUR VINYLS</a></div>`;return;
  }
  const u=user||{};
  $('#checkoutBody').innerHTML=`<div class="cart-grid"><form id="coForm" class="form">
    <div class="full"><label>Full name</label><input name="name" required value="${esc(u.name||'')}"></div>
    <div><label>Email</label><input type="email" name="email" required value="${esc(u.email||'')}"></div>
    <div><label>Mobile number</label><input name="phone" required pattern="[0-9+\\- ]{7,15}" placeholder="09xx xxx xxxx"></div>
    <div class="full"><label>Street address</label><input name="addr" required></div>
    <div><label>City</label><input name="city" required></div>
    <div><label>Postal code</label><input name="zip" required pattern="[0-9]{4}" placeholder="4 digits"></div>
    <div class="full"><label>Order notes (optional)</label><textarea name="notes"></textarea></div>
    <div class="full"><span class="plabel">Payment method</span>
      <div class="payopts" role="radiogroup" aria-label="Payment method">${PAYS.map((m,i)=>`<label class="po"><input type="radio" name="pay" value="${m.v}"${i?'':' checked'}><span class="pi">${m.icon}</span><span class="pt"><b>${m.t}</b><small>${m.s}</small></span><span class="pk" aria-hidden="true"></span></label>`).join('')}</div>
      <p class="paynote" id="payNote">${PAYS[0].note}</p></div>
    <div class="full"><button class="btn" style="width:100%">PLACE ORDER · ${money(total())}</button><p class="note">This is a demo store. No real payment is taken.</p></div>
  </form>${summaryHTML(false)}</div>`;
}

/* ===== VINYLS ===== */
function renderGrid(){
  let list=PRODUCTS.filter(p=>(state.f==='all'||p.type===state.f)&&p.title.toLowerCase().includes(state.q.toLowerCase()));
  const s=state.sort;
  if(s==='feat')list.sort((a,b)=>FEATURED.indexOf(a.id)-FEATURED.indexOf(b.id));
  if(s==='plh')list.sort((a,b)=>a.price-b.price);
  if(s==='phl')list.sort((a,b)=>b.price-a.price);
  if(s==='az')list.sort((a,b)=>a.title.localeCompare(b.title));
  $('#vcount').textContent=`Showing ${list.length} of ${PRODUCTS.length}`;
  $('#grid').innerHTML=list.length?list.map(p=>cardHTML(p)).join(''):`<div class="empty" style="grid-column:1/-1">No vinyls match “${esc(state.q)}”. <button class="chip" id="resetQ">Clear search</button></div>`;
}

/* ===== PRODUCT MODAL ===== */
function openProduct(id){
  const p=byId(id);let q=1;
  $('#pbody').innerHTML=`<div class="pd"><div class="pd-art">${sleeve(p,p.best?'BEST SELLER':'')}</div><div class="pd-info">
    <div class="pd-eyebrow"><span class="pd-chip">${p.type}</span><span>${p.year}</span></div>
    <h3>${esc(p.title)}</h3><div class="pr">${money(p.price)}</div><p>${esc(p.desc)}</p>
    <div class="pd-specs"><div><small>Format</small><span>12″ vinyl LP</span></div><div><small>Type</small><span>${p.type}</span></div><div><small>Year</small><span>${p.year}</span></div><div><small>Condition</small><span>New / sealed</span></div></div>
    <div class="pd-qrow"><span>Quantity</span><div class="qty"><button id="mq-" aria-label="Decrease quantity">−</button><span id="mqv">1</span><button id="mq+" aria-label="Increase quantity">+</button></div><b id="mtot">${money(p.price)}</b></div>
    <div class="pd-btns"><button class="pbtn buy" id="mbuy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/></svg><span>Buy now</span></button><button class="pbtn cart" id="madd"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2 10h10.5l2-7.5H6.4"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/><path d="M12.5 7.5v4M10.5 9.5h4"/></svg><span>Add to cart</span></button></div>
    <div class="pd-note">Free shipping on orders of ₱5,000 and up</div></div></div>`;
  $('#pmodal').classList.add('open');
  const upd=()=>{$('#mqv').textContent=q;$('#mtot').textContent=money(p.price*q)};
  $('#mq-').onclick=()=>{q=Math.max(1,q-1);upd()};
  $('#mq\\+').onclick=()=>{q=Math.min(20,q+1);upd()};
  $('#madd').onclick=()=>{addToCart(id,q);$('#pmodal').classList.remove('open')};
  $('#mbuy').onclick=()=>{cart[id]=Math.min((cart[id]||0)+q,20);save('breaux_cart',cart);refresh();$('#pmodal').classList.remove('open');location.hash='#checkout'};
}

/* ===== LOGIN ===== */
const SOC={
  google:{n:'Google',svg:'<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'},
  facebook:{n:'Facebook',svg:'<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M24 12C24 5.37 18.63 0 12 0S0 5.37 0 12c0 5.99 4.39 10.95 10.13 11.85v-8.39H7.08V12h3.05V9.36c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.34l-.53 3.47h-2.81v8.39C19.61 22.95 24 17.99 24 12z"/></svg>'},
  apple:{n:'Apple',svg:'<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>'}
};
function authHTML(mode){
  const up=mode==='up';
  const socials=Object.entries(SOC).map(([k,v])=>`<button type="button" class="soc ${k}" data-social="${k}" aria-label="${up?'Sign up':'Log in'} with ${v.n}">${v.svg}<span>${v.n}</span></button>`).join('');
  const eye='<button type="button" class="eye" data-eye aria-label="Show or hide password">Show</button>';
  return `<div class="auth-wrap"><div class="auth">
    <aside class="auth-art">
      <div class="auth-brand"><img data-img="logo_icon" alt=""><img data-img="word_light" alt="breaux records"></div>
      <div class="auth-disc"></div>
      <div class="auth-copy"><h2>${up?'Join the crew.':'Welcome back.'}</h2>
        <p>${up?'Create an account and we’ll fill in your details at checkout.':'Log in to pick up where you left off.'}</p>
        <ul><li>Free shipping on orders of ₱5,000 and up</li><li>Use code <b>BREAUX10</b> for 10% off</li></ul></div>
    </aside>
    <div class="auth-main">
      <h1>${up?'CREATE ACCOUNT':'LOG IN'}</h1>
      <p class="auth-sub">${up?'Sign up with a social account or your email.':'Log in with a social account or your email.'}</p>
      <div class="socs">${socials}</div>
      <div class="or"><span>or with email</span></div>
      <form class="form" data-auth="${mode}" novalidate>
        ${up?`<div><label for="${mode}-name">Name</label><input id="${mode}-name" name="name" autocomplete="name" required></div>`:''}
        <div><label for="${mode}-email">Email</label><input id="${mode}-email" type="email" name="email" autocomplete="email" required></div>
        <div><label for="${mode}-pw">Password</label><div class="pw"><input id="${mode}-pw" type="password" name="pw" autocomplete="${up?'new-password':'current-password'}" required ${up?'minlength="6"':''}>${eye}</div></div>
        ${up?`<div><label for="${mode}-pw2">Confirm password</label><div class="pw"><input id="${mode}-pw2" type="password" name="pw2" autocomplete="new-password" required minlength="6">${eye}</div></div>`:''}
        <div class="auth-msg err" role="alert"></div>
        <button class="pbtn buy auth-submit">${up?'SIGN UP':'LOG IN'}</button>
      </form>
      <p class="auth-switch">${up?'Have an account? <a href="#login">Log in</a>':'New here? <a href="#signup">Create an account</a>'}</p>
      <p class="auth-demo">Demo accounts are saved only in this browser.</p>
    </div>
  </div></div>`;
}
const ALERT_ICON={
  success:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  error:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 6v8M12 18h.01"/></svg>'
};
function notify(kind,title,text,ms){
  const box=$('#alerts');
  while(box.children.length>=3)box.firstChild.remove();
  const el=document.createElement('div');
  el.className='alert '+kind;el.setAttribute('role',kind==='error'?'alert':'status');
  el.innerHTML=`<span class="ai">${ALERT_ICON[kind]}</span><div class="am"><b>${esc(title)}</b>${text?`<span class="at">${esc(text)}</span>`:''}</div><button type="button" class="ac" aria-label="Dismiss">×</button>`;
  const close=()=>{el.classList.add('out');setTimeout(()=>el.remove(),260)};
  el.querySelector('.ac').onclick=close;
  box.appendChild(el);
  setTimeout(close,ms||(kind==='success'?4500:6500));
}
function finishAuth(acc,title,text){
  user=acc;save('breaux_session',acc.id);updateLoginBtn();
  notify('success',title,text);
  location.hash='#'+lastPage;
}
const persist=()=>save('breaux_accounts',accounts);
const storageWarn=()=>{if(!lsOK)notify('warn','Saved for this tab only','Your browser is blocking permanent storage, so this account may be lost when the tab is closed.',8000)};
const newId=()=>'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const newSalt=()=>{const a=new Uint8Array(12);(window.crypto||{getRandomValues:x=>x.map(()=>Math.random()*256)}).getRandomValues(a);return Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')};
function sha256(ascii){
  const rr=(v,n)=>(v>>>n)|(v<<(32-n));
  const mp=Math.pow,mw=mp(2,32);
  let i,j,result='';const words=[];const bits=ascii.length*8;
  const hash=sha256.h=sha256.h||[];const k=sha256.k=sha256.k||[];
  let pc=k.length;const comp={};
  for(let c=2;pc<64;c++){
    if(!comp[c]){
      for(i=0;i<313;i+=c)comp[i]=c;
      hash[pc]=(mp(c,.5)*mw)|0;
      k[pc++]=(mp(c,1/3)*mw)|0;
    }
  }
  ascii+='\x80';
  while(ascii.length%64-56)ascii+='\x00';
  for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);words[i>>2]|=j<<((3-i)%4)*8}
  words[words.length]=(bits/mw)|0;
  words[words.length]=bits;
  for(j=0;j<words.length;){
    const w=words.slice(j,j+=16);const old=hash.slice(0,8);let h=hash.slice(0,8);
    for(i=0;i<64;i++){
      const w15=w[i-15],w2=w[i-2],a=h[0],e=h[4];
      const t1=h[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&h[5])^((~e)&h[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);
      const t2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&h[1])^(a&h[2])^(h[1]&h[2]));
      h=[(t1+t2)|0].concat(h);h[4]=(h[4]+t1)|0;h.length=8;
    }
    for(i=0;i<8;i++)hash[i]=(h[i]+old[i])|0;
  }
  for(i=0;i<8;i++)for(j=3;j+1;j--){const b=(hash[i]>>(j*8))&255;result+=(b<16?'0':'')+b.toString(16)}
  return result;
}
const pwHash=(salt,pw)=>{const out=sha256(unescape(encodeURIComponent(salt+':'+pw)));sha256.h=[];sha256.k=[];return out};
const initials=n=>n.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';
const avatarHTML=u=>u.avatar?`<img class="av" src="${u.avatar}" alt="">`:`<span class="av">${esc(initials(u.name))}</span>`;
function updateLoginBtn(){
  $('#loginBtn').classList.toggle('gone',!!user);
  $('#acctWrap').classList.toggle('gone',!user);
  if(!user){$('#acctMenu').classList.remove('open');return}
  $('#acctBtn').innerHTML=avatarHTML(user);
  $('#acctMenu').innerHTML=`<div class="am-head">${avatarHTML(user)}<div><b>${esc(user.name)}</b><small>${esc(user.email||('Signed in with '+user.provider))}</small></div></div>
    <a class="am-item" href="#profile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>My profile</a>
    <button class="am-item" data-logout><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>Log out</button>`;
}
function logout(){
  user=null;save('breaux_session',null);updateLoginBtn();notify('success','Signed out','You have been logged out. See you next time!');
  if(currentPage()==='profile')location.hash='#home';
}
const PROVIDER_LABEL=u=>u.social?`${u.provider} account`:'Email & password';
function renderProfile(editing=false){
  if(!user)return;
  const since=new Date(user.created).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});
  const nameRow=editing
    ?`<form class="namef" id="nameForm"><input name="name" value="${esc(user.name)}" maxlength="60" required aria-label="Full name"><button class="pbtn buy sm">SAVE</button><button type="button" class="pbtn cart sm" data-cancelname>CANCEL</button></form>`
    :`${esc(user.name)}<button class="linkbtn" data-editname>Edit</button>`;
  $('#profileBody').innerHTML=`<div class="prof"><div class="prof-card">
    <div class="prof-pic">${avatarHTML(user)}
      <div class="prof-acts"><label class="pbtn ghost sm" for="avFile">CHANGE PHOTO</label><input type="file" id="avFile" accept="image/*" hidden>${user.avatar?`<button class="pbtn ghost sm" data-rmphoto>REMOVE PHOTO</button>`:''}</div>
    </div>
    <div class="prof-info">
      <h3>${esc(user.name)}</h3><p class="prof-sub">${esc(user.email||('Signed in with '+user.provider))}</p>
      <dl class="prof-list">
        <div><dt>Full name</dt><dd>${nameRow}</dd></div>
        <div><dt>Email</dt><dd>${user.email?esc(user.email):`<span class="none">Not shared by ${esc(user.provider)}</span>`}</dd></div>
        <div><dt>Sign-in method</dt><dd>${esc(PROVIDER_LABEL(user))}</dd></div>
        <div><dt>Member since</dt><dd>${since}</dd></div>
      </dl>
      <button class="pbtn cart sm" data-logout>LOG OUT</button>
    </div></div></div>`;
}
function setAvatar(file){
  if(!file||!file.type.startsWith('image/')){notify('error','That file isn’t an image','Please choose a JPG, PNG or similar image.');return}
  const r=new FileReader();
  r.onload=()=>{
    const im=new Image();
    im.onload=()=>{
      const c=document.createElement('canvas');c.width=c.height=256;
      const m=Math.min(im.width,im.height);
      c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,256,256);
      user.avatar=c.toDataURL('image/jpeg',.86);persist();updateLoginBtn();renderProfile();notify('success','Profile photo updated','Your new photo is now showing in the header.');
    };
    im.onerror=()=>notify('error','Couldn’t read that image','Please try a different photo.');
    im.src=r.result;
  };
  r.readAsDataURL(file);
}

/* ===== ROUTER ===== */
const PAGES=['home','vinyls','about','cart','checkout','login','signup','profile'];
const currentPage=()=>{const h=location.hash.slice(1);return PAGES.includes(h)?h:'home'};
function route(){
  const p=currentPage();
  if(p==='profile'&&!user){lastPage='profile';location.hash='#login';return}
  if((p==='login'||p==='signup')&&user){location.hash='#'+lastPage;return}
  if(p!=='login'&&p!=='signup')lastPage=p;
  if(p!=='checkout')renderCheckout.done=false;
  $$('.page').forEach(s=>s.classList.toggle('active',s.id==='page-'+p));
  $$('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===p));
  if(p==='vinyls')renderGrid();
  if(p==='cart')renderCart();
  if(p==='checkout')renderCheckout();
  if(p==='profile')renderProfile();
  $('#acctMenu').classList.remove('open');
  $('#mini').classList.remove('open');$('#menu').classList.remove('open');
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ===== EVENTS ===== */
document.addEventListener('click',e=>{
  const t=e.target;
  const add=t.closest('[data-add]');
  if(add){e.stopPropagation();addToCart(add.dataset.add);const l=add.querySelector('.lbl');add.classList.add('done');l.textContent='Added';clearTimeout(add._t);add._t=setTimeout(()=>{add.classList.remove('done');l.textContent='Add to cart'},1400);return}
  const op=t.closest('[data-open]');
  if(op){openProduct(op.dataset.open);return}
  if(t.closest('[data-close]')||t.classList.contains('modal')){$$('.modal').forEach(m=>m.classList.remove('open'));return}
  const inc=t.closest('[data-inc]');if(inc){setQty(inc.dataset.inc,cart[inc.dataset.inc]+1);return}
  const dec=t.closest('[data-dec]');if(dec){setQty(dec.dataset.dec,cart[dec.dataset.dec]-1);return}
  const rm=t.closest('[data-rm]');if(rm){setQty(rm.dataset.rm,0);return}
  if(t.id==='clearCart'){cart={};save('breaux_cart',cart);refresh();return}
  const chip=t.closest('#chips .chip');
  if(chip){state.f=chip.dataset.f;$$('#chips .chip').forEach(c=>c.classList.toggle('on',c===chip));renderGrid();return}
  if(t.id==='resetQ'){state.q='';$('#q').value='';renderGrid();return}
  if(t.closest('#cartBtn')){
    e.stopPropagation();
    if(window.innerWidth<=900){location.hash='#cart';return}
    $('#mini').classList.toggle('open');return
  }
  if(t.closest('#menuBtn')){$('#menu').classList.toggle('open');return}
  if(t.closest('#loginBtn')){location.hash='#login';return}
  if(t.closest('#acctBtn')){$('#acctMenu').classList.toggle('open');return}
  if(t.closest('[data-logout]')){logout();return}
  if(t.closest('[data-editname]')){renderProfile(true);const ni=$('#nameForm input');ni.focus();ni.select();return}
  if(t.closest('[data-cancelname]')){renderProfile();return}
  if(t.closest('[data-rmphoto]')){user.avatar=null;persist();updateLoginBtn();renderProfile();notify('success','Profile photo removed','Your initials will show instead.');return}
  const eye=t.closest('[data-eye]');
  if(eye){const inp=eye.previousElementSibling;const show=inp.type==='password';inp.type=show?'text':'password';eye.textContent=show?'Hide':'Show';return}
  const soc=t.closest('[data-social]');
  if(soc){
    const p=SOC[soc.dataset.social];const lab=soc.querySelector('span');
    soc.classList.add('busy');lab.textContent='…';
    setTimeout(()=>{
      soc.classList.remove('busy');lab.textContent=p.n;
      let acc=accounts.find(a=>a.social===soc.dataset.social);
      if(!acc){
        acc={id:newId(),name:p.n+' User',email:'',social:soc.dataset.social,provider:p.n,created:new Date().toISOString(),avatar:null};
        accounts.push(acc);persist();
        finishAuth(acc,'Account created!',`You’re signed in with ${p.n}.`);storageWarn();
      }else finishAuth(acc,'Signed in',`Welcome back! You’re signed in with ${p.n}.`);
    },900);
    return
  }
  if(!t.closest('.search'))$('#suggest').classList.remove('open');
  if(!t.closest('.cart-wrap'))$('#mini').classList.remove('open');
  if(!t.closest('.acct-wrap'))$('#acctMenu').classList.remove('open');
  if(!t.closest('.menu')&&!t.closest('#menuBtn'))$('#menu').classList.remove('open');
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')$$('.modal').forEach(m=>m.classList.remove('open'));
  if(e.key==='Enter'&&e.target.matches('.card'))openProduct(e.target.dataset.open);
});
$('#sort').addEventListener('change',e=>{state.sort=e.target.value;renderGrid()});

/* search */
const q=$('#q'),sg=$('#suggest');
q.addEventListener('input',()=>{
  const v=q.value.trim().toLowerCase();
  if(!v){sg.classList.remove('open');return}
  const m=PRODUCTS.filter(p=>p.title.toLowerCase().includes(v)).slice(0,6);
  sg.innerHTML=m.length?m.map(p=>`<button data-open="${p.id}"><img src="${IMGS[p.id]}" alt=""><span>${esc(p.title)}</span><span class="p">${money(p.price)}</span></button>`).join(''):`<p>No results for “${esc(q.value)}”</p>`;
  sg.classList.add('open');
});
q.addEventListener('keydown',e=>{
  if(e.key==='Enter'){state.q=q.value.trim();state.f='all';$$('#chips .chip').forEach(c=>c.classList.toggle('on',c.dataset.f==='all'));sg.classList.remove('open');
    if(currentPage()==='vinyls')renderGrid();else location.hash='#vinyls'}
});
sg.addEventListener('click',()=>sg.classList.remove('open'));

/* forms (delegated) */
document.addEventListener('change',e=>{
  if(e.target.id==='avFile'){setAvatar(e.target.files[0]);e.target.value=''}
  if(e.target.name==='pay'){const m=PAYS.find(x=>x.v===e.target.value),n=$('#payNote');if(m&&n)n.textContent=m.note}
});
const onSubmit=e=>{
  const f=e.target;
  if(f.id==='newsForm'){e.preventDefault();f.reset();toast('Thanks for subscribing!')}
  if(f.id==='promoForm'){
    e.preventDefault();const c=$('#promoIn').value.trim().toUpperCase();
    if(PROMOS[c]){promo=c;save('breaux_promo',promo);renderCart();toast('Promo applied')}
    else{promo=null;save('breaux_promo',null);renderCart();$('#promoMsg').innerHTML='<span class="err">Invalid code.</span>'}
  }
  if(f.dataset.auth){
    e.preventDefault();const d=Object.fromEntries(new FormData(f));const msg=f.querySelector('.auth-msg');msg.textContent='';
    const em=(d.email||'').trim().toLowerCase();const up=f.dataset.auth==='up';
    const fail=(title,text,html)=>{if(html)msg.innerHTML=html;else msg.textContent=text;notify('error',title,text)};
    const mailOK=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
    if(up){
      const nm=(d.name||'').trim();
      if(!nm){fail('Name is missing','Please enter your name.');return}
      if(!mailOK){fail('Check your email','Please enter a valid email address.');return}
      if((d.pw||'').length<6){fail('Password too short','Use at least 6 characters.');return}
      if(d.pw!==d.pw2){fail('Passwords don’t match','Please type the same password twice.');return}
      if(accounts.some(a=>a.email===em)){fail('Email already registered','An account with this email already exists.','An account with this email already exists. <a href="#login">Log in instead</a>');return}
      const salt=newSalt();
      const acc={id:newId(),name:nm,email:em,salt,hash:pwHash(salt,d.pw),provider:'Email',created:new Date().toISOString(),avatar:null};
      accounts.push(acc);persist();
      finishAuth(acc,'Account created!',`Welcome to breaux records, ${nm.split(' ')[0]}. You’re now signed in.`);storageWarn();
    }else{
      if(!mailOK){fail('Check your email','Please enter a valid email address.');return}
      if(!d.pw){fail('Password is missing','Please enter your password.');return}
      const acc=accounts.find(a=>a.email===em&&a.hash);
      if(!acc){fail('No account found','There is no account with that email yet.','No account found with that email. <a href="#signup">Create one</a>');return}
      if(pwHash(acc.salt,d.pw)!==acc.hash){fail('Incorrect password','That password doesn’t match this account.');return}
      finishAuth(acc,'Signed in',`Welcome back, ${acc.name.split(' ')[0]}!`);
    }
  }
  if(f.id==='nameForm'){
    e.preventDefault();const nm=new FormData(f).get('name').trim();
    if(nm){user.name=nm;persist();updateLoginBtn();notify('success','Name updated',`Your name is now ${nm}.`)}
    renderProfile();
  }
  if(f.id==='coForm'){
    e.preventDefault();const d=Object.fromEntries(new FormData(f));
    const no='BRX-'+Date.now().toString().slice(-7);
    const paid=money(total());
    cart={};promo=null;save('breaux_cart',cart);save('breaux_promo',null);
    renderCheckout.done=true;
    $('#cnt').textContent=0;renderMini();
    $('#checkoutBody').innerHTML=`<div class="success"><h2>THANK YOU, ${esc(d.name.split(' ')[0].toUpperCase())}!</h2>
      <p>Your order <b>${no}</b> is confirmed.<br>Total: <b>${paid}</b> · ${esc(d.pay)}<br>We'll ship to ${esc(d.addr)}, ${esc(d.city)} ${esc(d.zip)}.<br>A confirmation will be sent to ${esc(d.email)}.</p>
      <a class="btn" href="#vinyls">KEEP BROWSING</a></div>`;
    window.scrollTo(0,0);
  }
};
document.addEventListener('submit',e=>{e.preventDefault();onSubmit(e)});
const runForm=f=>{if(f.noValidate||f.reportValidity())onSubmit({target:f,preventDefault(){}})};
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');
  if(b&&b.form&&b.type==='submit'&&!b.disabled){e.preventDefault();runForm(b.form)}
});
document.addEventListener('keydown',e=>{
  const el=e.target;
  if(e.key==='Enter'&&!e.isComposing&&el.tagName==='INPUT'&&el.form&&!['button','submit','checkbox','radio','file'].includes(el.type)){e.preventDefault();runForm(el.form)}
});

/* ===== INIT ===== */
$('#authLogin').innerHTML=authHTML('in');
$('#authSignup').innerHTML=authHTML('up');
$$('img[data-img]').forEach(i=>i.src=IMGS[i.dataset.img]);
$('#heroPhoto').style.backgroundImage=`url(${IMGS.hero_home})`;
$('#mosaic').innerHTML=PRODUCTS.concat(PRODUCTS).map(p=>`<img src="${IMGS[p.id]}" alt="">`).join('');
document.documentElement.style.setProperty('--vbg',`url(${new URL(IMGS.vbg,location.href).href})`);
$('#best').innerHTML=BEST.map(id=>cardHTML(byId(id),true)).join('');
$('#fresh').innerHTML=FRESH.map(id=>cardHTML(byId(id))).join('');
$('#yr').textContent=new Date().getFullYear();
updateLoginBtn();refresh();route();