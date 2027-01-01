function i(s,a){a.hasEmissive&&(s.outputs.add("fragEmission","vec4",1),s.fragment.main.add("fragEmission = vec4(vec3(0.0), fragColor.a);"))}export{i as a};
