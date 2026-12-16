// Screen-space lighting is authored in display RGB. Local image maps use NoColorSpace.
export const metalVertex = `
 varying vec3 vN; varying vec2 point; varying vec3 world;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 world=p.xyz; vN=normalize(normalMatrix*normal);
 gl_Position=projectionMatrix*p;point=gl_Position.xy/gl_Position.w*.5+.5;
 }`;
export const metalFragment = `
 varying vec3 vN; varying vec2 point; varying vec3 world;
 uniform float time,fade,phase;
 uniform vec2 mouse;
 void main(){
 float brushed=fract(sin(dot(floor(gl_FragCoord.xy*vec2(.16,1.)),vec2(21.2,7.1)))*4567.);
 float tilt=point.x+point.y*.19;
 float sweep=.07*exp(-abs(tilt-.32-sin(time*.32)*.5)*8.);
 float rim=1.-abs(vN.z);
 float glint=.23*exp(-length((mouse-point)*vec2(5.,3.)));
 float value=.32+.65*smoothstep(.28,.87,point.y)+sweep+glint+brushed*.037;
 value*=1.-.24*smoothstep(.28,.62,phase);
 vec3 color=vec3(1.,.993,.965)*value;
 color=mix(color,vec3(.14,.14,.15)+.7*max(vN.y*.68+vN.x*.38,0.)+.7*pow(abs(vN.z),7.),rim);
 color+=vec3(.38,.018,.026)*rim*max(0.,-vN.y);
 gl_FragColor=vec4(color,fade);
 }`;
export const flatVertex = `
 varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const photoFragment = `
 varying vec2 v;
 uniform sampler2D pic;
 uniform float opacity,photo,mask,aspect;
 uniform vec2 mouse;
 void main(){
 vec4 c=texture2D(pic,v);
 float l=dot(c.rgb,vec3(.27,.6,.13));
 float d=length((gl_FragCoord.xy/resolution.xy-mouse)*vec2(aspect,1.));
 float focus=smoothstep(.012,.115,d);
 vec3 shade=mix(vec3(pow(l,.86)*1.14)*vec3(1.0,.997,.982),c.rgb,photo);
 float bottom=mix(1.,smoothstep(.025,.29,v.y)*smoothstep(.0,.12,1.-v.x),mask);
 gl_FragColor=vec4(shade,c.a*opacity*bottom*mix(.16+.84*focus,1.,photo));
 }`.replace(
  "uniform sampler2D pic;",
  "uniform sampler2D pic;uniform vec2 resolution;",
);
export const portraitVertex = `
 attribute vec4 tint,other;
 attribute vec3 destination;
 attribute float seed;
 varying vec4 col;
 uniform vec2 mouse;
 uniform vec3 fromBox,toBox;
 uniform vec2 sizes;
 uniform float time,progress,assemble,aspect,opacity,pixels,energy,scatter,finale;
 void main(){
 float t=smoothstep(.04,.96,progress);
 vec3 a=position*vec3(fromBox.z*sizes.x,fromBox.z,fromBox.z)+vec3(fromBox.xy,0.);
 vec3 b=destination*vec3(toBox.z*sizes.y,toBox.z,toBox.z)+vec3(toBox.xy,0.);
 float arc=sin(t*3.1415926);
 float dissolve=max(arc,scatter);
 vec3 p=mix(a,b,t);
 float sz=mix(fromBox.z,toBox.z,t);
 float f=seed*165.;
 p+=sz*dissolve*vec3(sin(f+time*.43)*(.07+seed*.32),cos(f*2.+time*.12)*.16+.13*sin(p.x*.006+time),cos(f)*.32);
 // At the midpoint the same samples wrap around a twisted annulus.
 float loop=(1.-finale)*smoothstep(.48,.975,arc);
 float phi=6.2831853*seed+time*.44;
 float radius=.303+.062*cos(phi*3.+time+position.x*3.)+.047*position.y;
 vec3 orbit=vec3(cos(phi)*radius,sin(phi)*radius*.85,.12*sin(phi*2.+time));
 orbit.xy+=.085*vec2(position.x,position.y);
 orbit.x+=.18*orbit.y;
 p=mix(p,vec3(mix(fromBox.xy,toBox.xy,t)*.38,0.)+orbit*sz,loop*.958);
 float entry=smoothstep(.0,.77,assemble-seed*.21);
 p.xy*=.02+entry*.98;
 p.z+=sz*(1.-entry)*.31;
 p.xy+=sz*sin(entry*3.14159)*vec2(cos(f+entry*4.),sin(f+entry*4.))*.42*seed;
 p.x+=sz*.003*cos(time*.47+seed*99.)*(.16+energy);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vec4 view=projectionMatrix*mv;
 vec2 diff=(view.xy/view.w*.5+.5-mouse)*vec2(aspect,1.);
 float dist=length(diff);
 float local=1.-smoothstep(.0,.116,dist);
 float protect=1.-.71*(1.-smoothstep(.08,.29,length((position.xy-vec2(-.035,.16))*vec2(.75,1.))));
 vec2 dir=normalize(diff+vec2(.0001));
 view.xy+=local*vec2(dir.x/aspect,dir.y)*(.045+energy*.022)*(.42+seed)*protect*view.w;
 view.z-=local*.0001;
 gl_Position=view;
 float l=mix(tint.x,other.x,t);
 float ed=mix(tint.y,other.y,t);
 float rim=mix(tint.z,other.z,t);
 float sweep=exp(-abs((position.x+.6)-assemble*1.8)*17.);
 vec3 shade=vec3(pow(l,.9)*1.04+ed*.16+.26*local+.2*sweep)*vec3(1.,.992,.96);
 shade+=vec3(.25,.26,.27)*rim;
 float red=step(.995,seed)*smoothstep(.17,.58,rim+dissolve);
 shade=mix(shade,vec3(1.,.079,.155),red*.96);
 shade+=loop*vec3(.19,.17,.16);
 float alpha=mix(tint.w*smoothstep(-.015,.11,.5-position.x),other.w,t)*(1.-dissolve*.34);
 col=vec4(shade,opacity*alpha*(.61+seed*.39));
 gl_PointSize=clamp(pixels*(.67+seed*.66+local*.23+ed*.27)*(1.+arc*.3),1.,6.);
 }`;
export const portraitFragment = `
 varying vec4 col;
 void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard; gl_FragColor=vec4(col.rgb,col.a*(1.-smoothstep(.25,.51,d)));}`;
export const galleryVertex = `
 varying vec2 v;
 varying float angle;
 uniform float shift,curve,velocity,halfWidth,halfHeight,depth,lean;
 void main(){
 v=uv;
 float f=position.x*2.;
 float x=shift+f*halfWidth;
 float phi=x/depth;
 float w=sin(phi)*depth;
 angle=phi;
 float z=depth*(cos(phi)-1.);
 vec3 p=vec3(mix(x,w,curve),position.y*halfHeight*2.,z*curve);
 p.y+=curve*(abs(phi)*x*lean*.08-velocity*halfHeight*.17*cos(f*1.57));
 p.z-=curve*abs(velocity)*halfHeight*.28*sin(v.y*3.14159);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;
export const galleryFragment = `
 varying vec2 v;varying float angle;
 uniform sampler2D pic;uniform float intensity,opacity,velocity,ratio,container;
 void main(){
 vec2 p=v-.5;
 vec2 scale=vec2(max(1.,container/ratio),max(1.,ratio/container));
 vec2 pos=p*scale;
 pos.x+=sin(v.y*3.14159)*velocity*.006;
 vec3 c=texture2D(pic,clamp(pos+.5,0.,1.)).rgb;
 if(max(abs(pos.x),abs(pos.y))>.5)c=texture2D(pic,p/scale+.5).rgb*.19;
 float edge=min(min(v.x,1.-v.x),min(v.y,1.-v.y));
 c*=intensity*(.99-.28*abs(angle));
 c+=.065*pow(1.-v.y,5.)+.045*exp(-abs(v.x-.5+velocity)*9.);
 c+=vec3(.53,.48,.43)*(1.-smoothstep(.0004,.003,edge));
 gl_FragColor=vec4(c,opacity);
 }`;
export const ribbonVertex = `
 varying vec2 v;
 uniform float time,span,height,travel,slope;
 void main(){
 v=uv;
 float f=uv.x;
 float wave=f*5.2+time*.24+travel*5.;
 float twist=sin(wave*1.63+.45*time);
 vec3 p=vec3(position.x*span,height*(.11*sin(wave)+.027*cos(wave*1.9)+(f-.5)*slope),height*.15*cos(wave));
 p.y+=position.y*height*(.005+.032*twist);
 p.z+=position.y*height*.036*cos(wave*1.63+.45*time);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;
export const ribbonFragment = `
 varying vec2 v; uniform float time,opacity,travel;
 void main(){
 float silk=.28+.4*pow(sin(v.x*13.+time*.45+travel*4.),2.)+.34*pow(v.y,5.);
 float wire=smoothstep(.93,1.,v.y);
 vec3 c=vec3(.92,.032,.092)*silk+wire*vec3(.27,.19,.15);
 c+=vec3(.59,.18,.16)*exp(-abs(v.x-fract(time*.095))*55.);
 gl_FragColor=vec4(c,opacity);
 }`;
export const glassFragment = `
 uniform sampler2D passMap;uniform vec2 resolution,mouse;uniform float fade;
 varying vec3 vN;varying vec2 point;varying vec3 world;
 void main(){
 vec2 screen=gl_FragCoord.xy/resolution;
 vec3 normal=normalize(vN);
 float edge=1.-abs(normal.z);
 vec2 refr=normal.xy*.06+(screen-clamp(mouse,.18,.82))*.075+sin(screen.yx*22.)*.01;
 vec3 color=vec3(texture2D(passMap,screen-refr*1.08).r,texture2D(passMap,screen-refr).g,texture2D(passMap,screen-refr*.94).b);
 float reflection=pow(max(dot(normal,normalize(vec3(.65,.55,1.))),0.),12.);
 color=color*.86+vec3(.07,.071,.075)+vec3(.78,.77,.73)*(reflection+.48*edge);
 color+=vec3(.5,.02,.05)*max(0.,-normal.y);
 gl_FragColor=vec4(color,fade*.92);
 }`;
