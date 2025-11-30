import{M as k,P as F,C as A,a as z,V as b,b as B,c as L,W as G,H as V,S as j,U as I,d as N,e as q,f as _,A as T,g as X,R as J,L as K,N as Q,h as Y,O as Z,i as $,j as ee}from"./OrbitControls-BBqFK21F.js";import{l as te,L as ae}from"./index-DACjZyDc.js";import{g as ne}from"./lil-gui.module.min-DqZR5HPe.js";import{r as re,g as oe,h as ie,c as se,o as le}from"./index-DZ8JdxR7.js";class C extends k{constructor(u,n={}){super(u),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new F;const r=this,e=n.color!==void 0?new A(n.color):new A(8355711),p=n.textureWidth||512,S=n.textureHeight||512,l=n.clipBias||0,m=n.shader||C.ReflectorShader,W=n.multisample!==void 0?n.multisample:4,f=new z,c=new b,a=new b,i=new b,v=new B,M=new b(0,0,-1),s=new L,w=new b,g=new b,h=new L,x=new B,t=this.camera,R=new G(p,S,{samples:W,type:V}),P=new j({name:m.name!==void 0?m.name:"unspecified",uniforms:I.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});P.uniforms.tDiffuse.value=R.texture,P.uniforms.color.value=e,P.uniforms.textureMatrix.value=x,this.material=P,this.onBeforeRender=function(o,E,y){if(a.setFromMatrixPosition(r.matrixWorld),i.setFromMatrixPosition(y.matrixWorld),v.extractRotation(r.matrixWorld),c.set(0,0,1),c.applyMatrix4(v),w.subVectors(a,i),w.dot(c)>0===!0&&this.forceUpdate===!1)return;w.reflect(c).negate(),w.add(a),v.extractRotation(y.matrixWorld),M.set(0,0,-1),M.applyMatrix4(v),M.add(i),g.subVectors(a,M),g.reflect(c).negate(),g.add(a),t.position.copy(w),t.up.set(0,1,0),t.up.applyMatrix4(v),t.up.reflect(c),t.lookAt(g),t.far=y.far,t.updateMatrixWorld(),t.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(t.projectionMatrix),x.multiply(t.matrixWorldInverse),x.multiply(r.matrixWorld),f.setFromNormalAndCoplanarPoint(c,a),f.applyMatrix4(t.matrixWorldInverse),s.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const d=t.projectionMatrix;h.x=(Math.sign(s.x)+d.elements[8])/d.elements[0],h.y=(Math.sign(s.y)+d.elements[9])/d.elements[5],h.z=-1,h.w=(1+d.elements[10])/d.elements[14],s.multiplyScalar(2/s.dot(h)),d.elements[2]=s.x,d.elements[6]=s.y,d.elements[10]=s.z+1-l,d.elements[14]=s.w,r.visible=!1;const D=o.getRenderTarget(),H=o.xr.enabled,O=o.shadowMap.autoUpdate;o.xr.enabled=!1,o.shadowMap.autoUpdate=!1,o.setRenderTarget(R),o.state.buffers.depth.setMask(!0),o.autoClear===!1&&o.clear(),o.render(E,t),o.xr.enabled=H,o.shadowMap.autoUpdate=O,o.setRenderTarget(D);const U=y.viewport;U!==void 0&&o.state.viewport(U),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),r.material.dispose()}}}C.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const ge={__name:"PbrBacked",setup(ce){const u=re(null);let n,r,e,p,S,l,m=null;oe(()=>{W(),c()}),ie(()=>{console.log("组件销毁"),cancelAnimationFrame(m),p.dispose(),e.dispose(),n.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&(Array.isArray(a.material)?a.material.forEach(i=>i.dispose()):a.material.dispose())}),l.destroy(),l=null});async function W(){n=new N,n.background=new A(0);const a=u.value.clientWidth,i=u.value.clientHeight;r=new F(60,a/i,.001,1e3),r.position.set(2,2,3),e=new q({antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!0,alpha:!0}),e.setSize(a,i),e.setPixelRatio(window.devicePixelRatio),e.shadowMap.enabled=!0,e.physicallyCorrectLights=!0,e.logarithmicDepthBuffer=!0,e.outputColorSpace=_,e.toneMapping=T,e.toneMappingExposure=1.2,l=new ne;const v={None:Q,Linear:K,Reinhard:J,Cineon:X,ACES:T};l.add(e,"toneMapping",v).name("色调映射 ToneMapping").onChange(()=>{e.toneMapping=Number(e.toneMapping),e.render(n,r)}),l.add(e,"toneMappingExposure",0,3,.01).name("曝光 Exposure"),l.add(e,"outputColorSpace",{Linear:Y,sRGB:_}).name("ColorSpace").onChange(()=>{e.render(n,r)}),u.value.appendChild(e.domElement),p=new Z(r,e.domElement),p.enableDamping=!0,p.maxDistance=10,p.maxPolarAngle=Math.PI/2.02,p.enablePan=!1;const M=10,s=64,w=new $(M,s),g=new C(w,{clipBias:.003,textureWidth:window.innerWidth*window.devicePixelRatio,textureHeight:window.innerHeight*window.devicePixelRatio,color:8952217});g.rotation.x=-Math.PI/2,g.position.y=-1,n.add(g),te(e,"/HDR/hdr3.jpg",.1);const h=new ee(16777215,3);n.add(h),l.add(h,"intensity",0,10,.013,.01).name("环境光强度 AmbientLight"),l.close(),S=new ae(n),S.loadGLB("/models/猴头.glb").then(x=>{x.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,t.material.colorSpace=_,t.material.needsUpdate=!0),t.name==="地板"&&(t.visible=!1)}),n.add(x)}),window.addEventListener("resize",f)}function f(){const a=u.value.clientWidth,i=u.value.clientHeight;r.aspect=a/i,r.updateProjectionMatrix(),e.setSize(a,i)}function c(){m=requestAnimationFrame(c),p.update(),e.render(n,r)}return(a,i)=>(le(),se("div",{ref_key:"container",ref:u,class:"three-container"},null,512))}};export{ge as default};
