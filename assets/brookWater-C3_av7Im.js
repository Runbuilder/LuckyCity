import{S as Q,a4 as O,V as Y,o as ee,bp as te,ak as oe,am as ae,k as se,bL as R,bM as ne,b5 as re,e as ie,b3 as le,I as $,aw as ce,bu as we,t as pe,bw as de,B as be,F as W,aJ as X,bN as fe,E as me,D as he,ag as ue}from"./index-DDC1znSp.js";import{a as Z,p as I}from"./ripples-qQ0pvDfe.js";const J=`
float bwHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bwNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bwHash(i),bwHash(i+vec2(1,0)),f.x),mix(bwHash(i+vec2(0,1)),bwHash(i+vec2(1,1)),f.x),f.y);}
// The same ripples for the skin of the water and for what lies below it. p: metres along and across.
vec2 bwSlope(vec2 p,float foam,float t,float dist){
  float fast=1.+1.5*foam,e=.07,k1=1.-smoothstep(18.,70.,dist),k2=1.-smoothstep(5.,24.,dist);
  vec2 q0=vec2(p.x*.8-t*.5*fast,p.y*1.4+t*.07),q1=vec2(p.x*2.1-t*1.3*fast,p.y*4.6),q2=vec2(p.x*7.1-t*3.4*fast,p.y*8.7+t*.4);
  float a=bwNoise(q0),b=bwNoise(q1+a);
  vec2 s=vec2(bwNoise(q0+vec2(e,0.))-a,bwNoise(q0+vec2(0.,e))-a)*.55
   +vec2(bwNoise(q1+a+vec2(e,0.))-b,bwNoise(q1+a+vec2(0.,e))-b)*.8*k1;
  // The finest ripples cost as much as the rest together and are seen near by only.
  if(k2>0.){float c=bwNoise(q2+b*1.5);s+=vec2(bwNoise(q2+b*1.5+vec2(e,0.))-c,bwNoise(q2+b*1.5+vec2(0.,e))-c)*.62*k2;}
  return s*(.8+1.6*foam);
}`;let E;const V={value:null};function ve(){E||typeof document>"u"||(E=new we,pe("common/brook-bed.webp",!1,{flip:!0}).then(o=>{o.wrapS=o.wrapT=de,o.anisotropy=8,o.needsUpdate=!0,V.value=o},o=>{E=void 0,console.warn("물밑 그림",o)}))}{const o=new he(new Uint8Array([104,94,78,255]),1,1);o.colorSpace=ue,o.needsUpdate=!0,V.value=o}function Me(o){ve();const v=new se({roughness:.9,metalness:0});return v.name="stream bed",v.customProgramCacheKey=()=>"LC.brook.bed.3",v.onBeforeCompile=b=>{if(Object.assign(b.uniforms,{bwMap:V,bwTime:o.seconds,bwDark:o.lamps,bwRain:o.rain,bwWet:o.wet,bwSun:{value:o.dir},pondWave:I.wave,pondArea:I.area}),b.vertexShader=`attribute vec4 lie;attribute float surface;varying vec4 bwLie;varying float bwTop;varying vec3 bwPos;varying vec3 bwUp;varying float bwTone;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 bwLie=lie;bwTop=surface;
 #ifdef USE_INSTANCING
  bwPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;bwUp=normalize(mat3(instanceMatrix)*normal);bwTone=lie.w;
 #else
  bwPos=(modelMatrix*vec4(position,1.)).xyz;bwUp=normal;bwTone=0.;
 #endif`),b.fragmentShader=`varying vec4 bwLie;varying float bwTop;varying vec3 bwPos;varying vec3 bwUp;varying float bwTone;
uniform sampler2D bwMap;uniform float bwTime,bwDark,bwRain,bwWet;uniform vec3 bwSun;
${J}
${Z}
float bwRough;vec3 bwGlow;float bwBump;
// Large flat stones laid like crazy paving. x: metres to the joint, yz: number of the stone.
vec3 bwSlab(vec2 p){
  vec2 i=floor(p),f=fract(p),g,r;float best=9.;vec2 id;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(x,y),h=vec2(bwHash(i+c),bwHash(i+c+71.3)),d=c+.5+(h-.5)*.82-f;float l=dot(d,d);if(l<best){best=l;r=d;g=c;id=i+c;}}
  float e=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=g+vec2(x,y),h=vec2(bwHash(i+c),bwHash(i+c+71.3)),d=c+.5+(h-.5)*.82-f;if(dot(d-r,d-r)>.0001)e=min(e,dot(.5*(r+d),normalize(d-r)));}
  return vec3(e,id);
}
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 {
  vec3 eye=cameraPosition-bwPos;float dist=length(eye),under=max(0.,bwTop-bwPos.y),stone=step(.001,bwTone);
  // Where the line of sight comes through the surface the ripple there bends it.
  vec2 through=eye.xz/max(eye.y,.25)*under;
  vec2 along=vec2(bwLie.x,stone>.5?bwPos.x*.3+bwPos.z:bwLie.w)+vec2(0.);
  vec3 ring=pondAt(bwPos.xz+through);
  // Only the broad ripples move the picture of the stones; the fine ones would tear it.
  vec2 slope=bwSlope(along,bwLie.z,bwTime,dist+24.)*.62+ring.xy;
  vec2 bend=slope*under*.5;
  vec3 n=normalize(bwUp);vec2 at=bwPos.xz+bend;float steep=smoothstep(.8,.6,n.y);
  if(stone>.5){vec3 a=abs(n);at=(a.y>.55?bwPos.xz:a.x>a.z?bwPos.zy:bwPos.xy)*.55+bwTone*7.+bend;}
  vec3 near=texture2D(bwMap,at/2.05).rgb,wide=texture2D(bwMap,mat2(.79,.61,-.61,.79)*at/5.3+.37).rgb;
  if(stone<.5&&steep>0.)near=mix(near,texture2D(bwMap,vec2(bwLie.x,bwPos.y*1.15+bwLie.y*.4)/1.3).rgb,steep);
  float w=smoothstep(.35,.65,bwNoise(bwPos.xz*.55))*(1.-steep);
  vec3 c=stone>.5?texture2D(bwMap,at*1.35).rgb*.42+vec3(.082,.078,.07)+near*.25:mix(near,texture2D(bwMap,mat2(.6,-.8,.8,.6)*at/1.7+.19).rgb,w*.85);
  c*=.62+.38*wide/vec3(.142,.108,.077);
  float grey=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(grey)*vec3(1.04,1.,.93),.42)*1.75;
  if(stone>.5)c*=.62+.62*fract(bwTone*5.3);
  // The colour of the water is that of the bed: olive, yellow-olive, here and there amber.
  float hue=bwNoise(bwPos.xz*.7+31.);
  vec3 olive=mix(mix(vec3(.118,.112,.036),vec3(.19,.16,.06),hue),vec3(.15,.083,.024),smoothstep(.72,.9,bwNoise(bwPos.xz*1.3+9.)));
  if(stone<.5&&bwLie.x<388.&&bwLie.x>0.){
    vec3 s=bwSlab((at+.1*vec2(bwNoise(at*2.1),bwNoise(at*2.1+7.)))*1.18);float joint=1.-smoothstep(.035,.085,s.x),one=bwHash(s.yz+3.7);
    vec3 slab=mix(vec3(.17,.155,.115),olive,.45+.4*one)*(.55+.75*fract(one*7.3))*(.5+3.2*grey);
    slab*=mix(.62,1.,smoothstep(.04,.2,s.x));
    c=mix(slab,vec3(.33,.27,.14)*(.5+3.4*grey),joint*.8);
    c=mix(c,vec3(.024,.026,.012),smoothstep(.05,.0,abs(s.x-.085))*.35);
    grey=grey*.5+.12*(1.-joint);
  }else c=mix(c,olive*(.35+4.6*grey),smoothstep(.02,.12,under)*(stone>.5?.4:.5));
  bwBump=grey;
  // Thin green and brown growth on whatever is always under water, silt in the slack at the edges.
  float film=bwNoise(bwPos.xz*2.3+4.)*.6+bwNoise(bwPos.xz*7.)*.4,deep=smoothstep(.0,.1,under);
  c=mix(c,vec3(.075,.088,.036)*(.6+1.5*grey*4.),deep*smoothstep(.42,.8,film)*.5*(1.-bwLie.z*.7));
  c=mix(c,vec3(.105,.092,.062),deep*(1.-smoothstep(.3,1.6,bwLie.y))*.35*(1.-stone));
  // Above the water: wet as far as the ripples lick, dry and pale above. A line of old water marks between.
  float lick=bwTop+.05+.035*bwNoise(bwPos.xz*3.+bwTime*.35)+.03*bwLie.z,wet=max(1.-smoothstep(lick-.015,lick+.035,bwPos.y),bwWet*.85);
  c*=mix(1.18,.5,wet*(1.-deep*.35));c=mix(c,c*vec3(.7,.72,.6),smoothstep(.17,.06,bwPos.y-bwTop)*(1.-wet)*.6);
  bwRough=mix(.93,mix(.24,.72,deep),wet);
  // Light of the sun, gathered by the ripples into a moving net.
  vec2 g=bwPos.xz+through*.4+slope*.35;
  float net=pow(1.-abs(bwNoise(g*2.6+vec2(bwTime*.42,-bwTime*.23))+bwNoise(g*4.1-vec2(bwTime*.36,bwTime*.27))-1.),7.);
  float sunny=smoothstep(.03,.4,bwSun.y)*(1.-bwRain*.8)*(1.-bwDark);
  c*=1.+deep*(net*1.5-.22+clamp(-(ring.x+ring.y)*2.4,-.5,1.1))*sunny*(1.-smoothstep(16.,50.,dist));
  diffuseColor.rgb=c;
  // Lamps under the edge stones shine into the shallow water.
  float lamp=.5+.5*cos(bwLie.x*6.2831/14.);
  bwGlow=c*vec3(.62,.4,.2)*bwDark*exp(-max(bwLie.y,0.)*1.7)*(.1+1.05*lamp*lamp*lamp)*(1.+deep*net*.8);
 }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=bwRough;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {
  vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition),r1=cross(vy,normal),r2=cross(normal,vx);float det=dot(vx,r1),k=1.-smoothstep(3.,14.,length(vViewPosition));
  vec3 g=sign(det)*(dFdx(bwBump)*r1+dFdy(bwBump)*r2)*.03*k;normal=normalize(abs(det)*normal-g);
 }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=bwGlow;`),!b.vertexShader.includes("bwLie=lie")||!b.fragmentShader.includes("roughnessFactor=bwRough")||!b.fragmentShader.includes("+=bwGlow"))throw Error("brook bed")},v}function Se(o){return new Q({name:"clear water",transparent:!0,depthWrite:!1,blending:ae,blendSrc:oe,blendDst:te,uniforms:{time:o.seconds,dark:o.night,rain:o.rain,sky:{value:o.probe.texture},mist:{value:new ee},sun:{value:new Y},glow:{value:new O},air:{value:new O},pondWave:I.wave,pondArea:I.area},vertexShader:`attribute vec4 lie;attribute float deep;varying vec3 world;varying vec4 at;varying float low;
void main(){world=(modelMatrix*vec4(position,1.)).xyz;at=lie;low=deep;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`uniform samplerCube sky;uniform float time,dark,rain;uniform vec4 mist;uniform vec3 sun,glow,air;varying vec3 world;varying vec4 at;varying float low;
${J}
${Z}
void main(){
  if(low<-.02)discard;
  vec3 v=cameraPosition-world;float dist=length(v);v/=dist;
  vec2 p=vec2(at.x,at.w);float t=time;
  vec3 ring=pondAt(world.xz);
  vec2 s=bwSlope(p,at.z,t,dist)*.75*(1.+rain*.6)*smoothstep(-.02,.12,low);
  s+=ring.xy*.95;
  vec3 n=normalize(vec3(-s.x,1.,-s.y));
  float f0=.024,fres=f0+(1.-f0)*pow(1.-clamp(dot(n,v),0.,1.),4.6);
  float day=mix(.42,1.,air.r),lamp=.5+.5*cos(p.x*6.2831/14.);
  // Mirror picture: the walls low down, open sky above; the ripples break the line between them.
  vec3 ray=reflect(-v,n);
  vec3 seen=textureLod(sky,vec3(-ray.x,abs(ray.y),ray.z),1.5).rgb;
  // Between the walls of the channel the open sky is only a grey sheen.
  seen=mix(seen,vec3(dot(seen,vec3(.3,.59,.11)))*vec3(1.,1.,.97),.62*(1.-dark));
  vec3 wall=mix(vec3(.24,.235,.2)*mix(1.,.65,rain)*day,vec3(.07,.05,.034)*(.4+1.1*lamp*lamp),dark);
  float stroke=bwNoise(vec2(p.x*.55-t*.25,p.y*2.3)+s*3.);
  seen=mix(wall,seen,smoothstep(.1,.42,ray.y+s.x*.6+(stroke-.5)*.2));
  // Water takes a little of what lies in it: more where it is deep and where one looks along it.
  float path=max(low,0.)/sqrt(1.-(1.-v.y*v.y)*.565),body=1.-exp(-path*(.8+.6*rain)-max(0.,dist-25.)*.012);
  vec3 tint=mix(vec3(.064,.068,.03)*mix(1.,.7,rain)*day,vec3(.0035,.0052,.0074)+vec3(.02,.012,.005)*lamp*lamp*exp(-max(at.y,0.)*.9),dark);
  float a=1.-(1.-fres)*(1.-body);
  vec3 col=seen*fres*mix(1.,.82+.3*stroke,.7)+tint*body*(1.-fres);
  // At night the rings show by the lamps they catch.
  col+=clamp(ring.x*.8+ring.y,0.,.7)*vec3(.05,.042,.034)*dark;
  // Sun on the ripples, and the lamps of the banks as broken streaks.
  // Everything below that would come out as nothing here is not calculated at all.
  float glint=max(dot(n,normalize(v+sun)),0.);
  if(rain<1.)col+=glow*((glint>.99?pow(glint,1500.)*3.2*smoothstep(.6,.95,bwNoise(vec2(p.x*5.-t*1.6,p.y*3.4)+s*7.)):0.)+pow(glint,90.)*.05)*(1.-rain);
  if(dark>.001){float streak=smoothstep(.66,.98,bwNoise(vec2(p.x*7.-t*2.1,p.y*2.6)+s*5.)*.7+.35*bwNoise(vec2(p.x*17.-t*3.6,p.y*6.)));
  col+=vec3(1.,.68,.36)*dark*streak*(.02+.6*pow(lamp,6.))*(.06+.7*fres)*smoothstep(.05,.3,low);}
  // Foam: at the sills and between the stepping stones, a thin line where the water licks the edge, around legs.
  vec2 q=vec2(p.x*3.1-t*(1.2+1.9*at.z),p.y*5.2);
  float b=bwNoise(q),c=bwNoise(q*2.7+b*1.7),f=0.;
  if(at.z>.02){
  float curl=b*.45+c*.35+bwNoise(q*6.3-vec2(t*1.3,0.))*.28;
  float far=smoothstep(6.,45.,dist)*.17;
  f=smoothstep(.66-.36*at.z-far,.98-.3*at.z+far,curl+.12*at.z)*smoothstep(.02,.3,at.z);
  // It runs off in strips with clear water between them; only a rapid itself is white all over.
  f*=mix(smoothstep(.3,.62,bwNoise(vec2(p.x*.7-t*.9,p.y*2.1))),1.,smoothstep(.75,1.,at.z)*.75);}
  f+=(1.-smoothstep(.0,.055,low))*smoothstep(.48,.7,c)*.26;
  // Around legs: bubbles in clusters that tear apart, never a cloud.
  if(ring.z>.04){float fizz=bwNoise(world.xz*27.-vec2(t*1.1,0.))*.42+bwNoise(world.xz*71.+3.)*.36+bwNoise(world.xz*143.)*.22;
  f+=smoothstep(.86-.62*ring.z,1.02-.42*ring.z,fizz)*smoothstep(.04,.3,ring.z)*.8;}
  f+=smoothstep(.8,.94,c)*smoothstep(.55,.8,b)*.18*(1.-smoothstep(12.,40.,dist));
  f=clamp(f,0.,.9)*(1.-smoothstep(60.,160.,dist)*.5);
  vec3 white=vec3(.72,.76,.75)*mix(day,.1,dark)*mix(1.,.7,rain)+vec3(.075,.056,.036)*dark*(.3+lamp);
  col=mix(col,white,f);a=mix(a,1.,f);
  float edge=smoothstep(-.02,.012,low);col*=edge;a*=edge;
  gl_FragColor=vec4(mix(col,mist.rgb*a,1.-exp(-mist.a*mist.a*dist*dist)),a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}function*Ne(o,v,b){const h=o.list,e={pos:[],lie:[],extra:[],index:[]},a={pos:[],lie:[],extra:[],index:[]},p=[],n=h.slice(v,b+1).every(s=>s.paved);for(let s=v;s<b;s++){const r=Math.max(1,Math.round((h[s+1].run-h[s].run)/(n?1.05:.62)));for(let t=0;t<r;t++)p.push({i:s,t:t/r})}p.push({i:b-1,t:1});const f=n?[-.16,0,.1,.4,1.2]:[-.16,0,.05,.1,.17,.24,.34,.52,.78,1.2],x=n?7:12;let l=0;for(const{i:s,t:r}of p){const t=h[s],i=h[s+1],g=(d,u)=>d+(u-d)*r,P=g(t.n[0],i.n[0]),L=g(t.n[1],i.n[1]),F=g(t.s[0],i.s[0])-P,B=g(t.s[1],i.s[1])-L,_=Math.hypot(F,B),m=g(t.run,i.run),y=t.paved&&i.paved,M=g(t.w0,i.w0)+(y?g(t.s0,i.s0)*R(m,0):0),A=g(t.w1,i.w1)+(y?g(t.s1,i.s1)*R(m,1):0),z=A-M,q=g(t.walk,i.walk),S=g(t.drop,i.drop),N=[...f.map(d=>M+d),...Array.from({length:x},(d,u)=>M+1.2+(z-2.4)*(u+1)/(x+1)),...f.map(d=>A-d).reverse()],G=d=>[P+F*d/_,L+B*d/_];N.forEach((d,u)=>{const k=Math.min(d-M,A-d),U=.02*Math.sin(m*7.3+u*2.1)+.014*Math.sin(m*17.1+u*5.7),H=y?0:k<.1?.05*Math.sin(m*2.3+u)+.04*Math.sin(m*5.9+u*3):0,[T,K]=G(d+(u<N.length/2?H:-H)*(k<0?0:1)),j=y&&k<=.05?q-S-.14:k<0?q+.028:o.under(m,d,M,A,S,y,!0)+q+U;if(e.pos.push(T,j,K),e.lie.push(m,k,o.foam(m,d),d),e.extra.push(q-S),l&&u){const D=l*N.length+u;e.index.push(D-N.length-1,D,D-1,D-N.length-1,D-N.length,D)}});const C=[y?0:.1,.2,.34,.7,1.3,...Array.from({length:7},(d,u)=>1.3+(z-2.6)*(u+1)/8),z-1.3,z-.7,z-.34,z-.2,z-(y?0:.1)];C.forEach((d,u)=>{const k=M+d,[U,H]=G(k);if(a.pos.push(U,q-S,H),a.lie.push(m,Math.min(d,z-d),o.foam(m,k),k),a.extra.push(y&&Math.min(d,z-d)<.05?.12:-S-o.under(m,k,M,A,S,y,!0)),l&&u){const T=l*C.length+u;a.index.push(T-C.length-1,T,T-1,T-C.length-1,T-C.length,T)}}),++l%24===0&&(yield)}const w=(s,r)=>{const t=new be;return t.setAttribute("position",new W(s.pos,3)),t.setAttribute("lie",new W(s.lie,4)),t.setAttribute(r,new W(s.extra,1)),t.setIndex(s.index),t},c=w(e,"surface");return c.computeVertexNormals(),yield,{bed:c,water:w(a,"deep"),rocks:yield*xe(o,v,b)}}function*xe(o,v,b){const h=[],e=o.list,a=me(v*13+7),p=(n,f,x,l,w,c,s=1)=>{const r=e[n],t=e[n+1],i=(N,G)=>N+(G-N)*f,g=i(r.width,t.width),P=i(r.run,t.run),L=r.paved&&t.paved,F=i(r.drop,t.drop),B=i(r.w0,t.w0)+(L?i(r.s0,t.s0)*R(P,0):0),_=i(r.w1,t.w1)+(L?i(r.s1,t.s1)*R(P,1):0),m=x(B,_),y=i(r.walk,t.walk),M=i(r.n[0],t.n[0])+(i(r.s[0],t.s[0])-i(r.n[0],t.n[0]))*m/g,A=i(r.n[1],t.n[1])+(i(r.s[1],t.s[1])-i(r.n[1],t.n[1]))*m/g,z=Math.min(m-B,_-m),q=z<0?0:o.under(P,m,B,_,F,L,!0),S=l*(.42+a()*.3)*s;h.push({x:M,y:y+q+S*(1-w)-.01,z:A,sx:l*(.8+a()*.5),sy:S,sz:l*(.7+a()*.45),turn:a()*6.283,run:P,edge:z,foam:o.foam(P,m),level:y-F,tone:.02+a()*.96,big:c})};for(let n=v;n<b;n++){const f=e[n+1].run-e[n].run,x=(e[n].w1-e[n].w0+e[n+1].w1-e[n+1].w0)/2,l=e[n].paved&&e[n+1].paved;if(l){for(let w=Math.round(f*.32+a()*.6);w>0;w--)p(n,a(),(c,s)=>c+1+a()*(s-c-2),.17+a()*a()*.3,.3,!0,.85);for(let w=Math.round(f*x*.16);w>0;w--)p(n,a(),(c,s)=>c+.5+a()*(s-c-1),.03+a()*a()*.09,.45,!1);for(const w of o.stones){const c=(w+2.4-e[n].run)/f;if(c>=0&&c<1)for(let s=.4;s<x-.3;s+=.42+a()*.25)p(n,X(c+(a()-.5)*.6/f,0,1),r=>r+s,.24+a()*.14,.34,!0,.75)}}else for(const w of[0,1])for(let c=Math.round(f*1.9);c>0;c--){const s=-.06+a()*a()*.5,r=.13+a()*.24;p(n,a(),(t,i)=>w?i-s:t+s,r,.62,!0,.8)}for(let w=Math.round(f*x*.5);w>0;w--){const c=.05+a()*a()*.2;p(n,a(),(s,r)=>s+.4+a()*(r-s-.8),c,.55,c>.14)}for(const w of o.sills){const c=(w-e[n].run)/f;if(c>=0&&c<1)for(let s=.25;s<x-.2;s+=l?.36+a()*.5:.26+a()*.2){const r=c+(a()-.5)*.9/f;p(n,X(r,0,1),t=>t+s,.16+a()*.12,.5,!0,.72)}}if(!l)for(const w of o.stones)for(const c of[-1,1])for(let s=0;s<2;s++){const r=(w+c*(.72+s*.34)-e[n].run)/f;if(!(r<0||r>=1))for(let t=.25;t<x-.2;t+=.3+a()*.16)p(n,r,i=>i+t,.2+a()*.08,.86,!0,.6)}n%3===2&&(yield)}return h}let ge;function ye(){return ge??(ge=[2,1,0].map((o,v)=>{const b=new fe(1,o),h=b.attributes.position,e=new Y;for(let p=0;p<h.count;p++){e.fromBufferAttribute(h,p);const n=1+.13*Math.sin(e.x*2.9+1.3)*Math.cos(e.z*2.3+.4)+.09*Math.sin(e.y*4.1+e.x*2.2)+(v?0:.03*Math.sin(e.x*9.1+e.z*7.7));e.multiplyScalar(n),e.y=Math.max(-.7,e.y>.72?.72+(e.y-.72)*.35:e.y),h.setXYZ(p,e.x,e.y,e.z)}const a=b.attributes.normal;for(let p=0;p<h.count;p++)e.fromBufferAttribute(h,p),e.y*=1.35,e.normalize(),a.setXYZ(p,e.x,e.y,e.z);return b.deleteAttribute("uv"),b}))}function Pe(o,v,b){const h=ye()[v],e=new ne;e.setAttribute("position",h.attributes.position.clone()),e.setAttribute("normal",h.attributes.normal.clone());const a=new Float32Array(o.length*4),p=new Float32Array(o.length),n=new re,f=new ie(e,b,o.length),x=new le;return o.forEach((l,w)=>{a.set([l.run,l.edge,l.foam,l.tone],w*4),p[w]=l.level,n.position.set(l.x,l.y,l.z),n.rotation.set(0,l.turn,0),n.scale.set(l.sx,l.sy,l.sz),n.updateMatrix(),f.setMatrixAt(w,n.matrix),x.expandByPoint(n.position)}),e.setAttribute("lie",new $(a,4)),e.setAttribute("surface",new $(p,1)),f.boundingSphere=x.getBoundingSphere(new ce),f.boundingSphere.radius+=.6,e.boundingSphere=f.boundingSphere,e.boundingBox=x,f}export{Me as a,Se as b,Ne as c,Pe as s};
