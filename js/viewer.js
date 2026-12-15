/* Greenwood Kitchens - interactive 3D room viewer (three.js, runs offline) */
(function(){
const T=THREE;if(T.ColorManagement)T.ColorManagement.legacyMode=false;
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.65,metalness:0},o||{}));
let _s=7;const rnd=()=>(_s=(_s*16807)%2147483647)/2147483647;
const TXC={};
function canvasTex(n,draw){if(TXC[n])return TXC[n];const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#f4f4f4';x.fillRect(0,0,512,512);draw(x);
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;return TXC[n]=t}
const TX={
 grain:()=>canvasTex('grain',x=>{for(let i=0;i<260;i++){const px=rnd()*512,w=1+rnd()*3;x.fillStyle='rgba(60,40,20,'+(.015+rnd()*.035)+')';x.fillRect(px,0,w,512)}for(let i=0;i<40;i++){x.strokeStyle='rgba(255,255,255,.06)';x.beginPath();const px=rnd()*512;x.moveTo(px,0);x.bezierCurveTo(px+8,170,px-8,340,px+4,512);x.stroke()}}),
 planks:()=>canvasTex('planks',x=>{for(let r=0;r<6;r++){const px=r*85.3,sh=235+rnd()*20;x.fillStyle='rgb('+sh+','+sh+','+sh+')';x.fillRect(px,0,85.3,512);
  for(let i=0;i<50;i++){x.fillStyle='rgba(70,45,20,'+(.03+rnd()*.07)+')';x.fillRect(px+rnd()*85,0,1+rnd()*2,512)}
  const cut=rnd()*512;x.fillStyle='rgba(60,40,20,.5)';x.fillRect(px,cut,85.3,2);x.fillStyle='rgba(60,40,20,.55)';x.fillRect(px,0,2.5,512)}}),
 marble:()=>canvasTex('marble',x=>{x.fillStyle='#f6f6f4';x.fillRect(0,0,512,512);for(let v=0;v<9;v++){x.strokeStyle='rgba(90,95,100,'+(.12+rnd()*.2)+')';x.lineWidth=.6+rnd()*2.4;x.beginPath();let px=rnd()*512,py=0;x.moveTo(px,py);while(py<512){px+=(rnd()-.5)*46;py+=14+rnd()*22;x.lineTo(px,py)}x.stroke()}
  for(let i=0;i<3000;i++){x.fillStyle='rgba(120,120,120,'+rnd()*.05+')';x.fillRect(rnd()*512,rnd()*512,2,2)}}),
 tile:()=>canvasTex('tile',x=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=rnd()*14;x.fillStyle='rgba(0,0,0,'+v/255+')';x.fillRect(i*128,j*128,128,128);const g=x.createLinearGradient(i*128,j*128,i*128+128,j*128+128);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(i*128,j*128,128,128)}
  x.fillStyle='rgba(120,120,120,.9)';for(let i=0;i<4;i++){x.fillRect(i*128-1.5,0,3,512);x.fillRect(0,i*128-1.5,512,3)}}),
 plaster:()=>canvasTex('plaster',x=>{for(let i=0;i<9000;i++){x.fillStyle='rgba(120,110,95,'+rnd()*.06+')';x.fillRect(rnd()*512,rnd()*512,1+rnd()*3,1+rnd()*3)}}),
 weave:()=>canvasTex('weave',x=>{for(let i=0;i<512;i+=4){x.fillStyle='rgba(0,0,0,.09)';x.fillRect(i,0,2,512);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,i,512,2)}})
};
const MT=(c,map,k,o)=>{const m=M(c,o);m.map=TX[map]();m.userData.k=k;return m};
function uvk(g,w,h,d,k,soft){const uv=g.attributes.uv;if(soft){const f=(w+h+d)/3*k;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*f,uv.getY(i)*f);return}
 const D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const j=f*4+i;uv.setXY(j,uv.getX(j)*D[f][0]*k,uv.getY(j)*D[f][1]*k)}}
const sh=a=>{a.castShadow=true;a.receiveShadow=true;return a};
function B(g,w,h,d,m,x,y,z){const soft=m.userData.soft&&T.RoundedBoxGeometry,geo=soft?new T.RoundedBoxGeometry(w,h,d,4,Math.min(.07,Math.min(w,h,d)/2.3)):new T.BoxGeometry(w,h,d);if(m.map)uvk(geo,w,h,d,m.userData.k||1,soft);const a=sh(new T.Mesh(geo,m));a.position.set(x,y,z);g.add(a);return a}
function C(g,rt,rb,h,m,x,y,z){const a=sh(new T.Mesh(new T.CylinderGeometry(rt,rb,h,28),m));a.position.set(x,y,z);g.add(a);return a}
function S(g,r,m,x,y,z,sy){const a=sh(new T.Mesh(new T.SphereGeometry(r,20,16),m));a.position.set(x,y,z);if(sy)a.scale.y=sy;g.add(a);return a}
function plant(g,m,x,z){C(g,.17,.12,.32,m.pot,x,.16,z);S(g,.22,m.leaf,x,.58,z,1.25);S(g,.15,m.leaf,x+.12,.82,z+.03);S(g,.14,m.leaf,x-.1,.74,z-.05)}
function shell(g,m,W,D,H){B(g,W,.1,.02,m.trim,0,.05,-D/2+.01);B(g,.02,.1,D,m.trim,-W/2+.01,.05,0);B(g,W,.06,D,m.floor,0,-.03,0);B(g,W,H,.1,m.wall,0,H/2,-D/2-.05);B(g,.1,H,D,m.wall,-W/2-.05,H/2,0)}
const base=()=>({floor:MT('#D2B48C','planks',.45,{roughness:.45}),wall:MT('#F1ECE2','plaster',.5,{roughness:.92}),trim:M('#F8F5EF',{roughness:.55}),metal:M('#B9BEC2',{metalness:.9,roughness:.25}),brass:M('#B8893B',{metalness:.8,roughness:.3}),dark:M('#1c1f21',{roughness:.4}),leaf:M('#4F7F59'),pot:M('#B07A55'),glow:M('#FFE2A8',{emissive:'#FFCF85',emissiveIntensity:1.3})});
const P={
 cab:[['#0F3D36','Deep spruce'],['#2F4B5E','Slate blue'],['#1F2F46','Navy'],['#7C8F7E','Sage'],['#6B6F3E','Olive'],['#E8E1D4','Cream'],['#F5F3EE','White'],['#B8BBBC','Light grey'],['#2B2B2B','Graphite'],['#3A3F44','Charcoal'],['#8A5A3C','Walnut'],['#B08A5B','Oak'],['#A5573A','Terracotta'],['#6E2B35','Burgundy'],['#7E96A8','Dusty blue'],['#D9B8AC','Blush']],
 top:[['#F2F0EA','White quartz'],['#E8E0D0','Ivory'],['#CFCFCB','Light grey'],['#9A9A94','Grey stone'],['#2A2A2A','Black granite'],['#45494C','Charcoal'],['#6B4A2F','Butcher block'],['#C9A27A','Light oak'],['#4B6B5A','Green marble'],['#D4C4A8','Beige']],
 splash:[['#D9D2C3','Sand tile'],['#FFFFFF','White gloss'],['#8FA899','Sage tile'],['#3B4A52','Charcoal tile'],['#8FA3B0','Blue-grey'],['#B9735A','Terracotta'],['#EFE7D6','Cream'],['#C9CCCB','Light grey'],['#2F5D50','Deep green'],['#222222','Black']],
 floor:[['#D2B48C','Natural oak'],['#9A7452','Walnut'],['#E6D6BB','Light ash'],['#BFB8AA','Greige oak'],['#C99A5B','Honey'],['#6B4A35','Espresso'],['#A9A59D','Grey oak'],['#EEE5D3','Whitewash']],
 wall:[['#EFEAE0','Warm white'],['#D9DDD3','Mist'],['#CBB8A0','Sand'],['#B9C4C0','Fog'],['#D8D8D4','Soft grey'],['#DCE5D6','Pale green'],['#EBD9D0','Blush'],['#D5E0E6','Light blue'],['#F4EAD5','Cream'],['#CFC6B8','Greige']],
 accent:[['#0F3D36','Deep spruce'],['#23364A','Navy'],['#A5573A','Terracotta'],['#2E2E2E','Charcoal'],['#6B6F3E','Olive'],['#6E2B35','Burgundy'],['#B58A2E','Mustard'],['#4E6E82','Dusty blue'],['#4D3350','Plum'],['#2D5A3D','Forest'],['#8E8A82','Warm grey'],['#C99A8C','Blush']],
 fabric:[['#7C8F7E','Sage'],['#4A4F55','Charcoal'],['#B98E5B','Camel'],['#D8CFBE','Cream'],['#34495E','Navy'],['#B2674A','Terracotta'],['#C2993A','Mustard'],['#C99A98','Dusty rose'],['#8C9094','Grey'],['#3F5E4A','Forest green'],['#3E7C7B','Teal'],['#EFE8DA','Ivory']],
 wood:[['#B08A5B','Natural oak'],['#6B4A2F','Walnut'],['#D2BC98','Light ash'],['#8C5A2E','Teak'],['#C99A5B','Honey'],['#4A3426','Espresso'],['#9C968A','Grey oak'],['#8E4B34','Cherry'],['#D9C7A5','White oak']],
 shut:[['#E8E1D4','Cream'],['#0F3D36','Deep spruce'],['#7C8F7E','Sage'],['#2B2B2B','Graphite'],['#A9774B','Oak'],['#FFFFFF','White'],['#1F2F46','Navy'],['#A5573A','Terracotta'],['#7E96A8','Dusty blue'],['#6B6F3E','Olive'],['#6B4A2F','Walnut'],['#D9B8AC','Blush'],['#A7A9A9','Grey'],['#6E2B35','Burgundy']],
 hand:[['#B8893B','Brass'],['#B9BEC2','Steel'],['#1c1f21','Matte black'],['#B76E79','Rose gold'],['#B87333','Copper'],['#D8D8D8','Chrome'],['#6B4F2A','Antique bronze']]
};
const softify=m=>{['fabric','white'].forEach(k=>m[k]&&(m[k].userData.soft=true))};
const col=(label,key,m,items)=>({t:'col',label,mat:m[key],items});

/* ---------- Modular kitchen ---------- */
function kitchen(){
 const g=new T.Group(),W=5.4,D=4.4,H=2.8,m=base();
 Object.assign(m,{base:MT('#0F3D36','grain',.7,{roughness:.38}),upper:MT('#E8E1D4','grain',.7,{roughness:.38}),top:MT('#F2F0EA','marble',.45,{roughness:.16,metalness:.04}),splash:MT('#D9D2C3','tile',1.7,{roughness:.2})});
 shell(g,m,W,D,H);
 const run=(x0,x1)=>{const L=x1-x0,cx=(x0+x1)/2,n=Math.max(1,Math.round(L/.72)),w=L/n,r=new T.Group();
  B(r,L,.78,.56,m.base,cx,.49,0);B(r,L,.1,.5,m.dark,cx,.05,-.02);B(r,L+.02,.04,.62,m.top,cx,.88,.03);
  for(let i=0;i<n;i++){const x=x0+w*(i+.5);B(r,w-.012,.72,.02,m.base,x,.49,.29);B(r,.22,.018,.02,m.brass,x,.8,.31)}return r};
 const back=run(-2.7,2.7);back.position.z=-1.9;g.add(back);
 const left=run(-1.4,1.4);left.rotation.y=Math.PI/2;left.position.set(-2.42,0,-.2);g.add(left);
 const up=(x0,x1)=>{const L=x1-x0,cx=(x0+x1)/2,n=Math.round(L/.62),w=L/n;B(g,L,.7,.35,m.upper,cx,1.7,-2.025);
  for(let i=0;i<n;i++){const x=x0+w*(i+.5);B(g,w-.012,.66,.02,m.upper,x,1.7,-1.84);B(g,.2,.018,.02,m.brass,x,1.45,-1.82)}};
 up(-2.7,-.6);up(1.5,2.7);
 B(g,5.4,.5,.02,m.splash,0,1.13,-2.19);
 B(g,.62,.02,.5,m.dark,.45,.91,-1.9);[[-.15,-.12],[.15,-.12],[-.15,.12],[.15,.12]].forEach(p=>C(g,.07,.07,.02,m.metal,.45+p[0],.93,-1.9+p[1]));
 B(g,.75,.012,.45,m.metal,-1.2,.9,-1.9);C(g,.015,.015,.28,m.metal,-1.2,1.03,-2.08);B(g,.015,.015,.12,m.metal,-1.2,1.17,-2.02);
 B(g,.7,.12,.5,m.metal,.45,1.45,-1.95);B(g,.26,.95,.26,m.metal,.45,2.0,-2.05);
 const isl=new T.Group();
 B(isl,2.4,.78,.9,m.base,.2,.49,0);B(isl,2.7,.05,1.05,m.top,.2,.9,.05);
 for(let i=0;i<3;i++){B(isl,.78,.72,.02,m.base,-.4+i*.8,.49,.46);B(isl,.2,.018,.02,m.brass,-.4+i*.8,.8,.48)}
 [-.5,.2,.9].forEach(x=>{C(isl,.18,.18,.06,m.dark,x,.68,.95);[[-.1,-.1],[.1,-.1],[-.1,.1],[.1,.1]].forEach(p=>C(isl,.012,.012,.65,m.metal,x+p[0],.33,.95+p[1]))});
 B(isl,2.4,.06,.08,m.dark,.2,2.8,0);[-.4,.2,.8].forEach(x=>{C(isl,.01,.01,.7,m.dark,x,2.45,0);C(isl,.05,.17,.2,m.brass,x,2.05,0)});
 isl.position.set(.1,0,.55);g.add(isl);plant(g,m,2.4,1.3);
 const ui=[{t:'opt',label:'Layout',items:['Straight','L-shaped','L + Island'],def:2,fn:i=>{left.visible=i>0;isl.visible=i==2}},
  col('Base cabinets','base',m,P.cab),col('Wall cabinets','upper',m,[P.cab[5],...P.cab.filter((c,i)=>i!==5)]),col('Countertop','top',m,P.top),col('Backsplash','splash',m,P.splash),col('Flooring','floor',m,P.floor)];
 return{g,ui};
}

/* ---------- Wardrobe ---------- */
function wardrobe(){
 const g=new T.Group(),W=5,D=3.6,H=2.8,m=base();
 Object.assign(m,{shut:MT('#E8E1D4','grain',.8,{roughness:.38}),inside:MT('#D8CDB9','grain',.8,{roughness:.7}),hand:M('#B8893B',{metalness:.8,roughness:.3})});
 shell(g,m,W,D,H);const z0=-1.5,zf=-1.19;
 B(g,3.2,2.5,.02,m.inside,0,1.25,-1.79);[-1,1].forEach(s=>B(g,.03,2.5,.6,m.inside,s*1.585,1.25,z0));
 B(g,3.2,.03,.6,m.inside,0,2.485,z0);B(g,3.2,.1,.6,m.dark,0,.05,z0);
 [-.8,0,.8].forEach(x=>B(g,.03,2.12,.58,m.inside,x,1.16,z0));B(g,3.2,.03,.58,m.inside,0,2.14,z0);
 const cl=['#8A5A3C','#34495E','#7C8F7E','#D8CFBE','#A5573A','#2E2E2E'];
 [-1.2,1.2].forEach(x=>{C(g,.012,.012,.77,m.metal,x,1.95,z0).rotation.z=Math.PI/2;for(let i=0;i<6;i++)B(g,.03,.7+(i%3)*.08,.3,M(cl[(i+(x>0?2:0))%6],{roughness:.9}),x-.3+i*.12,1.5,z0)});
 [.45,.85,1.25,1.65].forEach((y,k)=>{B(g,.77,.025,.55,m.inside,-.4,y,z0);for(let i=0;i<3;i++)B(g,.6,.09+(i%2)*.03,.4,M(cl[(k+i)%6],{roughness:.9}),-.4,y+.06+i*.1,z0)});
 [.3,.6,.9].forEach(y=>{B(g,.74,.26,.02,m.shut,.4,y+.12,zf-.02);B(g,.2,.02,.02,m.hand,.4,y+.22,zf)});
 B(g,.77,.025,.55,m.inside,.4,1.3,z0);B(g,.77,.025,.55,m.inside,.4,1.7,z0);
 for(let i=0;i<4;i++)B(g,.7,.3,.4,M(cl[(i+3)%6],{roughness:.9}),-1.2+i*.8,2.3,z0);
 const doors=[];
 const mk=(set,i,hinge,sl)=>{const piv=new T.Group(),w=sl?.82:.8,x0=-1.6+i*.8;
  const mesh=B(piv,w-.01,2.04,.025,m.shut,0,0,0);const hx=hinge?(hinge<0?.04:-.04):0;
  B(piv,.022,.55,.03,m.hand,sl?(i%2?.3:-.3)+0:(hinge<0?w/2-.07:-w/2+.07),0,.02);
  const d={piv,i,hinge,sl,p:0};
  if(sl){piv.position.set(x0+.4,1.12,i%2?-1.215:-1.185)}else{piv.position.set(hinge<0?x0:x0+.8,1.12,zf);mesh.position.x=hinge<0?.395:-.395;piv.children[1].position.x=hinge<0?.74:-.74}
  set.add(piv);doors.push(d)};
 const hing=new T.Group(),sld=new T.Group();
 [-1,-1,1,1].forEach((h,i)=>mk(hing,i,h,false));[0,1,2,3].forEach(i=>mk(sld,i,0,true));
 for(let i=0;i<4;i++){B(g,.79,.34,.02,m.shut,-1.2+i*.8,2.32,zf);B(g,.2,.02,.02,m.hand,-1.2+i*.8,2.2,zf+.015)}
 g.add(hing);g.add(sld);sld.visible=false;plant(g,m,2.1,-1.4);
 B(g,1.2,.4,.45,M('#7C8F7E',{roughness:.9}),0,.22,-.7);
 let open=0,goal=0;
 const upd=()=>{open+=(goal-open)*.1;doors.forEach(d=>{const e=open;if(d.sl){const o=d.i==0?.8:d.i==3?-.8:0;d.piv.position.x=-1.2+d.i*.8+o*e}else d.piv.rotation.y=d.hinge<0?-1.75*e:1.75*e})};
 const ui=[{t:'opt',label:'Door style',items:['Hinged','Sliding'],def:0,fn:i=>{hing.visible=i==0;sld.visible=i==1}},
  {t:'tog',label:'Doors',text:'Open the doors',fn:v=>{goal=v?1:0}},col('Shutter finish','shut',m,P.shut),col('Handles','hand',m,P.hand),col('Interior','inside',m,[['#D8CDB9','Soft beige'],['#B9C4C0','Mist'],['#8A5A3C','Walnut'],['#F3F0EA','White'],['#C9A27A','Light oak'],['#B5B5B0','Grey'],['#A9BBA9','Sage']]),col('Wall colour','wall',m,P.wall)];
 return{g,ui,update:upd};
}

/* ---------- Living room / Bedroom ---------- */
function lounge(bed){
 const g=new T.Group(),W=5.6,D=4.4,H=2.8,m=base();
 Object.assign(m,{accent:MT('#0F3D36','plaster',.6,{roughness:.55}),fabric:MT('#7C8F7E','weave',2.2,{roughness:.95}),wood:MT('#B08A5B','grain',.7,{roughness:.45}),rug:MT('#DCD3C2','weave',1.2,{roughness:1}),white:MT('#F4F1EA','weave',2.2,{roughness:.95}),screen:M('#12202a',{roughness:.1,metalness:.3})});
 softify(m);shell(g,m,W,D,H);
 B(g,bed?3.4:3.8,2.6,.05,m.accent,0,1.3,-2.175);
 const sl=bed?[-1.5,-1.27,1.27,1.5]:[-1.8,-1.58,-1.36,-1.14,1.14,1.36,1.58,1.8];sl.forEach(x=>B(g,.04,2.6,.04,m.wood,x,1.3,-2.12));
 B(g,bed?3.4:3.8,.04,.1,m.glow,0,2.62,-2.1);
 if(!bed){
  B(g,2.4,.36,.42,m.wood,0,.55,-2.0);B(g,1.6,.9,.04,m.dark,0,1.45,-2.12);B(g,1.54,.84,.01,m.screen,0,1.45,-2.09);
  [[-1.4,1.3],[-1.4,1.7],[1.4,1.3],[1.4,1.7]].forEach(p=>{B(g,.6,.04,.25,m.wood,p[0],p[1],-2.05);S(g,.07,m.brass,p[0]-.15,p[1]+.1,-2.05);B(g,.1,.16,.08,m.white,p[0]+.12,p[1]+.1,-2.05)});
  B(g,3.2,.02,2.4,m.rug,0,.01,.2);
  B(g,2.5,.4,.95,m.fabric,0,.3,.9);B(g,2.5,.55,.22,m.fabric,0,.72,1.27);[-1,1].forEach(s=>B(g,.24,.6,.95,m.fabric,s*1.26,.5,.9));
  [-.8,0,.8].forEach(x=>{B(g,.78,.16,.75,m.fabric,x,.58,.82);const b=B(g,.78,.45,.18,m.fabric,x,.88,1.08);b.rotation.x=-.2});
  [-.9,.9].forEach(x=>{const p=B(g,.42,.42,.12,m.accent,x,.82,.95);p.rotation.z=x>0?.2:-.2});
  [-1.1,1.1].forEach(x=>[.7,1.1].forEach(z=>C(g,.025,.025,.15,m.wood,x,.08,z)));
  C(g,.55,.55,.04,m.wood,0,.4,-.35);C(g,.05,.05,.38,m.dark,0,.2,-.35);C(g,.3,.3,.02,m.dark,0,.01,-.35);
  C(g,.015,.015,1.6,m.dark,2.3,.8,.7);C(g,.2,.28,.32,m.glow,2.3,1.7,.7);C(g,.2,.2,.02,m.dark,2.3,.01,.7);
  B(g,.03,.8,1.2,m.dark,-2.68,1.6,-.2);B(g,.02,.7,1.1,M('#C9B79C'),-2.665,1.6,-.2);plant(g,m,-2.3,-1.75);
 }else{
  B(g,3.2,.02,2.4,m.rug,0,.01,-.3);
  B(g,2.2,1.15,.1,m.fabric,0,.82,-2.1);B(g,2.0,.3,2.1,m.wood,0,.2,-1.0);B(g,1.9,.25,2.0,m.white,0,.47,-1.0);
  B(g,1.92,.08,1.1,m.fabric,0,.62,-.55);[-.5,.5].forEach(x=>B(g,.7,.15,.4,m.white,x,.66,-1.8));
  [-1.4,1.4].forEach(x=>{B(g,.5,.45,.45,m.wood,x,.28,-1.9);C(g,.05,.07,.18,m.dark,x,.6,-1.9);C(g,.12,.17,.22,m.glow,x,.8,-1.9)});
  B(g,.6,2.5,2.4,m.wood,-2.4,1.25,-.2);for(let i=0;i<3;i++){B(g,.02,2.4,.78,m.wood,-2.09,1.25,-.2-.8+i*.8);B(g,.03,.5,.03,m.brass,-2.07,1.2,-.2-.55+i*.8)}
  B(g,1.6,.4,.45,m.fabric,0,.25,.35);plant(g,m,2.3,-1.6);
 }
 const ui=[{t:'opt',label:'Room',items:['Living room','Bedroom'],def:bed?1:0,room:true},col('Accent panel','accent',m,P.accent),col(bed?'Bed and bench fabric':'Sofa fabric','fabric',m,P.fabric),col('Wood finish','wood',m,P.wood),col('Wall colour','wall',m,P.wall),col('Flooring','floor',m,P.floor)];
 return{g,ui};
}

/* ---------- Viewer shell ---------- */
const BUILD={kitchen:()=>kitchen(),wardrobe:()=>wardrobe(),living:i=>lounge(i==1)};
function el(t,c,h){const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function init(root){
 const type=root.dataset.type,stage=root.querySelector('.stage'),pan=root.querySelector('.panel-body');let r;
 try{r=new T.WebGLRenderer({antialias:true})}catch(e){stage.innerHTML='<p class="nogl">3D view needs WebGL. Please try another browser or device.</p>';return}
 r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.9;stage.appendChild(r.domElement);
 const sc=new T.Scene();sc.background=new T.Color('#E6E0D4');const cam=new T.PerspectiveCamera(42,1,.1,60);const CF={kitchen:{t:[0,1.1,0],c:[4.8,2.8,6.4]},wardrobe:{t:[0,1.2,-1.4],c:[3.6,2.1,3.3]},living:{t:[0,1.1,0],c:[4.6,2.6,6]}}[type],tg=CF.t,cc=CF.c,dist=Math.hypot(cc[0]-tg[0],cc[1]-tg[1],cc[2]-tg[2]);cam.position.set(...cc);
 const ctl=new T.OrbitControls(cam,r.domElement);Object.assign(ctl,{enableDamping:true,enablePan:false,minDistance:2.5,maxDistance:10,maxPolarAngle:1.5,minAzimuthAngle:-.6,maxAzimuthAngle:1.3});ctl.target.set(...tg);
 if(T.RoomEnvironment){const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture}
 sc.add(new T.HemisphereLight(0xffffff,0xcfc4b0,.25));
 const d=new T.DirectionalLight(0xffffff,.8);d.position.set(3.5,6,4);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:20});d.shadow.bias=-.0004;sc.add(d);
 const f=new T.PointLight(0xffe6c0,.5);f.position.set(0,2.5,1.5);sc.add(f);
 let goal=null,cur,upd;
 const vb=el('div','views');[['Corner',cc],['Front',[tg[0],tg[1]+.3,tg[2]+dist*.95]],['Top view',[tg[0]+.1,tg[1]+dist*1.05,tg[2]+dist*.35]]].forEach(v=>{const b=el('button','',v[0]);b.onclick=()=>{goal=new T.Vector3(...v[1])};vb.appendChild(b)});stage.appendChild(vb);stage.appendChild(el('div','hint','Drag to rotate &middot; Scroll or pinch to zoom'));
 ctl.addEventListener('start',()=>goal=null);
 function load(i){if(cur)sc.remove(cur);const o=BUILD[type](i);cur=o.g;cur.traverse(a=>{if(a.material&&a.material.metalness<.5)a.material.envMapIntensity=.4});upd=o.update;sc.add(cur);panel(o.ui)}
 function panel(ui){pan.innerHTML='';ui.forEach(u=>{const s=el('div','grp'),h=el('h4',0,u.label),w=el('div',u.t==='col'?'sw':'ops');s.append(h,w);
  if(u.t==='col'){const nm=el('span','',u.items[0][1]);h.appendChild(nm);u.mat.color.set(u.items[0][0]);u.items.forEach((it,k)=>{const b=el('button');b.style.background=it[0];b.title=it[1];b.setAttribute('aria-label',u.label+': '+it[1]);b.setAttribute('aria-pressed',k==0);b.onclick=()=>{u.mat.color.set(it[0]);nm.textContent=it[1];w.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};w.appendChild(b)})}
  else if(u.t==='opt'){u.items.forEach((t,k)=>{const b=el('button','',t);b.setAttribute('aria-pressed',k==u.def);b.onclick=()=>{if(u.room){load(k);return}u.fn(k);w.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};w.appendChild(b)});if(!u.room)u.fn(u.def)}
  else{const b=el('button','',u.text||u.label);b.setAttribute('aria-pressed',false);b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.textContent=v?'Close the doors':u.text;u.fn(v)};w.appendChild(b)}
  pan.appendChild(s)})}
 load(type==='living'?0:undefined);
 function rs(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 new ResizeObserver(rs).observe(stage);rs();
 (function tick(){requestAnimationFrame(tick);if(goal){cam.position.lerp(goal,.1);if(cam.position.distanceTo(goal)<.03)goal=null}upd&&upd();ctl.update();r.render(sc,cam)})();
}
document.querySelectorAll('.viewer').forEach(init);
})();
