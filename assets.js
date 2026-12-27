// Daftar file gambar. Taruh file di folder assets/, lalu tulis namanya di sini.
(()=>{
const f=(...n)=>n.map(x=>'assets/'+x);
const A=window.ASET||(window.ASET={});
const add=(k,v)=>A[k]=[...v,...(A[k]||[])];
add('stickers',f('ceri.png','kancing.png','klip.png','stroberi.png'));
// Demo pose: satu set = satu karakter. Kalau fotonya kurang dari 4, diulang dalam set itu.
const P=(jenis,...no)=>no.map(n=>`assets/pose-${jenis}-${n}.jpg`);
window.POSE_SET=[
{nama:'Couple studio gelap',foto:P('couple',1,2,3,8)},
{nama:'We Bare Bears',foto:P('trio',1,2,3,4)},
{nama:'Couple baju cokelat',foto:P('couple',4,5,6,7)},
{nama:'Solo sweater abu',foto:P('solo',9,10,11,12)},
{nama:'Solo hoodie hitam',foto:P('solo',6,7,8)},
{nama:'Solo kemeja garis',foto:P('solo',1,2,3)},
{nama:'Solo baju merah',foto:P('solo',4,5)}
];
window.IDOL={nama:'Idol',foto:[],
// set = 4 nomor file idol-N.png untuk foto 1 sampai 4
set:[
{nama:'Set baju putih',no:[1,2,3,4]},
{nama:'Set jas hitam',no:[6,7,8,9]},
{nama:'Set topi hijau',no:[10,11,12,13]},
{nama:'Set jaket pink',no:[5,14,15,16]}
]};
// win = posisi lubang foto [x,y,lebar,tinggi] dalam piksel gambar template
window.TPL=[
{nama:'Gingham biru',src:f('template-biru.png')[0],win:[[30,73,253,189],[31,302,252,165],[28,509,255,160],[32,709,251,165]]},
{nama:'Memories merah',src:f('template-merah.png')[0],win:[[27,130,255,153],[37,328,243,156],[36,528,246,165],[36,733,244,147]]}
];

// Otomatis: cari nama-1 sampai nama-50. Nomor yang belum ada filenya dilewati.
const MAX=50;
const cek=src=>new Promise(r=>{const m=new Image;m.onload=()=>r({src,m});m.onerror=()=>r(null);m.src=src});
const cari=async(nama,ext)=>(await Promise.all(Array.from({length:MAX},(_,i)=>cek(`assets/${nama}-${i+1}.${ext}`)))).filter(Boolean);
// lubang foto di template dibaca dari bagian yang transparan
function lubang(m){
 const c=document.createElement('canvas'),W=c.width=m.width,H=c.height=m.height,g=c.getContext('2d');g.drawImage(m,0,0);
 const d=g.getImageData(0,0,W,H).data,t=(x,y)=>d[(y*W+x)*4+3]<20,out=[];
 for(let y=0,mx=W>>1;y<H;y++){
  if(!t(mx,y))continue;
  let e=y;while(e<H&&t(mx,e))e++;
  if(e-y>H*.08){const cy=(y+e)>>1;let l=mx,r=mx;while(l>0&&t(l-1,cy))l--;while(r<W-1&&t(r+1,cy))r++;out.push([l,y,r-l+1,e-y])}
  y=e;
 }
 return out;
}
window.addEventListener('load',async()=>{
 const daftar=[['bunga','bunga','png'],['boneka','boneka','png'],['stickers','stiker','png'],...['solo','couple','trio','bestie'].map(k=>['poses/'+k,'pose-'+k,'jpg'])];
 await Promise.all(daftar.map(async([k,n,e])=>{const h=await cari(n,e);A[k]=[...h.map(o=>o.src),...(A[k]||[])]}));
 IDOL.foto.push(...(await cari('idol','png')).map(o=>o.src));
 for(const{src,m}of await cari('template','png')){try{const win=lubang(m);if(win.length==4)TPL.push({nama:'Template '+src.match(/(\d+)\.png/)[1],src,win})}catch(e){}}
 window.onAset&&onAset();
});
})();
