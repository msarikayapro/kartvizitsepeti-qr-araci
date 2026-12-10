/*! Kartvizit Sepeti QR Kod Aracı v1.0.0 · MIT Lisansı · kartvizitsepeti.com.tr */
(function(){
var A=window.KQR_AYAR||{},K='kqr-v1',WA=A.whatsapp||'905510208951',FIRMA=A.firma||'Kartvizit Sepeti',ALT=A.altBilgi||'';
var yer=document.querySelector(A.secici||'.stil-ks-qr-yer,[data-qr-araci]');if(!yer||!window.KQR_LIB)return;
var QR=window.KQR_LIB;QR.stringToBytes=QR.stringToBytesFuncs['UTF-8'];

var TUR=[
 ['url','Web sitesi',[['u','Web adresi','ornek.com.tr','url']]],
 ['wa','WhatsApp',[['t','WhatsApp numarası','0555 123 45 67','tel'],['m','Hazır mesaj (isteğe bağlı)','Merhaba, bilgi almak istiyorum.','ta']]],
 ['tel','Telefon',[['t','Telefon numarası','0555 123 45 67','tel']]],
 ['mail','E-posta',[['e','E-posta adresi','info@ornek.com.tr','email'],['s','Konu (isteğe bağlı)','',''],['m','Mesaj (isteğe bağlı)','','ta']]],
 ['wifi','Wi-Fi',[['n','Ağ adı (SSID)','Kafe_Misafir',''],['p','Şifre','','pw'],['g','Güvenlik','','wsel'],['h','Gizli ağ','','cb']]],
 ['vcard','Kartvizit (rehbere kaydet)',[['ad','Ad','Ayşe',''],['soyad','Soyad','Yılmaz',''],['firma','Firma','Yılmaz Mimarlık',''],['unvan','Unvan','Kurucu',''],['cep','Cep telefonu','0555 123 45 67','tel'],['is','İş telefonu','0332 123 45 67','tel'],['e','E-posta','ayse@ornek.com.tr','email'],['w','Web sitesi','ornek.com.tr','url'],['adr','Adres','Selçuklu / Konya','']]],
 ['text','Metin',[['x','Metin','QR kodda görünecek metin','ta']]]
];
var RENK=['#111111','#1f3a5f','#0b5d3b','#7a1f1f','#4b2a7b','#c25a00'];

var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{};S.tur=S.tur||'url';S.v=S.v||{};S.renk=S.renk||'#111111';S.zemin=S.zemin||'beyaz';S.ecc=S.ecc||'M';
function kaydet(){try{var c=JSON.parse(JSON.stringify(S));if(c.v.wifi)delete c.v.wifi.p;localStorage.setItem(K,JSON.stringify(c))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(s,r){return(r||R).querySelector(s)}
function v(t,k){return((S.v[t]||{})[k]||'').toString()}

function tel(x,arti){var d=(x||'').replace(/[^\d+]/g,'');if(!d)return'';if(d[0]=='+')d=d.slice(1);else if(d.slice(0,2)=='00')d=d.slice(2);else if(d[0]=='0')d='90'+d.slice(1);else if(d.length==10&&d[0]=='5')d='90'+d;return(arti?'+':'')+d}
function link(u){u=(u||'').trim();if(!u)return'';return/^[a-z][a-z0-9+.-]*:/i.test(u)?u:'https://'+u}
function wesc(s){return(s||'').replace(/([\\;,:"])/g,'\\$1')}
function vesc(s){return(s||'').replace(/([\\;,])/g,'\\$1').replace(/\n/g,'\\n')}

function icerik(){var t=S.tur;
 if(t=='url')return link(v(t,'u'));
 if(t=='wa'){var n=tel(v(t,'t'));if(!n)return'';var m=v(t,'m').trim();return'https://wa.me/'+n+(m?'?text='+encodeURIComponent(m):'')}
 if(t=='tel'){var n2=tel(v(t,'t'),1);return n2?'tel:'+n2:''}
 if(t=='mail'){var e=v(t,'e').trim();if(!e)return'';var q=[];if(v(t,'s'))q.push('subject='+encodeURIComponent(v(t,'s')));if(v(t,'m'))q.push('body='+encodeURIComponent(v(t,'m')));return'mailto:'+e+(q.length?'?'+q.join('&'):'')}
 if(t=='wifi'){var n3=v(t,'n');if(!n3)return'';var g=v(t,'g')||'WPA';return'WIFI:T:'+(g=='yok'?'nopass':g)+';S:'+wesc(n3)+';'+(g=='yok'?'':'P:'+wesc(v(t,'p'))+';')+(v(t,'h')?'H:true;':'')+';'}
 if(t=='vcard'){var a=v(t,'ad'),s=v(t,'soyad');if(!a&&!s&&!v(t,'firma'))return'';var L=['BEGIN:VCARD','VERSION:3.0','N:'+vesc(s)+';'+vesc(a)+';;;','FN:'+vesc((a+' '+s).trim()||v(t,'firma'))];
  if(v(t,'firma'))L.push('ORG:'+vesc(v(t,'firma')));if(v(t,'unvan'))L.push('TITLE:'+vesc(v(t,'unvan')));
  if(v(t,'cep'))L.push('TEL;TYPE=CELL:'+tel(v(t,'cep'),1));if(v(t,'is'))L.push('TEL;TYPE=WORK:'+tel(v(t,'is'),1));
  if(v(t,'e'))L.push('EMAIL:'+v(t,'e').trim());if(v(t,'w'))L.push('URL:'+link(v(t,'w')));if(v(t,'adr'))L.push('ADR;TYPE=WORK:;;'+vesc(v(t,'adr'))+';;;;');
  L.push('END:VCARD');return L.join('\r\n')}
 return v(t,'x')}

function uret(data){var q=QR(0,S.ecc);q.addData(data);q.make();return q}

function svg(q,boy,dis){var n=q.getModuleCount(),m=4,w=n+m*2,p='';
 for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))p+='M'+(c+m)+' '+(r+m)+'h1v1h-1z';
 return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+w+'"'+(boy?' width="'+boy+'" height="'+boy+'"':'')+' shape-rendering="crispEdges">'+(dis||S.zemin=='beyaz'?'<rect width="'+w+'" height="'+w+'" fill="#ffffff"/>':'')+'<path fill="'+S.renk+'" d="'+p+'"/></svg>'}

function png(q,px){var n=q.getModuleCount(),w=n+8,cs=Math.max(1,Math.floor(px/w)),cv=document.createElement('canvas');cv.width=cv.height=cs*w;var x=cv.getContext('2d');
 if(S.zemin=='beyaz'){x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height)}x.fillStyle=S.renk;
 for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))x.fillRect((c+4)*cs,(r+4)*cs,cs,cs);return cv}

function lum(h){var c=[1,3,5].map(function(i){var x=parseInt(h.substr(i,2),16)/255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function kontrast(h){return 1.05/(lum(h)+.05)}

function indir(ad,href){var a=document.createElement('a');a.href=href;a.download=ad;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();if(/^blob:/.test(href))URL.revokeObjectURL(href)},500)}
function dosyaAdi(){var m={url:'web',wa:'whatsapp',tel:'telefon',mail:'eposta',wifi:'wifi',vcard:'kartvizit',text:'metin'};return'qr-kod-'+m[S.tur]}

var R=document.createElement('div');R.className='kqr';yer.parentNode.replaceChild(R,yer);

function alanlar(){var t=TUR.filter(function(x){return x[0]==S.tur})[0];return t[2].map(function(f){var k=f[0],id='kqr-'+S.tur+'-'+k,val=esc(v(S.tur,k));
 if(f[3]=='ta')return'<label class="kqr-a" for="'+id+'"><span>'+f[1]+'</span><textarea id="'+id+'" data-k="'+k+'" rows="3" placeholder="'+esc(f[2])+'">'+val+'</textarea></label>';
 if(f[3]=='cb')return'<label class="kqr-cb"><input type="checkbox" data-k="'+k+'"'+(v(S.tur,k)?' checked':'')+'> '+f[1]+'</label>';
 if(f[3]=='wsel'){var g=v(S.tur,k)||'WPA';return'<label class="kqr-a" for="'+id+'"><span>'+f[1]+'</span><select id="'+id+'" data-k="'+k+'">'+[['WPA','WPA / WPA2 / WPA3'],['WEP','WEP'],['yok','Şifresiz']].map(function(o){return'<option value="'+o[0]+'"'+(g==o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label>'}
 var ty=f[3]=='pw'?'text':f[3]=='email'?'email':f[3]=='tel'?'tel':f[3]=='url'?'url':'text';
 return'<label class="kqr-a" for="'+id+'"><span>'+f[1]+'</span><input id="'+id+'" type="'+ty+'" data-k="'+k+'" value="'+val+'" placeholder="'+esc(f[2])+'"'+(f[3]=='pw'?' autocomplete="off"':'')+'></label>'}).join('')}

function iskelet(){R.innerHTML=
 '<div class="kqr-sol">'+
  '<p class="kqr-bas">1. QR kod türü</p><div class="kqr-turler">'+TUR.map(function(t){return'<button type="button" class="kqr-tur'+(S.tur==t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+
  '<p class="kqr-bas">2. Bilgiler</p><div class="kqr-alan"></div>'+
  '<p class="kqr-bas">3. Görünüm</p>'+
  '<div class="kqr-ayar"><span>Renk</span><div class="kqr-renkler">'+RENK.map(function(c){return'<button type="button" class="kqr-r" data-r="'+c+'" style="background:'+c+'" aria-label="Renk '+c+'"></button>'}).join('')+'<label class="kqr-rs" title="Özel renk"><input type="color" value="'+S.renk+'"></label></div></div>'+
  '<div class="kqr-ayar"><span>Zemin</span><div class="kqr-sec" data-ayar="zemin"><button type="button" data-d="beyaz">Beyaz</button><button type="button" data-d="seffaf">Şeffaf</button></div></div>'+
  '<div class="kqr-ayar"><span>Hata dayanımı</span><div class="kqr-sec" data-ayar="ecc"><button type="button" data-d="L">Düşük</button><button type="button" data-d="M">Orta</button><button type="button" data-d="Q">Yüksek</button><button type="button" data-d="H">En yüksek</button></div></div>'+
  '<p class="kqr-ipucu">Hata dayanımı yükseldikçe QR kod çizilse, kirlense ya da üstüne logo konsa bile okunur; ama kare sayısı artar. Kartvizit için “Orta” yeterlidir.</p>'+
 '</div>'+
 '<div class="kqr-sag"><div class="kqr-kart">'+
  '<div class="kqr-on"></div><p class="kqr-uyari" hidden></p>'+
  '<div class="kqr-btns"><button type="button" class="kqr-png">PNG indir</button><button type="button" class="kqr-svg">SVG indir (baskı için)</button></div>'+
  '<p class="kqr-not">Baskıda QR kodun kenarı <b>en az 2 cm</b> olmalı. Bastırmadan önce telefonunuzla okutup deneyin.</p>'+
  '<a class="kqr-cta" target="_blank" rel="noopener">Bu QR kodu kartvizitime ekleyin</a>'+
  '<p class="kqr-gizli">QR kod tamamen tarayıcınızda üretilir; girdiğiniz bilgiler hiçbir sunucuya gönderilmez. Oluşan kod sabittir: süresi dolmaz ama içeriği sonradan değiştirilemez.</p>'+
 '</div></div>'+
 '<p class="kqr-alt">'+esc(FIRMA)+' QR Kod Aracı · <a href="https://github.com/msarikayapro/kartvizitsepeti-qr-araci" target="_blank" rel="noopener">açık kaynak (MIT)</a></p>';
 doldur();ciz()}

function doldur(){$('.kqr-alan').innerHTML=alanlar();
 [].forEach.call(R.querySelectorAll('.kqr-tur'),function(b){b.classList.toggle('on',b.getAttribute('data-t')==S.tur)});
 [].forEach.call(R.querySelectorAll('.kqr-sec'),function(g){var a=g.getAttribute('data-ayar');[].forEach.call(g.children,function(b){b.classList.toggle('on',b.getAttribute('data-d')==S[a])})});
 [].forEach.call(R.querySelectorAll('.kqr-r'),function(b){b.classList.toggle('on',b.getAttribute('data-r')==S.renk)})}

var son=null;
function ciz(){var d=icerik(),on=$('.kqr-on'),u=$('.kqr-uyari'),msg='';son=null;
 if(!d){on.innerHTML='<div class="kqr-bos">Bilgileri girdiğinizde QR kodunuz burada görünecek.</div>'}
 else{try{son=uret(d);on.innerHTML=svg(son,null,true)}catch(e){on.innerHTML='<div class="kqr-bos">Metin bu QR kod için çok uzun. Kısaltın ya da hata dayanımını düşürün.</div>'}}
 if(son&&kontrast(S.renk)<4)msg='Seçtiğiniz renk açık; bazı telefonlar bu QR kodu okuyamayabilir. Daha koyu bir renk seçmenizi öneririz.';
 if(son&&S.zemin=='seffaf')msg=(msg?msg+' ':'')+'Şeffaf zeminde QR kodu yalnızca açık renkli bir zemin üzerine koyun.';
 u.hidden=!msg;u.textContent=msg;
 R.classList.toggle('kqr-hazir',!!son);
 var c=$('.kqr-cta');c.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Merhabalar, QR kod aracınızda oluşturduğum QR kodu kartvizitime eklemek istiyorum.'+(son&&S.tur!='wifi'?'\nQR içeriği: '+d:''));kaydet()}

R.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!R.contains(b))return;
 if(b.classList.contains('kqr-tur')){S.tur=b.getAttribute('data-t');doldur();ciz();return}
 if(b.classList.contains('kqr-r')){S.renk=b.getAttribute('data-r');$('.kqr-rs input').value=S.renk;doldur();ciz();return}
 var g=b.parentNode;if(g.classList&&g.classList.contains('kqr-sec')){S[g.getAttribute('data-ayar')]=b.getAttribute('data-d');doldur();ciz();return}
 if(!son)return;
 if(b.classList.contains('kqr-png')){var cv=png(son,1200);indir(dosyaAdi()+'.png',cv.toDataURL('image/png'))}
 if(b.classList.contains('kqr-svg')){var bl=new Blob([svg(son,512)],{type:'image/svg+xml'});indir(dosyaAdi()+'.svg',URL.createObjectURL(bl))}});
R.addEventListener('input',function(e){var el=e.target;if(el.type=='color'){S.renk=el.value;doldur();ciz();return}var k=el.getAttribute('data-k');if(!k)return;S.v[S.tur]=S.v[S.tur]||{};S.v[S.tur][k]=el.type=='checkbox'?(el.checked?'1':''):el.value;ciz()});
R.addEventListener('change',function(e){var el=e.target;if(el.tagName=='SELECT'||el.type=='checkbox'){var k=el.getAttribute('data-k');S.v[S.tur]=S.v[S.tur]||{};S.v[S.tur][k]=el.type=='checkbox'?(el.checked?'1':''):el.value;ciz()}});

iskelet();
window.KQR={icerik:icerik,tel:tel};
})();
