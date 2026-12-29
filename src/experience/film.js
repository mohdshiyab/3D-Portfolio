import { createEditions } from "./editions";
import * as T from "three";
import { work } from "./data";
const curveVertex = `
uniform float delta,strip,velocity,aspect,open,phone,lean,ratio,coverArt;
varying vec2 v,cropped;varying float periphery,sheen,focusWeight;
void main(){
 v=uv;
 float t=position.x+delta;
 float x,y,z,angle;
 float ar=strip>.5?mix(.81*aspect,2.1*aspect,phone):mix(1.29*aspect,2.86*aspect,phone);
 vec2 crop=vec2(min(1.,ar/ratio),min(1.,ratio/ar));
 cropped=(uv-.5)*crop+.5;
 // The healthcare artwork contains embedded typography. Fit the entire
 // print to the frame instead of cutting letters off on wider screens.
 if(coverArt>.5&&strip<.5)cropped=(uv-.5)/crop+.5;
 else if(ratio>1.45&&strip<.5)cropped.x-=.5*(1.-crop.x);
 focusWeight=1.-smoothstep(.08,1.,abs(delta));
 if(strip>.5){
   float gap=mix(.217,.458,phone);
   float a=t*gap;
   x=1.64*sin(a*.63);
   z=-.49*(1.-cos(a));
   y=mix(-.647,-.608,phone)+.03*cos(a*3.+.5)+position.y*mix(.285,.242,phone)*(.75+.27*cos(a*2.65));
   y+=velocity*.018*sin(a*4.);
   periphery=smoothstep(.13,.98,abs(x));
   angle=a;
 }else{
   float a=t*mix(1.02,1.48,phone);
   float center=a+velocity*.105;
   float bend=mix(.095,.103,phone);
   x=a*(1.+bend*a*a)+velocity*.037*cos(a*3.)*cos(uv.y*3.14159);
   float height=mix(.79,.516,phone)+bend*2.1*min(center*center,2.4);
   height+=abs(velocity)*.12*cos(a*3.);
   y=position.y*height+(1.-.48*phone)*(x*(.018+lean*.12+velocity*.11)+.045*sin(3.9*a+velocity*1.55));
   y+=mix(.116,.068,phone);
   z=min(1.92,.41*a*a);
   x=mix(x,t*1.78,open);
   y=mix(y,position.y*1.59,open);
   periphery=smoothstep(.48,1.04,abs(x))*(1.-open);
   angle=a;
 }
 sheen=exp(-abs(angle-.48)*3.)*(1.-open);
 // Project the continuous bent surface through a perspective camera.
 float f=projectionMatrix[1][1];
 float distance=2.42-z;
 vec3 p=vec3(x*aspect*distance/f,y*distance/f,-distance);
 gl_Position=projectionMatrix*vec4(p,1.);
}`;
const printFragment = `
varying vec2 v,cropped;varying float periphery,sheen,focusWeight;
uniform float delta,strip,velocity,open,ratio,aspect,phone;
uniform sampler2D pic,ink;uniform float samples;
void main(){
 vec2 uv=cropped;
 float paper=step(0.,min(uv.x,uv.y))*step(max(uv.x,uv.y),1.);
 float blur=strip>.5?0.:periphery*(4.1+abs(velocity)*.88);
 vec3 c=texture2D(pic,uv,blur).rgb;
 if(samples>1.5&&strip<.5 && periphery>.06){
   vec2 d=vec2(.011*periphery*periphery*(1.+abs(velocity)*.75),.0009);
   vec3 a=texture2D(pic,uv-d*1.6,blur).rgb;
   vec3 b=texture2D(pic,uv+d*1.6,blur).rgb;
   c=mix(c,(a+b+c)/3.,periphery);
   c.rb=mix(c.rb,vec2(a.r,b.b),periphery*.34);
 }
 if(strip<.5){
    vec4 type=texture2D(ink,v,blur);
    c=mix(c,type.rgb,type.a*(1.-smoothstep(.15,.99,open)));
 }
 float light=dot(c,vec3(.28,.62,.10));
 
 c=mix(vec3(light),c,strip>.5?.06+focusWeight*.91:.33+.65*focusWeight);
 c*=strip>.5?.49+.56*focusWeight:1.-.46*periphery;
 c+=vec3(.09,.096,.104)*sheen;
 if(strip>.5){
   float seam=smoothstep(0.,.009,min(v.x,1.-v.x));
   c*=.6+.4*seam;
   c+=.09*pow(v.y,8.);
   if(v.y<.028)c=mix(c,vec3(.95,.93,.87),focusWeight);
 }
 gl_FragColor=vec4(mix(vec3(.038),c,paper),1.);
}`;
export function createFilm(load) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
  scene.background = new T.Color(0x09090a);
  const editions = createEditions();
  const geometry = new T.PlaneGeometry(1, 1, 64, 18);
  const strips = Array.from({ length: 13 }, () => {
    const uniforms = {};
    for (const key of [
      "delta",
      "strip",
      "velocity",
      "aspect",
      "open",
      "phone",
      "lean",
      "ink",
      "pic",
      "ratio",
      "coverArt",
    ])
      uniforms[key] = { value: 0 };
    const mesh = new T.Mesh(
      geometry,
      new T.ShaderMaterial({
        side: T.DoubleSide,
        vertexShader: curveVertex,
        fragmentShader: printFragment,
        uniforms,
      }),
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  });
  function render(i, state, dt, t, w, h) {
    const aspect = w / h,
      phone = aspect < 0.91,
      about = i === 1;
    scene.background.setHex(
      state.light ? 0xeeeae1 : about ? 0x101011 : 0x09090a,
    );
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const pos = about ? state.about * 8 : state.pos;
    const limit = about ? (phone ? 3 : 6) : 1;
    for (let k = -6; k <= 6; k++) {
      const n = Math.round(pos) + k,
        mesh = strips[k + 6];
      if (
        Math.abs(k) > limit ||
        (!about && state.pool.length === 1 && k !== 0)
      ) {
        mesh.visible = false;
        continue;
      }
      const id = about
          ? ((n % 9) + 9) % 9
          : state.pool[
              ((n % state.pool.length) + state.pool.length) % state.pool.length
            ],
        tex = load(work[id].image);
      mesh.visible = !!tex.image;
      if (!mesh.visible) continue;
      const values = {
        delta: n - pos + (about ? 0 : state.reflow ** 3 * 0.8),
        strip: Number(about),
        velocity: Math.max(-1, Math.min(1, state.speed * 0.125)),
        aspect,
        open: about ? 0 : state.opening,
        phone: Number(phone),
        lean: state.y,
        ink: about ? tex : editions.draw(id),
        pic: tex,
        ratio: tex.image.width / tex.image.height || work[id].aspect,
        coverArt: Number(id === 0),
      };
      for (const key in values) mesh.material.uniforms[key].value = values[key];
    }
    return { scene, camera };
  }
  function budget(level) {
    for (const mesh of strips)
      mesh.material.uniforms.samples = { value: level };
  }
  return { scene, camera, budget, render, dispose: editions.dispose };
}
