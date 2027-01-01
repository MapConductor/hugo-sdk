import{a as p}from"./chunk-CSHXCJ3L.js";import{a as q,c as A}from"./chunk-Q5FTDFC6.js";import{a as F}from"./chunk-S7RLYPRD.js";import{a as z}from"./chunk-VAX6CDPD.js";import{a as d}from"./chunk-AWPBUZDX.js";import{a as s,b}from"./chunk-3TB76LGV.js";import{K as P,c as h,h as g,n as l,v as y,w,z as x}from"./chunk-7YYF3UVW.js";import{a as c,c as m}from"./chunk-XIP5CAEV.js";function B(a){let i=new F,{attributes:o,outputs:r,vertex:e,varyings:n,fragment:v}=i;o.add("position","vec3"),o.add("instanceFeatureAttribute","float"),r.add("fragColor","vec4",0),e.uniforms.add(new p("cameraPosition",t=>t.camera.eye),new z("offset",(t,j)=>C(t,j)),new d("width",t=>t.width),new d("time",t=>t.time),A,q),n.add("vUv","vec2"),e.code.add(s`vec3 hash31(float p){
vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xxy + p3.yzz) * p3.zyx);
}
float hash11(float p){
p = fract(p * 0.1031);
p *= p + 33.33;
p *= p + p;
return fract(p);
}
vec3 rotateVectorByQuaternion(vec3 v, vec4 q){
return 2.0 * cross(q.xyz, v * q.w + cross(q.xyz, v)) + v;
}`);let u=a.type===0;return e.main.add(s`
      vUv = position.xz;
      vec3 rand = hash31(instanceFeatureAttribute);

      // Set random position for all particles
      // The hash function space is not high resolution so offset particles by an additional random value
      // This creates grids of 1000 particles which are shifted by random hundredths of the tile width
      // overlaying multiple identical but offset grids
      vec3 randomPosition = 2.0 * (rand + (0.01 + 0.01 * rand) * floor(0.001 * instanceFeatureAttribute)) - 1.0;

      // Random orientation of rain drops
      float angle = 3.1415 * hash11(instanceFeatureAttribute);

      vec3 up = vec3(0, 0, 1);

      // Gravity and wind direction
      vec3 direction = normalize(cameraPosition);

      vec3 tangent = normalize(cross(direction, up));

      // Gravity
      vec3 animatedPos = randomPosition + direction * -time;

      // Rain particles fall straight down and are randomly oriented
      // Snow particles have random sinusoid trajectories and are rotated to face the camera
      ${u?s`
            // Random rotation for particle
            vec3 rotationAxis = up;
            vec4 quat = vec4(rotationAxis * sin(angle), cos(angle));
            vec3 transformedPos = rotateVectorByQuaternion(vec3(0.2, 0.2, 4.0) * (position - vec3(0.5, 0.0, 0.5)), quat);

            // Rotate particle to planetary position
            rotationAxis = tangent;
            angle = 0.5 * -acos(dot(direction, up));
            quat = vec4(rotationAxis * sin(angle), cos(angle));
            transformedPos = rotateVectorByQuaternion(transformedPos, quat);

            vec4 pos = mat4(mat3(view)) * vec4(transformedPos + (mod(width * animatedPos - offset, width) - 0.5 * width), 1.0);
            gl_Position = proj * pos;
      `:s`
            vec3 rotationAxis = direction;
            vec4 quat = vec4(rotationAxis * sin(angle), cos(angle));

            tangent = rotateVectorByQuaternion(tangent, quat);
            // Random sinusoid from friction
            animatedPos += tangent * 0.25 * sin(dot(animatedPos, direction));
            vec4 pos = mat4(mat3(view)) * vec4((mod(width * animatedPos - offset, width) - 0.5 * width), 1.0);
            gl_Position = proj * (0.5 * vec4(position.xzy, 0.0) + pos);
      `}
  `),v.uniforms.add(new d("opacity",t=>t.opacity),new p("particleColor",t=>S(t,a))),v.main.add(s`
    float d = length(vUv - vec2(0.5));

    ${b(u,"d = 0.35 * smoothstep(0.5, 0.0, d);","d = smoothstep(0.5, 0.1, d);")}
    fragColor = opacity * vec4(particleColor * d, d);
  `),a.hasEmissive&&(i.outputs.add("fragEmission","vec4",1),i.fragment.main.add("fragEmission = vec4(vec3(0.0), fragColor.a * 0.75);")),i}function C(a,i){let o=i.camera.eye,r=.5*a.width,e=1/a.width,n=g(f,h(f,(o[0]+r)*e,(o[1]+r)*e,(o[2]+r)*e));return P(n,o,l(n,n,a.width))}function S(a,{type:i}){let o=i===0?R:U,r=l(f,o,V),e=a.camera.eye;y(_,e);let n=Math.max(0,w(_,a.lighting.mainLight.direction));return x(r,r,o,n)}var f=c(),_=c(),U=m(1,1,1),R=m(.85,.85,.85),V=.7,L=Object.freeze(Object.defineProperty({__proto__:null,build:B},Symbol.toStringTag,{value:"Module"}));export{B as a,L as b};
