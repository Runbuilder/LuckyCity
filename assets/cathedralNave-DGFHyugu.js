var H=Object.defineProperty;var O=(i,t,e)=>t in i?H(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var x=(i,t,e)=>O(i,typeof t!="symbol"?t+"":t,e);import{V as f,h as I,a4 as b,eD as Q,S as A,r as $,eE as Y,eF as J,eG as K,eH as S,eI as y,w as P,G as X,H as R,aj as Z,M as F,bM as N,F as W,I as B,aw as q,cu as E,B as ee,a as te,bB as ae,d as oe,bu as ne,ag as ie,d9 as se,C as re,bw as le}from"./index-D_TQQK5c.js";const ce={apse0:[8,8,184,1440],apse1:[208,8,184,1440],apse2:[408,8,184,1440],apse3:[608,8,184,1440],apse4:[808,8,184,1440],nativity:[1016,8,508,1016],teaching:[1532,8,508,1016],aisle:[1016,1040,280,584],cler:[1312,1040,300,510]},d=i=>"vec4("+ce[i].map(t=>t.toFixed(1)).join(",")+")",r=i=>i.toFixed(4),L=Math.SQRT1_2,V=`
uniform sampler2D uGlass;
vec3 caPane(vec4 cell,vec2 at,vec2 size,float blur){
  vec2 q=vec2(at.x/size.x+.5,1.-at.y/size.y);
  float edge=blur*.5;vec2 e=vec2(edge)/size;
  vec2 k=smoothstep(-e,e,q)*smoothstep(-e,e,1.-q);if(k.x*k.y<=0.)return vec3(0.);
  float texel=cell.z/size.x;
  return textureLod(uGlass,(cell.xy+clamp(q,.004,.996)*cell.zw)/2048.,max(0.,log2(blur*texel+1e-3))).rgb*k.x*k.y;
}
vec3 caRay(vec3 p,vec3 d,float soft){
  float side=d.z>0.?1.:-1.,az=max(abs(d.z),1e-4);vec3 sum=vec3(0.);
  // clerestory of the nave
  float t=(4.37-p.z*side)/az;vec3 h=p+d*t;
  if(t>0.&&abs(p.z)<4.4){
    float b=floor((h.x-(${r(S)}))/${r(y)}),x=h.x-(${r(S)}+(b+.5)*${r(y)});
    if(b>=0.&&b<6.&&h.y>12.7)sum+=caPane(${d("cler")},vec2(-side*x,h.y-12.9),vec2(2.,3.4),t*soft);
    if(h.x>18.7&&h.y>11.8)sum+=caPane(${d("cler")},vec2(-side*(h.x-21.24),h.y-12.),vec2(2.,3.4),t*soft);
  }
  // aisles, also through the arches into the nave
  t=(9.35-p.z*side)/az;h=p+d*t;
  if(t>0.&&h.y>2.4&&h.y<7.8){
    float b=floor((h.x-(${r(S)}))/${r(y)}),x=h.x-(${r(S)}+(b+.5)*${r(y)});bool free=p.z*side>5.;
    if(!free){float u=(4.5-p.z*side)/az;vec3 g=p+d*u;float bx=g.x-(${r(S)}+(floor((g.x-(${r(S)}))/${r(y)})+.5)*${r(y)});free=u>0.&&abs(bx)<1.6&&g.y<8.3-abs(bx)*1.4;}
    if(free&&b>=0.&&b<5.)sum+=caPane(${d("aisle")},vec2(-side*x,h.y-2.6),vec2(2.4,5.),t*soft);
    if(h.x>18.2&&p.z*side>5.)sum+=caPane(${d("aisle")},vec2(-side*(h.x-21.1),h.y-2.6),vec2(2.4,5.),t*soft);
  }
  // the two great windows of the transept
  t=(13.92-p.z*side)/az;h=p+d*t;
  if(t>0.&&abs(h.x-14.)<2.4&&h.y>4.6){
    float u=(9.-p.z*side)/az;bool free=p.x>9.8&&p.x<18.2;
    if(free)sum+=caPane(side>0.?${d("nativity")}:${d("teaching")},vec2(-side*(h.x-14.),h.y-5.),vec2(4.,8.),t*soft);
  }
  // five lancets of the apse
  if(d.x>-.4){
    for(int i=0;i<5;i++){
      vec2 o=i==0?vec2(0.,-1.):i==1?vec2(${r(L)},-${r(L)}):i==2?vec2(1.,0.):i==3?vec2(${r(L)},${r(L)}):vec2(0.,1.);
      float c=dot(d.xz,o);if(c<.02)continue;
      float s=(${r(P.in+.4)}-dot(p.xz-vec2(${r(P.x)},0.),o))/c;vec3 g=p+d*s;
      if(s<0.||g.y<6.5||g.y>14.9)continue;
      vec4 cell=i==0?${d("apse0")}:i==1?${d("apse1")}:i==2?${d("apse2")}:i==3?${d("apse3")}:${d("apse4")};
      sum+=caPane(cell,vec2(dot(g.xz-vec2(${r(P.x)},0.),vec2(-o.y,o.x)),g.y-6.7),vec2(1.1,8.),s*soft);
    }
  }
  return sum;
}`,l={uGlass:{value:null},uSun:{value:new f(0,1,0)},uBeam:{value:new b(0,0,0)},uSky:{value:new b},uLamp:{value:new b},uMorning:{value:new b},uNoon:{value:new b},uPane:{value:new b},uTime:{value:0},uNight:{value:0},uBack:{value:new I},uTurn:{value:new Q}},ue=`
#define STANDARD
attribute vec4 _la,_lb,_lc,_ld;
uniform mat4 uBack;uniform vec3 uSky,uLamp,uMorning,uNoon;
varying vec3 vAt,vUp,vLight,vCol,vWarm;varying vec2 vUv2;
#include <common>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
void main(){
  vUv2=uv;
  #ifdef TONES
  vCol=pow(color.rgb,vec3(2.2));
  #else
  vCol=vec3(1.);
  #endif
  vec3 a=_la.rgb,b=_lb.rgb,c=_lc.rgb,d=_ld.rgb;
  vLight=a*a*uSky+c*c*uMorning+d*d*uNoon;vWarm=b*b*uLamp;
  vec3 objectNormal=normal,transformedNormal=normalMatrix*objectNormal;
  vec4 worldPosition=modelMatrix*vec4(position,1.);
  vAt=(uBack*worldPosition).xyz;vUp=mat3(uBack)*(mat3(modelMatrix)*normal);
  vec4 mvPosition=viewMatrix*worldPosition;gl_Position=projectionMatrix*mvPosition;
  #include <shadowmap_vertex>
}`,me=`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
uniform vec3 uSun,uBeam,uLamp,uSky;uniform float uTime,uNight;uniform vec3 uEye,uTone;uniform float uGloss,uTile,uBump,uMetal,uLift;
varying vec3 vAt,vUp,vLight,vCol,vWarm;varying vec2 vUv2;
uniform sampler2D uMap;
${V}
float caShadow(){
  #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
  vec4 q=vDirectionalShadowCoord[0];vec3 s=q.xyz/q.w;
  if(any(lessThan(s.xy,vec2(.01)))||any(greaterThan(s.xy,vec2(.99))))return 1.;
  DirectionalLightShadow L=directionalLightShadows[0];
  return getShadow(directionalShadowMap[0],L.shadowMapSize,L.shadowIntensity,L.shadowBias,L.shadowRadius,q);
  #else
  return 1.;
  #endif
}
void main(){
  vec3 n=normalize(vUp),V=normalize(uEye-vAt);float dist=distance(uEye,vAt);if(!gl_FrontFacing)n=-n;
  vec3 col=vCol;float high=.5;
  #ifdef TILE
  vec2 q=vUv2/uTile;vec4 t=texture2D(uMap,q);high=t.a;col*=pow(t.rgb*2.,vec3(2.2));
  {
    // The height of the surface bends the normal: steps along the screen, turned into the plane.
    vec3 px=dFdx(vAt),py=dFdy(vAt);vec2 dh=vec2(dFdx(high),dFdy(high));vec3 r1=cross(py,n),r2=cross(n,px);float det=dot(px,r1);
    vec3 g=sign(det)*(dh.x*r1+dh.y*r2)*uBump*(1.-smoothstep(9.,26.,dist));
    n=normalize(abs(det)*n-g);
  }
  #endif
  #ifdef MAP
  col=texture2D(uMap,vUv2).rgb;
  #endif
  col*=uTone;
  // A little more depth between the lit and the unlit parts than the plain sum has.
  vec3 L=vLight*mix(.62,1.12,smoothstep(.0,.42,dot(vLight,vec3(.3,.6,.1))))+vWarm;
  L+=uLift*(uLamp*.022+uSky*.008);
  // Most light comes from above and from the middle of the room: the relief of brick and carving shows by it.
  vec3 to=normalize(vec3((clamp(vAt.x,-14.,22.)-vAt.x)*.5+1.2,9.5-vAt.y*.55,-vAt.z*.8));vec3 flat_=normalize(vUp);if(!gl_FrontFacing)flat_=-flat_;
  L*=clamp(1.+1.15*(dot(n,to)-dot(flat_,to)),.25,1.9);
  vec3 out_=col*L*(1.-uMetal*.75);
  float nl=dot(n,uSun);vec3 sun=vec3(0.);
  if(nl>0.&&uBeam.g>.001){
    vec3 tint=caRay(vAt+flat_*.02,uSun,.012);
    if(tint.r+tint.g+tint.b>.002){sun=tint*uBeam*caShadow();out_+=col*sun*nl*(1.-uMetal);}
  }
  float fr=pow(1.-max(dot(n,V),0.),5.);vec3 R=reflect(-V,n);
  #ifdef SHINE
  {
    // The long gleam of the windows on worn stone; pews stand in its way beside the aisle.
    vec3 r=reflect(-V,normalize(mix(flat_,n,.35)));float open_=1.-smoothstep(1.02,1.3,abs(vAt.z))*(vAt.x<7.4?1.:0.)*.9;
    vec3 pane=caRay(vAt,r,.085+(high-.5)*.1)*uPaneGain;float k=(.035+.62*fr)*uGloss;
    // chandeliers
    vec3 lamps=vec3(0.);
    for(int i=0;i<5;i++)for(int s=-1;s<2;s+=2){vec3 c=vec3(${r(S+y)}+${r(y)}*float(i),4.5,float(s)*3.02)-vAt;float l=length(c);float a=1.-dot(c/l,r);lamps+=exp(-a*l*l*.9/(.12+.02*l))*vec3(1.,.62,.3);}
    out_=mix(out_,out_*.8,min(1.,k))+(pane+lamps*uLamp*.05)*k*open_;
  }
  #else
  if(uGloss>0.){
    vec3 wide=L*mix(vec3(1.),col/max(max(col.r,col.g),max(col.b,.001)),uMetal);
    float look_=.35+.65*smoothstep(-.35,.8,R.y);
    out_+=wide*look_*(uMetal*.85*mix(.45,1.,high)+(.04+.5*fr)*uGloss*(1.-uMetal));
    if(uBeam.g>.001){vec3 H=normalize(uSun+V);out_+=sun*pow(max(dot(n,H),0.),40.)*uGloss*.5;}
    vec3 pane=caRay(vAt,R,.14);out_+=pane*uPaneGain*(uMetal*.55+(.03+.4*fr)*uGloss*.6)*mix(vec3(1.),col*1.6,uMetal);
  }
  #endif
  gl_FragColor=vec4(out_,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,k={value:new f},U={value:new b(1,1,1)};function G(i,t){const e=new A({name:"cathedral "+i,vertexShader:ue,fragmentShader:me.replace("uniform vec3 uSun","uniform vec3 uPaneGain;uniform vec3 uSun"),lights:!0,vertexColors:!!t.tones,side:t.both?$:Y,defines:{...t.tile?{TILE:1}:{},...t.map?{MAP:1}:{},...t.shine?{SHINE:1}:{},...t.tones?{TONES:1}:{}},uniforms:J.clone(K.lights)});return Object.assign(e.uniforms,l,{uEye:k,uPaneGain:U,uMap:{value:t.tile??t.map??null},uTile:{value:t.metres??1},uTone:{value:new b(...t.tone??[1,1,1])},uGloss:{value:t.gloss??0},uMetal:{value:t.metal??0},uBump:{value:t.bump??0},uLift:{value:t.lift??0}}),e}function ve(){return new A({name:"cathedral panes",uniforms:{...l,uEye:k,uPaneGain:U},side:$,vertexShader:"uniform mat4 uBack;varying vec2 vUv2;varying vec3 vAt;varying vec3 vUp;void main(){vUv2=uv;vec4 w=modelMatrix*vec4(position,1.);vAt=(uBack*w).xyz;vUp=mat3(uBack)*(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uGlass;uniform vec3 uPaneGain,uSun,uBeam,uEye,uLamp;varying vec2 vUv2;varying vec3 vAt,vUp;
void main(){
  vec3 c=texture2D(uGlass,vUv2).rgb,V=normalize(uEye-vAt);
  // The sun behind the pane: the glass itself lights up round it.
  float through=max(0.,dot(-V,uSun)),on=step(0.,dot(-normalize(vUp),uSun));
  vec3 o=c*uPaneGain*(1.+on*uBeam.g*(.05+.5*pow(through,14.)));
  float l=dot(o,vec3(.3,.6,.1));o=max(vec3(0.),mix(vec3(l),o,1.22));o*=1./(1.+max(0.,l-.9)*.45);
  o+=c*uLamp*.0025+uLamp*vec3(.0008,.0007,.0006);
  gl_FragColor=vec4(o,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}async function T(i,t=!0){const e=await createImageBitmap(new Blob([await oe("cathedral/"+i+".webp")],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new ne(e);return o.colorSpace=t?ie:se,o.wrapS=o.wrapT=t?re:le,o.flipY=!1,o.anisotropy=8,o.needsUpdate=!0,o.name=i,o.onUpdate=()=>{o.onUpdate=null,e.close()},o}const C={brick:{t:"brick",metres:1.76,bump:.011,gloss:.12,tones:!0},plaster:{t:"plaster",metres:2.4,bump:.006,tones:!0},stone:{t:"plaster",metres:1.3,bump:.008,gloss:.1,tones:!0},floor:{t:"slab",metres:1.8,bump:.0035,gloss:.75,shine:!0,tones:!0,tone:[1,.985,.96]},marble:{t:"plaster",metres:1.7,bump:.002,gloss:.5,tones:!0},wood:{t:"wood",metres:1.1,tone:[1.25,1.72,1.7],lift:1,bump:.004,gloss:.55,tones:!0},metal:{gloss:.6,metal:.8,tones:!0},gold:{gloss:.8,metal:1,tones:!0},pipe:{gloss:.9,metal:.9,tones:!0},cloth:{t:"plaster",metres:.35,bump:.003,tones:!0},carpet:{t:"plaster",metres:.3,bump:.006,tones:!0},wax:{gloss:.3,tones:!0},crystal:{gloss:1.6,metal:.35,tones:!0},ruby:{gloss:.9,tones:!0},water:{gloss:1.4,tones:!0}};class j{constructor(t){x(this,"root",new X);x(this,"made",[]);x(this,"flames");x(this,"glow");x(this,"rays");x(this,"dust");x(this,"back",new I);x(this,"scale",{sky:1,lamp:1,morning:1,noon:1});const{root:e}=this;e.name="cathedral nave",e.position.set(R.x,t,R.z),e.rotation.y=-60*Math.PI/180,e.updateMatrixWorld(!0),this.back.copy(e.matrixWorld).invert(),this.rays=pe(),this.dust=de(),e.add(this.rays,this.dust),this.made.push(this.rays.geometry,this.rays.material,this.dust.geometry,this.dust.material)}static async load(t){const e=new j(t),o=["brick","plaster","slab","wood"],[s,c,M,...g]=await Promise.all([Z("cathedral/nave.glb"),T("glass"),T("paint"),...o.map(a=>T(a,!1)),...["christ","mary","angel","saint","priest"].map(a=>T(a))]),m=new Map(o.map((a,n)=>[a,g[n]])),u=new Map(["christ","mary","angel","saint","priest"].map((a,n)=>[a,g[o.length+n]]));l.uGlass.value=c,e.made.push(c,M,...g);const p=s.userData;e.scale=p.scale;const _=new Map,h=(a,n)=>{let v=_.get(a);return v||(_.set(a,v=n()),e.made.push(v)),v},z=[];s.traverse(a=>{a instanceof F&&z.push(a)});for(const a of z){const n=a.userData;if(n.name&&n.h)a.material=h(n.name+(n.tone??""),()=>G(n.name,{map:u.get(n.name),gloss:n.tone==="bronze"?.7:.34,metal:n.tone==="bronze"?.5:0}));else if(a.name==="glass")a.material=h("glass",ve);else if(a.name==="paint")a.material=h("paint",()=>G("paint",{map:M,gloss:.22}));else{const{t:v,...w}=C[a.name]??C.stone;a.material=h(a.name,()=>G(a.name,{...w,tile:v?m.get(v):void 0}))}if(n.h){const v=new f(...n.n).normalize(),w=new f(0,1,0).cross(v).normalize();a.matrix.makeBasis(w,new f(0,1,0),v).scale(new f(n.k,n.k,n.k)).setPosition(new f(...n.o).add(new f(0,-n.y0*n.k,0))),a.matrixAutoUpdate=!1}a.receiveShadow=!0,a.castShadow=!/glass|paint|floor|metal|crystal|wax|cloth|carpet|ruby|water|gold/.test(a.name),e.made.push(a.geometry),e.root.add(a)}return e.flames=D(p.flames,!0),e.glow=D([...p.bulbs.map(a=>[...a,.62]),[...p.red,1.5]],!1),e.root.add(e.flames,e.glow),e.made.push(e.flames.geometry,e.flames.material,e.glow.geometry,e.glow.material),e.root.updateMatrixWorld(!0),e}light(t,e){const{scale:o}=this,s=l.uSun.value.copy(e.sun).transformDirection(this.back),c=1-e.night,M=Math.max(0,Math.min(1,(e.sun.y+.02)/.5)),g=1-e.rain*.8;l.uBack.value.copy(this.back),l.uTime.value=e.time,l.uNight.value=e.night,k.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(this.back);const m=c*(.35+.65*M)*(1-e.rain*.3);l.uSky.value.setRGB(1.02,1,.99).multiplyScalar(o.sky*11.5*m),U.value.setRGB(1.02,1,.98).multiplyScalar(.004+1.35*m),l.uBeam.value.copy(e.beam).multiplyScalar(c*g*1.7);const u=Math.max(0,Math.min(1,(e.sun.y-.06)/.2)),p=(_,h,z)=>Math.max(0,(s.x*_+s.z*h)/Math.max(.2,Math.hypot(s.x,s.z)))**z*u*g*c;l.uMorning.value.copy(e.beam).multiplyScalar(o.morning*p(.93,-.37,3)*.8),l.uNoon.value.copy(e.beam).multiplyScalar(o.noon*p(-.15,.99,2)*.8),l.uLamp.value.setRGB(1.05,.98,.88).multiplyScalar(o.lamp*e.lamps*2.3),this.rays.visible=this.dust.visible=l.uBeam.value.g>.05}dispose(){this.root.removeFromParent();for(const t of this.made)t.dispose();this.made.length=0,l.uGlass.value=null}}function D(i,t){const e=new N;e.setAttribute("position",new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("spot",new B(new Float32Array(i.flatMap(c=>[c[0],c[1],c[2],c[3]??1])),4)),e.instanceCount=i.length,e.boundingSphere=new q(new f(5,6,0),40);const o=new A({name:"cathedral flames",transparent:!0,depthWrite:!1,blending:E,uniforms:{uTime:l.uTime,uLamp:l.uLamp},defines:t?{FIRE:1}:{},vertexShader:`attribute vec4 spot;uniform float uTime;varying vec2 q;varying float k,n;
void main(){q=position.xy;n=fract(sin(dot(spot.xyz,vec3(12.9,78.2,37.7)))*43758.5);k=spot.w;vec4 v=modelViewMatrix*vec4(spot.xyz,1.);
#ifdef FIRE
 float f=sin(uTime*(7.+n*5.)+n*40.)*.5+sin(uTime*(13.+n*7.)+n*9.)*.3;vec2 s=vec2(.085,.085);v.y+=.016;v.xy+=q*s*(.9+.2*k)+vec2(f*.0022*(q.y+1.),0.);k*=.92+.1*f;
#else
 vec2 s=vec2(.085);v.xy+=q*s;
#endif
 v.z+=.03;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 uLamp;varying vec2 q;varying float k,n;
void main(){float r=length(q);
#ifdef FIRE
 vec2 p=q*vec2(1.,.62);p.y+=.12;p.x*=1.+max(0.,q.y+.2)*2.2;float core=smoothstep(.17,.03,length(p*vec2(1.6,.72))),halo=pow(max(0.,1.-r),3.);
 vec3 c=mix(vec3(1.,.42,.08),vec3(1.,.86,.52),smoothstep(-.25,.2,q.y))*core*3.2+vec3(1.,.45,.13)*halo*.2;
#else
 float core=smoothstep(.2,.08,length(q*vec2(1.,.62))),halo=pow(max(0.,1.-r),3.);vec3 tint=k>1.2?vec3(1.,.06,.03):vec3(1.,.72,.42);
 vec3 c=tint*(core*3.4+halo*.32)*min(1.,.12+uLamp.g*k*.02+(k>1.2?.8:0.));
#endif
 gl_FragColor=vec4(c*min(k,1.3),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}),s=new F(e,o);return s.renderOrder=4,s}function pe(){const i=[],t=[],e=[],o=(m,u,p,_,h,z,a,n)=>{const v=Math.max(1,Math.round(h/1.4));for(let w=0;w<v;w++)i.push(m,u+h*(w+.5)/v,p,h/v),t.push(z*_/2,a*_/2),e.push((n[0]+n[2]/2)/2048,(n[1]+n[3]*(1-(w+.5)/v))/2048)};for(const m of[1,-1])for(let u=0;u<6;u++){const p=S+y*(u+.5);o(p,13,m*4.2,1.6,2.9,1,0,[1312,1040,300,510]),u<5&&o(p,2.8,m*9.2,2,4.4,1,0,[1016,1040,280,584])}for(const m of[1,-1])for(const u of[-1.5,-.5,.5,1.5])o(14+u*.96,5.1,m*13.8,.86,6,1,0,[m>0?1016+(1.5-u)*127:1532+(u+1.5)*127,8,127,1016]);[[0,-1],[Math.SQRT1_2,-Math.SQRT1_2],[1,0],[Math.SQRT1_2,Math.SQRT1_2],[0,1]].forEach(([m,u],p)=>o(25.6+m*4.7,6.8,u*4.7,.95,7.6,-u,m,[8+p*200,8,184,1440]));const s=new N,c=i.length/4;s.setAttribute("position",new W([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("spot",new B(new Float32Array(i),4)),s.setAttribute("wide",new B(new Float32Array(t),2)),s.setAttribute("cell",new B(new Float32Array(e),2)),s.instanceCount=c,s.boundingSphere=new q(new f(5,6,0),40);const M=new A({name:"cathedral haze",transparent:!0,depthWrite:!1,side:$,blending:E,uniforms:{...l,uEye:k},vertexShader:`attribute vec4 spot;attribute vec2 wide,cell;uniform vec3 uSun,uEye,uBeam;uniform sampler2D uGlass;varying vec2 q;varying vec3 tint;varying vec3 at;
void main(){
  vec3 d=-uSun,o=spot.xyz,e=vec3(wide.x,0.,wide.y);vec3 n=normalize(vec3(-wide.y,0.,wide.x));float in_=dot(n,uSun)*(dot(n,vec3(6.,0.,0.)-vec3(o.x,0.,o.z))>0.?-1.:1.);
  // Only panes the sun shines through; the length ends on the floor.
  float lit=smoothstep(.04,.2,in_)*step(.03,uSun.y),l=min(26.,max(0.,o.y-.05)/max(uSun.y,.04));
  vec3 mid=o+d*l*position.y,v=normalize(uEye-mid);vec3 s=cross(d,v);float sl=length(s);s/=max(sl,1e-3);
  // How wide the shaft looks from here: pane and height, both laid across the ray.
  float half_=abs(dot(e,s))+abs(s.y)*spot.w*.5;
  at=mid+s*half_*position.x*1.25;q=vec2(position.x,position.y);tint=textureLod(uGlass,cell,5.).rgb*uBeam*lit*(1.-smoothstep(.75,1.,abs(dot(d,v))));
  gl_Position=lit>0.?projectionMatrix*modelViewMatrix*vec4(at,1.):vec4(2.,2.,2.,1.);}`,fragmentShader:`uniform vec3 uEye;uniform float uTime;varying vec2 q;varying vec3 tint,at;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){float a=1.-q.x*q.x;a*=a;float near=smoothstep(.6,3.5,distance(uEye,at));float smoke=.55+.9*n3(at*.55+vec3(uTime*.03,-uTime*.02,0.));
  gl_FragColor=vec4(tint*a*near*smoke*(1.-q.y*.55)*.05,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),g=new F(s,M);return g.renderOrder=5,g}function de(){const t=new Float32Array(2700);for(let c=0;c<900*3;c++)t[c]=Math.random();const e=new ee;e.setAttribute("position",new te(t,3)),e.boundingSphere=new q(new f(5,6,0),40);const o=new A({name:"cathedral dust",transparent:!0,depthWrite:!1,blending:E,uniforms:{...l,uEye:k},vertexShader:`uniform vec3 uSun,uEye,uBeam;uniform float uTime;varying vec3 tint;${V}
void main(){vec3 s=vec3(11.,7.,11.),d=position*s+vec3(uTime*.05*sin(position.y*40.),-uTime*.035+.25*sin(uTime*.23+position.x*50.),uTime*.04*cos(position.x*33.));vec3 o=uEye-s*.5,p=o+mod(d-o,s);
  tint=caRay(p,uSun,.02)*uBeam;vec4 v=modelViewMatrix*vec4(p,1.);float e=-v.z;tint*=smoothstep(.3,1.2,e)*(1.-smoothstep(4.,5.5,e));
  gl_Position=tint.r+tint.g+tint.b>.004?projectionMatrix*v:vec4(2.,2.,2.,1.);gl_PointSize=clamp(9./e,1.,5.);}`,fragmentShader:`varying vec3 tint;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint*pow(max(0.,1.-r),2.)*.5,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),s=new ae(e,o);return s.renderOrder=6,s}export{j as Nave};
