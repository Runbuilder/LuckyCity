var F=Object.defineProperty;var T=(i,e,a)=>e in i?F(i,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):i[e]=a;var s=(i,e,a)=>T(i,typeof e!="symbol"?e+"":e,a);import{o as m,cF as W,cG as R,S as C,u as y,M as S,P as $,aJ as G,bO as L,L as b,be as z,bf as U,D as P,cH as B}from"./index-Bt_lw9o0.js";const p={wave:{value:null},area:{value:new m(0,0,1/9,0)}};{const i=new P(new Float32Array(4),1,1,z,B);i.needsUpdate=!0,p.wave.value=i}const V=`uniform sampler2D pondWave;uniform vec4 pondArea;
vec3 pondAt(vec2 w){
  if(pondArea.w<.01)return vec3(0.);
  vec2 q=(w-pondArea.xy)*pondArea.z+.5;vec2 f=abs(q-.5);
  if(max(f.x,f.y)>.499)return vec3(0.);
  float e=1./512.,k=pondArea.w*(1.-smoothstep(.4,.49,max(f.x,f.y)))/(2.*e/pondArea.z);
  vec2 s=vec2(texture2D(pondWave,q+vec2(e,0.)).r-texture2D(pondWave,q-vec2(e,0.)).r,texture2D(pondWave,q+vec2(0.,e)).r-texture2D(pondWave,q-vec2(0.,e)).r)*k;
  // No water stands steeper than this.
  return vec3(s/(1.+1.1*length(s)),texture2D(pondWave,q).b);
}`,v=512,o=9,h=16,r=1/60;class _{constructor(){s(this,"a");s(this,"b");s(this,"scene",new W);s(this,"cam",new R(-1,1,1,-1,0,1));s(this,"mat");s(this,"rest",0);s(this,"quiet",99);s(this,"shown",0);s(this,"at",{x:1e9,z:1e9});s(this,"steps",0);const e=()=>new L(v,v,{type:U,format:z,minFilter:b,magFilter:b,depthBuffer:!1,generateMipmaps:!1});this.a=e(),this.b=e(),this.mat=new C({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{src:{value:null},shift:{value:new y},flow:{value:new y},keep:{value:1},rain:{value:0},time:{value:0},count:{value:0},spot:{value:Array.from({length:h},()=>new m)},push:{value:Array.from({length:h},()=>new m)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D src;uniform vec2 shift,flow;uniform float keep,rain,time;uniform int count;uniform vec4 spot[${h}],push[${h}];
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
  const float e=1./${v}.;
  vec2 q=v+shift-flow;
  vec4 s=texture2D(src,q);
  float inside=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*keep;s*=inside;
  float avg=(texture2D(src,q+vec2(e,0.)).r+texture2D(src,q-vec2(e,0.)).r+texture2D(src,q+vec2(0.,e)).r+texture2D(src,q-vec2(0.,e)).r)*.25*inside;
  float h=s.r+(s.r-s.g)*.988+.86*(avg-s.r);h*=.9965;
  float foam=s.b*.986;
  for(int i=0;i<${h};i++){
    if(i>=count)break;
    vec2 d=(v-spot[i].xy)/spot[i].z;float l=dot(d,d);
    if(l>9.)continue;
    float g=exp(-l);
    h+=-spot[i].w*g+dot(d,push[i].xy)*g;
    foam=max(foam,min(1.,push[i].z*exp(-l*.55)*(.35+1.1*hash(floor(v*${v}.*.5)+floor(time*9.)))));
  }
  if(rain>.02){vec2 c=floor(v*34.),o=vec2(hash(c+floor(time*60.)),hash(c+7.+floor(time*60.)));if(hash(c*1.7+floor(time*60.)*.37)>1.-.012*rain){vec2 d=(v*34.-c-.2-.6*o)*3.4;h-=.0035*exp(-dot(d,d)*5.);}}
  h*=smoothstep(.5,.46,max(abs(v.x-.5),abs(v.y-.5)));
  gl_FragColor=vec4(clamp(h,-.12,.12),s.r,foam,1.);
}`});const a=new S(new $(2,2),this.mat);a.frustumCulled=!1,this.scene.add(a)}draw(e,a,d,x,f,w,D){if(f.length||w>.05?this.quiet=0:this.quiet+=a,this.shown=G(this.shown+(this.quiet<5?2.5:-.8)*a,0,1),p.area.value.w=this.shown,!this.shown){this.rest=0;return}this.rest=Math.min(this.rest+a,r*3.2);const c=o/v,t=this.mat.uniforms,l=Math.round(d.x/c)*c,u=Math.round(d.z/c)*c;if(this.rest<r)return;const M=e.getRenderTarget(),A=e.autoClear,k=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1;const q=Math.hypot(l-this.at.x,u-this.at.z)>o*.7;for(t.shift.value.set((l-this.at.x)/o,(u-this.at.z)/o),q&&t.shift.value.set(0,0),t.keep.value=q?0:1,this.at={x:l,z:u},t.count.value=Math.min(h,f.length),t.rain.value=w,t.flow.value.set(x[0]*r/o,x[1]*r/o),f.slice(0,h).forEach((n,g)=>{t.spot.value[g].set((n.x-l)/o+.5,(n.z-u)/o+.5,n.r/o,n.press*r),t.push.value[g].set(n.vx*r,n.vz*r,n.foam,0)});this.rest>=r;)this.rest-=r,this.steps++,t.src.value=this.a.texture,t.time.value=D+this.rest,e.setRenderTarget(this.b),e.render(this.scene,this.cam),[this.a,this.b]=[this.b,this.a],t.shift.value.set(0,0),t.keep.value=1;e.setRenderTarget(M),e.autoClear=A,e.shadowMap.autoUpdate=k,p.wave.value=this.a.texture,p.area.value.set(l,u,1/o,this.shown)}dispose(){this.a.dispose(),this.b.dispose(),this.mat.dispose()}}export{_ as R,V as a,p};
