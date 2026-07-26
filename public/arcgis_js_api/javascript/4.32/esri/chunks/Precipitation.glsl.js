// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ./vec32 ../core/libs/gl-matrix-2/factories/vec3f64 ../views/3d/environment/PrecipitationTechniqueConfiguration ../views/3d/webgl-engine/core/shaderModules/Float3BindUniform ../views/3d/webgl-engine/core/shaderModules/Float3PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Matrix4BindUniform ../views/3d/webgl-engine/lib/VertexAttribute ../views/webgl/ShaderBuilder".split(" "),
function(p,e,g,h,q,w,k,f,r,t,x){function u(l){const c=new x.ShaderBuilder;c.attributes.add(t.VertexAttribute.POSITION,"vec3");c.attributes.add(t.VertexAttribute.INSTANCEFEATUREATTRIBUTE,"float");c.vertex.uniforms.add(new q.Float3BindUniform("cameraPosition",a=>a.camera.eye),new w.Float3PassUniform("offset",(a,d)=>{d=d.camera.eye;var b=.5*a.width;const m=1/a.width;b=e.floor(n,e.set(n,(d[0]+b)*m,(d[1]+b)*m,(d[2]+b)*m));return e.sub(b,d,e.scale(b,b,a.width))}),new k.FloatPassUniform("width",a=>a.width),
new k.FloatPassUniform("time",a=>a.time),new r.Matrix4BindUniform("proj",a=>a.camera.projectionMatrix),new r.Matrix4BindUniform("view",a=>a.camera.viewMatrix));c.varyings.add("vUv","vec2");c.vertex.code.add(f.glsl`vec3 hash31(float p){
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
}`);c.vertex.main.add(f.glsl`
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
      ${l.type===h.PrecipitationType.Rain?f.glsl`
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
      `:f.glsl`
            vec3 rotationAxis = direction;
            vec4 quat = vec4(rotationAxis * sin(angle), cos(angle));

            tangent = rotateVectorByQuaternion(tangent, quat);
            // Random sinusoid from friction
            animatedPos += tangent * 0.25 * sin(dot(animatedPos, direction));
            vec4 pos = mat4(mat3(view)) * vec4((mod(width * animatedPos - offset, width) - 0.5 * width), 1.0);
            gl_Position = proj * (0.5 * vec4(position.xzy, 0.0) + pos);
      `}
  `);c.fragment.uniforms.add(new k.FloatPassUniform("opacity",a=>a.opacity),new q.Float3BindUniform("particleColor",a=>{const d=l.type===h.PrecipitationType.Rain?y:z,b=e.scale(n,d,.7);e.normalize(v,a.camera.eye);a=Math.max(0,e.dot(v,a.lighting.mainLight.direction));return e.lerp(b,b,d,a)}));c.fragment.main.add(f.glsl`
    float d = length(vUv - vec2(0.5));

    ${l.type===h.PrecipitationType.Rain?f.glsl`d = 0.35 * smoothstep(0.5, 0.0, d);`:f.glsl`d = smoothstep(0.5, 0.1, d);`}
    fragColor = opacity * vec4(particleColor * d, d);
  `);return c}const n=g.create(),v=g.create(),z=g.fromValues(1,1,1),y=g.fromValues(.85,.85,.85);g=Object.freeze(Object.defineProperty({__proto__:null,build:u},Symbol.toStringTag,{value:"Module"}));p.Precipitation=g;p.build=u});