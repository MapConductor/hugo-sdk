import{b as i,d as r}from"./chunk-Q5FTDFC6.js";function d(e,a={needUVs:!0,needEyeDirection:!0}){e.attributes.add("position","vec2"),e.varyings.add("worldRay","vec3");let{needUVs:o,needEyeDirection:s}=a;e.vertex.uniforms.add(r,i).main.add(`
    gl_Position = vec4(position, 1, 1);

    vec3 posViewNear = (inverseProjectionMatrix * vec4(position, -1.0, 1.0)).xyz;
    worldRay = (inverseViewMatrix * vec4(posViewNear, 0)).xyz;
  `),o&&(e.varyings.add("uv","vec2"),e.vertex.main.add("uv = position * 0.5 + vec2(0.5);")),s&&(e.varyings.add("eyeDir","vec3"),e.vertex.main.add("eyeDir = posViewNear;"))}export{d as a};
