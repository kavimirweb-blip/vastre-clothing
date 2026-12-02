/* Vastrè: shared data layer for the storefront, the app and the admin panel.
   Everything lives in localStorage so an order placed on the shop or in the app shows up in the admin (same origin).
   Keys are prefixed "vs1_" so this never mixes with other demos on the same github.io origin.
   DATA NOTES: the five catalogue pieces use Vastrè's own MRPs. The five Instagram pieces carry demo prices inside the same Rs 2,499 to 6,999 range, marked "to confirm".
   Stock, shipping rates and the seed orders / customers are made up for the demo. */
(function(){
const K={products:'vs1_products',orders:'vs1_orders',customers:'vs1_customers',appts:'vs1_appts',coupons:'vs1_coupons',settings:'vs1_settings',news:'vs1_news',cart:'vs1_cart',wish:'vs1_wish',user:'vs1_user',seeded:'vs1_seed_v1',notes:'vs1_notes'};
const read=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const SIZES=['XS','S','M','L','XL','XXL'];
const CATS=[['suit-sets','Suit sets'],['sharara-sets','Sharara sets']];
const OCCASIONS=['Festive soirée','Wedding guest','Karwa Chauth','Everyday elegance'];
const STATUSES=['New','Confirmed','Ready to ship','Shipped','Delivered','Cancelled'];
const stk=(a)=>Object.fromEntries(SIZES.map((s,i)=>[s,a[i]]));

const P0=[
 {id:1,slug:'noore',name:'Nooré',cat:'suit-sets',price:6999,a:'noore1',b:'noore2',colour:'Champagne',occ:['Festive soirée','Wedding guest'],tag:'New',cut:'Suit set with a lace-edged sheer dupatta',blurb:'A vision of understated elegance in soft champagne tones and delicate floral artistry. Blush-toned embroidery, an embellished neckline and a sheer dupatta finished with fine lace.',stock:stk([1,3,4,3,2,1])},
 {id:2,slug:'elysia',name:'Élysia',cat:'sharara-sets',price:5999,a:'elysia1',b:'elysia2',c:'redwall',colour:'Champagne',occ:['Wedding guest','Festive soirée'],tag:'New',cut:'Kurta, sharara and dupatta',blurb:'An ode to modern femininity in a champagne hue. Blush-toned embroidery, a sweetheart neckline, pearl embellishments and a scalloped hem, with flowing sharara pants and a sheer dupatta.',stock:stk([2,3,5,3,2,1])},
 {id:3,slug:'olive-royale',name:'Olive Royale',cat:'suit-sets',price:4999,a:'olive1',b:'olive2',colour:'Olive',occ:['Festive soirée','Karwa Chauth'],tag:'New',cut:'Kurta, straight pants and dupatta',blurb:'Understated luxury in a rich olive green, elevated by intricate antique-gold embroidery. An embellished V-neckline, ornate sleeve cuffs and an embroidered hem, with matching straight pants and a sheer dupatta.',stock:stk([1,2,4,4,2,1])},
 {id:4,slug:'ivory-grace',name:'Ivory Grace',cat:'sharara-sets',price:3599,a:'ivory1',b:'ivory2',c:'ivorystairs',colour:'Ivory',occ:['Everyday elegance','Festive soirée'],tag:'Bestseller',cut:'Kurta and embroidered sharara',blurb:'A luminous ivory palette accented with champagne-gold embroidery. A graceful V-neckline, scalloped sleeve cuffs and floral detailing along the hem, with embroidered sharara pants and a sheer tasselled dupatta.',stock:stk([2,4,6,5,3,2])},
 {id:5,slug:'laalima',name:'Laalima',cat:'sharara-sets',price:2499,a:'laalima1',b:'laalima2',colour:'Crimson',occ:['Karwa Chauth','Wedding guest','Everyday elegance'],tag:'Bestseller',cut:'Kurta, sharara and dupatta',blurb:'Timeless Indian elegance in a rich crimson hue with delicate gold embroidery. Botanical motifs across the neckline, finely embroidered borders and a flowing sharara with a matching dupatta.',stock:stk([2,5,7,6,4,2])},
 {id:6,slug:'gulnaar',name:'Gulnaar',cat:'sharara-sets',price:4499,a:'gulnaar',b:null,colour:'Crimson',occ:['Wedding guest','Karwa Chauth'],tag:'From Instagram',cut:'Kurta and sharara',blurb:'A crimson ensemble with gold detailing, first shown on Vastrè\'s Instagram.',stock:stk([1,2,3,3,2,0])},
 {id:7,slug:'sunehri',name:'Sunehri',cat:'sharara-sets',price:5499,a:'sharara',b:'sunehri',colour:'Gold',occ:['Festive soirée','Wedding guest'],tag:'From Instagram',cut:'Kurta, sharara and dupatta',blurb:'A golden, festive set with embroidered detailing and a sheer dupatta, first shown on Vastrè\'s Instagram.',stock:stk([1,2,3,2,1,1])},
 {id:8,slug:'the-green-one',name:'The Green One',cat:'suit-sets',price:3999,a:'green2',b:'green',colour:'Green',occ:['Festive soirée','Everyday elegance'],tag:'From Instagram',cut:'Suit set',blurb:'"Found the green that feels like it was made for you." A green suit set from Vastrè\'s Instagram.',stock:stk([2,3,4,3,2,1])},
 {id:9,slug:'poetry-in-pink',name:'Poetry in Pink',cat:'suit-sets',price:2999,a:'pink',b:null,colour:'Pink',occ:['Everyday elegance','Festive soirée'],tag:'From Instagram',cut:'Floral suit set',blurb:'"A little poetry in pink, wrapped in floral elegance." A floral suit set from Vastrè\'s Instagram.',stock:stk([2,4,5,4,3,1])},
 {id:10,slug:'desi-and-dreamy',name:'Desi & Dreamy',cat:'suit-sets',price:3299,a:'rose',b:'fitcheck',colour:'Rose',occ:['Everyday elegance','Karwa Chauth'],tag:'From Instagram',cut:'Suit set with dupatta',blurb:'"A little desi, a little dreamy, and effortlessly elegant." A rose suit set with a matching dupatta, from Vastrè\'s Instagram.',stock:stk([2,3,4,4,2,1])}
];
P0.forEach(p=>{p.sku='VS-'+String(p.id).padStart(3,'0');p.published=true;p.sizes=SIZES;p.mto=false});

const COUPONS0=[
 {code:'WELCOME10',type:'percent',value:10,min:2999,active:true,uses:0,note:'10% off your first order'},
 {code:'FIRSTEDIT',type:'flat',value:300,min:3999,active:true,uses:0,note:'Rs 300 off orders above Rs 3,999'},
 {code:'FREESHIP',type:'ship',value:0,min:0,active:false,uses:0,note:'Free shipping'}
];
const SETTINGS0={name:'Vastrè',email:'orders@vastre.demo',phone:'@vastreclothing on Instagram',address:'Online label. Store details to be confirmed by Vastrè',
 ship:{freeAbove:2999,standard:149,express:399,pickup:0},advancePct:50,gst:'Prices are MRP, inclusive of taxes (to confirm)',currency:'INR',
 payments:{upi:true,card:true,netbanking:true,cod:false},tz:'Asia/Kolkata'};

function rng(seed){return()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}}
const NAMES=['Aanya Kapoor','Ishita Malhotra','Meera Sethi','Tanya Arora','Riya Chawla','Simran Bedi','Kritika Anand','Naina Khanna','Prisha Bansal','Avni Gupta','Sara Mehra','Diya Oberoi','Kiara Sood','Mahi Luthra','Anika Dhawan','Zoya Rastogi','Tara Bhasin','Ira Sahni','Vanya Jain','Myra Taneja','Sneha Verma','Pooja Nagpal','Ritika Suri','Jasleen Gill','Aditi Rao'];
const CITIES=[['New Delhi','Delhi','110001'],['Gurugram','Haryana','122001'],['Noida','Uttar Pradesh','201301'],['Jaipur','Rajasthan','302001'],['Chandigarh','Chandigarh','160017'],['Mumbai','Maharashtra','400050'],['Ludhiana','Punjab','141001'],['Dehradun','Uttarakhand','248001'],['Lucknow','Uttar Pradesh','226010'],['Bengaluru','Karnataka','560001'],['Pune','Maharashtra','411001'],['Dubai','UAE','00000']];
function seed(){
 const r=rng(20261202),now=Date.now(),D=864e5,orders=[],cust={};
 let n=1041;
 for(let i=0;i<64;i++){
  const age=Math.floor(Math.pow(r(),.85)*50);
  const t=now-age*D-Math.floor(r()*D*.9);
  const nm=NAMES[Math.floor(r()*NAMES.length)],c=CITIES[Math.floor(r()*CITIES.length)];
  const k=1+(r()<.3?1:0)+(r()<.08?1:0),items=[];
  for(let j=0;j<k;j++){const w=r(),p=P0[Math.min(P0.length-1,Math.floor(Math.pow(w,1.3)*P0.length))];if(items.some(x=>x.pid===p.id))continue;
   const size=SIZES[1+Math.floor(r()*4)];items.push({pid:p.id,name:p.name,size,qty:1,price:p.price,img:p.a,mto:false})}
  const sub=items.reduce((a,b)=>a+b.price*b.qty,0);
  const intl=['UAE'].includes(c[1]);
  const method=intl?'International':(r()<.15?'Express':'Standard');
  const fee=intl?0:(method==='Express'?399:(sub>=2999?0:149));
  const code=r()<.2&&sub>=2999?'WELCOME10':'';const disc=code?Math.round(sub*.1):0;
  const total=sub-disc+fee;
  let status;
  if(age>24)status=r()<.07?'Cancelled':'Delivered';
  else if(age>12)status=r()<.75?'Delivered':'Shipped';
  else if(age>5)status=['Shipped','Ready to ship','Delivered','Shipped'][Math.floor(r()*4)];
  else if(age>2)status=['Confirmed','Ready to ship'][Math.floor(r()*2)];
  else status=['New','New','Confirmed'][Math.floor(r()*3)];
  const payStatus=status==='Cancelled'?'Refunded':(status==='New'&&r()<.18?'Pending':'Paid');
  const paid=payStatus==='Paid'?total:0;
  const method2=['UPI','UPI','UPI','Card','Netbanking'][Math.floor(r()*5)];
  const tl=[{s:'New',t}];
  const flow=['New','Confirmed','Ready to ship','Shipped','Delivered'];
  if(status==='Cancelled'){tl.push({s:'Cancelled',t:t+D*1.2})}
  else{const idx=flow.indexOf(status);for(let q=1;q<=idx;q++)tl.push({s:flow[q],t:t+q*D*(.6+r()*1.4)})}
  const email=nm.toLowerCase().replace(' ','.')+'@example.com',phone='+91 9'+String(100000000+Math.floor(r()*899999999)).slice(0,9);
  orders.push({id:'VS-'+(n+i),created:t,status,items,customer:{name:nm,email,phone},ship:{addr:(10+Math.floor(r()*80))+', Sample Street',city:c[0],state:c[1],pin:c[2],country:intl?c[1]:'India',method,fee},
   subtotal:sub,discount:disc,code,total,pay:{method:method2,status:payStatus,paid,advancePct:0},notes:'',tracking:['Shipped','Delivered'].includes(status)?'DEMO'+Math.floor(1e7+r()*9e7):'',timeline:tl,demo:true});
  const c0=cust[email]||(cust[email]={email,name:nm,phone,city:c[0],since:t,marketing:r()<.7,demo:true});
  c0.since=Math.min(c0.since,t);
 }
 orders.sort((a,b)=>b.created-a.created);
 write(K.orders,orders);write(K.customers,Object.values(cust));write(K.appts,[]);write(K.products,P0);write(K.coupons,COUPONS0);write(K.settings,SETTINGS0);write(K.news,[{email:'guest1@example.com',t:now-5*D},{email:'guest2@example.com',t:now-2*D}]);write(K.seeded,1);
}
if(!read(K.seeded,0))seed();
const reset=()=>{[K.orders,K.customers,K.appts,K.products,K.coupons,K.settings,K.news,K.cart,K.wish,K.user,K.seeded,K.notes].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});seed()};
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const date=(t,o)=>new Date(t).toLocaleDateString('en-IN',o||{day:'numeric',month:'short',year:'numeric'});
const dtime=t=>new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
window.HT={K,read,write,SIZES,CATS,OCCASIONS,STATUSES,money,date,dtime,reset,
 products:()=>read(K.products,P0),saveProducts:v=>write(K.products,v),
 orders:()=>read(K.orders,[]),saveOrders:v=>write(K.orders,v),
 customers:()=>read(K.customers,[]),saveCustomers:v=>write(K.customers,v),
 appts:()=>read(K.appts,[]),saveAppts:v=>write(K.appts,v),
 coupons:()=>read(K.coupons,COUPONS0),saveCoupons:v=>write(K.coupons,v),
 settings:()=>read(K.settings,SETTINGS0),saveSettings:v=>write(K.settings,v),
 catName:s=>(CATS.find(c=>c[0]===s)||[0,s])[1],
 inStock:p=>p.mto||Object.values(p.stock||{}).some(v=>v>0)};
})();
