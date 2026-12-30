import * as T from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import studioPortrait from '../assets/photos/shiyab-color.webp';

// Original display alphabet. A shared path produces both the solid letters
// and the blurred reflection on the rotating platter.
const outlines = [
  [85,'M82 31 H58 Q57 20 42 20 C26 20 24 31 37 35 L60 41 C95 50 92 100 42 100 Q1 100 0 67 H25 Q27 80 43 80 C62 80 64 66 48 63 L26 57 C-11 48 -4 0 42 0 Q81 0 82 31 Z'],
  [86,'M0 1H25V38H61V1H86V99H61V60H25V99H0Z'],
  [25,'M0 1H25V99H0Z'],
  [92,'M0 1H28L46 36L64 1H92L58.5 60V99H33.5V60Z'],
  [96,'M0 99L35 1H61L96 99H69L63 80H32L26 99ZM38 60H57L47.5 28Z'],
  [84,'M0 1H46Q81 1 81 26Q81 43 67 48Q84 53 84 71Q84 99 49 99H0ZM25 21V39H44Q56 39 56 30Q56 21 44 21ZM25 58V79H46Q59 79 59 68Q59 58 46 58Z']
];
const gaps = [7,11,7,-14,6,0];
const unit = .01095;
const width = outlines.reduce((a,[w],i)=>a+w+gaps[i],0);
const R=3.45, D=17.0;
const vert = /* glsl */`
varying vec3 wp,local,n;
varying vec2 v;
void main(){
 v=uv; local=position;
 wp=(modelMatrix*vec4(position,1.)).xyz;
 n=normalize(mat3(modelMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;
const shared = /* glsl */`
varying vec3 wp,local,n;
varying vec2 v;
uniform float lightMode, shift, flash;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float peak(float a, float width){return exp(-abs(a)*width);}
float grain(vec2 p){
 return (hash(floor(vec2(p.x*4.,p.y*410.)))-.5)*.058
       +(hash(gl_FragCoord.xy)-.5)*.041;
}
vec3 silver(float l){return vec3(l*1.011,l,l*.991);}
`;
const wall = /* glsl */`
uniform float center, aspect, disk, yaw, rimY, thickness;
void main(){
 vec2 p=vec2((v.x-.5)*aspect,1.-v.y);
 float s=p.x/disk;
 float mist=exp(-5.6*length(vec2(p.x-shift*.04,p.y*.72)));
 float L=.028+.28*mist+.04*peak(p.y-center,8.)+.013*hash(gl_FragCoord.xy);
 // Perspective lines roll into the walls of a dark cyclorama.
 float floorY=(p.y-center)/disk;
 float curve=pow(max(abs(s)-.54,0.),2.)*1.9;
 float d=max(.001,floorY+.18+curve);
 vec2 g=vec2((s+yaw*.025)/d*1.87,1.92/d);
 vec2 aa=max(fwidth(g),vec2(.0001));
 vec2 grid=1.-smoothstep(.0*aa,aa*.85,abs(fract(g+.5)-.5));
 L+=max(grid.x,grid.y)*.093*smoothstep(.055,.25,d)*(1.-smoothstep(.02,.16,abs(floorY)*.32))
     *smoothstep(-.22,-.045,floorY)*smoothstep(.28,.6,abs(s));
 float e=1.-4.*s*s;
 float front=thickness+rimY*sqrt(max(0.,e));
 float dy=floorY-front;
 float under=smoothstep(-.08,.025,e);
 float bounce=peak(dy,15.)*under;
 L+=.074*bounce*(.45+.55*cos(s*52.+shift))+.023*peak(floorY,.45)*smoothstep(-.03,.12,floorY);
 L*=1.-.89*under*peak(min(dy,0.),5.)*peak(max(dy,0.),280.);
 vec3 col=silver(L);
 col.r+=bounce*(.12+.05*cos(s*45.))*peak(dy,12.);
 col+=grain(p*3.)*.21*smoothstep(-.03,.05,floorY);
 if(lightMode>.5)col=vec3(.95,.94,.91)-col*.58;
 gl_FragColor=vec4(col,1.);
}`;
const metal = /* glsl */`
void main(){
 vec3 N=normalize(n),V=normalize(cameraPosition-wp);
 vec3 r=reflect(-V,N);
 float x=wp.x+shift*.64, y=wp.y;
 float lum=.62+.085*sin(7.*x+3.9*y)+.09*sin(2.2*x-4.*y);
 lum+=.15*cos(y*9.+x*3.2)+.09*cos(x*3.+y*5.9);
 lum+=.21*peak(x+.2-y*.7,1.5)+.28*peak(x-flash+.32*y,3.);
 lum+=.06*peak(y-1.05,15.)+grain(vec2(local.x+y*.21,y+.018*local.x));
 lum*=.72+.28*smoothstep(.0,.23,y);
 float strip=.11+.24*peak(r.y-.45,3.)+.84*peak(r.y+.53,9.)+.72*peak(r.x-.6,6.);
 strip+=.75*peak(r.y-.84,5.)+.85*peak(r.x+.79,8.);
 float f=mix(strip,lum,smoothstep(.93,.998,N.z));
 f+=.25*max(0.,N.y)+.15*pow(1.-abs(dot(N,V)),2.);
 f+=.30*peak(y-1.089,162.)+.22*peak(y-.02,280.);
 if(lightMode>.5) f*=.79;
 gl_FragColor=vec4(silver(f),1.);
}`;
const lacquer = /* glsl */`
uniform sampler2D imprint;
uniform float span;
void main(){
 float rad=length(local.xz);
 float x=wp.x+shift*.38;
 float f=grain(vec2(rad*.1,rad))*.70;
 float lobe=.36*peak(x+2.83,4.)+.46*peak(x-2.82,5.)+.32*peak(x-.3,2.8);
 vec3 col;
 if(n.y>.58){
   float m=.16+.53*lobe+.1*cos(4.8*x)+.07*cos(x*3.17)+f;
   m+=.28*peak(rad-3.425,110.)+.09*peak(rad-3.39,300.);
   float z=local.z-1.48+.028*local.x*local.x;
   vec2 q=vec2(.5+local.x/span,z*.68);
   if(q.x>0.&&q.x<1.&&z>0.&&z<1.45){
     float a=texture2D(imprint,q,3.1+z*2.).r;
     m+=a*.42*exp(-z*2.6);
   }
   m*=1.-.92*peak(z,8.)*(1.-smoothstep(2.28,2.9,abs(local.x)));
   col=silver(m);
 }else{
   float m=.064+f*.7+lobe*(.58+.15*cos(39.*local.y))+.045*sin(x*3.3)*sin(x*7.);
   m+=.41*peak(local.y+.014,155.)+.1*peak(local.y+.033,250.);
   m*=1.-.68*smoothstep(.088,.165,-local.y);
   float line=1.-smoothstep(.006,.007+fwidth(local.y)*.7,abs(local.y+.144));
   col=silver(m)+vec3(.94,.016,.019)*(line+.12*peak(local.y+.144,52.));
 }
 gl_FragColor=vec4(col,1.);
}`;
export function createTurntable(load){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.1,60);
 scene.background=new T.Color(0x090909);
 const u={};
 for(const key of ['lightMode','shift','flash','center','aspect','disk','yaw','rimY','thickness','span','imprint','photo'])u[key]={value:0};
 const shader=(code,props={})=>new T.ShaderMaterial({uniforms:u,vertexShader:vert,fragmentShader:shared+code,...props});
 const back=shader(wall,{depthWrite:false,depthTest:false});
 back.vertexShader='varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}';
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),back);
 bg.renderOrder=-10;bg.frustumCulled=false;scene.add(bg);
 const group=new T.Group();scene.add(group);
 const metalMat=shader(metal);
 const plate=new T.Mesh(new T.LatheGeometry([[0,-.18],[3.425,-.18],[3.45,-.162],[3.45,-.012],[3.435,0],[0,0]].map(pair=>new T.Vector2(...pair)),192),shader(lacquer));
 group.add(plate);
 const stamp=document.createElement('canvas');
 stamp.width=1536;stamp.height=320;
 const ctx=stamp.getContext('2d');
 ctx.scale(1536/width,3.2);ctx.fillStyle='white';
 const svg=new SVGLoader();
 let cursor=0;
 for(const [i,[w,path]] of outlines.entries()){
   ctx.save();ctx.translate(cursor,0);ctx.fill(new Path2D(path),'evenodd');ctx.restore();
   const shapes=SVGLoader.createShapes(svg.parse('<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="'+path+'"/></svg>').paths[0]);
   const geo=new T.ExtrudeGeometry(shapes,{depth:18,bevelEnabled:true,bevelThickness:.8,bevelSize:.72,bevelSegments:3,curveSegments:12});
   geo.scale(unit,-unit,-unit);geo.translate(-w*.5*unit,100.7*unit,0);
   const x=(cursor+w/2-width/2)*unit;
   const glyph=new T.Mesh(geo,metalMat);
   glyph.position.set(x,0,1.48-.028*x*x);
   glyph.rotation.y=x*.056;
   group.add(glyph);cursor+=w+gaps[i];
 }
 u.span.value=width*unit;
 u.imprint.value=new T.CanvasTexture(stamp);
 u.photo.value=load(studioPortrait);
 const portrait=new T.Mesh(new T.PlaneGeometry(1,1),shader(`
 uniform sampler2D photo;
 void main(){
   vec4 p=texture2D(photo,v);
   float mask=p.a*smoothstep(.0,.05,v.y)*smoothstep(0.,.06,min(v.x,1.-v.x));
   if(mask<.005)discard;
   gl_FragColor=vec4(p.rgb,mask);
 }`,{transparent:true,depthWrite:false}));
 scene.add(portrait);
 let start;
 function render(i,state,dt,t,w,h,side){
   start??=t;
   const phone=w/h<.91;
   const a=w/h, age=t-start;
   const arrive=Math.pow(Math.max(0,1-age/1.08),3);
   const exit=Math.abs(side);
   const sw=(phone?Math.min(a*.94,.79):Math.min(a*.68,1.34))*(1-.06*arrive-.09*exit);
   const center=phone?.548:.721;
   const elevation=(phone?.18:.14)+state.y*.024+exit*.09;
   const focal=sw*Math.sqrt(D*D-R*R)/(2*R);
   camera.aspect=a;
   camera.fov=2*Math.atan(.5/focal)*180/Math.PI;
   camera.position.set(0,D*Math.sin(elevation),D*Math.cos(elevation));
   camera.lookAt(0,0,0);camera.setViewOffset(w,h,0,(.5-center)*h,w,h);
   camera.updateProjectionMatrix();
   group.rotation.y=-.42*arrive+side*.91+state.x*.18+(state.spin||0);
   const size=phone?Math.min(.437,.82*a):Math.min(.703,a*.523);
   const s=size*D/focal*(1-.04*arrive);
   portrait.quaternion.copy(camera.quaternion);
   portrait.scale.setScalar(s);
   portrait.position.set((state.x*.055+side*1.9),s*.5*Math.cos(elevation),-s*.5*Math.sin(elevation));
   u.lightMode.value=+state.light;u.shift.value=state.x*1.8;u.center.value=center;u.disk.value=sw;
   u.aspect.value=a;u.yaw.value=state.x;u.flash.value=Math.min(10,age*6.-3.7);
   u.rimY.value=R*Math.sin(elevation)*focal/(D-R*Math.cos(elevation))/sw;
   u.thickness.value=.16*focal/(D-R)/sw;
   state.phase=age<2.3?.5:1;
   return {scene,camera};
 }
 return {scene,render,dispose(){u.imprint.value.dispose()}};
}
