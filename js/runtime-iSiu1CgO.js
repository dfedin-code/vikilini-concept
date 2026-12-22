const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-aIVY-DP8.js","./main-COnmx843.js","../assets/main-DvbUigV8.css","./three.core-CGGsHJAM.js","./debug-C0rW4cHX.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,i as n,l as r,n as i,o as a,r as o,s,t as c}from"./main-COnmx843.js";import{$ as l,$n as u,A as d,An as f,At as p,B as m,Bn as h,C as g,Ct as _,D as v,Dn as y,Dt as b,E as x,En as S,Et as C,Fn as w,G as T,Gn as E,H as D,I as O,In as k,It as ee,J as A,Jn as j,K as te,Kn as ne,L as M,Ln as re,Lt as ie,M as ae,Mn as N,Mt as oe,N as se,Nn as ce,O as le,Ot as P,P as ue,Pn as F,Q as I,Qn as de,R as fe,Rn as pe,S as L,St as me,T as he,Tn as ge,Tt as _e,U as ve,Un as ye,Vn as be,W as xe,Wn as Se,X as Ce,Xn as we,Y as Te,Yn as R,Z as Ee,Zn as De,_ as Oe,_n as ke,_t as Ae,a as je,an as Me,ar as z,at as Ne,b as B,bt as Pe,c as V,cr as Fe,ct as Ie,d as H,dt as Le,er as U,et as W,f as G,ft as Re,g as ze,gn as Be,gt as Ve,h as He,hn as Ue,ht as We,i as Ge,ir as Ke,it as qe,j as Je,jn as Ye,k as Xe,kn as Ze,kt as Qe,lr as K,lt as q,mn as $e,mt as et,n as tt,nr as nt,nt as rt,o as it,or as at,ot,pn as st,pt as ct,q as lt,qn as J,r as ut,rr as Y,rt as dt,s as ft,sr as pt,st as X,tr as mt,tt as ht,u as gt,ur as _t,ut as vt,v as yt,vn as bt,vt as xt,w as St,wn as Ct,wt,x as Tt,xt as Et,y as Dt,yn as Ot,yt as kt,z as At,zn as jt}from"./three.core-CGGsHJAM.js";var Mt=Object.defineProperty,Nt=(e,t)=>{let n={};for(var r in e)Mt(n,r,{get:e[r],enumerable:!0});return t||Mt(n,Symbol.toStringTag,{value:`Module`}),n},Pt=e=>e*e*(3-2*e),Ft=class{p;constructor(e){this.p=e.map(([e,t,n])=>({x:e,y:t,z:n}))}at(e,t){let n=this.p.length-1,r=Math.min(Math.max(e,0),1)*n,i=Math.min(Math.floor(r),n-1),a=r-i,o=this.p,s=(e,t)=>({x:2*e.x-t.x,y:2*e.y-t.y,z:2*e.z-t.z}),c=i>0?o[i-1]:s(o[0],o[1]),l=o[i],u=o[i+1],d=i+2<=n?o[i+2]:s(o[n],o[n-1]),f=(e,t)=>Math.max(Math.sqrt(Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)),1e-4),p=0+f(c,l),m=p+f(l,u),h=m+f(u,d),g=p+(m-p)*a,_=(e,t,n,r)=>{let i=(g-n)/(r-n);return{x:e.x+(t.x-e.x)*i,y:e.y+(t.y-e.y)*i,z:e.z+(t.z-e.z)*i}},v=_(c,l,0,p),y=_(l,u,p,m),b=_(u,d,m,h),x=_(_(v,y,0,m),_(y,b,p,h),p,m);return t.x=x.x,t.y=x.y,t.z=x.z,t}},It=class{pos;tgt;keys;constructor(e){this.keys=e.keys;for(let e=1;e<this.keys.length;e++)if(this.keys[e].progress<=this.keys[e-1].progress)throw Error(`route keyframes must be strictly increasing`);this.pos=new Ft(this.keys.map(e=>e.position)),this.tgt=new Ft(this.keys.map(e=>e.target))}sample(e,t,n,r){let i=this.keys,a=i.length-1,o=e<0?0:e>1?1:e,s=0;for(;s<a-1&&o>i[s+1].progress;)s++;let c=i[s],l=i[s+1],u=Math.min(1,Math.max(0,(o-c.progress)/(l.progress-c.progress))),d=(s+u)/a;this.pos.at(d,t),this.tgt.at(d,n);let f=Pt(u);r.fov=c.fov+(l.fov-c.fov)*f,r.shift=(c.shift??0)+((l.shift??0)-(c.shift??0))*f,r.shiftX=(c.shiftX??0)+((l.shiftX??0)-(c.shiftX??0))*f}};function Lt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Rt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new j},probesMax:{value:new j},probesResolution:{value:new j}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},zt={basic:{uniforms:pt([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:pt([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:pt([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:pt([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:pt([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new H(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:pt([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:pt([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:pt([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:pt([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:pt([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:pt([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:pt([Q.common,Q.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:pt([Q.lights,Q.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};zt.physical={uniforms:pt([zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Bt={r:0,b:0,g:0},Vt=new Ie,Ht=new X;Ht.set(-1,0,0,0,1,0,0,0,1);function Ut(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new q(new it(1,1,1),new y({name:`BackgroundCubeMaterial`,uniforms:U(zt.backgroundCube.uniforms),vertexShader:zt.backgroundCube.vertexShader,fragmentShader:zt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ht),l.material.toneMapped=G.getTransfer(i.colorSpace)!==ge,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new wt(2,2),new y({name:`BackgroundMaterial`,uniforms:U(zt.background.uniforms),vertexShader:zt.background.vertexShader,fragmentShader:zt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==ge,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Bt,z(e)),n.buffers.color.setClear(Bt.r,Bt.g,Bt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Wt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Gt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Kt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(K(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function qt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Jt=4,Yt=6,Xt=20,Zt=256,Qt=new Et,$t=new H,en=null,tn=0,nn=0,rn=!1,an=new j,on=new j,sn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=an}=i;en=this._renderer.getRenderTarget(),tn=this._renderer.getActiveCubeFace(),nn=this._renderer.getActiveMipmapLevel(),rn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(en,tn,nn),this._renderer.xr.enabled=rn,e.scissorTest=!1,un(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),en=this._renderer.getRenderTarget(),tn=this._renderer.getActiveCubeFace(),nn=this._renderer.getActiveMipmapLevel(),rn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:I,minFilter:I,generateMipmaps:!1,type:M,format:ee,colorSpace:ht,depthBuffer:!1},r=ln(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ln(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=cn(r)),this._blurMaterial=fn(r,e,t),this._ggxMaterial=dn(r,e,t)}return r}_compileMaterial(e){let t=new q(new V,e);this._renderer.compile(t,Qt)}_sceneToCubeUV(e,t,n,r,i){let a=new me(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor($t),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new q(new it,new vt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy($t),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;un(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;un(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Qt)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Jt?n-d+Jt:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,un(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Qt),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,un(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Qt)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];un(t,3*l*(r>this._lodMax-Jt?r-this._lodMax+Jt:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Qt)}};function cn(e){let t=[],n=[],r=e,i=e-Jt+1+Yt;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?on.set(1,r,n):e===1?on.set(-n,1,-r):e===2?on.set(-n,r,1):e===3?on.set(-1,r,-n):e===4?on.set(-n,-1,r):on.set(n,r,-1),on.toArray(l,(e*6+t)*3)}}let u=new V;u.setAttribute(`position`,new ft(c,3)),u.setAttribute(`outputDirection`,new ft(l,3)),n.push(new q(u,null)),r>Jt&&r--}return{lodMeshes:n,sizeLods:t}}function ln(e,t,n){let r=new de(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function un(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function dn(e,t,n){return new y({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Zt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fn(e,t,n){return new y({name:`SphericalGaussianBlur`,defines:{SAMPLES:Xt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:hn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pn(){return new y({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:hn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function mn(){return new y({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hn(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var gn=class extends de{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new it(5,5,5),i=new y({name:`CubemapFromEquirect`,uniforms:U(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=I),new ze(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function _n(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new gn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function vn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_t(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?re:k)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function bn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Y(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Sn(e,t,n){let r=new WeakMap,i=new R;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new B(h,p,m,u);g.type=ae,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Cn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var wn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tn(e,t,n,r,i,a){let o=new de(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new V;l.setAttribute(`position`,new Je([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Je([0,2,0,0,2,0],2));let u=new Ue({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new q(l,u),f=new Et(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new de(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}),c=new de(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},G.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=wn[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var En=new F,Dn=new x(1,1),On=new B,kn=new Dt,An=new yt,jn=[],Mn=[],Nn=new Float32Array(16),Pn=new Float32Array(9),Fn=new Float32Array(4);function In(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jn[i];if(a===void 0&&(a=new Float32Array(i),jn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ln(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Rn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zn(e,t){let n=Mn[t];n===void 0&&(n=new Int32Array(t),Mn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ln(n,t))return;e.uniform2fv(this.addr,t),Rn(n,t)}}function Hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ln(n,t))return;e.uniform3fv(this.addr,t),Rn(n,t)}}function Un(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ln(n,t))return;e.uniform4fv(this.addr,t),Rn(n,t)}}function Wn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ln(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rn(n,t)}else{if(Ln(n,r))return;Fn.set(r),e.uniformMatrix2fv(this.addr,!1,Fn),Rn(n,r)}}function Gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ln(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rn(n,t)}else{if(Ln(n,r))return;Pn.set(r),e.uniformMatrix3fv(this.addr,!1,Pn),Rn(n,r)}}function Kn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ln(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rn(n,t)}else{if(Ln(n,r))return;Nn.set(r),e.uniformMatrix4fv(this.addr,!1,Nn),Rn(n,r)}}function qn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ln(n,t))return;e.uniform2iv(this.addr,t),Rn(n,t)}}function Yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ln(n,t))return;e.uniform3iv(this.addr,t),Rn(n,t)}}function Xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ln(n,t))return;e.uniform4iv(this.addr,t),Rn(n,t)}}function Zn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ln(n,t))return;e.uniform2uiv(this.addr,t),Rn(n,t)}}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ln(n,t))return;e.uniform3uiv(this.addr,t),Rn(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ln(n,t))return;e.uniform4uiv(this.addr,t),Rn(n,t)}}function tr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Dn.compareFunction=n.isReversedDepthBuffer()?518:515,a=Dn):a=En,n.setTexture2D(t||a,i)}function nr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||kn,i)}function rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||An,i)}function ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||On,i)}function ar(e){switch(e){case 5126:return Bn;case 35664:return Vn;case 35665:return Hn;case 35666:return Un;case 35674:return Wn;case 35675:return Gn;case 35676:return Kn;case 5124:case 35670:return qn;case 35667:case 35671:return Jn;case 35668:case 35672:return Yn;case 35669:case 35673:return Xn;case 5125:return Zn;case 36294:return Qn;case 36295:return $n;case 36296:return er;case 35678:case 36198:case 36298:case 36306:case 35682:return tr;case 35679:case 36299:case 36307:return nr;case 35680:case 36300:case 36308:case 36293:return rr;case 36289:case 36303:case 36311:case 36292:return ir}}function or(e,t){e.uniform1fv(this.addr,t)}function sr(e,t){let n=In(t,this.size,2);e.uniform2fv(this.addr,n)}function cr(e,t){let n=In(t,this.size,3);e.uniform3fv(this.addr,n)}function lr(e,t){let n=In(t,this.size,4);e.uniform4fv(this.addr,n)}function ur(e,t){let n=In(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dr(e,t){let n=In(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fr(e,t){let n=In(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pr(e,t){e.uniform1iv(this.addr,t)}function mr(e,t){e.uniform2iv(this.addr,t)}function hr(e,t){e.uniform3iv(this.addr,t)}function gr(e,t){e.uniform4iv(this.addr,t)}function _r(e,t){e.uniform1uiv(this.addr,t)}function vr(e,t){e.uniform2uiv(this.addr,t)}function yr(e,t){e.uniform3uiv(this.addr,t)}function br(e,t){e.uniform4uiv(this.addr,t)}function xr(e,t,n){let r=this.cache,i=t.length,a=zn(n,i);Ln(r,a)||(e.uniform1iv(this.addr,a),Rn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Dn:En;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sr(e,t,n){let r=this.cache,i=t.length,a=zn(n,i);Ln(r,a)||(e.uniform1iv(this.addr,a),Rn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||kn,a[e])}function Cr(e,t,n){let r=this.cache,i=t.length,a=zn(n,i);Ln(r,a)||(e.uniform1iv(this.addr,a),Rn(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||An,a[e])}function wr(e,t,n){let r=this.cache,i=t.length,a=zn(n,i);Ln(r,a)||(e.uniform1iv(this.addr,a),Rn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||On,a[e])}function Tr(e){switch(e){case 5126:return or;case 35664:return sr;case 35665:return cr;case 35666:return lr;case 35674:return ur;case 35675:return dr;case 35676:return fr;case 5124:case 35670:return pr;case 35667:case 35671:return mr;case 35668:case 35672:return hr;case 35669:case 35673:return gr;case 5125:return _r;case 36294:return vr;case 36295:return yr;case 36296:return br;case 35678:case 36198:case 36298:case 36306:case 35682:return xr;case 35679:case 36299:case 36307:return Sr;case 35680:case 36300:case 36308:case 36293:return Cr;case 36289:case 36303:case 36311:case 36292:return wr}}var Er=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ar(t.type)}},Dr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tr(t.type)}},Or=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},kr=/(\w+)(\])?(\[|\.)?/g;function Ar(e,t){e.seq.push(t),e.map[t.id]=t}function jr(e,t,n){let r=e.name,i=r.length;for(kr.lastIndex=0;;){let a=kr.exec(r),o=kr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ar(n,l===void 0?new Er(s,e,t):new Dr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Or(s),Ar(n,e)),n=e}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pr=37297,Fr=0;function Ir(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Lr=new X;function Rr(e){G._getMatrix(Lr,G.workingColorSpace,e);let t=`mat3( ${Lr.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case rt:return[t,`LinearTransferOETF`];case ge:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ir(e.getShaderSource(t),r)}return i}function Br(e,t){let n=Rr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Vr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hr(e,t){let n=Vr[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ur=new j;function Wr(){return G.getLuminanceCoefficients(Ur),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ur.x.toFixed(4)}, ${Ur.y.toFixed(4)}, ${Ur.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jr).join(`
`)}function Kr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jr(e){return e!==``}function Yr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qr(e){return e.replace(Zr,ei)}var $r=new Map;function ei(e,t){let n=Z[t];if(n===void 0){let e=$r.get(t);if(e!==void 0)n=Z[e],K(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Qr(n)}var ti=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ni(e){return e.replace(ti,ri)}function ri(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ii(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ai={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function oi(e){return ai[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var si={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function ci(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:si[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var li={302:`ENVMAP_MODE_REFRACTION`};function ui(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:li[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var di={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:di[e.combine]||`ENVMAP_BLENDING_NONE`}function pi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function mi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=oi(n),l=ci(n),u=ui(n),d=fi(n),f=pi(n),p=Gr(n),m=Kr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jr).join(`
`),_.length>0&&(_+=`
`)):(g=[ii(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jr).join(`
`),_=[ii(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:Hr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Br(`linearToOutputTexel`,n.outputColorSpace),Wr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jr).join(`
`)),o=Qr(o),o=Yr(o,n),o=Xr(o,n),s=Qr(s),s=Yr(s,n),s=Xr(s,n),o=ni(o),s=ni(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Nr(i,i.VERTEX_SHADER,y),S=Nr(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=zr(i,x,`vertex`),n=zr(i,S,`fragment`);Y(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Mr(i,h),T=qr(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Pr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var hi=0,gi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _i(e),t.set(e,n)),n}},_i=class{constructor(e){this.id=hi++,this.code=e,this.usedTimes=0}};function vi(e){return e===1030||e===37490||e===36285}function yi(e,t,n,r,i,a){let o=new lt,s=new gi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(C){let e=zt[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,M=!!i.map,re=!!i.matcap,ie=!!x,ae=!!i.aoMap,N=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,F=i.anisotropy>0,I=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,L=i.sheen>0,me=i.transmission>0,he=F&&!!i.anisotropyMap,ge=I&&!!i.clearcoatMap,_e=I&&!!i.clearcoatNormalMap,ve=I&&!!i.clearcoatRoughnessMap,ye=pe&&!!i.iridescenceMap,be=pe&&!!i.iridescenceThicknessMap,xe=L&&!!i.sheenColorMap,Se=L&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,R=me&&!!i.transmissionMap,Ee=me&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let z={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:te,instancingColor:te&&h.instanceColor!==null,instancingMorph:te&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:N,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&vi(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:F,anisotropyMap:he,clearcoat:I,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:L,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:me,transmissionMap:R,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:N&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:le&&m(i.emissiveMap.channel),metalnessMapUv:P&&m(i.metalnessMap.channel),roughnessMapUv:ue&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(i.sheenRoughnessMap.channel),specularMapUv:Ce&&m(i.specularMap.channel),specularColorMapUv:we&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:R&&m(i.transmissionMap.channel),thicknessMapUv:Ee&&m(i.thicknessMap.channel),alphaMapUv:Oe&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||F),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||Oe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=zt[t];n=pe.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new mi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function bi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function xi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Si(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ci(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||xi),r.length>1&&r.sort(t||Si),i.length>1&&i.sort(t||Si)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function wi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ci,e.set(t,[i])):n>=r.length?(i=new Ci,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ti(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new j,color:new H};break;case`SpotLight`:n={position:new j,direction:new j,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new j,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new j,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new j,halfWidth:new j,halfHeight:new j}}return e[t.id]=n,n}}}function Ei(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Di=0;function Oi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ki(e){let t=new Ti,n=Ei(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new j);let i=new j,a=new Ie,o=new Ie;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Oi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Di++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ai(e){let t=new ki(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ji(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ai(e),t.set(n,[a])):r>=i.length?(a=new Ai(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ni=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Pi=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Fi=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Ii=new Ie,Li=new j,Ri=new j;function zi(e,t,n){let r=new ue,i=new J,a=new J,o=new R,s=new Le,c=new Re,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new y({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:Mi,fragmentShader:Ni}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new V;m.setAttribute(`position`,new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new de(i.x,i.y,{format:st,type:M,minFilter:I,magFilter:I,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new x(i.x,i.y,ae),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=St,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve}else l.isPointLight?(d.map=new gn(i.x),d.map.depthTexture=new Oe(i.x,ye)):(d.map=new de(i.x,i.y),d.map.depthTexture=new x(i.x,i.y,ye)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=St,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=I,d.map.depthTexture.magFilter=I):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Li.setFromMatrixPosition(l.matrixWorld),e.position.copy(Li),Ri.copy(e.position),Ri.add(Pi[t]),e.up.copy(Fi[t]),e.lookAt(Ri),e.updateMatrixWorld(),n.makeTranslation(-Li.x,-Li.y,-Li.z),Ii.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ii,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new de(i.x,i.y,{format:st,type:M}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Bi(e,t){function n(){let t=!1,n=new R,r=null,i=new R(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ot[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,ee=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(M)[1]),te=ne>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),oe=new R().fromArray(ae),se=new R().fromArray(N);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),P(e.CULL_FACE),L(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function F(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function I(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Y(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Y(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Y(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Y(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(te&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(ee!==n||A!==r)&&(ee=n,A=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function ye(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+j-1),re!==t&&(e.activeTexture(t),re=t)}function xe(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+j-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Se(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function z(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function B(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function V(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Fe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,ee=null,A=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:F,drawBuffers:I,useProgram:de,setBlending:L,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,pixelStorei:Ne,getParameter:z,updateUBOMapping:V,uniformBlockBinding:Fe,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:B,viewport:Pe,reset:Ie}}function Vi(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new J,d=new WeakMap,f=new Set,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function g(e,t){return h?new OffscreenCanvas(e,t):nt(`canvas`)}function _(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=g(n,a));let o=t?g(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function v(e){return e.generateMipmaps}function y(t){e.generateMipmap(t)}function b(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rt:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function S(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function C(e,t){return v(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),E(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&f.delete(t)}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),O(t)}function E(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&D(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function D(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function O(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let k=0;function ee(){k=0}function A(){return k}function j(e){k=e}function te(){let e=k;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),k+=1,e}function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function M(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ie(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let N={[bt]:e.REPEAT,[gt]:e.CLAMP_TO_EDGE,[We]:e.MIRRORED_REPEAT},oe={[Ve]:e.NEAREST,[xt]:e.NEAREST_MIPMAP_NEAREST,[Ae]:e.NEAREST_MIPMAP_LINEAR,[I]:e.LINEAR,[W]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&K(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,N[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,w));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&D(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function P(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=P(n.start,r.width,4),c=P(t.start,r.width,4);n.start<=i+1&&a===c&&P(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function F(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=_(o.image,!1,i.maxTextureSize);t=Te(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=x(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,b=o.isVideoTexture!==!0,w=d.__version===void 0||l===!0,T=u.dataReady,E=C(o,t);if(o.isDepthTexture)m=S(o.format===he,o.type),w&&(b?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){b&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else b?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){b&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(b){if(T){if(o.layerUpdates.size>0){let t=Ke(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{b&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(b){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ke(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)b?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(b)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(b&&w){let t=R(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(b){if(w){let r=R(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);v(o)&&y(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=_(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),b=a.convert(o.type),S=x(o.internalFormat,g,b,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=C(o,h);ce(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,b,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,g,b,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=R(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,b,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,m[t].width,m[t].height,0,g,b,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,b,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,g,b,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,b,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g,b,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,b,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,g,b,i.image[t])}}}v(o)&&y(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=x(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=S(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=x(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,w)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else M(i.depthTexture,0);let u=l.__webglTexture,d=Se(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)L(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?L(i.__webglFramebuffer[0],t,0):L(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)}function _e(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,T);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=x(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);v(i)&&y(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),v(a)&&y(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);v(i)&&y(r),n.unbindTexture()}t.depthBuffer&&me(t)}function ve(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(v(a)){let t=b(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),y(t),n.unbindTexture()}}}let ye=[],be=[];function xe(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,be.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(ye.push(l),be.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Y(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=ee,this.getTextureUnits=A,this.setTextureUnits=j,this.setTexture2D=M,this.setTexture2DArray=re,this.setTexture3D=ie,this.setTextureCube=ae,this.rebindTextures=ge,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ce,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Hi(e,t){function n(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ui=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xe(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new y({vertexShader:Ui,fragmentShader:Wi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ki=class extends le{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new Gi,_={},v=t.getContextAttributes(),y=null,b=null,S=[],C=[],w=new J,T=null,E=null,D=new me;D.viewport=new R;let O=new me;O.viewport=new R;let k=[D,O],A=new ut,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new u,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new u,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new u,S[e]=t),t.getHandSpace()};function M(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}te=null,ne=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?he:St,a=v.stencil?be:ye);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new de(f.textureWidth,f.textureHeight,{format:ee,type:jt,depthTexture:new x(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new de(p.framebufferWidth,p.framebufferHeight,{format:ee,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}let ae=new j,N=new j;function se(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),N.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(N),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(te!==A.near||ne!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,ne=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?se(A,D,O):A.projectionMatrix.copy(D.projectionMatrix),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let P=null;function ue(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new me,o.layers.enable(n),o.viewport=new R,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Xe,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new Lt;F.setAnimationLoop(ue),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},qi=new Ie,Ji=new X;Ji.set(-1,0,0,0,1,0,0,0,1);function Yi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,z(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(qi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ji),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Xi(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return Y(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Zi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function $i(){return Qi===null&&(Qi=new Tt(Zi,16,16,st,M),Qi.name=`DFG_LUT`,Qi.minFilter=I,Qi.magFilter=I,Qi.wrapS=gt,Qi.wrapT=gt,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var ea=class{constructor(e={}){let{canvas:t=mt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=jt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([ie,$e,ke]),_=new Set([jt,ye,ne,be,Se,E]),v=new Uint32Array(4),y=new Int32Array(4),b=new j,x=null,S=null,C=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,k=null,ee=null,A=null,te=null;this._outputColorSpace=Ct;let re=0,ae=0,N=null,oe=-1,se=null,ce=new R,le=new R,P=null,F=new H(0),I=0,fe=t.width,pe=t.height,L=1,me=null,he=null,ge=new R(0,0,fe,pe),_e=new R(0,0,fe,pe),ve=!1,xe=new ue,Ce=!1,we=!1,Te=new Ie,Ee=new j,Oe=new R,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return N===null?L:1}let z=n;function Ne(e,n){return t.getContext(e,n)}let B,Pe,V,Le,U,W,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,q,et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,rt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),z===null){let t=`webgl2`;if(z=Ne(t,e),z===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Y(`WebGLRenderer: `+e.message),e}function tt(){B=new vn(z),B.init(),Qe=new Hi(z,B),Pe=new Kt(z,B,e,Qe),V=new Bi(z,B),Pe.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),ee=z.createFramebuffer(),A=z.createFramebuffer(),te=z.createFramebuffer(),Le=new xn(z),U=new bi,W=new Vi(z,B,V,U,Pe,Qe,Le),Re=new _n(D),ze=new Rt(z),q=new Wt(z,ze),Be=new yn(z,ze,Le,q),Ve=new Cn(z,Be,ze,q,Le),Ye=new Sn(z,Pe,W),Ke=new qt(U),He=new yi(D,Re,B,Pe,q,Ke),Ue=new Yi(D,U),We=new wi,Ge=new ji(B),Je=new Ut(D,Re,V,Ve,m,s),qe=new zi(D,Ve,Pe),et=new Xi(z,Le,Pe,V),Xe=new Gt(z,B,Le),Ze=new bn(z,B,Le),Le.programs=He.programs,D.capabilities=Pe,D.extensions=B,D.properties=U,D.renderLists=We,D.shadowMap=qe,D.state=V,D.info=Le}h!==1009&&(T=new Tn(h,t.width,t.height,o,r,i));let nt=new Ki(D,z);this.xr=nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){nt.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*L,pe*L).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)Y(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),V.viewport(ce.copy(ge).multiplyScalar(L).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.scissor(le.copy(_e).multiplyScalar(L).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){V.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=g.has(t)}if(e){let e=N.texture.type,t=_.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,z.clearBufferiv(z.COLOR,0,y))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Je.dispose(),We.dispose(),Ge.dispose(),U.dispose(),Re.dispose(),Ve.dispose(),q.dispose(),et.dispose(),He.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,ft),nt.removeEventListener(`sessionend`,pt),X.stop()};function rt(e){e.preventDefault(),at(`WebGLRenderer: Context Lost.`),O=!0}function it(){at(`WebGLRenderer: Context Restored.`),O=!1;let e=Le.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;tt(),Le.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function ot(e){Y(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),U.remove(e)}function lt(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;q.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=ze.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Me()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function J(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),Ce===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),S=Ge.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),Ce===!0&&Ke.setGlobalState(this.clippingPlanes,t),k!==null&&qe.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];J(o,n,t,e),r.add(o)}else J(i,n,t,e),r.add(i)}}),S=w.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){X.stop()}function pt(){X.start()}let X=new Lt;X.setAnimationLoop(dt),typeof self<`u`&&X.setContext(self),this.setAnimationLoop=function(e){ut=e,nt.setAnimationLoop(e),e===null?X.stop():X.start()},nt.addEventListener(`sessionstart`,ft),nt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Y(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;k!==null&&k.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=T!==null&&(N===null||n)&&T.begin(D,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,N),S=Ge.get(e,w.length),S.init(t),S.state.textureUnits=W.getTextureUnits(),w.push(S),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),xe.setFromProjectionMatrix(Te,De,t.reversedDepth),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),x=We.get(e,C.length),x.init(),C.push(x),nt.enabled===!0&&nt.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,D.sortObjects)}ht(e,t,0,D.sortObjects),x.finish(),k!==null&&k.updateLights(S.state.lightsArray),D.sortObjects===!0&&x.sort(me,he),je=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,je&&Je.addToRenderList(x,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ke.beginShadows();let i=S.state.shadowsArray;if(qe.render(i,e,t),Ce===!0&&Ke.endShadows(),(r&&T.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];_t(n,r,e,a)}je&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(x,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),je&&Je.render(e),gt(x,e,t)}N!==null&&ae===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&T.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),q.resetDefaultState(),oe=-1,se=null,w.pop(),w.length>0?(S=w[w.length-1],W.setTextureUnits(S.state.textureUnits),Ce===!0&&Ke.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,C.pop(),x=C.length>0?C[C.length-1]:null,k!==null&&k.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)S.pushLightProbeGrid(e);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(xe)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Ve.update(e),a=e.material;a.visible&&x.push(e,i,a,n,Oe.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(xe))){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&x.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&x.push(e,i,a,n,Oe.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),Ce===!0&&Ke.setGlobalState(D.clippingPlanes,n),r&&V.viewport(ce.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new de(1,1,{generateMipmaps:!0,type:e?M:jt,minFilter:l,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),u=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(F),I=D.getClearAlpha(),I<1&&D.setClearColor(16777215,.5),D.clear(),je&&Je.render(n);let d=D.toneMapping;D.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),Ce===!0&&Ke.setGlobalState(D.clippingPlanes,r),vt(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,u),D.setClearColor(F,I),f!==void 0&&(r.viewport=f),D.toneMapping=d}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function bt(e,t,n){t.isScene!==!0&&(t=Ae);let r=U.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return St(e,s),d}else s.uniforms=He.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,D),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),St(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=S.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function xt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Mr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function St(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];b.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(b))return n}return null}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Ae),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?D.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=S.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===oe;Ke.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=S.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=bt(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,x,v));let C=!1,w=!1,T=!1,E=x.getUniforms(),O=v.uniforms;if(V.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==oe&&(oe=r.id,w=!0),v.needsLights){let e=wt(S.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,W),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,W),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,W));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ye.update(i,n,x),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=$i()),w){if(E.setValue(z,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&Et(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,L,pe,S.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;O.probesSH.value=e.texture,O.probesMin.value.copy(e.boundingBox.min),O.probesMax.value.copy(e.boundingBox.max),O.probesResolution.value.copy(e.resolution)}Mr.upload(z,xt(v),O,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Mr.upload(z,xt(v),O,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,x),et.bind(n,x)}}return x}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,re=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),P=e.scissorTest,V.viewport(ce),V.scissor(le),V.setScissorTest(P),oe=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),P=e.scissorTest}else ce.copy(ge).multiplyScalar(L).floor(),le.copy(_e).multiplyScalar(L).floor(),P=ve;if(n!==0&&(r=ee),V.bindFramebuffer(z.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ce),V.scissor(le),V.setScissorTest(P),i){let r=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Ot(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{let e=N===null?null:U.get(N).__webglFramebuffer;V.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Qe.convert(l),Qe.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=N===null?null:U.get(N).__webglFramebuffer;V.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Fe(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=z.TEXTURE_2D),V.activeTexture(z.TEXTURE0),V.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(z.UNPACK_ROW_LENGTH),b=V.getParameter(z.UNPACK_IMAGE_HEIGHT),x=V.getParameter(z.UNPACK_SKIP_PIXELS),S=V.getParameter(z.UNPACK_SKIP_ROWS),C=V.getParameter(z.UNPACK_SKIP_IMAGES);V.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(z.UNPACK_SKIP_PIXELS,l),V.pixelStorei(z.UNPACK_SKIP_ROWS,u),V.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);V.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);V.bindFramebuffer(z.READ_FRAMEBUFFER,A),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(z.UNPACK_ROW_LENGTH,y),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(z.UNPACK_SKIP_PIXELS,x),V.pixelStorei(z.UNPACK_SKIP_ROWS,S),V.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ae=0,N=null,V.reset(),q.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return De}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},ta=4194304,na=15e5,ra={strong:{pixels:3e6,bytes:100663296},weak:{pixels:15e5,bytes:67108864}},ia=e=>e>=1.75?2:4,aa=(e,t)=>e!==void 0&&Number.isFinite(e)&&e>0?e:t,oa=e=>Math.max(1,Math.min(2**53-1,Math.floor(aa(e,1)))),sa=(e,t)=>!(e>=2||t>=2),ca=(e,t,n=1)=>{let r=Math.min(5,oa(n)),i=[];for(let n=0;n<6-r&&(e=Math.max(1,Math.floor(e/2**(n===0?r:1))),t=Math.max(1,Math.floor(t/2**(n===0?r:1))),!(Math.min(e,t)<8&&n>0));n++)i.push({width:e,height:t});return i},la=(e,t,n,r,i=!0,a=1)=>{let o=n===`r11`?4:8,s=r>=2?Math.floor(r):0,c=e*t*(o+4+(o+4)*s),l=i?ca(e,t,a).reduce((e,t)=>e+t.width*t.height*o,0):0;return{scene:c,bloom:l,total:c+l}},ua=(e,t,n,r)=>e*t*(12+(n>=2?8*n:0)+(r?4:0)),da=e=>{let t=oa(e.cssW),n=oa(e.cssH),r=aa(e.requestedDpr,1),i=Math.min(1,aa(e.resolutionScale,1)),a=e.limits,o=Math.min(aa(a?.maxTextureSize,16384),aa(a?.maxRenderbufferSize,16384),aa(a?.maxViewportDims[0],16384)),s=Math.min(aa(a?.maxTextureSize,16384),aa(a?.maxRenderbufferSize,16384),aa(a?.maxViewportDims[1],16384)),c=e.lightCanvas?na:ta,l=Math.min(r,Math.sqrt(c/(t*n)),o/t,s/n),u=l*i;e.canvasCeiling&&(u=Math.min(u,e.canvasCeiling.width/t,e.canvasCeiling.height/n));let d=e.strong?ra.strong:ra.weak,f=Math.min(l,e.strong?2:1.5,aa(e.postCap,1/0),Math.sqrt(d.pixels/(t*n))),p=e=>({width:oa(t*e),height:oa(n*e)}),m=t=>{let n=p(t);return la(n.width,n.height,e.format,e.budgetSamples??e.samples,!0,e.bloomFirst).total<=d.bytes};if(!m(f)){let e=0;for(let t=0;t<40;t++){let t=(e+f)/2;m(t)?e=t:f=t}f=e}let h=p(f*i);e.post&&(u=Math.min(u,f*i));let g={width:oa(t*u),height:oa(n*u)},_=sa(e.post?e.samples:0,e.canvasSamples??0);return{canvas:{...g,dpr:u,bytes:ua(g.width,g.height,e.canvasSamples??0,_)},post:{...h,bytes:la(h.width,h.height,e.format,e.samples,e.bloomEnabled??!0,e.bloomFirst)},frameAA:_}},fa=(e,t)=>({mode:e<3?`hdr`:e===3?`direct`:`poster`,samples:e<2?t:0,scale:.75}),pa={threshold:2.5,cap:6,knee:1,strength:.2,radius:1,ca:.5},ma={vkLens:{value:new R(0,0,1,1)},vkScreen:{value:new J(1,1)},vkLensVig:{value:0},vkNoise:{value:new R(0,0,0,1)},vkSeed:{value:new J},vkDither:{value:0},vkWB:{value:new j},vkWBm:{value:new X().set(0,0,0,0,0,0,0,0,0)},vkGrade:{value:new J}},ha={full:{lens:.2,noiseA:639e-7,noiseB:64e-8,cell:1.3,dither:1/255},light:{lens:.2,noiseA:498e-7,noiseB:48e-8,cell:1.3,dither:1/255}},ga=`
uniform vec4 vkLens;
uniform vec2 vkScreen;
uniform float vkLensVig;
uniform vec4 vkNoise;
uniform vec2 vkSeed;
uniform float vkDither;
// interleaved gradient noise (Jimenez 2014: blue-ish, no texture) + three independent white values from ONE hash (Hoskins hash32; offsets of IGN would be correlated)
float vkIgn( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec3 vkHash3( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) ); p3 += dot( p3, p3.yxz + 33.33 ); return fract( ( p3.xxy + p3.yzz ) * p3.zyx ); }
vec4 vkRnd; // this fragment's random values (IGN, hash x3), drawn once in vkCamera, reused by the dither
// residual lens shading (cos^4 of the ray angle about the optical axis) and the sensor's noise, in scene-linear light BEFORE the curve
vec3 vkCamera( vec3 c, float exposure ) {
	vec2 t = vkLens.xy + ( gl_FragCoord.xy * vkScreen * 2.0 - 1.0 ) * vkLens.zw;
	float k = 1.0 + dot( t, t );
	c *= 1.0 - vkLensVig + vkLensVig / ( k * k );
#ifndef VK_NO_GRAIN
	// Poisson-Gaussian: sigma^2 = a Y + b of the exposed signal, x the room's gain; luma-heavy (chroma 20 %), one value per grain cell (~1.3 device px)
	vec2 cell = floor( gl_FragCoord.xy / max( vkNoise.w, 1.0 ) ) + vkSeed;
	vkRnd = vec4( vkIgn( cell ), vkHash3( cell ) );
	float y = max( dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ) * exposure, 0.0 );
	float sig = sqrt( vkNoise.x * y + vkNoise.y ) * vkNoise.z / max( exposure, 1e-6 );
	float nY = ( vkRnd.x + vkRnd.y - 1.0 ) * 2.449; // triangular, unit variance
	vec2 nC = ( vkRnd.zw - 0.5 ) * 0.69; // 0.2 of the luma sigma, independent of it
	c = max( c + sig * vec3( nY + nC.x, nY - 0.5 * ( nC.x + nC.y ), nY + nC.y ), 0.0 );
#endif
	return c;
}
// 1 LSB triangular dither in the output encoding (after sRGB): two more values decorrelated from the grain's (cheap remix of the same draw)
vec3 vkDitherOut( vec3 c ) {
	return c + ( fract( vkRnd.x * 7.13 + vkRnd.w ) + fract( vkRnd.y * 3.71 + vkRnd.z ) - 1.0 ) * vkDither;
}
`,_a=/led|screen/i,va=(e,t)=>{let n=Object.entries(e).filter(([e,t])=>t>=1&&!_a.test(e)).map(([,e])=>e*t);if(!n.length)return null;let r=Math.min(...n);return{threshold:.35*r,knee:.0875*r,cap:.6*r}},ya=.65,ba=`
varying vec2 vUv;
void main() {
	vUv = position.xy * 0.5 + 0.5;
	gl_Position = vec4( position.xy, 0.0, 1.0 );
}`,xa=`
uniform sampler2D tIn;
uniform vec2 texel;
uniform float threshold;
uniform float knee;
uniform float cap;
uniform float exposure;
varying vec2 vUv;
vec3 tap( vec2 o ) { return texture2D( tIn, vUv + o * texel ).rgb; }
#ifdef PREFILTER
vec3 pf( vec3 c ) {
	float br = max( c.r, max( c.g, c.b ) ) * exposure;
	float s = clamp( br - threshold + knee, 0.0, 2.0 * knee );
	s = s * s / ( 4.0 * knee + 1e-5 );
	float ex = max( s, br - threshold );
	return c * ( min( ex, cap ) / max( br, 1e-5 ) );
}
float karis( vec3 c ) { return 1.0 / ( 1.0 + dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ) * exposure ); }
#endif
void main() {
	vec3 a = tap( vec2( -2.0, 2.0 ) ), b = tap( vec2( 0.0, 2.0 ) ), c = tap( vec2( 2.0, 2.0 ) );
	vec3 d = tap( vec2( -2.0, 0.0 ) ), e = tap( vec2( 0.0, 0.0 ) ), f = tap( vec2( 2.0, 0.0 ) );
	vec3 g = tap( vec2( -2.0, -2.0 ) ), h = tap( vec2( 0.0, -2.0 ) ), i = tap( vec2( 2.0, -2.0 ) );
	vec3 j = tap( vec2( -1.0, 1.0 ) ), k = tap( vec2( 1.0, 1.0 ) ), l = tap( vec2( -1.0, -1.0 ) ), m = tap( vec2( 1.0, -1.0 ) );
#ifdef PREFILTER
	a = pf( a ); b = pf( b ); c = pf( c ); d = pf( d ); e = pf( e ); f = pf( f ); g = pf( g ); h = pf( h ); i = pf( i ); j = pf( j ); k = pf( k ); l = pf( l ); m = pf( m );
	// Karis average: a lone very bright texel must not flicker in motion
	vec3 g0 = ( a + b + d + e ) * 0.25, g1 = ( b + c + e + f ) * 0.25, g2 = ( d + e + g + h ) * 0.25, g3 = ( e + f + h + i ) * 0.25, g4 = ( j + k + l + m ) * 0.25;
	float w0 = 0.125 * karis( g0 ), w1 = 0.125 * karis( g1 ), w2 = 0.125 * karis( g2 ), w3 = 0.125 * karis( g3 ), w4 = 0.5 * karis( g4 );
	gl_FragColor = vec4( ( g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4 ) / ( w0 + w1 + w2 + w3 + w4 ), 1.0 );
#else
	gl_FragColor = vec4( ( a + c + g + i ) * 0.03125 + ( b + d + f + h ) * 0.0625 + e * 0.125 + ( j + k + l + m ) * 0.125, 1.0 );
#endif
}`,Sa=`
uniform sampler2D tIn;
uniform vec2 texel;
uniform float radius;
uniform float falloff;
varying vec2 vUv;
void main() {
	vec2 o = texel * radius;
	vec3 s = texture2D( tIn, vUv ).rgb * 4.0;
	s += ( texture2D( tIn, vUv + vec2( -o.x, 0.0 ) ).rgb + texture2D( tIn, vUv + vec2( o.x, 0.0 ) ).rgb + texture2D( tIn, vUv + vec2( 0.0, -o.y ) ).rgb + texture2D( tIn, vUv + vec2( 0.0, o.y ) ).rgb ) * 2.0;
	s += texture2D( tIn, vUv - o ).rgb + texture2D( tIn, vUv + o ).rgb + texture2D( tIn, vUv + vec2( -o.x, o.y ) ).rgb + texture2D( tIn, vUv + vec2( o.x, -o.y ) ).rgb;
	gl_FragColor = vec4( s * 0.0625 * falloff, 1.0 );
}`,Ca=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float bloom;
uniform float caUv;
${ga}
varying vec2 vUv;
void main() {
	// lateral CA: red a touch outward, blue inward, growing with r^2 (caUv = corner displacement / half-diagonal, uv)
	vec2 d = vUv - 0.5;
	float rr = dot( d, d ) * 2.0;
	vec3 c = texture2D( tScene, vUv ).rgb;
	if ( rr > 0.2 ) { c.r = texture2D( tScene, vUv + d * rr * caUv ).r; c.b = texture2D( tScene, vUv - d * rr * caUv ).b; } // the middle shifts < 0.1 px: no taps
	c += texture2D( tBloom, vUv ).rgb * bloom;
#ifdef TONE_MAPPING
	c = vkCamera( c, toneMappingExposure );
#else
	c = vkCamera( c, 1.0 );
#endif
	gl_FragColor = vec4( c, 1.0 );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	gl_FragColor.rgb = vkDitherOut( gl_FragColor.rgb );
}`,wa=(e,t,n)=>{if(!(n>=2))return{format:t,samples:0};let r=t=>{try{return Array.from(e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES)??[])}catch{return[]}},i=r(e.DEPTH_COMPONENT24),a=t=>Math.max(0,...r(t===`r11`?e.R11F_G11F_B10F:e.RGBA16F).filter(e=>e>=2&&e<=n&&i.includes(e))),o=a(t);if(o>=2)return{format:t,samples:o};let s=t===`r11`?`half`:`r11`,c=a(s);return c>=2?{format:s,samples:c}:{format:t,samples:0}},Ta=(e,t)=>{let n=e.getContext(),r=e.properties.get(t),i=r.__webglFramebuffer;if(!i||typeof i!=`object`||Array.isArray(i))return!1;let a=[i],o=e.extensions.has(`WEBGL_multisampled_render_to_texture`)&&r.__useRenderToTexture!==!1;if(t.samples>=2&&!o){let e=r.__webglMultisampledFramebuffer;if(!e||typeof e!=`object`||Array.isArray(e))return!1;a.push(e)}let s=n.getParameter(n.READ_FRAMEBUFFER_BINDING),c=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING);try{let e=!0;for(let t of a)n.bindFramebuffer(n.FRAMEBUFFER,t),e=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&e;return e}finally{n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c)}},Ea=(e,t,n)=>{let r=typeof t==`number`&&Number.isFinite(t)&&t>0&&t<1?t:.25,i=n>=2,a=i?0:r;e.userData.vkCoverageCutoff=r,(e.alphaTest!==a||e.alphaToCoverage!==i||e.transparent)&&(e.alphaTest=a,e.alphaToCoverage=i,e.transparent=!1,e.needsUpdate=!0)},Da=(e,t,n,r)=>{for(let t of e.info.programs??[])`isReady`in t&&typeof t.isReady==`function`&&!t.isReady()||t.getUniforms();let i=n.layers.mask,a=[],o=t.visible;try{t.traverse(e=>{let t=e;t.isMesh&&t.frustumCulled&&(a.push(t),t.frustumCulled=!1)}),t.visible=!0,n.layers.enableAll(),r()}finally{t.visible=o,n.layers.mask=i;for(let e of a)e.frustumCulled=!0}},Oa=(e,t,n)=>{let r=e.getRenderTarget(),i=e.getViewport(new R);try{e.setRenderTarget(null),e.setViewport(0,0,2,2),Da(e,t,n,()=>e.render(t,n))}finally{e.setViewport(i),e.setRenderTarget(r)}},ka=class{renderer;params;fmt;samples;quad;scene=new S;cam=new Et(-1,1,1,-1,0,1);rt;mips=[];prefilter;down;up;final;w=2;h=2;bloomFirst;broken=!1;bloomEnabled=!0;sized=!1;disposed=!1;sceneCalls=0;constructor(e,t){this.renderer=e,this.params={...pa,...t.params},this.bloomFirst=Math.min(5,Math.max(1,Math.round(t.bloomFirst??1)));let n=wa(e.getContext(),t.format??`r11`,Math.min(t.samples,e.capabilities.maxSamples));this.fmt=n.format,this.samples=n.samples;let r=new V;r.setAttribute(`position`,new ft(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i={vertexShader:ba,depthTest:!1,depthWrite:!1,toneMapped:!1},a=(e,t,n)=>new y({...i,fragmentShader:e,uniforms:t,...n?{defines:n}:{}});this.prefilter=a(xa,{tIn:{value:null},texel:{value:new J},threshold:{value:0},knee:{value:0},cap:{value:0},exposure:{value:1}},{PREFILTER:``}),this.down=a(xa,{tIn:{value:null},texel:{value:new J},threshold:{value:0},knee:{value:0},cap:{value:0},exposure:{value:1}}),this.up=a(Sa,{tIn:{value:null},texel:{value:new J},radius:{value:1},falloff:{value:ya}}),this.up.blending=5,this.up.blendEquation=100,this.up.blendSrc=201,this.up.blendDst=201,this.final=new y({vertexShader:ba,fragmentShader:Ca,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},tBloom:{value:null},bloom:{value:1},caUv:{value:0},...ma}}),this.quad=new q(r,this.prefilter),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.rt=this.makeScene(2,2)}type(){return this.fmt===`r11`?h:M}makeScene(e,t){let n=new de(e,t,{type:this.type(),format:this.fmt===`r11`?Me:ee,samples:this.samples,resolveDepthBuffer:!1,depthBuffer:!0,stencilBuffer:!1,minFilter:I,magFilter:I,generateMipmaps:!1});return n.texture.name=`post.scene`,n}get width(){return this.w}get height(){return this.h}get format(){return this.fmt}get multisamples(){return this.samples}setSamples(e){this.samples=e>=2?e:0,this.rt.dispose(),this.rt=this.makeScene(this.w,this.h),this.sized=!1}degrade(){return this.samples<2?!1:(this.setSamples(0),!0)}setSize(e,t,n=!0){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),e===this.w&&t===this.h&&n===this.bloomEnabled&&this.sized)return!1;this.w=e,this.h=t,this.bloomEnabled=n,this.sized=!0,this.rt.setSize(e,t);for(let e of this.mips)e.dispose();if(this.mips=[],n)for(let[n,r]of ca(e,t,this.bloomFirst).entries()){let e=new de(r.width,r.height,{type:this.type(),format:this.fmt===`r11`?Me:ee,depthBuffer:!1,minFilter:I,magFilter:I,generateMipmaps:!1});e.texture.name=`post.bloom${n}`,this.mips.push(e)}return!0}healthy(){if(this.broken||this.disposed)return!1;let e=this.renderer,t=e.getContext(),n=e.getRenderTarget(),r=t.getParameter(t.READ_FRAMEBUFFER_BINDING),i=t.getParameter(t.DRAW_FRAMEBUFFER_BINDING),a=!0;try{for(let t of[this.rt,...this.mips])e.setRenderTarget(t),a=Ta(e,t)&&a;for(let e=0,n=t.getError();e<8&&n!==t.NO_ERROR;e++,n=t.getError())a=!1;return a&&!t.isContextLost()}catch{return!1}finally{e.setRenderTarget(n),t.bindFramebuffer(t.READ_FRAMEBUFFER,r),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i),e.state.bindFramebuffer(t.READ_FRAMEBUFFER,r),e.state.bindFramebuffer(t.DRAW_FRAMEBUFFER,i)}}breakForTest(){this.broken=!0}memoryMB(){let{scene:e,bloom:t,total:n}=la(this.w,this.h,this.fmt,this.samples,this.bloomEnabled,this.bloomFirst),r=e=>Math.round(e/1048576*10)/10;return{total:r(n),scene:r(e),bloom:r(t)}}blit(e,t){let n=this.renderer;this.quad.material=e,n.setRenderTarget(t),n.render(this.scene,this.cam)}async compileAsync(e,t){let n=this.renderer,r=n.getRenderTarget();n.setRenderTarget(this.rt);let i;try{i=Promise.all([n.compileAsync(e,t),...this.compilePasses()])}finally{n.setRenderTarget(r)}await i}compilePasses(){let e=this.renderer,t=this.quad.material,n=this.mips[0],r=[...n?[this.prefilter,this.down,this.up].map(e=>[e,n]):[],[this.final,null]];try{return r.map(([t,n])=>(this.quad.material=t,e.setRenderTarget(n),e.compileAsync(this.scene,this.cam)))}finally{this.quad.material=t}}warm(e,t,n){let r=this.renderer,i=r.getRenderTarget(),a=this.makeScene(2,2),o=n&&this.samples?this.makeScene(2,2):null;o&&(o.samples=0);try{Da(r,e,t,()=>{r.setRenderTarget(a),r.render(e,t),o&&(r.setRenderTarget(o),r.render(e,t))})}finally{r.setRenderTarget(i),a.dispose(),o?.dispose()}}render(e,t){let n=this.renderer,r=this.params,i=r.bloomExposure??n.toneMappingExposure;n.setRenderTarget(this.rt);let a=n.info.autoReset?0:n.info.render.calls;n.render(e,t),this.sceneCalls=n.info.render.calls-a;let o=n.autoClear;n.autoClear=!1;let s=r.strength>0&&this.mips.length>0;if(s){let e=this.mips,t=this.prefilter.uniforms;t.tIn.value=this.rt.texture,t.texel.value.set(1/this.w,1/this.h),t.threshold.value=r.threshold,t.knee.value=r.knee,t.cap.value=r.cap,t.exposure.value=i,this.blit(this.prefilter,e[0]);let n=this.down.uniforms;for(let t=1;t<e.length;t++)n.tIn.value=e[t-1].texture,n.texel.value.set(1/e[t-1].width,1/e[t-1].height),this.blit(this.down,e[t]);let a=this.up.uniforms;a.radius.value=r.radius,a.falloff.value=r.falloff??ya;for(let t=e.length-2;t>=0;t--)a.tIn.value=e[t+1].texture,a.texel.value.set(1/e[t+1].width,1/e[t+1].height),this.blit(this.up,e[t])}let c=this.final.uniforms;c.tScene.value=this.rt.texture,c.tBloom.value=s?this.mips[0].texture:this.rt.texture;let l=0;for(let e=0;e<this.mips.length;e++)l+=(r.falloff??ya)**e;c.bloom.value=s?r.strength/l:0,c.caUv.value=2*r.ca/Math.hypot(1920,1080),this.blit(this.final,null),n.autoClear=o}renderClean(e,t,n=!1){let r={...this.params},i={lens:ma.vkLensVig.value,iso:ma.vkNoise.value.z,dither:ma.vkDither.value};Object.assign(this.params,{strength:0,ca:0}),n||(ma.vkLensVig.value=0),ma.vkNoise.value.z=0,ma.vkDither.value=0;try{this.render(e,t)}finally{Object.assign(this.params,r),ma.vkLensVig.value=i.lens,ma.vkNoise.value.z=i.iso,ma.vkDither.value=i.dither}}dispose(){if(!this.disposed){this.disposed=!0,this.rt.dispose();for(let e of this.mips)e.dispose();this.mips=[];for(let e of[this.prefilter,this.down,this.up,this.final])e.dispose();this.quad.geometry.dispose()}}},Aa=2e4,ja=(...e)=>{let t=new AbortController,n=e.filter(e=>!!e),r=()=>t.abort();for(let e of n)e.aborted?r():e.addEventListener(`abort`,r,{once:!0});return{signal:t.signal,abort:r,release:()=>n.forEach(e=>e.removeEventListener(`abort`,r))}},Ma=class{paused=!1;waiters=new Set;setPaused(e){if(this.paused=e,!e)for(let e of[...this.waiters])e()}async wait(e){for(e.throwIfAborted();this.paused;)await new Promise((t,n)=>{let r=()=>{this.waiters.delete(i),e.removeEventListener(`abort`,a)},i=()=>{r(),t()},a=()=>{r(),n(new DOMException(`aborted`,`AbortError`))};this.waiters.add(i),e.addEventListener(`abort`,a,{once:!0}),e.aborted&&a()}),e.throwIfAborted()}},Na=(e=async()=>{})=>{let t=Promise.resolve();return n=>new Promise((r,i)=>{let a,o,s=()=>{a!==void 0&&clearTimeout(a),n.removeEventListener(`abort`,c),o?.()},c=()=>{i(new DOMException(`aborted`,`AbortError`)),s()};if(n.addEventListener(`abort`,c,{once:!0}),n.aborted)return c();t=t.then(()=>new Promise(t=>{if(o=t,n.aborted)return s();a=setTimeout(async()=>{try{await e(n),n.throwIfAborted(),r(),a=setTimeout(s,0)}catch(e){i(e),s()}},16)}))})},Pa=()=>{let e=globalThis.scheduler;return e?.yield?e.yield():new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),t.port2.close(),e()},t.port2.postMessage(0)})},Fa=(e,t=1500)=>{let n=0,r=!1,i,a=()=>{i!==void 0&&clearTimeout(i),i=void 0};return{hold(){if(r)return()=>{};a(),n++;let o=!1;return()=>{o||(o=!0,!--n&&(r?e():i=setTimeout(()=>{i=void 0,e()},t)))}},dispose(){r||(r=!0,a(),n||e())}}},Ia=5.5,La=Ia/70,Ra=.75/Ia,za=1.3,Ba=13,Va=2.8,Ha=1.5,Ua=1e-4,Wa=()=>({px:0,py:0,pz:0,tx:0,ty:0,tz:0,fov:50,shift:0,shiftX:0}),Ga=9,Ka=.02,qa=(e,t,n,r,i)=>{let a=i*i,o=a*i;return(2*o-3*a+1)*e+(o-2*a+i)*n+(-2*o+3*a)*t+(o-a)*r},Ja=(e,t)=>{let n=e.map(e=>e??NaN);for(let e=0;e<n.length;e++){if(!Number.isNaN(n[e]))continue;let r=e-1,i=e+1;for(;Number.isNaN(n[i]??0);)i++;let a=(t[e]-t[r])/(t[i]-t[r]||1);n[e]=n[r]+(n[i]-n[r])*a}return n},Ya=(e,t)=>{let n=e[t-1].pose.position,r=e[t].pose.position,i=e[t+1].pose.position,a=[r[0]-n[0],r[2]-n[2]],o=[i[0]-r[0],i[2]-r[2]],s=(a[0]*o[0]+a[1]*o[1])/(Math.hypot(a[0],a[1])*Math.hypot(o[0],o[1])||1);return Math.acos(Math.min(1,Math.max(-1,s)))*180/Math.PI},Xa=75,Za=e=>{let n=t[e],r=[];s.forEach((e,t)=>{r.push({pose:n.beats[e],shift:n.beats[e].shift??0,shiftX:n.beats[e].shiftX??0,beat:t});let i=s[t+1];if(i)for(let t of n.via[`${e}__${i}`]??[])r.push({pose:t,shift:t.shift,shiftX:t.shiftX,beat:-1})});let i=[0];for(let e=1;e<r.length-1;e++)r[e].beat>=0&&Ya(r,e)>Xa&&i.push(e);i.push(r.length-1);let a=r.length*4+8e3+4e3,o=new Float64Array(a),c=new Float64Array(a*Ga),l=[],u=[],d=0,f=0,p={x:0,y:0,z:0},m={x:0,y:0,z:0},h={fov:0,shift:0,shiftX:0},g=[0,0,-1],_=()=>{let e=new Float64Array(o.length*2);e.set(o),o=e;let t=new Float64Array(c.length*2);t.set(c),c=t};for(let e=0;e<i.length-1;e++){let t=r.slice(i[e],i[e+1]+1),n=[0];for(let e=1;e<t.length;e++){let r=t[e-1].pose.position,i=t[e].pose.position;n.push(n[e-1]+Math.hypot(i[0]-r[0],i[1]-r[1],i[2]-r[2])+1e-4)}let a=n[n.length-1],s=new It({keys:t.map((e,t)=>({progress:n[t]/a,position:e.pose.position,target:e.pose.target,fov:e.pose.fov})),beats:{}}),v=t.map(e=>e.pose.fov),y=Ja(t.map(e=>e.shift),n),b=Ja(t.map(e=>e.shiftX),n),x=(e,t)=>{let r=Math.max(0,t-1),i=Math.min(e.length-1,t+1);return(e[i]-e[r])/(n[i]-n[r]||1)};for(let r=0;r<t.length-1;r++){let i=n[r+1]-n[r],u=Math.max(6,Math.ceil(i/Ka));for(let S=r===0&&e>0?1:r===0?0:1;S<=u;S++){let e=S/u;s.sample((n[r]+e*i)/a,p,m,h);let C=t=>qa(t[r],t[r+1],x(t,r)*i,x(t,r+1)*i,e),w=m.x-p.x,T=m.y-p.y,E=m.z-p.z,D=Math.hypot(w,T,E)||1,O=[w/D,T/D,E/D];if(d>0){let e=(d-1)*Ga,t=Math.hypot(p.x-c[e],p.y-c[e+1],p.z-c[e+2]),n=Math.min(1,Math.max(-1,g[0]*O[0]+g[1]*O[1]+g[2]*O[2]));f+=Math.max(t,La*(Math.acos(n)*180/Math.PI),1e-6)}g=O,d>=o.length&&_(),o[d]=f;let k=d*Ga;if(c[k]=p.x,c[k+1]=p.y,c[k+2]=p.z,c[k+3]=m.x,c[k+4]=m.y,c[k+5]=m.z,c[k+6]=C(v),c[k+7]=C(y),c[k+8]=C(b),S===u||S===0&&r===0){let e=t[S===0?r:r+1];e.beat>=0&&l[e.beat]===void 0&&(l[e.beat]=f)}d++}}e<i.length-2&&u.push(f)}return{s:o,v:c,n:d,beatS:l,stops:u,length:f}},Qa=(e,t,n)=>{let r=t<0?0:t>e.length?e.length:t,i=0,a=e.n-1;for(;a-i>1;){let t=i+a>>1;e.s[t]<=r?i=t:a=t}let o=(r-e.s[i])/(e.s[a]-e.s[i]||1),s=i*Ga,c=a*Ga,l=t=>e.v[s+t]+(e.v[c+t]-e.v[s+t])*o;return n.px=l(0),n.py=l(1),n.pz=l(2),n.tx=l(3),n.ty=l(4),n.tz=l(5),n.fov=l(6),n.shift=l(7),n.shiftX=l(8),n},$a=.4,eo=e=>$a*(2*e-e*e)+.6*(3*e*e-2*e*e*e),to=e=>$a*(e*e-e*e*e/3)+.6*(e*e*e-e*e*e*e/2),no=e=>3*e*e-2*e*e*e,ro=e=>e*e*e-e*e*e*e/2,io=.5666666666666667,ao=(e,t)=>{if(e.dur<=0)return[0,e.v1];let n=Math.min(1,Math.max(0,t/e.dur));if(e.v0===e.v1)return[e.v0*t,e.v0];let r=e.v1-e.v0;return e.acc?[e.v0*t+r*e.dur*to(n),e.v0+r*eo(n)]:[e.v0*t+r*e.dur*ro(n),e.v0+r*no(n)]},oo=(e,t,n,r)=>{let i=[],a=e,o=t,s=0,c=(e,t,n)=>{if(e<=1e-6)return;i.push({t0:s,dur:e,v0:t,v1:n,s0:a,acc:Math.abs(n)>Math.abs(t)+1e-9});let[r]=ao(i[i.length-1],e);a+=r,o=n,s+=e};for(let e=0;e<4;e++){let e=n-a;if(Math.abs(e)<Ua&&Math.abs(o)<Ua)return i;let t=e>=0?1:-1,s=o*t,l=Math.abs(e);if(s<-1e-4||s>Ua&&Ra*s*s/2>l+Ua){let e=s>Ua?2*l/s:Ra*Math.abs(o);if(s>Ua&&e>=.6*Ra*s)return c(e,o,0),i;c(Ra*Math.abs(o),o,0);continue}let u=Math.max(0,s),d=Ra*r*r/2,f=r>=u?Ra*(r-u)*(u+io*(r-u)):Ra*(u-r)*(u+r)/2;if(f+d<=l)c(Ra*Math.abs(r-u),u*t,r*t),c((l-f-d)/r,r*t,r*t),c(Ra*r,r*t,0);else{let e=1.0666666666666667,n=u*u/2-l/Ra,r=(-2*u+Math.sqrt(4*u*u-4*e*n))/(2*e),i=u+Math.max(0,r);c(Ra*Math.abs(i-u),u*t,i*t),c(Ra*i,i*t,0)}return i}return i},so=e=>e.reduce((e,t)=>e+t.dur,0),co=(e,t,n,r)=>{if(r>Ba)return Ia*Math.min(za,r/Ba);let i=Math.min(Va,Math.max(2,2+.7999999999999998*Math.max(0,r-5)/8)),a=Math.max(Ha,Math.abs(t)),o=Ia;if(so(oo(e,t,n,o))>=i)return o;if(so(oo(e,t,n,a))<=i)return a;for(let r=0;r<24;r++){let r=(a+o)/2;so(oo(e,t,n,r))>i?a=r:o=r}return o},lo=class{comp;track;s=0;v=0;target=0;segs=[];tm=0;sT=0;constructor(e,t=0){this.comp=e,this.track=Za(e),this.cutTo(t)}get composition(){return this.comp}get beatS(){return this.track.beatS}get length(){return this.track.length}get moving(){return this.segs.length>0}tangentRadius(e){let t=Math.min(e,this.s,this.length-this.s);for(let e of this.track.stops)t=Math.min(t,Math.abs(this.s-e));return Math.max(1e-6,t)}get visibilityRange(){let e=Math.min(this.s,this.track.beatS[this.target]),t=Math.max(this.s,this.track.beatS[this.target]);for(let n of this.segs){if(n.t0+n.dur<=this.tm)continue;let r=n.s0+ao(n,n.dur)[0];e=Math.min(e,r),t=Math.max(t,r)}let n=this.track.beatS,r=0,i=n.length-1;for(;r+1<n.length&&n[r+1]<=e;)r++;for(;i>0&&n[i-1]>=t;)i--;return[r,i]}setComposition(e){e!==this.comp&&(this.comp=e,this.track=Za(e),this.cutTo(this.target))}cutTo(e){this.target=uo(e),this.s=this.sT=this.track.beatS[this.target],this.v=0,this.segs=[],this.tm=0}get remaining(){return Math.abs(this.sT-this.s)}goTo(e){let t=uo(e);if(t===this.target)return`none`;let n=Math.abs(t-this.target),r=this.track.beatS[t],i=Math.abs(r-this.s);return n>=2&&i>16||i>30?(this.target=t,`dissolve`):(this.target=t,this.replan(r,i),`fly`)}replan(e,t=Math.abs(e-this.s)){let n=co(this.s,this.v,e,t),r=Math.min(this.s,e),i=Math.max(this.s,e),a=this.track.stops.filter(e=>e>r+Ua&&e<i-Ua).sort((t,n)=>e>this.s?t-n:n-t),o=[],s=this.s,c=this.v,l=0;for(let t of[...a,e]){let e=oo(s,c,t,n);for(let t of e)o.push({...t,t0:t.t0+l});let r=e[e.length-1];l+=r?r.t0+r.dur:0,s=t,c=0}this.segs=o,this.sT=e,this.tm=0}update(e){if(!this.segs.length)return!1;this.tm+=e;let t=this.segs[this.segs.length-1];if(this.tm>=t.t0+t.dur)return this.s=this.sT,this.v=0,this.segs=[],!1;let n=this.segs.length-1;for(;n>0&&this.segs[n].t0>this.tm;)n--;let r=this.segs[n],[i,a]=ao(r,this.tm-r.t0);return this.s=r.s0+i,this.v=a,!0}sample(e){return Qa(this.track,this.s,e)}sampleAt(e,t){return Qa(this.track,e,t)}},uo=e=>Math.min(s.length-1,Math.max(0,e|0)),fo=.1,po=`vkReflectionEdge`,mo=.006,ho=.01,go=new Set([`corridor_satin`,`reception_satin`,`corridor_plaster`]);function _o(e){let t=e.geometry,n=t.getAttribute(`position`);if(!n||Array.isArray(e.material))return null;e.updateWorldMatrix(!0,!1,!0);let r=e.matrixWorld.clone().invert(),i=Array.from({length:n.count},(t,r)=>new j().fromBufferAttribute(n,r).applyMatrix4(e.matrixWorld)),a=t.index,o=a?.count??n.count,s=new Map,c=new j,l=new j,u=e=>`${Math.round(e.x*1e5)},${Math.round(e.y*1e5)},${Math.round(e.z*1e5)}`;for(let e=0;e+2<o;e+=3){let t=[0,1,2].map(t=>a?a.getX(e+t):e+t),[n,r,o]=t.map(e=>i[e]);if(c.subVectors(r,n),l.subVectors(o,n),c.cross(l),!(c.lengthSq()<1e-16||Math.abs(c.y)>c.length()*.1))for(let e=0;e<3;e++){let n=t[e],r=t[(e+1)%3],a=t[(e+2)%3],o=i[n],c=i[r],l=i[a];if(Math.abs(o.y)>mo||Math.abs(c.y)>mo||Math.abs(o.y-c.y)>mo||l.y<=Math.max(o.y,c.y)+mo||Math.hypot(o.x-c.x,o.z-c.z)<ho)continue;let d=u(o),f=u(c),p=d<f?`${d}/${f}`:`${f}/${d}`;s.has(p)||s.set(p,[n,r])}}if(!s.size)return null;let d=new V,f=[...s.values()].flatMap(([e,t])=>[t,e,e,t,e,t]);for(let[e,n]of Object.entries(t.attributes)){let t=new Float32Array(f.length*n.itemSize);for(let a=0;a<f.length;a++){let o=f[a];for(let e=0;e<n.itemSize;e++)t[a*n.itemSize+e]=n.getComponent(o,e);if(e===`position`&&[2,4,5].includes(a%6)){let e=i[o].clone();e.y=-.1,e.applyMatrix4(r),t.set(e.toArray(),a*3)}}d.setAttribute(e,new ft(t,n.itemSize))}return d.computeBoundingBox(),d.computeBoundingSphere(),d}var vo=class{skirts=new Map;track(e){let t=this.skirts.get(e);if(t)return t;if(!go.has(e.name))return null;let n=_o(e);if(!n)return null;let r=new q(n,e.material);return r.name=`${e.name}:reflection-edge`,r.userData[po]=!0,r.layers.set(1),r.matrixAutoUpdate=!1,e.add(r),this.skirts.set(e,r),r}sync(){for(let[e,t]of this.skirts)t.material=e.material}untrack(e){let t=this.skirts.get(e);t&&(this.skirts.delete(e),t.removeFromParent(),t.geometry.dispose())}stats(){let e=0,t=0;for(let n of this.skirts.values()){e+=n.geometry.getAttribute(`position`).count;for(let e of Object.values(n.geometry.attributes))t+=e.array.byteLength}return{drawCalls:this.skirts.size,triangles:e/3,vertices:e,geometryMB:t/1048576}}dispose(){for(let e of this.skirts.keys())this.untrack(e)}},yo=class{main=new ue;box=new je;vp=new Ie;update(e){e.updateMatrixWorld();let t=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);this.main.setFromProjectionMatrix(t)}outside(e){if(e?.length!==6||!e.every(Number.isFinite))return!1;let t=this.box;if(t.min.fromArray(e),t.max.fromArray(e,3),t.isEmpty()||this.main.intersectsBox(t))return!1;let n=Math.min(t.min.y,-fo);return t.min.y=-t.max.y,t.max.y=-n,!this.main.intersectsBox(t)}},bo={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new J(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},xo=class{renderer;texture;width=1;height=1;checked=!1;validated=!1;scene=new S;camera=new Et(-1,1,1,-1,0,1);material=new y({vertexShader:`varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:bo.fragmentShader,uniforms:{tDiffuse:{value:null},resolution:{value:new J}},depthTest:!1,depthWrite:!1,toneMapped:!1});geometry=new V;constructor(e){this.renderer=e,this.geometry.setAttribute(`position`,new ft(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=new q(this.geometry,this.material);t.frustumCulled=!1,this.scene.add(t)}setSize(e,t){this.texture&&this.width===e&&this.height===t||(this.width=e,this.height=t,this.reset())}reset(){this.texture?.dispose(),this.texture=void 0,this.material.uniforms.tDiffuse.value=null,this.checked=this.validated=!1}healthy(){if(this.checked)return!0;let e=this.renderer,t=e.getContext();try{this.texture??=new se(this.width,this.height),this.texture.minFilter=this.texture.magFilter=I,this.texture.colorSpace=``,e.initTexture(this.texture);let n=!1;for(let e=0,r=t.getError();e<8&&r!==t.NO_ERROR;e++,r=t.getError())n=!0;return n||t.isContextLost()?(this.reset(),!1):(this.material.uniforms.tDiffuse.value=this.texture,this.material.uniforms.resolution.value.set(1/this.width,1/this.height),this.checked=!0,!0)}catch{return this.reset(),!1}}get bytes(){return this.texture?this.width*this.height*4:0}render(){if(!this.healthy()||!this.texture)throw Error(`frame-aa-unavailable`);let e=this.renderer;try{if(e.setRenderTarget(null),e.copyFramebufferToTexture(this.texture),e.render(this.scene,this.camera),!this.validated){let t=e.getContext();if(t.getError()!==t.NO_ERROR||t.isContextLost())throw Error(`frame-aa-render-failed`);this.validated=!0}}catch(e){throw this.reset(),e}}dispose(){this.reset(),this.geometry.dispose(),this.material.dispose()}},So=()=>({up:0,side:0,pitch:0,yaw:0,roll:0}),Co=Math.PI/180,wo={bob:.004,side:.002,heel:.03*Co,glide:.6,jitter:.03*Co,drift:.15*Co,bank:.015,lean:.03*Co},To={...wo,bob:.008,side:.004,heel:.08*Co,glide:0},Eo={gimbal:1,walk:2/5.5,off:1},Do={gimbal:wo,walk:To,off:null},Oo=1.2*Co,ko=.3*Co,Ao=.3*Co,jo=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Mo=(e,t)=>Math.max(-t,Math.min(t,e)),No=(e,t)=>{let n=Math.floor(e),r=e-n,i=r*r*(3-2*r),a=e=>{let n=Math.sin((e+t*57)*12.9898)*43758.5453;return(n-Math.floor(n))*2-1};return a(n)*(1-i)+a(n+1)*i},Po=e=>Math.min(2.1,Math.max(1.6,1.4+.45*e)),Fo=class{phase=0;t=0;was=!1;update(e,t,n,r,i,a,o){if(!(t>0&&i&&a>0))return this.was=!1,o.up=o.side=o.pitch=o.yaw=o.roll=0,o;this.was||(this.phase=0),this.was=!0;let s=a*jo(.15,1.2,t)*(1-i.glide*jo(2,4.5,t)),c=a*jo(0,.5,t);this.phase+=2*Math.PI*Po(t)*e,this.t+=e;let l=this.phase,u=l/(2*Math.PI),d=u-Math.floor(u);o.up=s*i.bob*(Math.sin(l)+.25*Math.sin(2*l+.6))/1.25,o.side=s*i.side*Math.sin(l/2);let f=s*i.heel*Math.exp(-d*12)*Math.sin(Math.min(1,d*12)*Math.PI),p=c*i.jitter;return o.pitch=Mo(f+p*(No(this.t*3.1,1)+.5*No(this.t*6.7,2)),ko)+Mo(-i.lean*n*s,Ao),o.yaw=Mo(p*(No(this.t*2.9,3)+.5*No(this.t*7.3,4)),ko),o.roll=Mo(s*i.drift*No(this.t*.3,5)+a*i.bank*r*jo(0,.3,t),Oo),o}},Io=(e,t,n)=>{let r=Math.min(t.length,n.length);if(!r)return 0;if(e<=t[0])return n[0];for(let i=1;i<r;i++)if(e<=t[i])return n[i-1]+(n[i]-n[i-1])*jo(t[i-1],t[i],e);return n[r-1]},Lo=(e,t)=>{if(!t?.length||e<=t[0][0]||e>=t[t.length-1][0])return 0;let n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i][0]<=e?n=i:r=i}let[i,a]=t[n],[o,s]=t[r];return a+(s-a)*(e-i)/(o-i||1)},Ro={k:.5,tau:.35,clamp:.6},zo={k:.5,tau:.8,clamp:25,perMired:.002},Bo=(e,t,n,r,i=Ro)=>t===0?0:Mo(i.k*(Io(e-t*i.tau,n,r)-Io(e,n,r)),i.clamp),Vo=(e,t,n,r,i,a=zo)=>{if(i[0]=i[1]=i[2]=0,t===0||!r?.length)return i;let o=Mo(a.k*(Io(e-t*a.tau,n,r)-Io(e,n,r)),a.clamp),s=1+a.perMired*o,c=1-a.perMired*o,l=.2126*s+.7152+.0722*c;return i[0]=s/l-1,i[1]=1/l-1,i[2]=c/l-1,i},Ho=(e,t,n=.5,r=1.5)=>Math.min(r,2**(n*Math.max(0,e-t))),Uo=e=>/AppleWebKit\/(?!537\.36)/.test(e),Wo=e=>{let t=new Uint8Array(e,0,Math.min(25,e.byteLength)),n=String.fromCharCode(...t.subarray(8,16));return n===`WEBPVP8X`?!!(t[20]&16):n===`WEBPVP8L`?!!(t[24]&16):String.fromCharCode(...t.subarray(4,12))!==`ftypavif`&&n!==`WEBPVP8 `&&(t[0]!==255||t[1]!==216)};function Go(e,t=!1){(t||typeof navigator<`u`&&Uo(navigator.userAgent))&&e.register(e=>{let t=e.loadImageSource.bind(e),n=new w(e.options.manager).setCrossOrigin(e.options.crossOrigin),r=new Map;return e.loadImageSource=(i,a)=>{if(!a.isImageBitmapLoader)return t(i,a);let{bufferView:o}=e.json.images[i],s=r.get(i);return s||r.set(i,s=o===void 0?Promise.resolve(!0):e.getDependency(`bufferView`,o).then(Wo)),s.then(e=>t(i,e?n:a))},{name:`VikiliniAlphaElement`}})}var Ko=class{file;base;signal;bytes;pending=new Map;constructor(e,t,n){this.file=e,this.base=t,this.signal=n}read(){return this.bytes??=this.fetchMaps().catch(e=>{throw this.bytes=void 0,e})}async fetchMaps(){let e=ja(this.signal),t=setTimeout(e.abort,Aa);try{let t=await fetch(new URL(this.file.path,this.base),{signal:e.signal});if(!t.ok)throw Error(`scene: ${this.file.path} -> HTTP ${t.status}`);let n=await t.arrayBuffer();if(n.byteLength!==this.file.bytes)throw Error(`Invalid shared WebP buffer size`);return n}finally{clearTimeout(t),e.release()}}release(e){this.pending.delete(e)}clear(){this.pending.clear()}attach(e,t,n){e.register(e=>{let r=e.json,i=e=>r.buffers[r.bufferViews[e].buffer].uri===this.file.path,a=e.loadImageSource.bind(e),o=e=>{let t=new F(e.image);return t.needsUpdate=!0,t},s;return e.loadImageSource=(e,t)=>{let{name:c,bufferView:l}=r.images[e];if(!c?.startsWith(`shared:`)||l===void 0||!i(l))return a(e,t);let u=n(c);if(u)return Promise.resolve(o(u));let d=this.pending.get(c),f=d?d.then(o):a(e,t);return d||this.pending.set(c,f),f.catch(e=>{throw this.pending.get(c)===f&&(this.pending.delete(c),this.bytes=void 0),s=e,e})},{name:`VikiliniSharedWebP`,loadBufferView:e=>{if(!i(e))return null;let{byteOffset:n=0,byteLength:a}=r.bufferViews[e];return Promise.resolve(t.slice(n,n+a))},afterRoot:async()=>{if(s)throw s}}})}},qo=`VIKILINI_vertex_palette`,Jo=e=>({name:qo,loadBufferView(t){let n=e.json.bufferViews,r=n[t],i=r.extensions?.[qo];if(!i)return null;let{values:a,indices:o}=i;if(![a,o].every(e=>Number.isInteger(e)&&n[e]&&!n[e].extensions?.VIKILINI_vertex_palette))throw Error(`Invalid vertex palette views`);return Promise.all([e.getDependency(`bufferView`,a),e.getDependency(`bufferView`,o)]).then(([e,t])=>{let n=new Uint32Array(e),i=new Uint16Array(t),a=r.byteStride/4;if(a!==1&&a!==2||n.length%a||i.length*r.byteStride!==r.byteLength)throw Error(`Invalid vertex palette size`);let o=new Uint32Array(i.length*a);for(let e=0;e<i.length;e++){let t=i[e]*a;if(t>=n.length)throw Error(`Invalid vertex palette index`);o[e*a]=n[t],a===2&&(o[e*a+1]=n[t+1])}return o.buffer})}}),Yo=class{gate=new Ma;pause=new AbortController;setPaused(e){this.gate.setPaused(e),e?this.pause.abort():this.pause.signal.aborted&&(this.pause=new AbortController)}async read(e,t,n,r){if(n.throwIfAborted(),!Number.isSafeInteger(t)||t<=0)throw Error(`Invalid texture size`);let i=new Uint8Array(t),a=0,o=!0,s=()=>{r?.(-a),a=0,o=!1};for(;;){await this.gate.wait(n),n.throwIfAborted();let c=this.pause.signal;if(c.aborted)continue;let l=ja(n,c),u;try{let c=o&&a>0,d=c?{Range:`bytes=${a}-`}:void 0,f=await fetch(e,{signal:l.signal,headers:d});u=f.body?.getReader(),l.signal.throwIfAborted();let p=f.status===200;if(!p&&(!c||f.status!==206&&f.status!==416))throw Error(`scene: ${e} -> HTTP ${f.status}`);p&&a&&s();let m=f.headers.get(`Content-Length`);if(p||f.status===206&&(f.headers.get(`Content-Encoding`)??`identity`)===`identity`&&f.headers.get(`Content-Range`)===`bytes ${a}-${t-1}/${t}`&&(m===null||Number(m)===t-a))for(;;){l.signal.throwIfAborted();let e=u?await u.read():{done:!1,value:new Uint8Array(await f.arrayBuffer())};if(l.signal.throwIfAborted(),!e.done){if(a+e.value.byteLength>t)break;if(i.set(e.value,a),a+=e.value.byteLength,r?.(e.value.byteLength),u)continue}if(n.throwIfAborted(),a===t)return i.buffer;break}if(p)throw Error(`Invalid texture size: ${e}`);u?.cancel().catch(()=>void 0),s()}catch(e){if(u?.cancel().catch(()=>void 0),n.throwIfAborted(),!c.aborted)throw e;if(a===t)return i.buffer}finally{l.release()}}}};function Xo([e,t]){return new TextEncoder().encode(`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${t} +X ${e}\n`)}function Zo(e,t,n){return e+t+Math.abs(n-Math.max(e,t))-Math.abs(n-Math.min(e,t))>>1}function Qo(e,t,n){let r=e.length/4,i=new Int32Array(t*4),a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let t=0,p=0,m=0;t<r;t++,p+=4){let h=Zo(o,i[m],u),g=Zo(c,i[m+1],f);u=i[m],f=i[m+1],o=e[r+t],c=e[3*r+t],n?(n[p+1]=o=o+h&255,n[p+3]=c=c+g&255):(e[r+t]-=h,e[3*r+t]-=g),i[m]=o,i[m+1]=c;let _=Math.max(1,o),v=Zo(a,i[m+2],l)*_+2048>>12,y=Zo(s,i[m+3],d)*_+2048>>12;l=i[m+2],d=i[m+3];let b=e[t],x=e[2*r+t];n?(n[p]=b=b+v&255,n[p+2]=x=x+y&255):(e[t]-=v,e[2*r+t]-=y),i[m+2]=a=((b<<12)+(_>>1))/_|0,i[m+3]=s=((x<<12)+(_>>1))/_|0,(m+=4)===i.length&&(m=0)}}function $o(e,t,n){let r=e.length/4,i=new Uint8Array(t.length+e.length);if(i.set(t),n)return Qo(e,n,i.subarray(t.length)),i;let a=0,o=0,s=0,c=0;for(let n=0,l=t.length;n<r;n++,l+=4)o+=e[r+n],i[l]=(a+=e[n])+o,i[l+1]=o,i[l+2]=(s+=e[2*r+n])+o,i[l+3]=c+=e[3*r+n];return i}async function es(e,t,n,r){let i=n?e.rgbeMedianPack??e.rgbePack:e.probePack;if(t.byteLength!==i.bytes)throw Error(`Bad probe pack size`);let a=n?4*e.probeSize[0]*e.probeSize[1]:0,o=0;for(let[t,r]of Object.entries(e.probes)){if(i.offsets[t]!==o)throw Error(`Bad probe offset`);o+=n?a:r.bytes}if(n){let e=new Blob([t]).stream().pipeThrough(n,{signal:r});t=await new Response(e).arrayBuffer()}if(t.byteLength!==o)throw Error(`Incomplete probe pack`);let s=n&&Xo(e.probeSize);return n=>{let r=new Uint8Array(t,i.offsets[n],s?a:e.probes[n].bytes);return s?$o(r,s,e.rgbeMedianPack?e.probeSize[0]:0):r}}function ts(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ns(e){let t=new Map,n=new Map,r=e.clone();return rs(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function rs(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)rs(e.children[r],t.children[r],n)}var is=class extends dt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new us(e)}),this.register(function(e){return new ds(e)}),this.register(function(e){return new bs(e)}),this.register(function(e){return new xs(e)}),this.register(function(e){return new Ss(e)}),this.register(function(e){return new ps(e)}),this.register(function(e){return new ms(e)}),this.register(function(e){return new hs(e)}),this.register(function(e){return new gs(e)}),this.register(function(e){return new ls(e)}),this.register(function(e){return new _s(e)}),this.register(function(e){return new fs(e)}),this.register(function(e){return new ys(e)}),this.register(function(e){return new vs(e)}),this.register(function(e){return new ss(e)}),this.register(function(e){return new Cs(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cs(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ws(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=qe.extractUrlBase(e);a=qe.resolveURL(t,this.path)}else a=qe.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new d(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ts){try{a[$.KHR_BINARY_GLTF]=new Os(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ec(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new cs;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new ks(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new As;break;case $.KHR_MESH_QUANTIZATION:a[t]=new js;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function as(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function os(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var $={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ss=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ht);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new v(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new _e(s),o.distance=c;break;case`spot`:o=new ce(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ks(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},cs=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ht),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ct))}return Promise.all(r)}},ls=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},us=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new J(e,e)}return Promise.all(r)}},ds=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},fs=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ps=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ht)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},ms=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},hs=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(i[0],i[1],i[2],ht),Promise.all(r)}},gs=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_s=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(i[0],i[1],i[2],ht),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ct)),Promise.all(r)}},vs=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},ys=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return os(this.parser,e,this.name)===null?null:ct}extendMaterialParams(e,t){let n=os(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},bs=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},xs=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ss=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Cs=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ws=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Fs.TRIANGLES&&e.mode!==Fs.TRIANGLE_STRIP&&e.mode!==Fs.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Ie,n=new j,a=new Qe,s=new j(1,1,1),c=new m(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new At(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new V,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new At(t.array,t.itemSize,t.normalized))}Pe.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ts=`glTF`,Es=12,Ds={JSON:1313821514,BIN:5130562},Os=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Es),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ts)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Es,i=new DataView(e,Es),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Ds.JSON){let r=new Uint8Array(e,Es+a,t);this.content=n.decode(r)}else if(r===Ds.BIN){let n=Es+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ks=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Bs[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Bs[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Is[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ht,n)})})}},As=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},js=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},Ms=class extends xe{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Ns=new Qe,Ps=class extends Ms{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Ns.fromArray(i).normalize().toArray(i),i}},Fs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ls={9728:Ve,9729:I,9984:xt,9985:W,9986:Ae,9987:l},Rs={33071:gt,33648:We,10497:bt},zs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bs={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Vs={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Hs={CUBICSPLINE:void 0,LINEAR:te,STEP:T},Us={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Ws(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Gs(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ks(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function qs(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Js(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Ys(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Xs(n.attributes):e.indices+`:`+Xs(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Xs(e.targets[n]);return t}function Xs(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Zs(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Qs(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var $s=new Ie,ec=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new as,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new w(this.options.manager):new fe(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new d(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Gs(i,a,r),Ks(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(qe.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=zs[r.type],t=Is[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ft(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=zs[r.type],o=Is[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new D(f,u/s),t.cache.add(n,c)),p=new ve(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ft(f,a,d);if(r.sparse!==void 0){let t=zs.SCALAR,n=Is[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ft(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Ls[n.magFilter]||1006,t.minFilter=Ls[n.minFilter]||1008,t.wrapS=Rs[n.wrapS]||1e3,t.wrapT=Rs[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new F(e);t.needsUpdate=!0,n(t)}),t.load(qe.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Ks(e,a),e.userData.mimeType=a.mimeType||Qs(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new b,Ne.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Te,Ne.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return et}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ht),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ct)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Us.OPAQUE;if(l===Us.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Us.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new J(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==vt){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],ht)}return i.emissiveTexture!==void 0&&a!==vt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ct)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ks(n,i),t.associations.set(n,{materials:e}),i.extensions&&Gs(r,n,i),n})}createUniqueName(e){let t=P.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return nc(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Ys(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):nc(new V,o,t),o.mode===Fs.TRIANGLE_STRIP?e=e.then(e=>ts(e,1)):o.mode===Fs.TRIANGLE_FAN&&(e=e.then(e=>ts(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Ws(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,p=o[n];if(u.mode===Fs.TRIANGLES||u.mode===Fs.TRIANGLE_STRIP||u.mode===Fs.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new f(l,p):new q(l,p),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Fs.LINES)d=new Ee(l,p);else if(u.mode===Fs.LINE_STRIP)d=new A(l,p);else if(u.mode===Fs.LINE_LOOP)d=new Ce(l,p);else if(u.mode===Fs.POINTS)d=new C(l,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Js(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Ks(d,i),u.extensions&&Gs(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Gs(r,c[0],i),c[0];let l=new O;i.extensions&&Gs(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new me(ot.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Et(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ks(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Ie;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Ze(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new tt(i,void 0,l);return Ks(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,$s)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new j().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ge:t.length>1?new O:t.length===1?t[0]:new Pe,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ks(o,i),i.extensions&&Gs(n,o,i),i.matrix!==void 0){let e=new Ie;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new O;n.name&&(i.name=r.createUniqueName(n.name)),Ks(i,n),n.extensions&&Gs(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ns(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ne||e instanceof F)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Vs[i.path]===Vs.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Vs[i.path]){case Vs.weights:l=kt;break;case Vs.rotation:l=p;break;case Vs.translation:case Vs.scale:l=we;break;default:switch(n.itemSize){case 1:l=kt;break;default:l=we}}let u=r.interpolation===void 0?te:Hs[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Vs[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Zs(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof p?Ps:Ms)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tc(e,t,n){let r=t.attributes,i=new je;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new j(t[0],t[1],t[2]),new j(a[0],a[1],a[2])),e.normalized){let t=Zs(Is[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new j,t=new j;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Zs(Is[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Ye;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function nc(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Bs[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return G.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${G.workingColorSpace}" not supported.`),Ks(e,t),tc(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:qs(e,t.targets,n)})}var rc=class extends L{constructor(e){super(e),this.type=M}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=g.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=g.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=g.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=g.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case ae:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=ae;break;case M:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=M;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:ht,minFilter:I,magFilter:I,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},ic=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})();function ac(e,t,n=.5){let r=new Tt(new Uint8Array([0,0,0,255]),1,1);r.needsUpdate=!0;let i={vkPlanarMap:{value:r},vkPlanarMatrix:{value:new Ie},vkPlanarOn:{value:1}},a=null,o=!0,s=null,c=new _,u=new R,d=new R,f=new J,p=new me,m=new vo,g=new Set,v=new ue,y=new Ie,b=new je,x=new j,S=new j,C=new j,w=new Ie().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T=e=>{v.setFromProjectionMatrix(y.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);for(let n of g){if(!n.layers.test(e.layers))continue;let r=n;for(;r&&r!==t&&r.visible;)r=r.parent;if(r!==t||!t.visible)continue;let i=n.geometry.boundingBox;if(!i||i.isEmpty()||(n.updateWorldMatrix(!0,!1,!0),b.copy(i).applyMatrix4(n.matrixWorld).expandByScalar(.001),b.min.y=Math.max(b.min.y,-.031),b.max.y=Math.min(b.max.y,.031),!b.isEmpty()&&v.intersectsBox(b)))return!0}return!1},E=()=>{s?f.set(s[0],s[1]):e.getDrawingBufferSize(f);let t=Math.max(64,Math.round(f.x*n)),r=Math.max(64,Math.round(f.y*n));a&&a.width===t&&a.height===r||(a?.dispose(),a=new de(t,r,{type:h,format:Me,generateMipmaps:!0,minFilter:l,magFilter:I,depthBuffer:!0}))},D=()=>{a?.dispose(),a=null,i.vkPlanarMap.value=r},O={uniforms:i,get enabled(){return o},set enabled(e){O.setEnabled(e)},setEnabled(e){o=e,i.vkPlanarOn.value=+!!e,e||D()},setScale(e,t,r){n=e,s=t&&r?[t,r]:null},memoryMB(){return a?a.width*a.height*9.336/1048576:0},track(e,t){m.track(e),t&&(e.geometry.boundingBox||e.geometry.computeBoundingBox(),g.add(e))},untrack(e){g.delete(e),m.untrack(e)},edgeStats:()=>m.stats(),update(n){if(!o||(n.updateMatrixWorld(),x.setFromMatrixPosition(n.matrixWorld),x.y<=.05||!T(n)))return;E(),S.set(0,0,-1).transformDirection(n.matrixWorld).add(x),C.set(0,1,0).transformDirection(n.matrixWorld),p.position.set(x.x,-x.y,x.z),p.up.set(C.x,-C.y,C.z),p.lookAt(S.x,-S.y,S.z),p.projectionMatrix.copy(n.projectionMatrix);let s=p.projectionMatrix.elements;s[8]*=-1,p.layers.mask=n.layers.mask,p.layers.enable(1),p.updateMatrixWorld(),i.vkPlanarMatrix.value.copy(w).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),c.set(new j(0,1,0),fo).applyMatrix4(p.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant),d.x=(Math.sign(u.x)+s[8])/s[0],d.y=(Math.sign(u.y)+s[9])/s[5],d.z=-1,d.w=(1+s[10])/s[14],u.multiplyScalar(2/u.dot(d)),s[2]=u.x,s[6]=u.y,s[10]=u.z+1-.003,s[14]=u.w,p.projectionMatrixInverse.copy(p.projectionMatrix).invert();let l=i.vkPlanarMap.value;i.vkPlanarMap.value=r;let f=e.getRenderTarget(),h=e.xr.enabled,g=e.shadowMap.autoUpdate;try{m.sync(),e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(a),e.clear(),e.render(t,p),i.vkPlanarMap.value=a.texture}catch(e){throw i.vkPlanarMap.value=l,e}finally{e.setRenderTarget(f),e.xr.enabled=h,e.shadowMap.autoUpdate=g}},dispose(){D(),g.clear(),r.dispose(),m.dispose()}};return O}var oc=`uniform sampler2D vkPlanarMap;
uniform mat4 vkPlanarMatrix;
uniform float vkPlanarOn;

// Interpolate the [2 4 6 7 6 4 2] kernel at the actual sub-texel position.
// Adjacent weights share one bilinear lookup. Each axis sums to 31 at every phase.
void vkFloorAxis( float x, float size, out vec4 uv, out vec4 weight ) {
	float p = x * size - 0.5;
	float t = fract( p );
	weight = vec4( 6.0 - 4.0 * t, 13.0 - 3.0 * t, 10.0 + 3.0 * t, 2.0 + 4.0 * t );
	vec4 right = vec4( 4.0 - 2.0 * t, 7.0 - t, 4.0 + 2.0 * t, 2.0 * t );
	uv = ( floor( p ) + vec4( -2.5, -0.5, 1.5, 3.5 ) + right / weight ) / size;
}
vec3 vkPolishedFloor( vec2 uv, vec2 size ) {
	vec4 u, v, wx, wy;
	vkFloorAxis( uv.x, size.x, u, wx );
	vkFloorAxis( uv.y, size.y, v, wy );
	vec3 sum = vec3( 0.0 );
	for ( int j = 0; j < 4; j ++ ) {
		for ( int i = 0; i < 4; i ++ )
			sum += textureLod( vkPlanarMap, vec2( u[i], v[j] ), 0.0 ).rgb * ( wx[i] * wy[j] );
	}
	return sum * ( 1.0 / 961.0 );
}
`,sc=`
		{
			vec3 vkWP = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz; // world position (the helper functions normalise)
			vec3 vkWN = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
			if ( vkPlanarOn > 0.5 && abs( vkWP.y ) < 0.03 && vkWN.y > 0.95 ) {
				vec4 vkPC = vkPlanarMatrix * vec4( vkWP, 1.0 );
				vec2 vkUV = vkPC.xy / vkPC.w + ( normal - geometryNormal ).xy * 0.1;
				float vkIn = step( 0.001, vkUV.x ) * step( vkUV.x, 0.999 ) * step( 0.001, vkUV.y ) * step( vkUV.y, 0.999 );
				// Downsampling first snaps thin diagonal lights to coarse mip rows.
				// Reconstruct the narrowest lobe from level zero, keep broad reflections on the mip chain.
				vec2 vkSize = vec2( textureSize( vkPlanarMap, 0 ) );
				float vkLod = material.roughness * 7.0;
				vec3 vkPR;
				if ( vkLod <= 1.85 ) {
					vkPR = vkPolishedFloor( vkUV, vkSize );
				} else {
					vec2 vkStep = vec2( 2.0 / vkSize.x, 0.0 );
					vkPR = ( textureLod( vkPlanarMap, vkUV - vkStep, vkLod ).rgb
						+ textureLod( vkPlanarMap, vkUV + vkStep, vkLod ).rgb ) * 0.5;
				}
				radiance = mix( radiance, vkPR * envMapIntensity, vkIn );
			}
		}`,cc=1.25,lc=[.245363878,.77687821,1.23779788,.133865738,-4.01266332,-2.89587974,8.75600794,6.36288447,-11.3764261,-5.85762173,7.84684113,1.98023435,-2.19717017],uc=-12.47393,dc=null,fc=e=>{let t=e?.wb;t?.length===9?ma.vkWBm.value.set(t[0]-1,t[1],t[2],t[3],t[4]-1,t[5],t[6],t[7],t[8]-1):ma.vkWBm.value.set(0,0,0,0,0,0,0,0,0),ma.vkGrade.value.set((e?.contrast??1)-1,(e?.saturation??1)-1)},pc=!1;function mc(){if(pc)return;let e=`vec3 CustomToneMapping( vec3 color ) { return color; }`,t=Z.tonemapping_pars_fragment;if(!t.includes(e))throw Error(`sceneLoader: three.js tonemapping chunk changed, cannot install the Blender AgX curve`);let n=lc.map(e=>e.toFixed(9)),r=n.slice(0,-1).reverse().reduce((e,t)=>`( ${e} ) * t + ${t}`,n[n.length-1]),i=((Math.log2(.18)-uc)/16.499999).toFixed(7);Z.tonemapping_pars_fragment=t.replace(e,`uniform vec3 vkWB;
uniform mat3 vkWBm;
uniform vec2 vkGrade;
vec3 CustomToneMapping( vec3 color ) {
	const mat3 Inset = mat3( vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ), vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ), vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 ) );
	const mat3 Outset = mat3( vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ), vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ), vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 ) );
	color *= toneMappingExposure;
	color += vkWBm * color + color * vkWB;
	color = Inset * ( LINEAR_SRGB_TO_LINEAR_REC2020 * color );
	color = clamp( ( log2( max( color, 1e-10 ) ) - ( ${uc} ) ) / ${16.499999.toFixed(6)}, 0.0, 1.0 );
	color = clamp( ${i} + ( color - ${i} ) * ( 1.0 + vkGrade.x ), 0.0, 1.0 );
	vec3 t = 2.0 * color - 1.0;
	color = clamp( ${r}, 0.0, 1.0 );
	color = pow( max( vec3( 0.0 ), Outset * color ), vec3( 2.2 ) );
	color = clamp( LINEAR_REC2020_TO_LINEAR_SRGB * color, 0.0, 1.0 );
	color = clamp( mix( vec3( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ) ), color, 1.0 + vkGrade.y ), 0.0, 1.0 );
	return color;
}`),pc=!0}var hc=6;function gc(e,t){return typeof location>`u`||e.origin!==location.origin?fetch(e,{signal:t}):fetch(e,{signal:t,mode:`no-cors`,credentials:`include`,redirect:`error`})}async function _c(e,t,n){let r=await gc(e,t);if(!r.ok)throw Error(`scene: ${e.pathname} -> HTTP ${r.status}`);if(!r.body){let e=await r.arrayBuffer();return n(e.byteLength),e}let i=r.body.getReader(),a=[],o=0;for(;;){let{done:e,value:t}=await i.read();if(e)break;a.push(t),o+=t.byteLength,n(t.byteLength)}let s=new Uint8Array(o),c=0;for(let e of a)s.set(e,c),c+=e.byteLength;return s.buffer}var vc=e=>`
float vkGroove = 0.0;
{
	float phase = vMapUv.x * 8.0;
	float footprint = max( fwidth( phase ), 0.001 );
	float across = fract( phase + 0.5 ) - 0.5;
	float resolved = 1.0 - smoothstep( 0.095, 0.29, footprint );
	const vec3 vkOak = vec3( 1.48, 0.91, 0.52 );
	diffuseColor.rgb = diffuse * vkOak * dot( sampledDiffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
	${e===`flute`?`
	// Narrow, matte graphite strips interrupt the varnish.
	float filterWidth = max( 0.025, footprint * 0.70 );
	float gap = 1.0 - smoothstep( -filterWidth, filterWidth, abs( across ) - 0.07 );
	diffuseColor.rgb = mix( diffuseColor.rgb, diffuse * vec3( 0.026, 0.026, 0.030 ), gap * resolved );
	`:`
	// view space: the direction of +u on the wall from the screen derivatives, the normal from the same (it faces the camera)
	vec3 vkDx = - dFdx( vViewPosition );
	vec3 vkDy = - dFdy( vViewPosition );
	vec3 vkN = normalize( cross( vkDx, vkDy ) + vec3( 0.0, 0.0, 1e-12 ) );
	vec3 vkT = cross( vkDy, vkN ) * dFdx( vMapUv.x ) + cross( vkN, vkDx ) * dFdy( vMapUv.x );
	vec3 vkRay = - normalize( vViewPosition );
	// how far the ray runs along u between the slats' front and the back wall, in pitches
	float shift = 0.5 * dot( vkRay, vkT ) / ( sqrt( max( dot( vkT, vkT ), 1e-30 ) ) * max( - dot( vkRay, vkN ), 0.15 ) );
	float x = shift < 0.0 ? - across : across; // mirrored so the ray always runs towards +x
	float run = max( abs( shift ), 1e-4 );
	float corner = max( 0.2 - run, - 0.2 ); // left of it the back wall shows, right of it the side of the next slat
	vec2 cover = clamp( ( min( vec2( x + 0.5 * footprint ), vec2( corner, 0.2 ) ) - max( vec2( x - 0.5 * footprint ), vec2( - 0.2, corner ) ) ) / footprint, 0.0, 1.0 );
	vec3 wall = vec3( 0.2, 0.18, 0.16 ) * ( 1.0 - 0.4 * smoothstep( 0.4, 1.0, abs( x + run ) * 5.0 ) );
	vec3 side = vkOak * mix( 0.095, 0.045, clamp( ( 0.2 - x ) / run, 0.0, 1.0 ) );
	diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 0.87 * ( 1.0 - cover.x - cover.y ) + diffuse * ( wall * cover.x + side * cover.y ), resolved );
	vkGroove = ( cover.x + cover.y ) * resolved;
	`}
}
`,yc=e=>`
#ifdef USE_MAP
{
	vec2 vkW = max( fwidth( vMapUv ), vec2( 1e-5 ) ); // the floor: no 0 / 0 on an axis whose uv does not move
	if ( vkW.x + vkW.y > 1e-4 ) { // V-ENG9: a solid triangle (constant uv on a strand) keeps the material's alpha 1 without the ~20 ALU; the fabric's uv moves >= 0.01 period / px
		vec2 vkA = vMapUv - 0.5 * vkW;
		vec2 vkB = vMapUv + 0.5 * vkW;
		vec2 vkF = ( floor( vkB ) * ${e.toFixed(4)} + min( fract( vkB ), ${e.toFixed(4)} ) - floor( vkA ) * ${e.toFixed(4)} - min( fract( vkA ), ${e.toFixed(4)} ) ) / vkW;
		diffuseColor.a = 1.0 - ( 1.0 - clamp( vkF.x, 0.0, 1.0 ) ) * ( 1.0 - clamp( vkF.y, 0.0, 1.0 ) );
	}
}
#endif
`,bc=(e,t)=>{let n=e=>e.toFixed(6),r=e=>`vec3( ${e.map(n).join(`, `)} )`,i=1-e.smooth/2;return`
#ifdef USE_MAP
{
	vec2 vkP = vec2( vMapUv.x, 1.0 - vMapUv.y ) * vec2( ${n(e.k[0])}, ${n(e.k[1])} );
	vec2 vkW = max( fwidth( vkP ), vec2( 1e-5 ) );
	vec2 vkM = vec2( ${n(e.mortar[0]*i)}, ${n(e.mortar[1]*i)} );
	vec2 vkA = vkP - 0.5 * vkW;
	vec2 vkB = vkP + 0.5 * vkW;
	vec2 vkF = ( floor( vkB ) * 2.0 * vkM + min( fract( vkB ), vkM ) + max( fract( vkB ) - 1.0 + vkM, 0.0 )
		- floor( vkA ) * 2.0 * vkM - min( fract( vkA ), vkM ) - max( fract( vkA ) - 1.0 + vkM, 0.0 ) ) / vkW;
	vkF = clamp( vkF, 0.0, 1.0 );
	float vkJ = 1.0 - ( 1.0 - vkF.x ) * ( 1.0 - vkF.y );
	ivec2 vkI = ivec2( floor( vkP ) );
	uint vkN = ( ( uint( vkI.y ) << 16u ) + ( uint( vkI.x ) & 0xFFFFu ) + 1013u ) & 0x7FFFFFFFu;
	vkN = ( vkN >> 13u ) ^ vkN;
	vkN = ( vkN * ( vkN * vkN * 60493u + 19990303u ) + 1376312589u ) & 0x7FFFFFFFu;
	float vkT = clamp( 0.5 * float( vkN ) / 1073741824.0 + ${n(e.bias)}, 0.0, 1.0 );
	vec3 vkTile = mix( mix( ${r(e.c1)}, ${r(e.c2)}, vkT ), ${r(e.mortarColor)}, vkJ );
	diffuseColor.rgb *= ${t?`mix( vec3( 1.0 ), vkTile, vkTiles )`:`vkTile`};
}
#endif
`},xc=e=>`vec3 sunIrr = vec3( 0.0 );
	{
		vec3 vkWP = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz;
		vec2 vkSt = ( vkWP.xz + vkSunDir.xz * ( ( ${e.h.toFixed(4)} - vkWP.y ) / vkSunDir.y ) - vkSunFloor.xy ) * vkSunFloor.zw;
		float vkHi = texture2D( emissiveMap, vkSt${e.blur?`, 3.0`:``} ).r; // V-ENG13: read in uniform control flow (a quad astride the floor's edge and its bevel had an undefined mip inside the branch); nolobe:sfblur = 8x blurred (diagnosis)
		if ( inverseTransformDirection( nonPerturbedNormal, viewMatrix ).y > 0.9 ) {
			sunIrr = vkSunE * ( ${e.gate===`lin`?`vkHi`:`smoothstep( 0.6, 1.0, vkHi )`} * vkSunDir.y ); // the lobe never where the sun only partly reaches (as the conservative uv-1 mask): no glint in a penumbra or past a shadow edge
${e.full?`			vkHi *= 1.0 - smoothstep( 0.0, 0.6, length( max( max( - vkSt, vkSt - 1.0 ), 0.0 ) / vkSunFloor.zw ) ); // past the map's rect its edge texel dies out over 0.6 m: a hard cut of the 2 / 255 left in the penumbra's tail drew a line across the phone's floor (final)
			irradiance += vkSunE * vec3( ${(e.tint??[1,1,1]).map(e=>e.toFixed(4)).join(`, `)} ) * ( vkHi * vkSunDir.y ); // V-ENG12: the lightmap holds no direct sun (bake.py --floor-nosun)`:`			float vkLo = textureLod( emissiveMap, vkSt, ${e.lod.toFixed(3)} ).r;
			irradiance += vkSunE * ( ( vkHi - vkLo ) * vkSunDir.y );`}${e.debug?`\n\t\t\tirradiance = vec3( ${e.debug===1?`vkHi`:`textureLod( emissiveMap, vkSt, ${e.lod.toFixed(3)} ).r`} ) * 3.0; // ?vk=nolobe:sfhi|sflo (diagnosis)`:``}
		}
	}`,Sc=`
varying vec3 vkVisP;
varying vec3 vkVisN;
vec3 vkReflDir( vec3 n, vec3 v, float rough ) {
	return inverseTransformDirection( normalize( mix( reflect( - v, n ), n, pow4( rough ) ) ), viewMatrix );
}
float vkCube( vec3 r, vec3 p, vec3 q ) {
	return dot( r * r, mix( q, p, step( 0.0, r ) ) );
}
`,Cc=`
varying vec3 vkRadP;
varying vec3 vkRadN;
`,wc=.35,Tc=`open_w`,Ec=.55,Dc=(e,t=!1)=>e>wc&&(t||e<=Ec),Oc=1/3,kc=(e,t,n=!1)=>{let r=e.probeBox??null;return r&&{...r,windows:n&&!t?.windows?r.windows:void 0,...t?.distrough2?{distRough:`both`}:{},...t?.distrough?{distRough:!1}:{}}},Ac=(e,t,n)=>{let r=e.tiles;return!r||n?.tiles||r.vertex&&!t.getAttribute(`_tiles`)?null:r},jc=(e,t,n,r)=>{let i=e.detail;return!i||!t.map?null:r?.detail||!n.getAttribute(`_detail`)?(t.map=null,null):(t.map.colorSpace=``,t.map.format=Be,t.map.wrapS=t.map.wrapT=bt,{tile:i.tile})},Mc=e=>`
#ifdef USE_MAP
{
	vec3 vkDP = ( cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz ) * ${(1/e).toFixed(5)};
	vec3 vkDN = abs( inverseTransformDirection( normalize( vNormal ), viewMatrix ) );
	vec2 vkDst = vkDN.y > max( vkDN.x, vkDN.z ) ? vkDP.xz : ( vkDN.x > vkDN.z ? vkDP.zy : vkDP.xy );
	vec2 vkDdx = dFdx( vkDst );
	vec2 vkDdy = dFdy( vkDst );
	if ( vkDetail > 0.0 ) diffuseColor.rgb *= mix( 1.0, 2.0 * textureGrad( map, vkDst, vkDdx, vkDdy ).r, vkDetail );
}
#endif
`,Nc=(e,t)=>t.noLobes?.sheenrad||e.sheenRadiance===void 0?!1:typeof t.sheenLookup==`number`?t.sheenLookup:typeof e.sheenRadiance==`number`?e.sheenRadiance:e.sheenRadiance===!0,Pc=`
uniform vec4 vkProbeRef;
#ifdef VK_REF_CUBE
uniform vec4 vkProbeRefN;
#endif
#ifdef VK_REF_FIELD_TEX
uniform sampler2D vkFieldTex;
uniform vec4 vkFieldXf;
uniform vec4 vkFieldCl;
#elif defined( VK_REF_FIELD )
uniform vec4 vkFieldRef[ VK_REF_FIELD ];
uniform vec2 vkFieldPos[ VK_REF_FIELD ];
#ifdef VK_REF_CUBE
uniform vec4 vkFieldRefN[ VK_REF_FIELD ];
#endif
#endif
// the reference of a world normal; V-ENG12's field blends the probes' COEFFICIENTS by inverse-square distance (x, z) and evaluates once: the evaluation is linear
// in them (the 1e-4 floor lies far below any probe's light), so this is the blend of the evaluations, at one third of the cost (V-ENG13)
float vkRefOf( vec3 w ) {
	#ifdef VK_REF_FIELD_TEX
		// V-ENG13: the same blend, precomputed per FIELD_CELL over the room's plan: two fetches instead of the loop over the probes (0.03 ms of the phone's frame)
		vec2 vkFu = clamp( ( ( cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz ).xz - vkFieldXf.xy ) * vkFieldXf.zw, vkFieldCl.xy, vkFieldCl.zw );
		vec4 vkP = textureLod( vkFieldTex, vec2( vkFu.x, 0.5 * vkFu.y ), 0.0 );
		#ifdef VK_REF_CUBE
			vec4 vkN = textureLod( vkFieldTex, vec2( vkFu.x, 0.5 + 0.5 * vkFu.y ), 0.0 );
			return max( dot( w * w, mix( vkN.xyz, vkP.xyz, step( 0.0, w ) ) ), 1e-4 );
		#else
			return max( vkP.x + dot( vkP.yzw, w ) * 0.6666667, 1e-4 );
		#endif
	#elif defined( VK_REF_FIELD )
		vec2 vkFp = ( cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz ).xz;
		float vkFw = 0.0;
		vec4 vkP = vec4( 0.0 );
		#ifdef VK_REF_CUBE
			vec4 vkN = vec4( 0.0 );
		#endif
		for ( int i = 0; i < VK_REF_FIELD; i ++ ) {
			vec2 d = vkFp - vkFieldPos[ i ];
			float wi = 1.0 / ( dot( d, d ) + 0.25 );
			vkP += wi * vkFieldRef[ i ];
			#ifdef VK_REF_CUBE
				vkN += wi * vkFieldRefN[ i ];
			#endif
			vkFw += wi;
		}
		vkP /= vkFw;
		#ifdef VK_REF_CUBE
			vkN /= vkFw;
			return max( dot( w * w, mix( vkN.xyz, vkP.xyz, step( 0.0, w ) ) ), 1e-4 );
		#else
			return max( vkP.x + dot( vkP.yzw, w ) * 0.6666667, 1e-4 );
		#endif
	#else
		#ifdef VK_REF_CUBE
			return max( dot( w * w, mix( vkProbeRefN.xyz, vkProbeRef.xyz, step( 0.0, w ) ) ), 1e-4 );
		#else
			return max( vkProbeRef.x + dot( vkProbeRef.yzw, w ) * 0.6666667, 1e-4 );
		#endif
	#endif
}
// V-ENG13: up to four lobes of one fragment ask for the same normal's reference (the probe, the coat, the sheen, the lamps): it is computed once
vec3 vkRefW = vec3( 2.0 );
float vkRefV = 1.0;
float vkSpecOcc( vec3 irr, vec3 n, vec3 v, float rough ) {
	vec3 w = inverseTransformDirection( n, viewMatrix );
	if ( w != vkRefW ) {
		vkRefW = w;
		vkRefV = vkRefOf( w );
	}
	float ao = clamp( dot( irr, vec3( 0.2126, 0.7152, 0.0722 ) ) * RECIPROCAL_PI / vkRefV, 0.0, 1.0 );
	#ifdef VK_SO_OPEN_DOWN
		// a down-facing room surface (ceiling, rafts) is not occluded: the probe, 1.4 m up, sees the sunlit floor closer than it does, and the ratio read that as shadow.
		// Roughness 1 = a recess (the lamp slots, set by straighten-lightmap.mjs): that one is occluded
		ao = mix( ao, 1.0, saturate( - w.y ) * step( rough, 0.999 ) );
	#endif
	return computeSpecularOcclusion( saturate( dot( n, v ) ), ao, rough );
}
`,Fc=16,Ic=16,Lc=e=>`
uniform vec4 vkLamp[ ${2*e} ];
uniform sampler2D vkTiles;
uniform mat4 vkTileVP;
// the small-angle GGX lobe over [x0, x1] x [y0, y1]: the product of its two marginal CDFs F(x) = ( 1 + x / sqrt( a^2 + x^2 ) ) / 2 (ekspluatatsiya E-ENG7 vkRectD)
float vkRectD( float a, vec4 r ) {
	vec4 c = r * inversesqrt( max( a * a, 1e-12 ) + r * r );
	return max( 0.25 * ( c.y - c.x ) * ( c.w - c.z ), 0.0 );
}
// a point s (metres, from the mirror ray's hit, on the lamp's plane h over the floor point) -> the microfacet tilt that reflects the view into it: exact for the
// plane's projective map, first order in the tilt (scratchpad v11 lampcheck2.py: brute-force GGX over the corridor slots / coves / downlights / washers,
// the stripes' core within 0.94-1.07, halo tails 0.5-1.5)
vec2 vkDm( vec2 s, vec2 vt, float nv, float h ) {
	float t = dot( vt, s );
	return ( s - vt * t ) / max( 2.0 * ( h - nv * t ), 2e-3 * h );
}`,Rc=(e,t)=>`{
	vec3 vkLP = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz;
	vec3 vkLN = inverseTransformDirection( geometryNormal, viewMatrix );
	if ( vkLN.y > 0.9998 && abs( vkLP.y ) < 0.02 ) { // the floor plane the tiles were built for (y = 0)
		vec4 vkCl = vkTileVP * vec4( vkLP, 1.0 );
		ivec2 vkTc = clamp( ivec2( floor( ( vkCl.xy / vkCl.w * 0.5 + 0.5 ) * vec2( ${Fc}, ${Ic} ) ) ), ivec2( 0 ), ivec2( 15, 15 ) );
		ivec4 vkTa = ivec4( texelFetch( vkTiles, ivec2( 2 * vkTc.x, vkTc.y ), 0 ) * 255.0 + 0.5 );
		if ( vkTa.x > 0 ) {
			ivec4 vkTb = ivec4( texelFetch( vkTiles, ivec2( 2 * vkTc.x + 1, vkTc.y ), 0 ) * 255.0 + 0.5 );
			vec3 vkLV = inverseTransformDirection( geometryViewDir, viewMatrix );
			float vkNv = max( vkLV.y, 1e-3 );
			vec2 vt = vkLV.xz;
			// the lobe never narrower than the mirror ray's spread over the pixel (no crawling stripe edge far down the corridor)
			float vkA = max( pow2( material.roughness ), 0.5 * length( fwidth( reflect( - vkLV, vkLN ) ) ) );${t?`
			// V-ENG12: Cycles' clear coat (weight ${t[0]}) over a rougher base (${t[1]}): the coat's Fresnel share of the lamp is the thin line, the rest the base's wide streak
			float vkAw = max( ${(t[1]*t[1]).toFixed(5)}, vkA );
			float vkFc = ${t[0].toFixed(4)} * ( 0.04 + 0.96 * pow( 1.0 - vkNv, 5.0 ) );
			float vkWs = vkFc / max( vkFc + ( 1.0 - vkFc ) * ( 0.04 + 0.96 * pow( 1.0 - vkNv, 5.0 ) ), 1e-4 );`:``}
			vec3 vkAcc = vec3( 0.0 );
			for ( int k = 0; k < 8; k ++ ) {
				int id = k < 4 ? vkTa[ k ] : vkTb[ k - 4 ];
				if ( id == 0 ) break;
				vec4 e0 = vkLamp[ 2 * id - 2 ];
				vec4 e1 = vkLamp[ 2 * id - 1 ];
				float h = e0.y - vkLP.y;
				vec2 x0 = vkLP.xz - vt * ( h / vkNv ); // the mirror ray's hit on the lamp's plane
				vec2 lo = e0.xz - vec2( e0.w, e1.w );
				vec2 hi = e0.xz + vec2( e0.w, e1.w );
				vec2 q = clamp( x0, lo, hi ); // the representative point: the lamp's point nearest that hit
				float vkQd = length( vkDm( q - x0, vt, vkNv, h ) );
				if ( vkQd > 4.0 * ${t?`vkAw`:`vkA`} ) continue; // outside the lobe's reach (the tiles' test, lobeReach)
				vec2 a0 = vkDm( vec2( lo.x, q.y ) - x0, vt, vkNv, h );
				vec2 a1 = vkDm( vec2( hi.x, q.y ) - x0, vt, vkNv, h );
				vec2 b0 = vkDm( vec2( q.x, lo.y ) - x0, vt, vkNv, h );
				vec2 b1 = vkDm( vec2( q.x, hi.y ) - x0, vt, vkNv, h );
				if ( dot( b1 - b0, b1 - b0 ) > dot( a1 - a0, a1 - a0 ) ) { vec2 c0 = a0; vec2 c1 = a1; a0 = b0; a1 = b1; b0 = c0; b1 = c1; } // the box along the image's long axis
				vec2 u1 = a1 - a0;
				float la = length( u1 );
				u1 = la > 1e-9 ? u1 / la : vec2( 1.0, 0.0 );
				vec2 u2 = vec2( - u1.y, u1.x );
				vec2 w2 = vec2( dot( b0, u2 ), dot( b1, u2 ) );
				vec4 vkBox = vec4( dot( a0, u1 ), dot( a1, u1 ), min( w2.x, w2.y ), max( w2.x, w2.y ) );
				// V-ENG13: beyond the coat's own reach (4 alpha: <= 1.5 % of its lobe per axis) only the base's streak is evaluated
				vkAcc += e1.rgb * ${t?`( vkQd > 4.0 * vkA ? ( 1.0 - vkWs ) * vkRectD( vkAw, vkBox ) : mix( vkRectD( vkAw, vkBox ), vkRectD( vkA, vkBox ), vkWs ) )`:`vkRectD( vkA, vkBox )`};
			}
			vkAcc *= envMapIntensity * EnvironmentBRDF( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness );
			${e?`vkAcc *= vkSpecOcc( irradiance, geometryNormal, geometryViewDir, material.roughness );`:``}
			reflectedLight.indirectSpecular += vkAcc;
		}
	}
}`,zc=[[-1,-1],[-1,1],[1,-1],[1,1],[0,-1],[0,1],[-1,0],[1,0]],Bc={caps:Array.from({length:5*zc.length},()=>new j),cnt:new Uint8Array(256),C:new j,axes:[new j,new j],d:new j,offset:new j,c4:new R},Vc=e=>e.z<-1e-4,Hc=(e,t)=>Math.min(t-1,Math.max(0,Math.floor((e*.5+.5)*t)));function Uc(e,t,n,r){r.fill(0);let{cnt:i,C:a,axes:o,d:s,offset:c,caps:l,c4:u}=Bc,d=t.matrixWorld;if(a.setFromMatrixPosition(d),a.y<=0)return 0;o[0].setFromMatrixColumn(d,0).normalize(),o[1].setFromMatrixColumn(d,1).normalize(),i.fill(0);let f=0,p=1/Math.cos(n/2);for(let d=0;d<e.length;d++){let m=e[d];if(m[1]<=0)continue;let h=Math.max(Math.abs(m[0]-m[3]-a.x),Math.abs(m[0]+m[3]-a.x)),g=Math.max(Math.abs(m[2]-m[4]-a.z),Math.abs(m[2]+m[4]-a.z)),_=Math.hypot(h,-m[1]-a.y,g),v=n*Math.min(1,Math.max(0,p-a.y/Math.max(_,1e-6))),y=Math.cos(v),b=Math.sin(v),x=0;for(let[e,n]of zc){s.set(m[0]+e*m[3],-m[1],m[2]+n*m[4]).sub(a).normalize();for(let e of o)c.copy(e).addScaledVector(s,-s.dot(e)).normalize().multiplyScalar(b),l[x++].copy(c).addScaledVector(s,y).transformDirection(t.matrixWorldInverse),l[x++].copy(c).negate().addScaledVector(s,y).transformDirection(t.matrixWorldInverse);l[x++].copy(s).transformDirection(t.matrixWorldInverse)}if(!l.some(Vc))continue;let S=1/0,C=-1/0,w=1/0,T=-1/0;for(let e of l){u.set(e.x,e.y,Math.min(e.z,-1e-4),1).applyMatrix4(t.projectionMatrix);let n=Vc(e)?1:1e6,r=n*u.x/u.w,i=n*u.y/u.w;S=Math.min(S,r),C=Math.max(C,r),w=Math.min(w,i),T=Math.max(T,i)}if(C<-1||S>1||T<-1||w>1)continue;let E=Hc(S,Fc),D=Hc(C,Fc),O=Hc(T,Ic);for(let e=Hc(w,Ic);e<=O;e++)for(let t=E;t<=D;t++){let n=e*Fc+t,a=i[n];a>8||(a===8?f++:r[n*8+a]=d+1,i[n]=a+1)}}return f}var Wc=e=>Math.acos(Math.max(Math.cos(2*Math.atan(4*e*e))-.002,-1));function Gc(e,t){e.onBeforeCompile=e=>{let n=Z.lights_fragment_maps,r=n.replace(`iblIrradiance += getIBLIrradiance( geometryNormal );`,``);if(r===n&&console.warn(`sceneLoader: lights_fragment_maps changed, diffuse IBL is not removed`),t.vertexLight&&(r=r.replace(`#if defined( RE_IndirectDiffuse )`,`#if defined( RE_IndirectDiffuse )
	irradiance += vColor.rgb * PI;`)),t.reflVis){let n=r,i=t.reflRad?` + vec3( vkCube( vkR, vkRadP, vkRadN ) )`:``;if(r=r.replace(`radiance += iblRadiance;`,`{\n\t\tvec3 vkR = vkReflDir( geometryNormal, geometryViewDir, material.roughness );\n\t\tiblRadiance = iblRadiance * vkCube( vkR, vkVisP, vkVisN )${i};\n\t}\n\tradiance += iblRadiance;`),r===n&&console.warn(`sceneLoader: lights_fragment_maps changed, no reflection visibility`),e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
attribute vec3 _visp;
attribute vec3 _visn;
varying vec3 vkVisP;
varying vec3 vkVisN;`).replace(`#include <color_vertex>`,`#include <color_vertex>\n\tvkVisP = _visp * ${(255/(t.reflVisLevels??255)).toFixed(4)};\n\tvkVisN = _visn * ${(255/(t.reflVisLevels??255)).toFixed(4)};`),t.reflRad){let n=(255/t.reflRad.levels).toFixed(4);e.uniforms.vkRadScale={value:Number(t.reflRad.scale.toFixed(6))},e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
uniform float vkRadScale;
attribute vec3 _radp;
attribute vec3 _radn;
varying vec3 vkRadP;
varying vec3 vkRadN;`).replace(`#include <color_vertex>`,`#include <color_vertex>\n\tvkRadP = _radp * ${n};\n\tvkRadP *= vkRadP * vkRadScale;\n\tvkRadN = _radn * ${n};\n\tvkRadN *= vkRadN * vkRadScale;`)}e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>\n${Sc}${t.reflRad?Cc:``}`)}if(t.probeRef){let n=r;r=r.replace(`radiance += iblRadiance;`,`iblRadiance *= vkSpecOcc( irradiance, geometryNormal, geometryViewDir, material.roughness );
	radiance += iblRadiance;`),r=r.replace(`clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );`,`clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * vkSpecOcc( irradiance, geometryClearcoatNormal, geometryViewDir, material.clearcoatRoughness );`),r===n&&console.warn(`sceneLoader: lights_fragment_maps changed, no specular occlusion`),e.uniforms.vkProbeRef=t.probeRef,t.probeRef.neg&&(e.uniforms.vkProbeRefN=t.probeRef.neg),t.probeField?.tex?Object.assign(e.uniforms,{vkFieldTex:{value:t.probeField.tex.tex},vkFieldXf:{value:t.probeField.tex.xf},vkFieldCl:{value:t.probeField.tex.cl}}):t.probeField&&(e.uniforms.vkFieldRef={value:t.probeField.refs.map(e=>e.value)},e.uniforms.vkFieldPos={value:t.probeField.pos},t.probeRef.neg&&(e.uniforms.vkFieldRefN={value:t.probeField.refs.map(e=>e.neg.value)}))}if(t.rgbm){let n=r,i=t.lmHalf?`vec3( lightMapTexel.r ) * lightMapIntensity`:`vec3( lightMapTexel.g ) * ( lightMapTexel.a * lightMapIntensity )`,a=t.chroma?`${i} * vkLmColour( texture2D( vkLmChroma, vLightMapUv ).rgb );`:t.lmHalf?`${i};`:`lightMapTexel.rgb * ( lightMapTexel.a * lightMapIntensity );`;r=r.replace(`lightMapTexel.rgb * lightMapIntensity;`,a),r===n&&console.warn(`sceneLoader: lights_fragment_maps changed, the RGBM lightmap is not decoded`),t.chroma&&(Object.assign(e.uniforms,{vkLmChroma:{value:t.chroma.tex},vkLmCr:{value:new J(t.chroma.lo,t.chroma.hi-t.chroma.lo)}}),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
uniform sampler2D vkLmChroma;
uniform vec2 vkLmCr;
vec3 vkLmColour( vec3 c ) { c = vkLmCr.x + c * vkLmCr.y; return c / max( dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ), 1e-4 ); }`))}if(t.planar){let n=r,i=dc?.planarJitter===void 0?sc:sc.replace(`( normal - geometryNormal ).xy * 0.1`,`( normal - geometryNormal ).xy * ${dc.planarJitter.toFixed(4)}`);r=r.replace(`radiance += iblRadiance;`,`radiance += iblRadiance;${i}`),r===n&&console.warn(`sceneLoader: lights_fragment_maps changed, no planar reflection`),e.uniforms.vkPlanarMap=t.planar.vkPlanarMap,e.uniforms.vkPlanarMatrix=t.planar.vkPlanarMatrix,e.uniforms.vkPlanarOn=t.planar.vkPlanarOn}if(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,r),t.sun){e.uniforms.vkSunDir={value:new j(...t.sun.dir).normalize()},e.uniforms.vkSunE={value:new j(...t.sun.E)};let n=Math.sqrt(Math.tan(t.sun.angle*Math.PI/360)).toFixed(4),r=t.sunFloor;r&&(e.uniforms.vkSunFloor={value:new R(r.rect[0],r.rect[1],1/r.rect[2],1/r.rect[3])}),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>\nuniform vec3 vkSunDir;\nuniform vec3 vkSunE;${r?`
uniform vec4 vkSunFloor;`:``}`).replace(`#include <emissivemap_fragment>`,``).replace(`#include <lights_fragment_end>`,`{
\tvec3 sunL = normalize( ( viewMatrix * vec4( vkSunDir, 0.0 ) ).xyz );
\t${r?xc(r):`vec3 sunIrr = vkSunE * texture2D( emissiveMap, vEmissiveMapUv ).r;`}
${t.sun.lobe===!1?`	sunIrr = vec3( 0.0 ); // nolobe:sun on a floor with its sun map: the sharp diffuse share stays, the lobes go`:``}
\t// The baked mask includes N.L. At a bevel its filtered footprint can include the lit face
\t// even when this normal faces away. Bound it by the local cosine before Smith visibility.
\tsunIrr = min( sunIrr, vkSunE * saturate( dot( geometryNormal, sunL ) ) );
\tif ( any( greaterThan( sunIrr, vec3( 0.0 ) ) ) && dot( geometryNormal, geometryViewDir ) > 0.0 ) {
\t\tPhysicalMaterial sunMat = material;
\t\tsunMat.roughness = max( material.roughness, ${n} );
\t\treflectedLight.directSpecular += sunIrr * BRDF_GGX( sunL, geometryViewDir, geometryNormal, sunMat );
\t\t#ifdef USE_CLEARCOAT
\t\tsunMat.clearcoatRoughness = max( material.clearcoatRoughness, ${n} );
\t\tclearcoatSpecularDirect += sunIrr * BRDF_GGX_Clearcoat( sunL, geometryViewDir, geometryClearcoatNormal, sunMat );
\t\t#endif
\t\t#ifdef USE_SHEEN
\t\tsheenSpecularDirect += sunIrr * BRDF_Sheen( sunL, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
\t\t#endif
\t}
}
#include <lights_fragment_end>`)}t.lamps&&(Object.assign(e.uniforms,{vkLamp:t.lamps.lamp,vkTiles:t.lamps.tiles,vkTileVP:t.lamps.vp}),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>\n${Lc(t.lamps.n)}`).replace(`#include <lights_fragment_end>`,`${Rc(!!t.probeRef,t.lamps.coat)}\n#include <lights_fragment_end>`));let i=Z.envmap_physical_pars_fragment,a=t.planar?oc:``;if(t.box){let n=`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,r=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`,o=t.box?.distRough?`vkRough = min( roughness * sqrt( clamp( vkD / max( length( vkH - vkProbe ), 1e-3 ), 0.0, ${t.box.distRough===`both`?`4.0`:`1.0`} ) ), 1.0 );`:``,s=t.box.windows?.length?t.box.windowSoft:void 0;if(i.split(n).length===2&&i.split(n)[1].includes(r)){let[c,l]=i.split(n);if(i=`${c}${n}
			float vkRough = roughness;
			{
				vec3 vkP = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz; // world position (the helper functions normalise)
				${t.partition?`if ( all( greaterThanEqual( vkP.xz, vkBoxMin.xz - 0.001 ) ) && all( lessThanEqual( vkP.xz, vkBoxMax.xz + 0.001 ) ) ) {`:``}
				vec3 vkT1 = ( vkBoxMax - vkP ) / reflectVec;
				vec3 vkT2 = ( vkBoxMin - vkP ) / reflectVec;
				vec3 vkTM = max( vkT1, vkT2 );
				float vkD = max( min( min( vkTM.x, vkTM.y ), vkTM.z ), 0.0 ); // a shading point outside the box (a chair at the edge) must not flip the ray
				vec3 vkH = vkP + reflectVec * vkD;
				${s?Kc(s):`reflectVec = normalize( vkH - vkProbe );`}
				${o}
				${t.partition?`}`:``}
			}${l.replace(r,`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, vkRough );`)}`,a+=`uniform vec3 vkBoxMin;
uniform vec3 vkBoxMax;
uniform vec3 vkProbe;
`,s){a+=`uniform vec4 vkWinA[ 2 ];
uniform vec4 vkWinB[ 2 ];
`;let n=[0,1].map(e=>t.box.windows[e]);e.uniforms.vkWinA={value:n.map(e=>e?new R(e[0],e[1],e[2],e[3]):new R)},e.uniforms.vkWinB={value:n.map(e=>e?new R(e[4],e[5],1,0):new R)}}e.uniforms.vkBoxMin={value:new j(...t.box.min)},e.uniforms.vkBoxMax={value:new j(...t.box.max)},e.uniforms.vkProbe={value:new j(...t.box.pos)}}else console.warn(`sceneLoader: envmap_physical_pars_fragment changed, no box projection`)}e.fragmentShader=e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,`${a}${i}`),t.probeRef&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>\n${t.probeRef.neg?`#define VK_REF_CUBE
`:``}${t.vertexLight?``:`#define VK_SO_OPEN_DOWN
`}${t.probeField?t.probeField.tex?`#define VK_REF_FIELD_TEX
`:`#define VK_REF_FIELD ${t.probeField.refs.length}\n`:``}${Pc}`)),t.vertexLight?e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,t.albedo1?`diffuseColor.rgb *= vkAlb.rgb;`:``):t.albedo1&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
	diffuseColor.rgb *= vkAlb.rgb;`)),t.vertexSheen&&(e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
attribute float _sheen;
varying float vkSheen;`).replace(`#include <color_vertex>`,`#include <color_vertex>
	vkSheen = _sheen;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_pars_fragment>`,`#include <color_pars_fragment>
varying float vkSheen;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_SHEEN
	material.sheenColor *= vkSheen;
#endif`)),t.albedo1&&(e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
attribute vec4 color_1;
varying vec4 vkAlb;`).replace(`#include <color_vertex>`,`#include <color_vertex>
	vkAlb = color_1;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_pars_fragment>`,`#include <color_pars_fragment>
varying vec4 vkAlb;`));let o=t.roughnessAlpha;if(t.vertexRoughness||o){let n=t.vertexRoughness?`vkAlb.a`:`mix( ${o[0].toFixed(4)}, ${o[1].toFixed(4)}, diffuseColor.a )`;e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,Z.roughnessmap_fragment.replace(`float roughnessFactor = roughness;`,`float roughnessFactor = ${n};`))}if(t.sheenRadiance){let n=Z.lights_physical_pars_fragment,r=`sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;`;if(!n.includes(r))console.warn(`sceneLoader: lights_physical_pars_fragment changed, sheen stays on the irradiance`);else{let i=typeof t.sheenRadiance==`number`?t.sheenRadiance.toFixed(4):`material.sheenRoughness`,a=`#ifdef USE_ENVMAP\n\t\tsheenSpecularIndirect += max( irradiance * RECIPROCAL_PI, getIBLRadiance( geometryViewDir, geometryNormal, ${i} ) * vkSheenSO ) * material.sheenColor * sheenAlbedo;\n\t#else\n\t\t${r}\n\t#endif`;e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`float vkSheenSO = 1.0;\n${n.replace(r,a)}`),t.probeRef&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#if defined( USE_SHEEN ) && defined( USE_ENVMAP )\n\tvkSheenSO = vkSpecOcc( irradiance, geometryNormal, geometryViewDir, ${i} );\n#endif\n#include <lights_fragment_end>`))}}if(t.detail)e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
attribute float _detail;
varying float vkDetail;`).replace(`#include <color_vertex>`,`#include <color_vertex>
	vkDetail = _detail;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_pars_fragment>`,`#include <color_pars_fragment>
varying float vkDetail;`).replace(`#include <map_fragment>`,Mc(t.detail.tile));else if(t.tiles){let n=e.fragmentShader,r=!!t.tiles.vertex;r&&(e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
attribute float _tiles;
varying float vkTiles;`).replace(`#include <color_vertex>`,`#include <color_vertex>
	vkTiles = _tiles;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_pars_fragment>`,`#include <color_pars_fragment>
varying float vkTiles;`)),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>${bc(t.tiles,r)}`),e.fragmentShader===n&&console.warn(`sceneLoader: map_fragment changed, no tiles`)}if(t.alphaGrid){let n=e.fragmentShader;e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <alphatest_fragment>`,`${yc(t.alphaGrid)}#include <alphatest_fragment>`),e.fragmentShader===n&&console.warn(`sceneLoader: alphatest_fragment changed, the mesh fabric keeps its tile`)}if(t.panel&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>\n${vc(t.panel)}`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
	material.specularColor *= 1.0 - vkGroove;
	material.specularColorBlended *= 1.0 - vkGroove;
	material.specularF90 *= 1.0 - vkGroove;`)),t.contact&&(e.uniforms.vkContact={value:t.contact.map},e.uniforms.vkContactUV={value:t.contact.uv},e.fragmentShader=`uniform sampler2D vkContact;
uniform vec4 vkContactUV;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
	// One footprint across streaming cuts. Oak also contains walls and furniture.
	vec3 vkFloor = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz;
	float vkShadow = texture2D( vkContact, ( vkFloor.xz - vkContactUV.xy ) * vkContactUV.zw ).r;
	float vkGround = step( abs( vkFloor.y ), 0.018 ) * step( 0.85, dot( geometryNormal, viewMatrix[1].xyz ) );
	outgoingLight *= 1.0 - 0.82 * vkShadow * vkGround;
	#include <opaque_fragment>`)),t.lodBias){let n=t.lodBias.toFixed(2),r=(e,t)=>e.split(`texture2D( ${t}, v${t[0].toUpperCase()}${t.slice(1)}Uv )`).join(`texture2D( ${t}, v${t[0].toUpperCase()}${t.slice(1)}Uv, ${n} )`),i=r(Z.map_fragment,`map`),a=r(Z.normal_fragment_maps,`normalMap`),o=(e,t)=>RegExp(`texture2D\\(\\s*${t}\\s*,\\s*\\w+\\s*\\)`).test(e);i!==Z.map_fragment&&a!==Z.normal_fragment_maps&&!o(i,`map`)&&!o(a,`normalMap`)?e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,i).replace(`#include <normal_fragment_maps>`,a):console.warn(`sceneLoader: map_fragment / normal_fragment_maps changed, no LOD bias`)}};let n=`vk-lit-${t.lodBias}-${t.rgbm?`rgbm`:`u8`}-${t.box?(t.box.distRough?t.box.distRough===`both`?`boxd2`:`boxd`:`box`)+(t.box.windows?.length&&t.box.windowSoft?`w${t.box.windowSoft}`:``):`inf`}-${t.planar?`planar`:`none`}-${t.probeRef?(t.probeRef.neg?`socube`:`so`)+(t.probeField?`f${t.probeField.tex?`t`:``}${t.probeField.refs.length}`:``):``}-${t.vertexLight?`vl`:``}${t.albedo1?`a1`:``}${t.vertexRoughness?`vr`:``}${t.vertexSheen?`vs`:``}${t.sheenRadiance?`sr${t.sheenRadiance===!0?``:t.sheenRadiance}`:``}-${t.roughnessAlpha?.join(`:`)??``}${t.sun?`-sun${t.sun.lobe===!1?`nl`:``}`:``}${t.sunFloor?`-sf${t.sunFloor.h}:${t.sunFloor.lod}:${t.sunFloor.debug??0}${t.sunFloor.gate??``}${t.sunFloor.blur?`b`:``}${t.sunFloor.full?`:full${t.sunFloor.tint?.join(`,`)??``}`:``}`:``}${t.lamps?`-lamps${t.lamps.n}${t.lamps.coat?`c${t.lamps.coat.join(`:`)}`:``}`:``}${t.chroma?`-chroma`:``}${t.lmHalf?`-lmh`:``}${t.reflVis?`-rv${t.reflVisLevels??``}${t.reflRad?`r${t.reflRad.levels}`:``}`:``}${t.alphaGrid?`-grid${t.alphaGrid}`:``}${t.tiles?`-tiles${JSON.stringify(t.tiles)}`:``}${t.detail?`-det${t.detail.tile}`:``}`;e.customProgramCacheKey=()=>n+(t.panel?`-${t.panel}`:``)+(t.contact?`-contact`:``)}var Kc=e=>`float vkWw = 0.0;
				vec3 vkHp = vkH;
				for ( int vkI = 0; vkI < 2; vkI ++ ) {
					vec4 vkA = vkWinA[ vkI ];
					vec4 vkB = vkWinB[ vkI ];
					float vkFace = vkA.x < 1.0 ? vkH.x : vkH.z;
					float vkAlong = vkA.x < 1.0 ? vkH.z : vkH.x;
					vec3 vkDd = max( max( vec3( vkA.z - vkAlong, vkB.x - vkH.y, abs( vkFace - vkA.y ) - 0.35 ), vec3( vkAlong - vkA.w, vkH.y - vkB.y, 0.0 ) ), vec3( 0.0 ) );
					float vkRf = vkA.x < 1.0 ? reflectVec.x : reflectVec.z;
					float vkTp = ( vkA.y - ( vkA.x < 1.0 ? vkProbe.x : vkProbe.z ) ) / ( vkRf < 0.0 ? min( vkRf, -1e-4 ) : max( vkRf, 1e-4 ) );
					float vkW = vkTp > 0.0 ? vkB.z * ( 1.0 - smoothstep( 0.0, ${e.toFixed(3)}, length( vkDd ) ) ) : 0.0;
					if ( vkW > vkWw ) {
						vkHp = mix( vkH, vkProbe + reflectVec * vkTp, vkW );
						vkWw = vkW;
					}
				}
				reflectVec = normalize( vkHp - vkProbe );`,qc=`
float vkFresnel( float c, float eta ) { // Blender fresnel_dielectric_cos
	float g = eta * eta - 1.0 + c * c;
	if ( g <= 0.0 ) return 1.0;
	g = sqrt( g );
	float A = ( g - c ) / ( g + c );
	float B = ( c * ( g + c ) - 1.0 ) / ( c * ( g - c ) + 1.0 );
	return 0.5 * A * A * ( 1.0 + B * B );
}
`;function Jc(e,t){e.userData.vkFresnel&&(e.blendSrc=t?209:201,e.userData.vkGlassGamma.value=t?1/2.2:1)}function Yc(e,t){let n=e.geometry.boundingBox,r=e.geometry.getAttribute(`normal`);if(!n||n.isEmpty()||!r)return!1;for(let e=0;e<r.count;e++)if(r.getY(e)!==0||r.getX(e)!==0&&r.getZ(e)!==0)return!1;e.updateWorldMatrix(!0,!1);let{min:i,max:a}=n.clone().applyMatrix4(e.matrixWorld).expandByScalar(.001);return i.x<=t.max[0]&&a.x>=t.min[0]&&i.z<=t.max[2]&&a.z>=t.min[2]}var Xc=(e,t)=>{let n=new ct({color:0,transparent:!0,opacity:.22,roughness:.02,metalness:0,ior:1.45,envMapIntensity:e?1:3,side:2,depthWrite:!1});if(!e)return n;let r=e.tint,i=(.2126*(r[0]??1)+.7152*(r[1]??1)+.0722*(r[2]??1)).toFixed(5),a=e.ior.toFixed(5);n.blending=5,n.blendSrc=201,n.blendDst=205,n.userData.vkFresnel=!0;let o=n.userData.vkGlassGamma={value:1};n.blendSrcAlpha=201,n.blendDstAlpha=205,t&&Gc(n,{lodBias:0,rgbm:!1,box:t,planar:null,partition:!0});let s=n.onBeforeCompile,c=t?`|`+n.customProgramCacheKey():``;return n.onBeforeCompile=(r,c)=>{t&&s.call(n,r,c),r.uniforms.vkGlassGamma=o;let l=`#include <opaque_fragment>`;r.fragmentShader.includes(l)||console.warn(`sceneLoader: opaque_fragment changed, the glass keeps the film`),r.fragmentShader=r.fragmentShader.replace(`void main() {`,`uniform float vkGlassGamma;\n${qc}\nvoid main() {`).replace(l,`{
\tfloat vkF = vkFresnel( saturate( dot( geometryNormal, geometryViewDir ) ), ${e.thin?a:`gl_FrontFacing ? ${a} : 1.0 / ${a}`} );
\tvec3 vkR = vec3( 0.0 );
\t#ifdef USE_ENVMAP
\tvkR = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
\t#endif
\tgl_FragColor = vec4( vkF * vkR, 1.0 - pow( ( 1.0 - vkF ) * ${i}, vkGlassGamma ) );
}`)},n.customProgramCacheKey=()=>`vk-glass-fresnel-${a}-${i}${e.thin?`-thin`:``}${c}`,n},Zc=Float32Array.from({length:256},(e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});function Qc(e,t){let n=e.getAttribute(`color`);if(!n||!(n.array instanceof Uint8Array)||!n.normalized)return;let r=n.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=Zc[Math.round(n.getX(e)*255)]*t,i[e*3+1]=Zc[Math.round(n.getY(e)*255)]*t,i[e*3+2]=Zc[Math.round(n.getZ(e)*255)]*t;e.setAttribute(`color`,new ft(i,3))}function $c(e){let t=e.getAttribute(`color_1`);if(!t||!(t.array instanceof Uint8Array)||!t.normalized)return;let n=t.count,r=new Float32Array(n*4);for(let e=0;e<n;e++)r[e*4]=Zc[Math.round(t.getX(e)*255)],r[e*4+1]=Zc[Math.round(t.getY(e)*255)],r[e*4+2]=Zc[Math.round(t.getZ(e)*255)],r[e*4+3]=t.itemSize>3?t.getW(e):1;e.setAttribute(`color_1`,new ft(r,4))}function el(e,t,n,r,i=!1){let a=0,o=0,s=0,c=0,l=0,u=i?t=>g.fromHalfFloat(e[t]):t=>e[t];for(let e=0;e<n;e++){let i=r?1-(e+.5)/n:(e+.5)/n,d=Math.PI*(i-.5),f=Math.sin(d),p=Math.cos(d);for(let n=0;n<t;n++){let r=2*Math.PI*((n+.5)/t-.5),i=(e*t+n)*4,d=.2126*u(i)+.7152*u(i+1)+.0722*u(i+2);a+=p,o+=d*p,s+=d*p*Math.cos(r)*p,c+=d*p*f,l+=d*p*Math.sin(r)*p}}let d=3/a;return new R(o/a,s*d,c*d,l*d)}function tl(e,t,n,r,i=!1){let a=[0,0,0,0,0,0],o=i?t=>g.fromHalfFloat(e[t]):t=>e[t];for(let e=0;e<n;e++){let i=r?1-(e+.5)/n:(e+.5)/n,s=Math.PI*(i-.5),c=Math.sin(s),l=Math.cos(s),u=Math.PI/n*l*(2*Math.PI/t);for(let n=0;n<t;n++){let r=2*Math.PI*((n+.5)/t-.5),i=(e*t+n)*4,s=(.2126*o(i)+.7152*o(i+1)+.0722*o(i+2))*u,d=[l*Math.cos(r),c,l*Math.sin(r)];for(let e=0;e<3;e++)a[d[e]>0?e:e+3]+=s*Math.abs(d[e])}}return[new R(a[0]/Math.PI,a[1]/Math.PI,a[2]/Math.PI,0),new R(a[3]/Math.PI,a[4]/Math.PI,a[5]/Math.PI,0)]}function nl(e,t=!0){if(e.userData.vkCam)return;e.userData.vkCam=!0;let n=e.customProgramCacheKey(),r=e.onBeforeCompile;e.onBeforeCompile=(n,i)=>{r.call(e,n,i),Object.assign(n.uniforms,ma),n.fragmentShader=`${t?``:`#define VK_NO_GRAIN
`}${ga}${n.fragmentShader}`.replace(`#include <tonemapping_fragment>`,`#ifdef TONE_MAPPING
	gl_FragColor.rgb = vkCamera( gl_FragColor.rgb, toneMappingExposure );
#endif
#include <tonemapping_fragment>`).replace(`#include <colorspace_fragment>`,t?`#include <colorspace_fragment>
#ifdef TONE_MAPPING
	gl_FragColor.rgb = vkDitherOut( gl_FragColor.rgb );
#endif`:`#include <colorspace_fragment>`)},e.customProgramCacheKey=()=>`${n}|vkcam${t?``:`-ng`}`}var rl=(e,t)=>{let n=new DataView(e);return e.byteLength<20||n.getUint32(0,!0)!==1179937895?!1:new TextDecoder().decode(new Uint8Array(e,20,Math.min(n.getUint32(12,!0),e.byteLength-20))).includes(`"${t}"`)},il=`../basis/`;function al(e){if(!e.extensions)return il;let t=e.extensions.has(`WEBGL_compressed_texture_etc`),n=e.extensions.has(`EXT_texture_compression_bptc`);return t&&(!n||e.extensions.has(`WEBGL_compressed_texture_astc`)&&!globalThis.navigator?.platform?.includes(`Linux`))?`../basis-etc-v1/`:n?`../basis-ldr1/`:il}async function ol(e,t){let n=new URL(e,typeof location<`u`?location.href:void 0),r=n.href,i=await gc(n,t);if(!i.ok)throw Error(`scene: ${r} -> HTTP ${i.status}`);let a=await i.json();if(a.version!==2)throw Error(`scene: ${r} is version ${String(a.version)}, expected 2`);return a.url=r,a}function sl(e){return mc(),fc(e.render?.grade),{toneMapping:5,toneMappingExposure:2**(e.render?.exposureEV??cc),outputColorSpace:Ct}}function cl(e,t,n,r){let i=Array.isArray(t.coat)&&!n?.coat?t.coat:null,a=t.vertexSheen,o=n?.sheen?null:a&&r.getAttribute(`_sheen`)?[a.weight??0,a.roughness??.5]:Array.isArray(t.sheen)?t.sheen:null;if(!i&&!o)return e;let s=new ct;return et.prototype.copy.call(s,e),i&&Object.assign(s,{clearcoat:i[0],clearcoatRoughness:i[1]??.1}),o&&Object.assign(s,{sheen:o[0],sheenRoughness:o[1]??.5}),s.sheenColor.set(1,1,1),s}var ll=e=>new DOMException(e,`AbortError`);function ul(e){let t=e.geometry,n=t.boundingBox;if(!e.frustumCulled||e.constructor!==q||t.constructor!==V||e.intersectsFrustum!==q.prototype.intersectsFrustum||t.morphAttributes.position?.length||t.attributes.position?.itemSize!==3||!n||n.isEmpty()||!Number.isFinite(n.min.lengthSq()+n.max.lengthSq()))return;let r=new je,i=new Ie;e.intersectsFrustum=function(e){return e.intersectsObject(this)?this.geometry!==t||t.boundingBox!==n||((r.isEmpty()||!i.equals(this.matrixWorld))&&(i.copy(this.matrixWorld),r.copy(n).applyMatrix4(i).expandByScalar(.001)),e.intersectsBox(r)):!1}}function dl(e,t,n,r={}){mc();let i=new URL(t.url),a=t.tiers?.[n];if(!a)throw Error(`scene: ${t.url} has no tier "${n}"`);let o=r.sliceMs??hc,s=r.releaseBitmap??(e=>e.close()),l=e=>s(`close`in e?e:{close:()=>e.removeAttribute(`src`)}),u=a.exteriorAvif,d=!!u&&Math.max(u.width,u.height)<=e.capabilities.maxTextureSize,f=Math.min(n===`light`&&!r.noLobes?.aniso?4:16,e.capabilities.getMaxAnisotropy()),p=r.planarReflection&&(n===`full`||r.noLobes?.planarlight)&&r.scene?ac(e,r.scene):null,m=e=>t.probeOf?.[e]??e,h=a.probes.open_w?`open_w`:Object.keys(a.probes)[0]??``,_=!1,v=new AbortController,b,x=(async()=>{if(!t.contact||r.noLobes?.contact)return;let[e,n,i,a]=t.contact.rect,o=await new w().loadAsync(t.contact.uri);_?o.dispose():(o.flipY=!1,o.format=Be,b={map:o,uv:new R(e,n,1/i,1/a)})})().catch(()=>void 0),C=new Ma,T=a.liteMaps?new Ko(a.liteMaps,i,v.signal):void 0,E=new Yo,D=Fa(()=>{A?.dispose(),A=null,ne=0,T?.clear(),we.clear();let e=he;he=null,e?.then(e=>e.dispose()).catch(()=>void 0)}),k=e=>{let t=ja(v.signal,e.signal),n=D.hold();return{...e,signal:t.signal,abort:t.abort,release(){t.release(),n()}}},A=null,j=new Set,te=new Set,ne=0,re=e=>{let t=2**Math.floor(Math.log2(e/4));return 3*Math.max(t,112)*4*t*8/1048576},ie=a,N=re((ie.probeSize??[256,128])[0]),oe=Object.keys(ie.probes).length,se=oe?N*(oe+1):0,ce=()=>ne+[...j].reduce((e,t)=>{let n=t.image;return e+n.width*n.height*8/1048576},0),le=new Map,P=!1,ue=new Set,F=new Map,fe=new Map,pe=new Map,L=t.render?.specular?.ref===`cube`,me=(e,t,n,r,i=!1)=>L?tl(e,t,n,r,i):[el(e,t,n,r,i)],he=null,ge=!1,_e=[],ve=new Set,ye=new Map,be=null,xe=!1,Se=new Map,Ce=new Map(Object.entries(a.shared??{}).map(([e,t])=>[new URL(t.path,i).href,{name:`shared:${e}`,bytes:t.bytes}])),we=new Map,Te=new Map,Ee=new URL(`./`,i).href,De=e=>e in a.probes?e:m(e),Oe=()=>A??=new sn(e),ke=e=>{let t=Oe().fromEquirectangular(e);return ne=t.width*t.height*8/1048576,j.add(t.texture),t.addEventListener(`dispose`,()=>j.delete(t.texture)),t},Ae=new WeakMap,je=null,Me=t=>{if(!e.extensions.has(`EXT_color_buffer_float`))return null;let n=Ae.get(t.source);if(n)return t.dispose(),n;let r=t.image;if(!je){let e=new y({uniforms:{map:{value:null}},vertexShader:`void main() { gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D map;
void main() { vec4 t = texelFetch( map, ivec2( gl_FragCoord.xy ), 0 ); gl_FragColor = vec4( t.g * t.a, 0.0, 0.0, 1.0 ); }`,depthTest:!1,depthWrite:!1}),t=new S,n=new q(new wt(2,2),e);n.frustumCulled=!1,t.add(n),je={scene:t,cam:new Et(-1,1,1,-1,0,1),mat:e}}let i=new de(r.width,r.height,{format:Be,type:M,depthBuffer:!1,generateMipmaps:!1,minFilter:I,magFilter:I,wrapS:t.wrapS,wrapT:t.wrapT}),a=e.getRenderTarget(),o=t.colorSpace,s=e.getContext(),c=!1;try{if(t.colorSpace=Ct,je.mat.uniforms.map.value=t,e.setRenderTarget(i),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE||s.isContextLost()||(e.render(je.scene,je.cam),s.getError()!==s.NO_ERROR||s.isContextLost()))return null;c=!0}catch{return null}finally{e.setRenderTarget(a),je.mat.uniforms.map.value=null,c||(t.colorSpace=o,i.dispose())}je.scene.children[0].geometry.dispose(),t.dispose(),l(r);let u=i.texture;return u.addEventListener(`dispose`,()=>i.dispose()),Ae.set(t.source,u),u},z=e=>{let t=le.get(e);if(!t){let[n,r]=a.probeSize??[256,128],i=a.probes[e]?.bands??[[.12,.12,.12]],o=new Float32Array(n*r*4);for(let e=0;e<r;e++){let t=Math.min(i.length-1,Math.max(0,(1-(e+.5)/r)*i.length-.5)),a=Math.floor(t),s=i[a],c=i[Math.min(i.length-1,a+1)];for(let r=0;r<n;r++)for(let i=0;i<4;i++)o[(e*n+r)*4+i]=i===3?1:s[i]+(c[i]-s[i])*(t-a)}let s=new Tt(o,n,r,ee,ae);s.mapping=303,s.needsUpdate=!0,t=ke(s),s.dispose(),le.set(e,t),(!ue.has(e)||!fe.has(e))&&V(e,me(o,n,r,!1))}return t.texture},Ne=e=>{let t=pe.get(e);return t||pe.set(e,t=L?{value:new R(.12,.12,.12,0),neg:{value:new R(.12,.12,.12,0)}}:{value:new R(.12,0,0,0)}),t},B=new Map,Pe=e=>{let t=e.tex.image.data,n=e.xf.x,r=e.xf.y,i=1/e.xf.z/e.nx,a=1/e.xf.w/e.nz,o=[0,0,0,0],s=[0,0,0,0];for(let c=0;c<e.nz;c++)for(let l=0;l<e.nx;l++){let u=n+(l+.5)*i,d=r+(c+.5)*a,f=0;o.fill(0),s.fill(0),e.refs.forEach((t,n)=>{let r=u-e.pos[n].x,i=d-e.pos[n].y,a=1/(r*r+i*i+.25);f+=a;let c=t.value;o[0]+=a*c.x,o[1]+=a*c.y,o[2]+=a*c.z,o[3]+=a*c.w;let l=t.neg?.value;l&&(s[0]+=a*l.x,s[1]+=a*l.y,s[2]+=a*l.z,s[3]+=a*l.w)});for(let n=0;n<4;n++)t[(c*e.nx+l)*4+n]=g.toHalfFloat(o[n]/f),t[((e.nz+c)*e.nx+l)*4+n]=g.toHalfFloat(s[n]/f)}e.tex.needsUpdate=!0},V=(e,t)=>{let n=Ne(e);n.value.copy(t[0]),n.neg&&t[1]&&n.neg.value.copy(t[1]);for(let e of B.values())e.refs.includes(n)&&Pe(e)},Fe=e=>(ue.has(De(e))?F.get(De(e))?.texture:void 0)??z(De(e)),Le=(e,t)=>(_e.push({mat:e,probe:t}),e.envMap=Fe(t),Ne(De(t))),U=e=>{let t=e.probeBox?.field;if(!t||t.length<2||r.noLobes?.reffield)return null;for(let e of t)ue.has(De(e.probe))||Fe(e.probe);let n=t.map(e=>Ne(De(e.probe))),i=t.map(e=>new J(e.pos[0],e.pos[2]));if(r.noLobes?.fieldloop)return{refs:n,pos:i};let a=e.probeBox,o=`${t.map(e=>e.probe).join(`,`)}|${a.min.join(`,`)}|${a.max.join(`,`)}`,s=B.get(o);if(!s){let e=a.max[0]-a.min[0],t=a.max[2]-a.min[2],r=Math.max(2,Math.ceil(e/Oc)),c=Math.max(2,Math.ceil(t/Oc)),l=new Tt(new Uint16Array(r*2*c*4),r,2*c,ee,M);l.magFilter=l.minFilter=I,l.generateMipmaps=!1,l.wrapS=l.wrapT=gt,s={tex:l,xf:new R(a.min[0],a.min[2],1/e,1/t),cl:new R(.5/r,.5/c,1-.5/r,1-.5/c),refs:n,pos:i,nx:r,nz:c},B.set(o,s),Pe(s)}return{refs:n,pos:i,tex:s}},W=()=>{if(!_){for(let e of F.keys())ue.add(e);for(let e of _e)e.mat.envMap=Fe(e.probe);for(let[e,t]of fe)V(e,t);for(let[e,t]of le)F.has(e)&&(t.dispose(),le.delete(e))}},G=Na(e=>C.wait(e)),Re=e=>r.settling?.()?Pa():G(e),ze=(e,t,n=!1)=>{let r=performance.now(),i=()=>{if(e?.throwIfAborted(),_||t())throw ll(`scene loader disposed while loading`)};return{slice:async(t=!1)=>{n&&await C.wait(e??v.signal),i(),!(o>=1e9||!t&&performance.now()-r<o)&&(n?await Re(e??v.signal):await Pa(),n&&await C.wait(e??v.signal),i(),r=performance.now())},check:i,reset:()=>r=performance.now()}},Ue=()=>new URL(al(e),import.meta.url).href,We=()=>he??=c(async()=>{let{KTX2Loader:e}=await import(`./KTX2Loader-aIVY-DP8.js`);return{KTX2Loader:e}},__vite__mapDeps([0,1,2,3]),import.meta.url).then(({KTX2Loader:t})=>{let n=new t().setTranscoderPath(r.transcoderPath??Ue()).detectSupport(e),i=n.load.bind(n);return n.load=(e,t,r,a)=>{let o=Ce.get(e);if(!o)return i(e,t,r,a);let{name:s,bytes:c}=o,l=Se.get(s)?.tex;if(l instanceof He)return t(l.clone());let u=we.get(s);if(u){u.then(e=>t(e.clone()),a);return}let d=c?E.read(e,c,v.signal).then(e=>new Promise((t,r)=>n.parse(e,t,r))):new Promise((t,n)=>i(e,t,r,n));we.set(s,d),d.then(t,e=>{we.delete(s),a?.(e)})},n}).catch(e=>{throw he=null,e}),Ge=async(e,t)=>{let n=new is;return Go(n,r.noLobes?.bitmap),rl(t,`KHR_texture_basisu`)&&n.setKTX2Loader(await We()),n.setMeshoptDecoder({supported:ic.supported,ready:ic.ready,useWorkers:ic.useWorkers,decodeGltfBuffer:ic.decodeGltfBuffer,decodeGltfBufferAsync:async(...t)=>(await e(),ic.decodeGltfBufferAsync(...t))}),n},Ke=(e,t)=>{let n=new Uint8Array(2048),r=new Uint8Array(n.length),i=new Uint32Array(n.buffer),a=new Uint32Array(r.buffer),o=new Tt(n,32,Ic,ee,jt);te.add(o),o.addEventListener(`dispose`,()=>te.delete(o)),o.magFilter=o.minFilter=Ve,o.generateMipmaps=!1,o.needsUpdate=!0;let s=e.flatMap(e=>[new R(e[0],e[1],e[2],e[3]),new R(e[5],e[6],e[7],e[4])]),c=[];return{n:e.length,lamp:{value:s},tiles:{value:o},vp:{value:new Ie},update(n){let s=n.matrixWorld.elements,l=n.projectionMatrix.elements,u=c.length===32;for(let e=0;e<16&&u;e++)u=c[e]===s[e]&&c[16+e]===l[e];if(!u){for(let e=0;e<16;e++)c[e]=s[e],c[16+e]=l[e];this.vp.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),qe=Uc(e,n,t,r);for(let e=0;e<i.length;e++)if(i[e]!==a[e]){i.set(a),o.needsUpdate=!0;break}}}}},qe=0,Je=(e,t,n,i)=>{let o=cl(e,t,r.noLobes,i);o!==e&&n.push(e),o.normalMap&&!i.getAttribute(`tangent`)&&(o.normalScale.y=-Math.abs(o.normalScale.y));let s=o.aoMap;if(!s)throw Error(`scene: material ${o.name} has no lightmap`);let c=t.lightMapChroma&&t.lightMapEncoding===`rgbm`&&!r.noLobes?.lmhalf?Me(s):null,l=!!c,u=c??s;l||(u.colorSpace=Ct),u.channel=1,u.anisotropy=4,u.needsUpdate=!0,o.aoMap=null,o.lightMap=u,o.lightMapIntensity=t.lightMapIntensity,o.envMapIntensity=t.envMapIntensity??1;let d=Array.isArray(t.roughnessAlpha)&&o.map&&!r.noLobes?.ra?t.roughnessAlpha:null,f=t.vertexColor1?.encoding===`srgb8`&&!!i.getAttribute(`color_1`),m=f&&!d&&t.vertexRoughness===1&&!r.noLobes?.vr,h=(d?d[0]:o.roughness)<=wc,g=Dc(o.roughness,!!(t.vcMul||t.tiles))?t.probeBox?.field?.find(e=>e.probe===Tc):void 0,_=Le(o,g?Tc:String(t.probe)),v=r.noLobes?.so?null:_,y=kc(t,r.noLobes,h);y&&g&&(y.pos=g.pos),o.metalness=0;let x=t.lamps,S=null;if(x?.list.length&&x.probe in a.probes&&!r.noLobes?.lamps&&!(t.planar&&p)){Le(o,x.probe);let e=t.roughnessAlpha;S=Ke(x.list,Wc(Math.max(e?e[1]:o.roughness,r.noLobes?.lampcoat?0:x.coat?.[1]??0))+.03),x.coat&&!r.noLobes?.lampcoat&&(S.coat=x.coat);let n=S;o.onBeforeRender=(e,t,r)=>n.update(r),o.addEventListener(`dispose`,()=>n.tiles.value.dispose())}let C=t.sun,w=t.sunFloor,T=o.emissiveMap&&C?.dir&&C.E&&(!r.noLobes?.sun||w)&&!(w&&r.noLobes?.sunfloor)?{dir:C.dir,E:C.E,angle:C.angle??.5,lobe:!r.noLobes?.sun}:null;o.emissiveMap&&(o.emissiveMap.colorSpace=``),w&&o.emissiveMap&&(o.emissiveMap.format=Be);let E=t.lightMapChroma,D=null;return E&&o.roughnessMap&&(D={tex:o.roughnessMap,lo:E[0],hi:E[1]},D.tex.colorSpace=``,o.userData.vkChroma=D.tex,o.roughnessMap=null,o.metalnessMap=null,r.noLobes?.chroma&&(D=null)),Gc(o,{panel:!o.map||r.noLobes?.panels?void 0:o.name.endsWith(`_proxy_slat`)?`slat`:o.name.endsWith(`_proxy_flute`)?`flute`:void 0,contact:t.planar||t.tiles?b:void 0,lodBias:typeof t.lodBias==`number`?t.lodBias:0,rgbm:t.lightMapEncoding===`rgbm`,box:y,planar:t.planar&&p?p.uniforms:null,probeRef:v,probeField:v?U(t):null,roughnessAlpha:d,albedo1:f,vertexRoughness:m,sun:T,vertexSheen:!!t.vertexSheen&&!r.noLobes?.sheen&&!!i.getAttribute(`_sheen`),sheenRadiance:Nc(t,r),chroma:D,lmHalf:l,lamps:S,tiles:Ac(t,i,r.noLobes),detail:jc(t,o,i,r.noLobes),sunFloor:T&&w?{...w,debug:r.noLobes?.sfhi?1:r.noLobes?.sflo?2:0,...r.noLobes?.sfgate?{gate:`lin`}:{},...r.noLobes?.sfblur?{blur:!0}:{}}:null}),nl(o),o.needsUpdate=!0,n.push(o),o},Ye=(e,t,n,i=!1)=>{let a=!i&&!!n.getAttribute(`color_1`),o=e,s=o.isMeshStandardMaterial?o:new et({map:o.map,color:o.color,aoMap:o.aoMap,aoMapIntensity:o.aoMapIntensity??1,side:o.side,name:o.name,roughness:typeof t.roughness==`number`?t.roughness:.6}),c=r.noLobes?.fxsheen?{...r.noLobes,sheen:!0}:r.noLobes,l=cl(s,t,c,n);l!==s&&s!==o&&s.dispose(),l.vertexColors=!0,l.metalness=0,l.aoMap&&(l.aoMap.colorSpace=``),l.envMapIntensity=t.envMapIntensity??1;let u=Le(l,String(t.probe??h));t.alphaCoverage&&Ea(l,t.alphaCutoff,4);let d=t.alphaCoverage&&typeof t.alphaGrid==`number`&&!r.noLobes?.grid?t.alphaGrid:void 0;return Gc(l,{lodBias:typeof t.lodBias==`number`?t.lodBias:0,rgbm:!1,box:kc(t,r.noLobes),planar:null,probeRef:u,probeField:u?U(t):null,vertexLight:!0,albedo1:a,vertexRoughness:a&&t.vertexRoughness===1,vertexSheen:!!t.vertexSheen&&!c?.sheen&&!!n.getAttribute(`_sheen`),sheenRadiance:Nc(t,{...r,noLobes:c}),alphaGrid:d}),nl(l),l.needsUpdate=!0,l},Xe=(e,t,n)=>{let i=e,a=!!n.getAttribute(`color_1`),o=t.reflVis===1&&!!n.getAttribute(`_visp`);i.vertexColors=!o,i.metalness=1,i.envMapIntensity=t.envMapIntensity??1;let s=Le(i,String(t.probe)),c=r.noLobes?.so||o?null:s;return Gc(i,{lodBias:0,rgbm:!1,box:kc(t,r.noLobes,!0),planar:null,probeRef:c,probeField:c?U(t):null,vertexLight:!o,albedo1:a,vertexRoughness:a&&t.vertexRoughness===1,reflVis:o&&!r.noLobes?.so,reflVisLevels:t.reflVisLevels,reflRad:o&&n.getAttribute(`_radp`)?t.reflRad:void 0}),i.needsUpdate=!0,i},Ze=(e,t,n,i)=>{let a=Math.sqrt(Math.min(Math.max(e.f0,1e-4),.5)),o=new ct({color:0,roughness:e.roughness,metalness:0,vertexColors:!0,flatShading:!0,ior:(1+a)/(1-a),map:i});Le(o,String(t.probe));let s=t.reflVis===1&&!!n.getAttribute(`_visp`);Gc(o,{lodBias:0,rgbm:!1,box:kc(t,r.noLobes,!0),planar:null,probeRef:null,reflVis:s&&!r.noLobes?.so,reflVisLevels:t.reflVisLevels,reflRad:s&&n.getAttribute(`_radp`)?t.reflRad:void 0});let c=o.onBeforeCompile,l=o.customProgramCacheKey();return o.onBeforeCompile=(e,t)=>{c.call(o,e,t);let n=s?r.noLobes?.so?`step( 1e-3, dot( _visp + _visn, vec3( 1.0 ) ) )`:`1.0`:`_gloss`,a=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>\n${s?r.noLobes?.so?`attribute vec3 _visp;
attribute vec3 _visn;
`:``:`attribute float _gloss;
`}varying float vkGloss;`).replace(`#include <color_vertex>`,`#include <color_vertex>\n\tvkGloss = ${n};`),l=e.fragmentShader.replace(`#include <color_pars_fragment>`,`#include <color_pars_fragment>
varying float vkGloss;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += vColor.rgb${i?` * texture2D( map, vMapUv ).rgb`:``};`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
	reflectedLight.indirectSpecular *= vkGloss;`);(!a.includes(`vkGloss =`)||!l.includes(`totalEmissiveRadiance += vColor.rgb`)||!l.includes(`*= vkGloss`))&&console.warn(`sceneLoader: chunks changed, the displays are drawn wrong`),e.vertexShader=a,e.fragmentShader=l},o.customProgramCacheKey=()=>`${l}|vk-display${s?r.noLobes?.so?`-rvoff`:`-rv`:``}${i?`-map`:``}`,o.needsUpdate=!0,o},Qe=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=`attribute vec3 _opal;
varying vec3 vkOpal;
${n.vertexShader}`.replace(`#include <color_vertex>`,`#include <color_vertex>
    vec3 shell = 2.0 * _opal - 1.0;
    vec3 eye = cameraPosition - ( modelMatrix * vec4( position, 1.0 ) ).xyz;
    vkOpal = vec3( shell.y, dot( shell.xz, normalize( eye ).xz ), step( 0.01, dot( _opal, _opal ) ) );`),n.fragmentShader=`varying vec3 vkOpal;
${n.fragmentShader}`.replace(`#include <map_fragment>`,`#include <map_fragment>
    float rim = smoothstep( 0.89, 1.0, abs( vkOpal.x ) );
    float centre = ( 1.0 - 0.65 * vkOpal.x * vkOpal.x ) * max( vkOpal.y, 0.0 );
    float transmission = mix( 1.0, 0.52 + 0.96 * centre - 0.19 * rim, vkOpal.z );`).replace(`totalEmissiveRadiance += vColor.rgb`,`totalEmissiveRadiance += transmission * vColor.rgb`).replace(`#include <color_fragment>`,`#include <color_fragment>
	diffuseColor.rgb *= transmission;`)},e.customProgramCacheKey=()=>`${n}|opal`},K=(e,t,n)=>{let i=t.screens&&!r.noLobes?.screens?e.map??null:null,a=t.gloss,o=a&&(n.getAttribute(`_gloss`)||n.getAttribute(`_visp`))&&!r.noLobes?.screen?Ze(a,t,n,i):new vt({vertexColors:!0,map:i});return n.getAttribute(`_opal`)&&!r.noLobes?.opal&&Qe(o),nl(o),o},$e=(e,t)=>{let n=new Set,r=0;for(let e of t){if(j.has(e)){t.delete(e);continue}let i=e.image,a=e.isCompressedTexture?e.mipmaps:null,o=a?a.length>1:e.generateMipmaps&&e.minFilter!==1006&&e.minFilter!==1003;if(o&&(e.anisotropy=Math.max(e.anisotropy,f)),i?.width&&!n.has(i)){n.add(i);let t=(e.format===1028?1:e.format===1030?2:4)*(e.type===1016?2:1),s=a?a.reduce((e,t)=>e+(t.data?.byteLength??0),0)/1048576:i.width*(i.height??i.width)*t*(o?1.333:1)/1048576;r+=s,Te.set(e,s)}}e.textures=[...t],e.textureMB=Math.round(r*100)/100},tt=(e,t)=>{for(let n of e)for(let[e,r]of Object.entries(n)){let i=r;if(!i||!i.isTexture||!i.name.startsWith(`shared:`))continue;we.delete(i.name),T?.release(i.name);let a=Se.get(i.name);a&&a.tex!==i?(n[e]=a.tex,i.dispose()):a||(a={tex:i,refs:0},Se.set(i.name,a)),t.has(i.name)||(t.add(i.name),a.refs++)}},nt=e=>{let t=Se.get(e);t&&--t.refs<=0&&(Se.delete(e),Te.delete(t.tex),t.tex.dispose())},rt=e=>{e.userData.vkChroma?.dispose();for(let t of Object.values(e)){let e=t;if(!e||!e.isTexture||j.has(e))continue;let n=e.name.startsWith(`shared:`)?Se.get(e.name):void 0;n&&n.tex===e&&n.refs>0||e.dispose()}e.dispose()},it=(e,t)=>{let n=new Set(e.textures.filter(e=>e.name.startsWith(`shared:`)).map(e=>e.name));for(let e of t)n.has(e)||nt(e);t.clear()},at=(e,t,n)=>{ve.add(e),t&&(e.ownGeo=t,ye.set(n,t))},ot=(e,t,n,r,i,a)=>{let o={zone:e,quality:t,group:n,textures:[],materials:r,textureMB:0,triangles:0,emissive:i,timings:a,vertices:0,geometryMB:0,disposed:!1,dispose(){if(!o.disposed){o.disposed=!0,ve.delete(o);for(let e of o.textures)e.name.startsWith(`shared:`)&&Se.get(e.name)?.tex===e?nt(e.name):(e.dispose(),Te.delete(e));for(let e of o.materials){let t=_e.findIndex(t=>t.mat===e);t>=0&&_e.splice(t,1),e.dispose()}t!==`hq`&&(n.traverse(e=>{let t=e;t.isMesh&&(p?.untrack(t),t.geometry.dispose())}),o.ownGeo&&ye.get(e)===o.ownGeo&&ye.delete(e)),n.removeFromParent()}}};return o},st=t=>{let n=new Map,r=e=>{let t=Object.values(e).filter(e=>e&&e.isTexture),n=e.userData.vkChroma;return n?.isTexture&&t.push(n),t};t.dropTextures=()=>{if(t.disposed)return 0;let e=new Set;t.group.traverse(n=>{let i=n;if(i.isMesh&&!i.userData.vkReflectionEdge)for(let n of Array.isArray(i.material)?i.material:[i.material])t.materials.includes(n)&&r(n).forEach(t=>e.add(t))});let i=0;return t.textures=t.textures.filter(t=>{if(e.has(t)||t.name.startsWith(`shared:`)||t.isRenderTargetTexture)return!0;let r=Te.get(t)??0;return n.set(t,r),Te.delete(t),i+=r,t.dispose(),!1}),t.textureMB=Math.round((t.textureMB-i)*100)/100,i},t.restoreTextures=()=>{if(!t.disposed&&n.size)for(let[r,i]of n)e.initTexture(r),n.delete(r),t.textures.push(r),Te.set(r,i),t.textureMB=Math.round((t.textureMB+i)*100)/100}},lt=()=>{if(ge||_||!r.settling?.())return;ge=!0;let e;if(!he)for(let t of r.warmZones?.()??[])for(let n of a.zones[t]?.hq?.deps??[]){let t=a.shared?.[n];t?.bytes&&t.path.endsWith(`.ktx2`)&&(!e||t.bytes<e.bytes)&&(e=t)}let t;e&&!r.transcoderPath&&typeof document<`u`&&(t=document.createElement(`link`),t.rel=`preload`,t.as=`fetch`,t.crossOrigin=`anonymous`,t.href=new URL(`basis_transcoder.wasm`,Ue()).href,document.head.append(t));let n=D.hold();We().then(async t=>{if(!_){if(!e||!r.settling?.())return t.init();t.setWorkerLimit(1),await Promise.allSettled([t.init(),t.loadAsync(new URL(e.path,i).href)]),t.setWorkerLimit(2)}}).catch(()=>void 0).finally(()=>{t?.remove(),n()})},ut=async(e,t,o,s,c)=>{let{signal:u}=s,f=!1,{slice:m,check:g,reset:_}=ze(u,()=>f);g(),!d&&t===`exterior`&&n===`full`&&lt();let[v,y]=c?[c,void 0]:await Promise.all([_c(new URL(o.path,i),u,s.onBytes??(()=>void 0)),t===`lite`?T?.read().catch(e=>{throw s.abort(),e}):void 0]);g();let b=[],S=new Set,C=null,w=()=>{f=!0,C&&C.traverse(e=>{let t=e;if(t.isMesh){p?.untrack(t),t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])rt(e)}});for(let e of b)rt(e);for(let e of b){let t=_e.findIndex(t=>t.mat===e);t>=0&&_e.splice(t,1)}for(let e of S)nt(e);S.clear()};try{await m(),_();let n=performance.now(),i=await Ge(m,v);i.register(Jo),y&&T.attach(i,y,e=>Se.get(e)?.tex),await m();let o=await i.parseAsync(v,Ee);await x,!c&&!d&&lt();let s=performance.now()-n;C=o.scene,g(),await m(!0);let u=performance.now(),f={},w=new Set,E=[];C.traverse(e=>{e.isMesh&&E.push(e)}),tt(new Set(E.map(e=>e.material)),S);let D=E.find(t=>{let n=t.material.userData;return n.probeBox&&n.probe===De(e)}),k=D&&kc(D.material.userData,r.noLobes,!0),ee=new Map,A=0,j=0,te=0,ne=new Set;for(let n of E){await m();let i=n.material,o=i.userData??{},s=i.name,u=o.vertexColor;u?.encoding===`srgb8`&&Qc(n.geometry,u.scale),o.vertexColor1?.encoding===`srgb8`&&$c(n.geometry);let g=i;if(n.userData.zone=e,n.matrixAutoUpdate=!1,n.updateMatrix(),s.startsWith(`glass_`)){let t=k&&Yc(n,k)?k:null;g=Xc(a.glass?.fresnel&&!r.noLobes?.fresnel?a.glass.fresnel:void 0,t);let i=n.geometry.boundingBox;i&&!i.isEmpty()&&(i.min.x===i.max.x||i.min.z===i.max.z)&&(g.forceSinglePass=!0),n.renderOrder=20,Le(g,e===`exterior`?h:e)}else if(s.startsWith(`emit_`)){let e=o.emitPeaks;if(e)Object.assign(f,e),g=K(i,o,n.geometry);else{let e=o.emit;f[s]=Math.max(e[0],e[1],e[2]),g=new vt({color:new H().setRGB(e[0],e[1],e[2],ht)})}}else if(s.startsWith(`exterior_`)){let e=i;if(!e.map)throw Error(`Exterior texture unavailable`);d&&(e.map.generateMipmaps=!1,e.map.onUpdate=e=>{e.onUpdate=null;let t=e.image;l(t)});let t=o.emit??[1,1,1];g=new vt({map:e.map,color:new H().setRGB(t[0],t[1],t[2],ht),side:2,depthWrite:!1,fog:!1}),n.renderOrder=10,n.frustumCulled=!1,g.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
	gl_Position.z = gl_Position.w * ( 1.0 - 1e-6 );`)},g.customProgramCacheKey=()=>`vk-backdrop`}else o.metalLit?g=Xe(i,o,n.geometry):o.fxLit||r.forceFxLit&&s.endsWith(`_fx`)?(n.geometry.getAttribute(`normal`)||n.geometry.computeVertexNormals(),g=Ye(i,o,n.geometry,!o.fxLit)):s.endsWith(`_fxmesh`)||o.alphaCoverage?Ea(i,o.alphaCutoff,4):typeof o.lightMapIntensity==`number`?g=Je(i,o,b,n.geometry):typeof o.envMapIntensity==`number`&&(i.envMapIntensity=o.envMapIntensity,Le(i,e===`exterior`?h:e),o.probeBox&&Gc(i,{lodBias:0,rgbm:!1,box:kc(o,r.noLobes),planar:null,probeRef:null}));g!==i&&(g.name=i.name,b.push(i)),b.push(g),n.material=g,nl(g,!s.startsWith(`glass_`));for(let e of Object.values(g))e&&e.isTexture&&w.add(e);g.lightMap&&w.add(g.lightMap),g.userData.vkChroma?.isTexture&&w.add(g.userData.vkChroma);let _=n.geometry;A+=(_.index?_.index.count:_.attributes.position.count)/3,j+=_.attributes.position.count;for(let e of Object.values(_.attributes)){let t=e.isInterleavedBufferAttribute?e.data:null;t?ne.has(t)||(ne.add(t),te+=t.array.byteLength):te+=e.array.byteLength}_.index&&(te+=_.index.array.byteLength),ee.set(n.name,n),t===`lite`&&!c&&(ul(n),p?.track(n,!!o.planar))}let M=new O;M.name=`${e}-${t}`,M.add(...C.children),C=M;let re=ot(e,t,M,[...new Set(b)],f,{parseMs:s,materialsMs:performance.now()-u});return re.triangles=A,re.vertices=j,re.geometryMB=te/1048576,$e(re,w),t===`lite`&&!c&&st(re),g(),it(re,S),c||at(re,t===`lite`?ee:null,e),re}catch(e){throw w(),e}},Y=async(e,t,n)=>{let r=ye.get(e);if(!r)throw Error(`scene: hq of "${e}" needs its lite part loaded first`);let{signal:a}=n,o=!1,{slice:s,check:c,reset:l}=ze(a,()=>o,!0);c(),d&&lt();let u=new URL(t.path,i),f=t.bytes?await E.read(u,t.bytes,a??v.signal,n.onBytes):await _c(u,a,n.onBytes??(()=>void 0));c();let p=[],m=new Set,h=[],g=()=>{o=!0;for(let e of[...h,...p]){let t=_e.findIndex(t=>t.mat===e);t>=0&&_e.splice(t,1),rt(e)}for(let e of m)nt(e);m.clear()};try{await s(),l();let t=performance.now(),n=await Ge(s,f);await s();let i=await n.parseAsync(f,Ee);await s(),h=await i.parser.getDependencies(`material`);let a=performance.now()-t;tt(h,m),c(),await s(!0);let o=performance.now(),u=new Set,d=new O;d.name=`${e}-hq`;let g=0,_=new Set;for(let t of h){await s();let n=t.userData??{},i=r.get(t.name);if(!i||typeof n.lightMapIntensity!=`number`&&!n.fxLit&&!n.screens)continue;let a=t;n.screens?(a=K(t,n,i.geometry),_.add(t),p.push(a)):n.fxLit?(a=Ye(t,n,i.geometry),a!==t&&_.add(t),p.push(a)):(a=Je(a,n,p,i.geometry),a!==t&&_.add(t),a.vertexColors=n.vcMul===!0||!a.map&&!!i.material.vertexColors);let o=new q(i.geometry,a);o.name=i.name,o.userData.zone=e,o.matrixAutoUpdate=!1,o.matrix.copy(i.matrix),o.renderOrder=i.renderOrder,o.frustumCulled=i.frustumCulled,d.add(o);for(let e of Object.values(a))e&&e.isTexture&&u.add(e);a.lightMap&&u.add(a.lightMap),a.userData.vkChroma?.isTexture&&u.add(a.userData.vkChroma);let c=i.geometry;g+=(c.index?c.index.count:c.attributes.position.count)/3}let v=new Set(d.children.map(e=>e.material));for(let e of h)v.has(e)||(_.has(e)?e.dispose():rt(e));let y=ot(e,`hq`,d,[...v],{},{parseMs:a,materialsMs:performance.now()-o});return y.triangles=g,$e(y,u),c(),it(y,m),at(y,null,e),y}catch(e){throw g(),e}};return{loadZone:(e,t,r={})=>{let i=a.zones[e]?.[t];if(!i)return Promise.reject(Error(`scene: tier "${n}" has no ${t} file for zone "${e}"`));let o=k(r);return(t===`lite`?ut(e,`lite`,i,o):Y(e,i,o)).finally(o.release)},get exteriorFile(){return d?u:a.exterior},async loadExterior(e={}){let t=k(e);try{if(d&&u)try{return await ut(`exterior`,`exterior`,u,t)}catch(e){if(t.signal.aborted)throw e;d=!1}return await ut(`exterior`,`exterior`,a.exterior,t)}finally{t.release()}},async loadSamples(e){let t=a.warmup;if(!t||typeof DecompressionStream!=`function`)return[];let n=k({signal:e}),o=[];try{let e=await fetch(new URL(t.path,i),{signal:n.signal});if(!e.ok||!e.body)return[];let a=await new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer();for(let[e,i]of Object.entries(t.offsets)){if(!r.settling?.()||n.signal.aborted||document.hidden)break;if(ye.has(e))continue;let s=new DataView(a,i).getUint32(8,!0),c=a.slice(i,i+s);o.push(await ut(e,`lite`,t,n,c))}return o}catch{for(let e of o)e.dispose();return[]}finally{n.release()}},loadProbes:(e={})=>{if(be)return be;let t=k(e),{signal:n}=t,{slice:o,check:s}=ze(n,()=>!1);return be=(async()=>{let c=a;try{let t,a=c.rgbeMedianPack??c.rgbePack,l=a??c.probePack;if(l&&!F.size&&!xe){await C.wait(n),s(),xe=!0;try{let r=a?new DecompressionStream(`gzip`):void 0,o=await _c(new URL(l.path,i),n,e.onBytes??(()=>void 0));await C.wait(n),s(),t=await es(c,o,r,n)}catch{s()}}for(let[a,l]of Object.entries(c.probes))if(!F.has(a)){s(),await C.wait(n),s();try{let o=t?t(a):await _c(new URL(l.path,i),n,e.onBytes??(()=>void 0));s(),await C.wait(n),s();let c=URL.createObjectURL(new Blob([o])),u,d;try{u=await new rc().loadAsync(c),s(),await C.wait(n),s(),u.mapping=303;let e=u.image,t=me(e.data,e.width,e.height,u.flipY,u.type===M);d=ke(u),s(),fe.set(a,t),F.set(a,d),d=void 0}finally{d?.dispose(),u?.dispose(),URL.revokeObjectURL(c)}r.stageProbes||W()}catch(e){s(),console.warn(`sceneLoader: probe ${a} failed (${e instanceof Error?e.message:String(e)}), its stand-in stays`)}await o(!0)}return P=Object.keys(c.probes).every(e=>F.has(e)),P}catch{return!1}finally{t.release()}})().then(e=>(e||(be=null),e)),be},setOptionalPaused:e=>C.setPaused(e),pauseHqDownloads:e=>E.setPaused(e),waitForOptional:e=>C.wait(e),reservedTextureMB:()=>Math.max(0,se-ce()),showProbes:W,floorReflection:p,stats(){let e={drawCalls:0,triangles:0,textureMB:0,vertices:0,geometryMB:0,parts:ve.size,lampOverflow:qe},t=new Set;for(let n of ve){e.drawCalls+=n.group.children.length,e.triangles+=n.triangles,e.vertices+=n.vertices,e.geometryMB+=n.geometryMB;for(let r of n.textures)t.has(r)||(t.add(r),e.textureMB+=Te.get(r)??0)}if(p){let t=p.edgeStats();e.drawCalls+=t.drawCalls,e.triangles+=t.triangles,e.vertices+=t.vertices,e.geometryMB+=t.geometryMB}e.textureMB+=ne;for(let t of j){let n=t.image;e.textureMB+=n.width*n.height*8/1048576}for(let t of B.values())e.textureMB+=t.nx*2*t.nz*8/1048576;for(let t of te)e.textureMB+=t.image.width*t.image.height*4/1048576;if(b){let t=b.map.image;e.textureMB+=t.width*t.height*1.334/1048576}return e.textureMB=Math.ceil(e.textureMB*100)/100,e.geometryMB=Math.round(e.geometryMB*10)/10,e},dispose(){if(!_){_=!0,v.abort(),b?.map.dispose();for(let e of[...ve])e.dispose();ye.clear(),_e.length=0;for(let e of F.values())e.dispose();F.clear();for(let e of le.values())e.dispose();le.clear();for(let e of B.values())e.tex.dispose();B.clear(),A?.dispose(),je&&=(je.mat.dispose(),je.scene.children[0].geometry.dispose(),null),A=null,ne=0,j.clear(),p?.dispose(),D.dispose()}}}}function fl(e,t,n,r,i,a=r/i){let o=r/i,s=Math.tan(ot.degToRad(e.fov)/2)/e.zoom,c=s*a,l=o>=a?c/o:s,u=l*o,d=-n*2*s,f=-t*2*s,p=e.near;e.projectionMatrix.makePerspective(p*(d-u),p*(d+u),p*(f+l),p*(f-l),p,e.far,e.coordinateSystem),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}var pl=[.27,.29,.34],ml=class{tier;scene;loader;manifest;render;floorReflection;emissive={};lite=new Map;shown=new Set;seen=null;hq=new Map;meshes=new Map;exterior=null;exteriorShown=!1;gain=1;glass=null;sky=null;disposed=!1;probes=Promise.resolve(!1);constructor(e,t,n,r,i){this.tier=e,this.scene=t,this.loader=n,this.manifest=r,this.render=i,this.floorReflection=n.floorReflection,this.addSky()}get stats(){return this.loader.stats()}textureMB(){return this.loader.stats().textureMB+(this.loader.reservedTextureMB?.()??0)}holdsLite(e){return this.lite.has(e)}hasLite(e){return this.shown.has(e)}setVisibleZones(e){this.seen=e;for(let[t,n]of this.lite)n.group.visible=!e||e.has(t)}pendingLite(){return[...this.lite.keys()].filter(e=>!this.shown.has(e))}addLite(e,t=!0){this.disposed||(this.lite.set(e.zone,e),Object.assign(this.emissive,e.emissive),this.applyGlass(e.group),t&&this.showLite(e.zone))}showLite(e){let t=this.lite.get(e);this.disposed||!t||this.shown.has(e)||(this.shown.add(e),t.group.visible=!this.seen||this.seen.has(e),this.scene.add(t.group),t.group.traverse(e=>{let t=e;t.isMesh&&t.name&&this.meshes.set(t.name,t)}))}setExteriorGain(e){this.gain=e,this.exterior&&this.applyGain(this.exterior.group)}setGlass(e,t,n=!1){this.glass={opacity:e,env:t,canvas:n};for(let e of this.lite.values())this.applyGlass(e.group);for(let e of this.hq.values())this.applyGlass(e.part.group)}applyGlass(e){let t=this.glass;t&&e.traverse(e=>{let n=e;if(!n.isMesh||Array.isArray(n.material)||!n.material.name.startsWith(`glass_`))return;let r=n.material,i=r.userData;r.opacity=t.opacity,r.envMapIntensity=(i.vkEnv??=r.envMapIntensity)*t.env,Jc(r,t.canvas)})}applyGain(e){e.traverse(e=>{let t=e;if(!t.isMesh||Array.isArray(t.material))return;let n=t.material;if(!n.color)return;let r=n.userData.vkBase??=n.color.clone();n.color.copy(r).multiplyScalar(this.gain)})}addExterior(e,t=!0){this.disposed||(this.exterior=e,this.applyGain(e.group),t&&this.showExterior())}exteriorPending(){return!!this.exterior&&!this.exteriorShown}showExterior(){let e=this.exterior;this.disposed||!e||this.exteriorShown||(this.exteriorShown=!0,this.scene.add(e.group),this.sky&&=(this.scene.remove(this.sky),this.sky.geometry.dispose(),this.sky.material.dispose(),null))}stageHq(e){if(this.disposed)return e.dispose();this.applyGlass(e.group),this.hq.set(e.zone,{part:e,swaps:null})}stagedHq(){return[...this.hq].filter(([,e])=>!e.swaps).map(([e])=>e)}hqObjects(e){return this.hq.get(e)?.part.group.children??[]}swappedHq(e){return!!this.hq.get(e)?.swaps}swapHq(e){let t=this.hq.get(e);if(!t||t.swaps||!this.shown.has(e))return 0;let n=[];return t.part.group.traverse(e=>{let t=e,r=t.isMesh?this.meshes.get(t.name):void 0;r&&(n.push({mesh:r,lite:r.material}),r.material=t.material)}),t.swaps=n,n.length&&this.lite.get(e)?.dropTextures?.(),n.length}revertHq(e,t=!0){let n=this.hq.get(e);if(n?.swaps){t&&this.lite.get(e)?.restoreTextures?.();for(let e of n.swaps)e.mesh.material=e.lite;n.swaps=null}}release(e){e.quality===`hq`?(this.revertHq(e.zone),this.hq.delete(e.zone)):e.quality===`lite`&&(this.revertHq(e.zone,!1),this.hq.get(e.zone)?.part.dispose(),this.hq.delete(e.zone),this.scene.remove(e.group),e.group.traverse(e=>{let t=e;t.isMesh&&this.meshes.get(t.name)===t&&this.meshes.delete(t.name)}),this.lite.delete(e.zone),this.shown.delete(e.zone)),e.dispose()}liteZones(){return[...this.lite.keys()]}dispose(){if(!this.disposed){this.disposed=!0;for(let e of[...this.hq.keys()])this.revertHq(e,!1);for(let e of this.hq.values())e.part.dispose();for(let e of this.lite.values())e.dispose();this.exterior?.dispose(),this.sky&&(this.sky.geometry.dispose(),this.sky.material.dispose()),this.hq.clear(),this.lite.clear(),this.shown.clear(),this.meshes.clear(),this.scene.clear(),this.scene.environment=null,this.loader.dispose()}}addSky(){let e=new vt({color:new H().setRGB(...pl,ht),side:1,depthWrite:!1,fog:!1});e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
	gl_Position.z = gl_Position.w * ( 1.0 - 1e-6 );`)},e.customProgramCacheKey=()=>`vk-sky-stand-in`;let t=new q(new N(400,8,6),e);t.name=`sky_placeholder`,t.renderOrder=10,t.frustumCulled=!1,this.sky=t,this.scene.add(t)}},hl=.05,gl=e=>[...new Set(e)],_l=(e,t)=>e.manifest.beats[e.beats[t]??``]??[],vl=(e,t)=>{let n=_l(e,t),r=e.manifest.fractions?.[e.beats[t]??``];if(!r)return n;let i=n.filter(e=>(r[e]??1)>=hl);return i.length?i:n.slice(0,1)},yl=(e,t,n)=>{let r=[];for(let i=Math.min(t,n);i<=Math.max(t,n);i++)r.push(...vl(e,i));for(let i=Math.min(t,n);i<Math.max(t,n);i++)r.push(...e.manifest.transitionNeeds?.[`${e.beats[i]}__${e.beats[i+1]}`]??[]);return gl(r)},bl=(e,t,n)=>{let r=Math.min(t,n),i=Math.max(t,n),a=[];for(let t=r;t<=i;t++)a.push(..._l(e,t));for(let t=r;t<i;t++)a.push(...e.manifest.transitions?.[`${e.beats[t]}__${e.beats[t+1]}`]??[]);return gl(a)},xl=(e,t)=>bl(e,Math.max(0,t-1),Math.min(e.beats.length-1,t+1)),Sl=(e,t,n)=>{let r=1/0;for(let i=0;i<e.beats.length;i++)_l(e,i).includes(t)&&(r=Math.min(r,Math.abs(i-n)));return r},Cl=e=>{let{route:t,cur:n}=e,r=t.beats.length,i=t=>[...t].sort((t,n)=>e.zones.indexOf(t)-e.zones.indexOf(n)),a=[],o=(e,t)=>i(e).forEach(e=>a.push({kind:`lite`,zone:e,prio:t})),s=(o,s)=>{!e.hq||o<0||o>=r||e.hqWindow!==null&&Math.abs(o-n)>e.hqWindow||i(_l(t,o)).forEach(e=>a.push({kind:`hq`,zone:e,prio:s}))};o(vl(t,n),0),n+1<r&&o(yl(t,n,n+1),1),n>0&&o(yl(t,n-1,n),1),e.exterior&&a.push({kind:`exterior`,zone:`exterior`,prio:2}),e.probes&&a.push({kind:`probes`,zone:`probes`,prio:2}),o(_l(t,n),2),o(xl(t,n),2),s(n,2);for(let e=0;e<r;e++)n+e+1<r&&o(bl(t,n+e,n+e+1),3+e),s(n+e+1,3+e);for(let e=1;e<=n;e++)o(bl(t,n-e+1,n-e),2+e),s(n-e,2+e);let c=new Set;return a.filter(e=>!c.has(`${e.kind}:${e.zone}`)&&(c.add(`${e.kind}:${e.zone}`),!0))},wl=.5,Tl=.75,El=.6,Dl=.95,Ol=500,kl=3,Al=[800,3e3],jl=class{o;hooks;slots=new Map;cur;paused=!1;optionalPaused=!1;transfersPaused=!1;onAbort=()=>this.destroy();destroyed=!1;hqHeldBack=new Set;applyQueue=[];applyBusy=!1;timer=0;stallTimer=0;waiters=[];timeline=[];constructor(e,t,n){this.o=e,this.hooks=t,this.cur=n,e.signal.addEventListener(`abort`,this.onAbort,{once:!0}),this.stallTimer=window.setInterval(()=>this.checkStall(),2e3),e.signal.aborted&&this.destroy()}get beat(){return this.cur}setBeat(e){if(e===this.cur)return;this.cur=e,this.finishOpening=!1,this.routeBuffer=void 0;let t=xl(this.o.route,e);for(let e of this.slots.values())e.evicted&&t.includes(e.zone)&&(e.evicted=!1);this.releaseFarHq(),this.drainApply(),this.pump()}pause(){this.paused=!0}resume(){this.paused=!1,this.drainApply(),this.pump()}setOptionalPaused(e){if(this.optionalPaused!==e){if(this.optionalPaused=e,!e){let e=this.slots.get(`probes`);e?.status===`loading`&&(e.lastByteAt=performance.now())}this.o.loader.setOptionalPaused?.(e),e||(this.drainApply(),this.pump())}}nudge(){this.drainApply(),this.pump()}enforce(){this.releaseFarHq(),this.enforceBudget(),this.pump()}hqComing(e){let t=this.slots.get(this.key(`hq`,e))?.status??`idle`;return t===`loading`||t===`loaded`||t===`idle`&&!this.o.noHq&&!this.hqHeldBack.has(e)}kick(){for(let e of this.slots.values())e.status===`error`&&(e.tries=0,e.status=`idle`);this.pump()}start(){this.pump()}status(e,t){return this.slots.get(this.key(t,e))?.status??`idle`}liteReady(e){return e.every(e=>this.status(e,`lite`)===`applied`)}liteFailed(e){return e.filter(e=>this.status(e,`lite`)===`error`)}hqApplied(e){return this.status(e,`hq`)===`applied`}hqPart(e){let t=this.slots.get(this.key(`hq`,e));return t?.status===`applied`?t.part:void 0}litePart(e){let t=this.slots.get(this.key(`lite`,e));return t?.status===`applied`?t.part:void 0}progress(e,t={}){let n=this.o.manifest.tiers[this.o.tier],r=e.map(e=>({ref:n.zones[e]?.lite,key:this.key(`lite`,e)}));if(t.exterior&&r.push({ref:this.o.loader.exteriorFile??n.exterior,key:`exterior`}),t.settle)for(let e of this.settleParts())r.push({ref:this.refOf(e),key:this.key(e.kind,e.zone)});let i=0,a=0;for(let{ref:e,key:t}of r){if(!e)continue;a+=e.bytes;let n=this.slots.get(t);i+=n?.status===`applied`||n?.status===`loaded`?e.bytes:Math.min(n?.loaded??0,e.bytes)}return{loaded:i,total:a}}settleParts(){let e=this.o.manifest.tiers[this.o.tier],t=[],n=(n,r)=>{e.zones[r]?.[n]&&(this.status(r,n)===`applied`||this.status(r,`lite`)!==`error`&&(n===`lite`||this.hqComing(r)))&&t.push({kind:n,zone:r,prio:wl})};return Object.keys(e.probes).length&&this.status(`probes`,`probes`)!==`error`&&t.push({kind:`probes`,zone:`probes`,prio:wl}),_l(this.o.route,this.cur).forEach(e=>(n(`lite`,e),n(`hq`,e))),t}settled(){return this.settleParts().every(e=>this.status(e.zone,e.kind)===`applied`)}whenSettled(e=`full`){return this.destroyed||this.o.signal.aborted?Promise.reject(new DOMException(`aborted`,`AbortError`)):new Promise((t,n)=>{this.waiters.push({zones:[],exterior:!1,settle:e,ok:t,bad:n}),this.settleWaiters()})}whenLite(e,t={}){return this.destroyed||this.o.signal.aborted?Promise.reject(new DOMException(`aborted`,`AbortError`)):this.liteReady(e)&&(!t.exterior||this.exteriorReady())?Promise.resolve():new Promise((n,r)=>{this.waiters.push({zones:[...e],exterior:!!t.exterior,ok:n,bad:r}),this.settleWaiters(),this.slots.size&&(this.optionalPaused&&this.drainApply(),this.pump())})}exteriorReady(){return this.status(`exterior`,`exterior`)===`applied`}summary(){return[...this.slots.values()].map(e=>({zone:e.zone,kind:e.kind,status:e.status,loaded:e.loaded,total:e.total,tries:e.tries,diag:e.diag}))}bytesLoaded(){let e=0;for(let t of this.slots.values())e+=t.status===`loading`?t.loaded:t.status===`idle`||t.status===`error`?0:t.total;return e}destroy(){if(!this.destroyed){this.destroyed=!0,this.o.signal.removeEventListener(`abort`,this.onAbort),clearTimeout(this.timer),clearInterval(this.stallTimer);for(let e of this.slots.values())e.ctrl?.abort(),e.status===`loaded`&&e.part?.dispose();for(let e of this.applyQueue.splice(0))e.bad(new DOMException(`aborted`,`AbortError`));for(let e of this.waiters.splice(0))e.bad(Error(`aborted`))}}key(e,t){return e===`exterior`||e===`probes`?e:`${t}:${e}`}slot(e){let t=this.key(e.kind,e.zone),n=this.slots.get(t);if(!n){let r=this.refOf(e);n={key:t,kind:e.kind,zone:e.zone,status:`idle`,loaded:0,total:r?.bytes??0,tries:0,retryAt:0,lastByteAt:0,startedAt:0},this.slots.set(t,n)}return n}refOf(e){let t=this.o.manifest.tiers[this.o.tier];return e.kind===`exterior`?this.o.loader.exteriorFile??t.exterior:e.kind===`probes`?t.rgbeMedianPack??t.rgbePack??t.probePack??{path:``,bytes:Object.values(t.probes).reduce((e,t)=>e+t.bytes,0)}:t.zones[e.zone]?.[e.kind]}log(e,t,n={}){this.timeline.push({t:performance.now(),ev:e,key:t,...n})}finishOpening=!1;routeBuffer;slowOpening;slowBackdrop(){let e=this.slots.get(`exterior`);if(!e?.downloadedLogged)return!1;if(this.slowOpening!==void 0)return this.slowOpening;let t=this.o.manifest.tiers[this.o.tier],n=e.loaded,r=e.startedAt,i=e.lastByteAt,a=globalThis.location?.origin;for(let e of performance.getEntriesByType(`resource`))e.transferSize&&e.responseEnd&&a&&e.name.startsWith(a+`/`)&&(e.name.endsWith(`/`+(this.o.loader.exteriorFile??t.exterior)?.path)||(n+=e.transferSize,r=Math.min(r,e.startTime),i=Math.max(i,e.responseEnd)));let o=(i-r)/(n===e.loaded?n*this.o.maxParallel:n),s=new Set,c=0;for(let e of this.settleParts())if(e.kind!==`lite`&&(c+=this.refOf(e)?.bytes??0,e.kind===`hq`))for(let n of t.zones[e.zone]?.hq?.deps??[])s.add(n);for(let e of s)c+=t.shared?.[e]?.bytes??0;return this.slowOpening=c*o>(this.o.settleMarginMs??1/0),this.slowOpening}slowLighting(e=!1){let t=this.slots.get(`probes`);return!!t&&(e||!!t.downloadedLogged)&&t.lastByteAt-t.startedAt>(this.o.settleMarginMs??1/0)/4&&this.slowBackdrop()}litFlightReady(){if(!this.o.settle?.()||this.slots.get(`probes`)?.status!==`applied`||!this.slowLighting())return!1;let e=Math.min(this.cur+1,this.o.route.beats.length-1),t=bl(this.o.route,this.cur,e);if(!this.exteriorReady()||!this.liteReady(t))return!1;if(!this.finishOpening&&this.o.warmRoute&&this.slowRoute()&&e+1<this.o.route.beats.length&&!globalThis.document?.hidden){let n=this.slots.get(`probes`),r=n.lastByteAt-n.startedAt;if(r>2800+Ol){let n=yl(this.o.route,e,e+1).filter(e=>!t.includes(e)),i=this.progress(n).total*(1-Va*1e3/r);i>0&&(this.routeBuffer={zones:n,bytes:i})}}this.finishOpening=!0;let n=this.routeBuffer;return n&&!this.liteFailed(n.zones).length&&this.progress(n.zones).loaded<n.bytes?!1:(this.routeBuffer=void 0,!0)}slowRoute(e=!1){return!!this.o.preloadAllLite&&this.o.maxParallel>2&&!this.o.noHq&&this.slowLighting(e)}plan(){let e=this.basePlan();if(!this.o.settle?.()){if(!this.finishOpening||this.optionalPaused||this.waiters.some(e=>e.zones.length)&&!this.slowRoute())return e;if(!this.settleParts().some(e=>e.kind===`hq`&&this.status(e.zone,e.kind)===`idle`))return this.finishOpening=!1,e}let t=[...e,...this.settleParts()];if(this.slowBackdrop())for(let e of t)(e.prio===Tl||e.kind===`probes`)&&(e.prio=0);let n=new Set;return t.sort((e,t)=>e.prio-t.prio).filter(e=>{let t=this.key(e.kind,e.zone);return!n.has(t)&&(n.add(t),!0)})}basePlan(){if(this.o.preloadAllLite&&(!this.liteReady(this.o.manifest.zones)||!this.exteriorReady())){let e=this.o.route.beats.length-1,t=yl(this.o.route,this.cur,Math.min(this.cur+1,e)),n=bl(this.o.route,this.cur,Math.min(this.cur+1,e)),r=yl(this.o.route,this.cur,Math.min(this.cur+2,e)),i=gl([...t,...n,...r,...this.o.manifest.zones]).map(e=>({kind:`lite`,zone:e,prio:t.includes(e)?0:n.includes(e)?Tl:r.includes(e)?1:2}));return[...i.slice(0,t.length),{kind:`exterior`,zone:`exterior`,prio:0},...i.slice(t.length)]}return Cl({zones:this.o.manifest.zones,route:this.o.route,cur:this.cur,hqWindow:this.o.hqWindow,hq:!this.o.noHq,exterior:!0,probes:!0})}deferred(e,t){return t<=1||!(this.optionalPaused||this.o.settle?.())?!1:e.kind===`lite`?!this.waiters.some(t=>t.zones.includes(e.zone)):e.kind!==`exterior`||!this.waiters.some(e=>e.exterior)}netInFlight(){let e=0;for(let t of this.slots.values())t.status===`loading`&&t.loaded<t.total&&!(this.transfersPaused&&t.kind===`hq`)&&e++;return e}pump(e=!1){if(this.destroyed||this.paused||(clearTimeout(this.timer),this.o.warmRoute&&this.finishOpening&&this.optionalPaused&&globalThis.document?.hidden&&!this.o.settle?.()))return;let t=performance.now(),n=this.plan(),r=e=>{let t=this.slots.get(this.key(e.kind,e.zone));return!t||t.status===`idle`&&!t.evicted||t.status===`loading`&&(t.loaded<t.total||e.prio===wl&&e.kind===`hq`)},i=this.o.settle?.(),a=this.slowRoute(e),o=a&&this.o.warmRoute&&!globalThis.document?.hidden&&(i||this.finishOpening)&&n.some(e=>e.kind===`lite`&&e.prio===1&&r(e))?this.slots.get(`probes`).lastByteAt+Ol:0,s=o>t||i&&!!this.routeBuffer;s&&(n=n.filter(t=>t.kind!==`hq`&&!(e&&t.kind===`probes`)));let c=[0,wl,Tl,1].find(e=>n.some(t=>t.prio===e&&r(t)))??1/0,l=!!this.o.loader.pauseHqDownloads&&!i&&(c===0||c===Tl);if(l!==this.transfersPaused&&(this.transfersPaused=l,this.o.loader.pauseHqDownloads?.(l),!l))for(let e of this.slots.values())e.kind===`hq`&&e.status===`loading`&&(e.lastByteAt=t);let u=this.o.preloadAllLite&&(s||[...this.slots.values()].some(e=>e.kind===`hq`&&e.status===`loading`)),d=o>t?o:1/0,f=s||this.finishOpening&&this.optionalPaused,p=a&&(!i&&c===0||c===1&&f)?n.filter(e=>e.kind===`lite`&&e.prio===c&&r(e)):[],m=e=>e.sort((e,t)=>(this.refOf(e)?.bytes??1/0)-(this.refOf(t)?.bytes??1/0))[0],h=p.length>2&&!p.some(e=>(this.slots.get(this.key(`lite`,e.zone))?.retryAt??0)>t)?m(p.slice(1)):void 0,g=c===0&&p.length===1?this.slots.get(this.key(`lite`,p[0].zone)):void 0,_=g?.status===`loading`&&g.loaded>=g.total*El&&!globalThis.document?.hidden?n.filter(e=>e.prio===Tl&&e.kind===`lite`&&r(e)):[],v=_.some(e=>{let t=this.slots.get(this.key(`lite`,e.zone));return t?.status===`loading`&&t.loaded<t.total*El})?void 0:m(_.filter(e=>this.status(e.zone,`lite`)===`idle`)),y=this.inflightMB(),b=0;if(!this.o.noHq)for(let e of vl(this.o.route,this.cur)){let t=this.slots.get(this.key(`hq`,e));(!t||t.status===`idle`||t.status===`error`)&&(b+=this.partMB({kind:`hq`,zone:e}))}for(let e of n){if(this.netInFlight()>=this.o.maxParallel)break;if(e.prio>c){if(!v||e.prio!==Tl)break;if(e!==v)continue}if(h&&e.kind===`lite`&&e.prio===c&&e!==p[0]&&e!==h||u&&e.prio>=1&&e.kind===`lite`&&!(e.prio===1&&s)&&!this.waiters.some(t=>t.zones.includes(e.zone))||this.deferred(e,e.prio)||e.kind===`hq`&&this.status(e.zone,`lite`)!==`applied`||e.kind===`probes`&&this.o.holdProbes?.())continue;let n=this.slot(e);if(n.status!==`idle`||n.evicted)continue;if(n.retryAt>t){d=Math.min(d,n.retryAt);continue}let r=this.partMB(n),i=this.hooks.textureMB(),a=e.kind===`hq`?e.prio<=2?!(i+y+r<=this.o.budgetMB||this.makeRoom(r)):i+y+b+r>this.o.budgetMB:e.prio>=3&&i+y+b+r>this.o.budgetMB;e.kind===`hq`&&(a?this.hqHeldBack.add(e.zone):this.hqHeldBack.delete(e.zone)),!a&&(this.run(e,n),y+=this.partMB(n))}d<1/0&&(this.timer=window.setTimeout(()=>this.pump(),Math.max(0,d-performance.now())+5)),this.waiters.length&&this.settleWaiters()}partMB(e){let t=this.o.manifest.tiers[this.o.tier];if(e.kind===`exterior`){let e=t.exteriorAvif;return e&&e.path===this.o.loader.exteriorFile?.path?e.width*e.height*4/1048576:3}return e.kind!==`lite`&&e.kind!==`hq`?0:t.stats?.[e.zone]?.[e.kind]?.textureMB??(e.kind===`lite`?2:1)}run(e,t){let n=t.ctrl=new AbortController;t.status=`loading`,t.loaded=0,t.lastByteAt=t.startedAt=performance.now(),this.log(`start`,t.key,{bytes:t.total,msg:`try ${t.tries+1}`});let r=ja(n.signal,this.o.signal),i={signal:r.signal,onBytes:e=>{t.kind===`exterior`&&a.exteriorFile&&t.total!==a.exteriorFile.bytes&&(t.total=a.exteriorFile.bytes,t.loaded=0,t.downloadedLogged=!1),t.loaded+=e,t.lastByteAt=performance.now(),t.loaded>=t.total&&t.total>0&&!t.downloadedLogged?(t.downloadedLogged=!0,this.log(`downloaded`,t.key,{bytes:t.loaded,ms:performance.now()-t.startedAt}),this.pump()):t.kind===`probes`&&this.o.warmRoute&&this.o.settle?.()&&t.loaded>=t.total*Dl&&t.loaded-e<t.total*Dl?this.pump(!0):t.kind===`lite`&&t.loaded>=t.total*El&&t.loaded-e<t.total*El&&this.slowRoute()&&this.pump(),t.kind===`lite`&&this.routeBuffer&&this.o.settle?.()&&this.settleWaiters(),this.hooks.change()}},a=this.o.loader;(e.kind===`exterior`?a.loadExterior(i):e.kind===`probes`?a.loadProbes({signal:i.signal,onBytes:i.onBytes}):a.loadZone(e.zone,e.kind,i)).then(async n=>{if(this.destroyed)return typeof n==`object`?n.dispose():void 0;if(e.kind===`probes`){if(this.hooks.probes?.(),n!==!0)throw Error(`probes-failed`);t.status=`applied`,t.loaded=t.total,this.log(`applied`,t.key,{bytes:t.total,ms:performance.now()-t.startedAt}),performance.mark(`flight:probes`,{detail:{ms:performance.now()-t.startedAt}});return}let r=n;t.part=r,t.status=`loaded`,t.loaded=Math.max(t.loaded,t.total),await this.enqueueApply(t,r)}).catch(e=>this.failed(t,e)).finally(()=>{r.release(),t.ctrl=void 0,this.settleWaiters(),this.hooks.change(),this.pump()})}enqueueApply(e,t){return new Promise((n,r)=>{this.applyQueue.push({s:e,part:t,ok:n,bad:r}),this.drainApply()})}drainApply(){if(this.destroyed||this.paused||this.applyBusy||!this.applyQueue.length)return;let e=this.plan(),t=-1,n=1/0;for(let[r,{s:i}]of this.applyQueue.entries()){let a=e.find(e=>this.key(e.kind,e.zone)===i.key)?.prio??9,o=a+(i.kind===`exterior`?.5:0);o<n&&!this.deferred(i,a)&&(t=r,n=o)}if(t<0)return;let{s:r,part:i,ok:a,bad:o}=this.applyQueue.splice(t,1)[0];this.applyBusy=!0,(async()=>{try{if(this.destroyed||r.status!==`loaded`)i.dispose();else if(await this.hooks.apply(i),!this.destroyed){r.status=`applied`;let e=performance.now()-r.startedAt;this.log(`applied`,r.key,{bytes:r.total,ms:e}),performance.mark(r.kind===`exterior`?`flight:exterior`:`flight:zone:${r.zone}:${r.kind}`,{detail:{bytes:r.total,ms:e}}),this.releaseFarHq(),this.enforceBudget()}a()}catch(e){o(e)}finally{this.applyBusy=!1,queueMicrotask(()=>this.drainApply())}})()}failed(e,t){if(this.destroyed)return;let n=t instanceof Error?t.message:String(t),r=t instanceof DOMException&&t.name===`AbortError`&&!this.o.signal.aborted;if(e.part&&=(e.part.dispose(),void 0),e.cancelled){e.cancelled=!1,e.status=`idle`,e.loaded=0,e.downloadedLogged=!1;return}if(e.tries++,this.o.signal.aborted)return;let i=this.o.maxTries??kl;this.log(`error`,e.key,{msg:r?`stalled`:n}),e.tries>=i||/HTTP 4\d\d/.test(n)?(e.status=`error`,e.diag=`${r?`stalled`:n} (after ${e.tries} tries)`,console.warn(`[vikilini-flight] zone stream: ${e.key} failed for good: ${e.diag}`)):(e.status=`idle`,e.retryAt=performance.now()+(Al[e.tries-1]??3e3),e.downloadedLogged=!1,this.log(`retry`,e.key,{msg:`in ${Al[e.tries-1]??3e3} ms`}))}checkStall(){let e=this.o.stallMs??2e4,t=performance.now();for(let n of this.slots.values())n.kind===`probes`&&this.optionalPaused||this.transfersPaused&&n.kind===`hq`||n.status===`loading`&&n.loaded<n.total&&t-n.lastByteAt>e&&!document.hidden&&n.ctrl?.abort()}settleWaiters(){for(let e=this.waiters.length-1;e>=0;e--){let t=this.waiters[e],n=this.liteFailed(t.zones);t.exterior&&this.status(`exterior`,`exterior`)===`error`&&n.push(`exterior`),n.length?(this.waiters.splice(e,1),t.bad(Error(`zone-failed:${n.join(`,`)}`))):this.liteReady(t.zones)&&(!t.exterior||this.exteriorReady())&&(!t.settle||this.settled()||t.settle===`first`&&this.litFlightReady())&&(this.waiters.splice(e,1),t.ok())}}releaseFarHq(){let e=this.o.hqWindow;if(e===null||!(this.hooks.atRest?.()??!0))return;let t=this.hooks.onScreen?.();for(let n of this.slots.values())n.kind!==`hq`||n.status!==`applied`||t?.has(n.zone)||Sl(this.o.route,n.zone,this.cur)>e&&this.evict(n,`window`)}evict(e,t){if(e.kind===`lite`){let n=this.slots.get(this.key(`hq`,e.zone));n?.status===`applied`?this.evict(n,t):n&&(n.status===`loading`||n.status===`loaded`)&&(n.cancelled=!0,n.ctrl?.abort())}let n=e.part;e.part=void 0,e.status=`idle`,e.loaded=0,e.downloadedLogged=!1,e.evicted=t===`budget`,n&&this.hooks.release(n),this.log(`unload`,e.key,{msg:t}),this.hooks.change(),queueMicrotask(()=>this.pump())}evictable(){let e=this.o.route,t=t=>Sl(e,t.zone,this.cur),n=[...this.slots.values()].filter(e=>e.status===`applied`&&(e.kind===`hq`||e.kind===`lite`)),r=new Set([..._l(e,this.cur),...this.hooks.onScreen?.()??[]]),i=n.filter(e=>e.kind===`hq`&&!r.has(e.zone)).sort((e,n)=>t(n)-t(e))[0];if(i)return i;if(this.o.preloadAllLite)return;let a=new Set([...r,...xl(e,this.cur)]);return n.filter(e=>e.kind===`lite`&&!a.has(e.zone)).sort((e,n)=>t(n)-t(e))[0]}enforceBudget(){if(this.hooks.atRest?.()??!0)for(let e=0;e<32&&this.hooks.textureMB()>this.o.budgetMB;e++){let e=this.evictable();if(!e)return;this.evict(e,`budget`)}}makeRoom(e){for(let t=0;t<32;t++){if(this.hooks.textureMB()+this.inflightMB()+e<=this.o.budgetMB)return!0;let t=this.evictable();if(!t)return!1;this.evict(t,`budget`)}return!1}inflightMB(){let e=0;for(let t of this.slots.values())t.status===`loading`&&(e+=this.partMB(t));return e}},Ml=Nt({startRuntime:()=>ql}),Nl={desktop:[1920,1080],mobile:[1080,1920]},Pl=.05,Fl=0,Il=6,Ll=1500,Rl=600,zl=2500,Bl=2,Vl=1500,Hl=500,Ul={full:4500,light:4e3},Wl=23,Gl=72,Kl=()=>new Promise(e=>requestAnimationFrame(()=>e())),ql=e=>{let t=new Jl(e);return{ready:t.start(),goTo:e=>t.goTo(e),hold:(e,n)=>t.hold(e,n),recompose:()=>t.recompose(),kick:()=>t.kick(),dispose:e=>t.dispose(e)}},Jl=class{host;renderer;post;frameAA;canvasSamples=0;targetLimits;allocationFailures=0;allocationScale=1;emergency=!1;canvasCeiling;budgetSamples=0;sceneCalls=0;coverageMaterials=new Set;targetPlan;postChecked=!0;gpu;usePost;useRefl;lightCanvas;rig;nextRig;rigs=new Set;generation=0;manifest;route={beats:s,manifest:{beats:{}}};gateZones;settling=!1;barMax=0;barPreparing=!1;get office(){return this.rig?.zs}shown=!1;started=!1;firstBitmaps=new Set;waitBeat=-1;resuming=!1;gestured=!1;motionMarked=!1;startS=0;visKey=``;probesOk=!1;revealing=!1;detailTimer=0;probesT=0;canvas;camera=new me(50,1,.1,160);director;cam=Wa();profile;pace;handRig=new Fo;hand=So();camA=Wa();camB=Wa();vPrev=0;evs=null;ev=0;wb=[0,0,0];reducedMq;qc;levels;level;ac=new AbortController;raf=0;last=0;lastGap=0;priorGap=0;w=1;h=1;sizeDirty=!0;pendingDissolve=-1;pendingPath;flightBounds=new yo;looks=[];disposed=!1;cleanup=[];frames=0;swapping=!1;maxDt;dbg;constructor(t){this.host=t,this.director=new lo(t.comp(),t.beat),this.profile=t.test?.cam??`gimbal`,this.pace=Eo[this.profile],this.gpu=t.gpu??a();let r=t.test,s=t.tier===`full`&&this.gpu.floatTargets&&!this.gpu.software&&!r?.legacy;this.usePost=s&&!r?.noPost,this.useRefl=s&&!r?.noRefl;let c=t.stage.getBoundingClientRect();this.lightCanvas=e({mobileComp:t.comp()===`mobile`,cssW:c.width||window.innerWidth,cssH:c.height||window.innerHeight,dpr:window.devicePixelRatio||1,deviceMemory:t.deviceMemory,saveData:t.saveData});let l=this.usePost&&this.gpu.strong;this.levels=n(t.tier,window.devicePixelRatio||1,t.conservative,this.usePost,this.useRefl,this.lightCanvas.dpr,l),r?.dpr&&(this.levels=this.levels.map((e,t)=>t===0?{...e,dpr:r.dpr}:e)),r?.noLobes?.planarlight&&(this.levels=this.levels.map(e=>({...e,refl:!0}))),this.level=this.levels[Math.min(r?.startLevel??0,this.levels.length-1)];let u={...i,slowMsAt:e=>l&&e===0?18:i.slowMs};this.qc=new o(this.levels.length,r?.qualityFast?{...u,warmupMs:80,windowMs:120,sustainWindows:2}:u),this.maxDt=r?.maxDt??Pl,this.probesOk=!!r?.eagerProbes,this.qc.level=this.levels.indexOf(this.level)}async start(){let e=this.host;try{let t=document.createElement(`canvas`);t.setAttribute(`aria-hidden`,`true`),t.className=`stage__gl`;let n;if(!this.gpu.webgl)throw Error(`no-webgl`);if(this.gpu.software&&!e.test?.allowSoftware)throw Error(`software-gl`);try{n=new ea({canvas:t,antialias:!this.usePost&&(e.tier===`light`?this.lightCanvas.msaa:!e.conservative)&&!e.test?.noAa,alpha:!1,powerPreference:`high-performance`})}catch{throw Error(`no-webgl`)}n.debug.checkShaderErrors=!1,this.canvas=t,this.renderer=n;let i=n.getContext();this.canvasSamples=Math.max(0,Number(i.getParameter(i.SAMPLES))||0);let a=i.getParameter(i.MAX_VIEWPORT_DIMS);if(this.targetLimits={maxTextureSize:Number(i.getParameter(i.MAX_TEXTURE_SIZE)),maxRenderbufferSize:Number(i.getParameter(i.MAX_RENDERBUFFER_SIZE)),maxViewportDims:[a[0],a[1]]},this.level.post)try{this.post=new ka(n,{samples:e.test?.postSamples??ia(window.devicePixelRatio||1),format:e.test?.postFormat}),this.budgetSamples=this.post.multisamples,this.postChecked=!1}catch{this.dropPostNow()}e.stage.append(t),t.addEventListener(`webglcontextlost`,this.onContextLost),t.addEventListener(`webglcontextrestored`,this.onContextRestored),this.measure(),this.applySize(),this.applyCamera();let o=()=>{this.syncOptionalWork(),document.hidden?this.pause():this.request()};if(document.addEventListener(`visibilitychange`,o),this.cleanup.push(()=>document.removeEventListener(`visibilitychange`,o)),await this.boot(),this.disposed)throw Error(`aborted`);if(e.test?.prepDelayMs&&await new Promise(t=>setTimeout(t,e.test.prepDelayMs)),this.syncToHost(),this.gpu.metal){if(this.post&&this.prepareTargets(),this.post){if(this.rig.prewarm.clear(),this.warmObject(this.office.scene)&&(r&&this.renderNow(),await this.drainWarmup()),this.disposed)throw Error(`aborted`);let e=this.rig.prewarm;if(e.size){for(let t of new Set([...e].map(e=>e.parent)))this.warmObject(t);e.clear(),await this.drainWarmup()}}else await this.warmLoader();if(this.disposed)throw Error(`aborted`);this.syncToHost()}if(this.renderNow(),n.getContext().isContextLost())throw Error(`context-lost`);if(this.sceneCalls===0)throw Error(`first-frame-empty`);if(await Kl(),this.disposed||this.syncToHost()&&(this.renderNow(),await Kl(),this.disposed))throw Error(`aborted`);this.attach(),this.started=!0,this.firstBitmaps.size&&window.setTimeout(()=>this.releaseFirstBitmaps(),0);let s=window.requestIdleCallback;s&&s(()=>this.allowProbes(),{timeout:Ll}),this.probesT=window.setTimeout(()=>this.allowProbes(),Ll);let l=e.currentBeat?.();(l===void 0||l===this.director.target)&&(t.dataset.live=``,this.shown=!0,this.startS=this.director.s,r&&this.protectReveal(t)),this.warmPending(),this.syncOptionalWork(),c(()=>import(`./debug-C0rW4cHX.js`).then(e=>!this.disposed&&(this.dbg=e.exposeDebug(this.debugHandle()))),__vite__mapDeps([4,1,2,3]),import.meta.url)}catch(e){let t=e instanceof Error?e.message:String(e);throw this.dispose(t),Error(t)}}syncToHost(){let e=this.host,t=!1;e.comp()!==this.director.composition&&(this.director.setComposition(e.comp()),t=!0);let n=e.currentBeat?.();return n!==void 0&&n!==this.director.target&&this.rig?.stream.liteReady(vl(this.route,n))&&(this.director.cutTo(n),t=!0),t&&(this.sizeDirty=!0,this.measure(),this.applySize(),this.applyCamera()),t}allowProbes(){this.probesOk||this.disposed||(this.probesOk=!0,clearTimeout(this.probesT),this.rig?.stream.nudge())}exteriorGain(e=this.rig?.zs){if(!e)return;let t=this.manifest?.tiers[e.tier],n=t?.glass;e.setExteriorGain(this.post?1:t?.exterior.canvasGain??1),n&&e.setGlass(this.post?n.opacity:n.canvasOpacity??n.opacity,this.post?1:n.canvasEnvScale??1,!this.post)}clampBeat(e){return Math.max(0,Math.min(s.length-1,e))}async boot(){let e=this.host,t=this.clampBeat(e.currentBeat?.()??e.beat),n=async n=>{let r=await ol(n,this.ac.signal);this.manifest=r,this.route={beats:s,manifest:r.route},this.settling=!0,this.barPreparing=!1;let i=this.rig=this.makeRig(this.level.scene,r,t);this.allowProbes(),this.syncOptionalWork(),this.applyRender(i.zs),this.exteriorGain(i.zs),i.stream.start();let a=this.route.beats.length-1,o=Math.min(t+1,a);this.gateZones=yl(this.route,t,o),await i.stream.whenLite(this.gateZones,{exterior:!0});let c;this.gpu.metal&&!document.hidden&&i.stream.slowBackdrop()&&(!e.saveData&&r.tiers[this.level.scene].warmup&&(c=new AbortController,this.warmSamples(i,c.signal)),this.compile(i.zs.scene).then(()=>{i===this.rig&&!i.ac.signal.aborted&&this.settling&&!this.disposed&&this.warmObject(i.zs.scene)}).catch(()=>{}));let l=(e,t,n=!1)=>{let r,i;return Promise.race([e.catch(()=>void 0),new Promise(e=>{let a=()=>{r=setTimeout(()=>{if(!n||!document.hidden)return e();i=()=>{document.hidden||(document.removeEventListener(`visibilitychange`,i),i=void 0,a())},document.addEventListener(`visibilitychange`,i)},t)};a()})]).finally(()=>{clearTimeout(r),i&&document.removeEventListener(`visibilitychange`,i)})},u=!1,d=performance.now();await Promise.all([l(i.stream.whenLite(bl(this.route,t,o)),e.test?.bootMarginMs??Vl),l(i.stream.whenSettled(`first`).then(()=>u=i.stream.settled()),e.test?.settleMarginMs??Ul[this.level.scene],!0).then(()=>{this.settling=!1,c?.abort(),this.syncOptionalWork(),i.stream.nudge(),performance.mark(`flight:settled`,{detail:{complete:u,ms:performance.now()-d}})})]),this.barMax=1,this.barPreparing=!0,this.host.onProgress(1,`preparing`),this.post&&this.gpu.metal&&i.stream.whenLite(r.zones).catch(()=>{}),await this.compile(i.zs.scene)};try{await n(e.sceneUrl)}catch(t){if(this.disposed||this.ac.signal.aborted)throw Error(`aborted`);console.warn(`[vikilini-flight] scene load failed (${t instanceof Error?t.message:String(t)}), retrying with a fresh manifest`),this.disposeRig(this.rig),this.rig=void 0;try{await n(`${e.sceneUrl}${e.sceneUrl.includes(`?`)?`&`:`?`}fresh=${Date.now().toString(36)}`)}catch(e){throw console.warn(`[vikilini-flight] scene load failed: ${e instanceof Error?e.message:String(e)}`),Error(this.disposed?`aborted`:`scene-load`)}}}releaseFirstBitmaps(){for(let e of this.firstBitmaps)e.close();this.firstBitmaps.clear()}makeRig(e,t,n){let i=this.host,a=new S,o=dl(this.renderer,t,e,{planarReflection:(e===`full`||!!i.test?.noLobes?.planarlight)&&this.level.refl,scene:a,stageProbes:!0,settling:()=>this.settling,releaseBitmap:r&&!this.started?e=>{this.started||this.disposed||f.ac.signal.aborted?e.close():this.firstBitmaps.add(e)}:void 0,warmZones:()=>_l(this.route,n).filter(e=>f.stream.hqComing(e)),forceFxLit:!!i.test?.fxLit,noLobes:i.test?.noLobes}),s=new ml(e,a,o,t,sl(t)),c=new AbortController,l=()=>c.abort();this.ac.signal.addEventListener(`abort`,l,{once:!0});let u=e===`light`,d=()=>new DOMException(`aborted`,`AbortError`),f={zs:s,ac:c,prewarm:new Set,samples:new Map,loadSamples:o.loadSamples,unlink:()=>this.ac.signal.removeEventListener(`abort`,l)};return f.stream=new jl({loader:o,manifest:t,tier:e,route:this.route,maxParallel:i.test?.parallel??(u?2:4),hqWindow:Bl,noHq:i.saveData||i.test?.noHq,preloadAllLite:!0,warmRoute:!!this.post&&this.gpu.metal,holdProbes:()=>!this.probesOk,settle:()=>this.settling,settleMarginMs:i.test?.settleMarginMs??Ul[e],budgetMB:i.test?.budgetMB??(u?Wl:Gl),signal:c.signal},{apply:async e=>{if(this.disposed||c.signal.aborted)throw d();let n=e.quality===`hq`?()=>o.waitForOptional?.(c.signal):void 0;if(await this.uploadTextures(e.textures,c.signal,n),n&&await n(),this.disposed||c.signal.aborted)throw d();this.configureCoverage(e.group);try{if(e.quality===`hq`&&!this.settling||this.barPreparing&&f===this.rig&&this.recovering===`idle`){let r=this.compileGroup(e.group,a);if((this.started||!this.gpu.metal)&&await r,this.disposed||c.signal.aborted)throw d();if(this.gpu.metal&&f===this.rig){if(e.quality===`hq`&&!s.holdsLite(e.zone))throw d();if(s.applyGlass(e.group),this.started&&this.recovering===`idle`){let r=n&&f.stream.liteReady(t.zones)&&f.stream.exteriorReady();for(let[t,i]of(e.quality===`hq`?e.group.children:[e.group]).entries()){if(r&&await n(),this.disposed||c.signal.aborted)throw d();if(this.moving()){for(let n of e.group.children.slice(t))f.prewarm.add(n);break}this.warmObject(i);try{this.restoreFrame()}catch(e){throw this.fail(e instanceof Error?e.message:`render-error`),d()}if(await this.drainWarmup(),this.disposed||c.signal.aborted||e.quality===`hq`&&!s.holdsLite(e.zone))throw d()}}else for(let t of e.group.children)f.prewarm.add(t)}}if(e.quality===`lite`&&(f.samples.get(e.zone)?.dispose(),f.samples.delete(e.zone)),e.quality===`hq`){if(!s.holdsLite(e.zone)||(i.test?.hqDelayMs&&await new Promise(e=>setTimeout(e,i.test.hqDelayMs)),this.disposed||c.signal.aborted))throw d();s.stageHq(e),f===this.rig&&this.upgrade();return}e.quality===`exterior`?(f===this.rig&&this.started&&this.shown?(s.addExterior(e,!1),this.moving()||this.showPending()):s.addExterior(e),this.exteriorGain(s)):f===this.rig&&this.started&&this.shown&&this.onScreen(e.zone)?(s.addLite(e,!1),this.moving()||this.showPending()):s.addLite(e),f===this.rig&&(this.refreshBloom(s),this.started&&this.shown&&this.request())}catch(t){for(let t of e.group.children)f.prewarm.delete(t);throw t}},probes:()=>{f===this.rig?this.later(()=>{c.signal.aborted||o.showProbes()}):o.showProbes()},release:e=>{for(let t of e.group.children)f.prewarm.delete(t);s.release(e),f===this.rig&&this.started&&this.request()},textureMB:()=>s.textureMB(),onScreen:()=>new Set(this.visibleZones()),atRest:()=>!this.moving()||!this.started,change:()=>{f===this.rig&&this.onZonesChanged()}},n),this.rigs.add(f),f.stream.setOptionalPaused(!0),f}disposeRig(e){if(e&&this.rigs.delete(e)){e.unlink(),e.ac.abort();for(let t of e.samples.values())t.dispose();e.samples.clear(),e.stream.destroy(),e.zs.dispose(),this.releaseFirstBitmaps()}}onZonesChanged(){let e=this.rig;if(e&&!this.disposed){if(!this.started||this.recovering!==`idle`){let t=e.stream.progress(this.started?this.manifest.zones:this.gateZones??this.manifest.zones,{exterior:!0,settle:this.settling}),n=t.total?Math.min(1,t.loaded/t.total):0;this.barMax=this.started?0:Math.max(this.barMax,n),this.host.onProgress(this.started?n:this.barMax,t.total&&t.loaded>=t.total||!this.started&&this.barPreparing?`preparing`:`loading`)}else this.waitBeat>=0&&this.checkHold()}}async uploadTextures(e,t,n){let r=this.renderer,i=performance.now();for(let a of e){if(n&&await n(),t.throwIfAborted(),this.disposed||this.renderer!==r)throw new DOMException(`aborted`,`AbortError`);r.initTexture(a),performance.now()-i>Il&&(await Pa(),i=performance.now())}}configureCoverage(e){e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])typeof e.userData.vkCoverageCutoff==`number`&&(this.coverageMaterials.has(e)||(this.coverageMaterials.add(e),e.addEventListener(`dispose`,()=>this.coverageMaterials.delete(e))),Ea(e,e.userData.vkCoverageCutoff,this.post?.multisamples??this.canvasSamples))})}async compileGroup(e,t){let n=new S;n.environment=t.environment,n.add(e);try{return this.compile(n).catch(()=>{})}finally{n.remove(e)}}refreshBloom(e,t=!1){let n=va(e.emissive,e.render.toneMappingExposure),r=this.post?.params;r&&(r.bloomExposure=e.render.toneMappingExposure),n&&r&&(n.threshold!==r.threshold||n.knee!==r.knee||n.cap!==r.cap)&&(t?Object.assign(r,n):this.later(()=>this.refreshBloom(e,!0)))}moving(){return this.director.moving||this.pendingDissolve>=0||this.resuming}visibleZones(){let[e,t]=this.director.visibilityRange;return bl(this.route,e,t)}onScreen(e){return this.visibleZones().includes(e)}showPending(e=!1){let t=this.rig?.zs;if(!t||!this.started)return;let n=t.pendingLite(),r=t.exteriorPending(),i=e&&this.shown?0:this.looks.length;if(!n.length&&!r&&!i)return;let a=()=>(n.forEach(e=>t.showLite(e)),r&&t.showExterior(),this.looks.splice(0,i).forEach(e=>e()));if(e||!this.shown)a();else if([...this.rig.prewarm].some(e=>e.parent&&!e.parent.parent))return;else this.applyLook(a)}later(e){if(!this.started)return e();this.looks.push(e),this.moving()||this.showPending()}applyVisibility(e=!1){let t=this.rig?.zs;if(!t)return;let[n,r]=this.director.visibilityRange,i=`${n}-${r}`;(i!==this.visKey||e)&&(this.visKey=i,t.setVisibleZones(new Set(bl(this.route,n,r))))}zonesLive(e){return!!this.rig?.stream.liteReady(vl(this.route,e))}kick(){this.rig?.stream.kick(),this.nextRig?.stream.kick()}hold(e,t=!1){this.recovering===`idle`?!this.disposed&&this.rig&&this.started&&(this.waitBeat!==e&&!this.resuming&&performance.mark(`flight:hold`,{detail:{beat:e}}),this.pendingDissolve=-1,this.pendingPath=void 0,this.waitBeat=e,this.rig.stream.setBeat(e),t||delete this.canvas?.dataset.live,this.shown&&(this.shown=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.qc.pause()),this.syncOptionalWork(),this.checkHold()):(this.waitBeat=this.clampBeat(e),this.rig?.stream.setBeat(this.waitBeat))}checkHold(){let e=this.waitBeat,t=this.rig;if(e<0||!t||this.resuming||this.recovering!==`idle`)return;let n=vl(this.route,e);if(t.stream.liteReady(n))return void this.resume(e);if(t.stream.liteFailed(n).length)return void this.host.onHoldFailed?.(e);let r=t.stream.progress(n);this.host.onProgress(r.total?Math.min(1,r.loaded/r.total):0,`loading`)}async resume(e){if(this.recovering!==`idle`)return;let t=this.generation;this.resuming=!0;try{if(this.director.cutTo(e),this.showPending(!0),this.applyVisibility(!0),this.sizeDirty=!0,this.measure(),this.applySize(),this.applyCamera(),this.renderNow(),await Kl(),this.disposed||t!==this.generation||this.recovering!==`idle`||this.waitBeat!==e)return;this.waitBeat=-1,this.syncToHost(),this.canvas.dataset.live=``,this.shown=!0,this.startS=this.director.s,performance.mark(`flight:resume`,{detail:{beat:e}}),this.host.onResume?.(e),this.upgrade()}finally{if(t!==this.generation)return;this.resuming=!1,this.warmPending(),this.syncOptionalWork(),!this.disposed&&this.waitBeat>=0&&this.waitBeat!==e&&this.checkHold()}}dispose(e=`disposed`){if(!this.disposed){this.disposed=!0,this.generation++,this.ac.abort(),this.raf&&cancelAnimationFrame(this.raf),this.raf=0;for(let e of this.cleanup.splice(0))e();clearTimeout(this.lostTimer),clearTimeout(this.recoveryTimer),this.canvas?.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas?.removeEventListener(`webglcontextrestored`,this.onContextRestored),clearTimeout(this.probesT),clearTimeout(this.detailTimer);for(let e of[...this.rigs])this.disposeRig(e);this.nextRig=void 0,this.coverageMaterials.clear(),this.post?.dispose(),this.post=void 0,this.frameAA?.dispose(),this.frameAA=void 0,this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.canvas?.remove(),this.rig=void 0,this.renderer=void 0,this.canvas=void 0,this.dbg?.dispose(),this.dbg=void 0}}fail(e){this.dispose(e),this.host.onFail(e)}lostOnce=!1;lostTimer=0;recoveryTimer=0;recovering=`idle`;onContextLost=e=>{if(e.preventDefault(),this.disposed)return;if(this.lostOnce||!this.started||!this.manifest)return this.fail(`context-lost`);this.lostOnce=!0,this.recovering=`lost`,this.generation++;let t=this.clampBeat(this.host.currentBeat?.()??this.director.target);this.waitBeat=t,this.shown=!1,delete this.canvas?.dataset.live,this.pause(),this.pendingDissolve=-1,this.pendingPath=void 0,this.looks.length=0,this.qualityLookQueued=!1,this.resuming=!1,this.swapping=!1,this.wantScene=void 0,clearTimeout(this.probesT),this.probesOk=!1,this.allocationScale=Math.min(this.allocationScale,.75),this.dropPostNow(!1),this.frameAA?.reset();for(let e of[...this.rigs])this.disposeRig(e);this.rig=this.nextRig=void 0,this.host.onWait?.(t),console.warn(`[vikilini-flight] WebGL context lost: rebuilding the scene once after restoration`),this.lostTimer=window.setTimeout(()=>this.fail(`context-lost`),4e3)};onContextRestored=()=>{this.recovering!==`lost`||this.disposed||(clearTimeout(this.lostTimer),this.lostTimer=0,this.recovering=`rebuilding`,this.recoveryTimer=window.setTimeout(()=>this.fail(`context-rebuild-timeout`),2e4),this.rebuildRig(this.generation))};async rebuildRig(e){let t=()=>!this.disposed&&e===this.generation&&this.recovering===`rebuilding`;try{if(!this.manifest||!this.renderer||!t())return;let e=()=>this.clampBeat(this.host.currentBeat?.()??(this.waitBeat>=0?this.waitBeat:this.director.target)),n=this.rig=this.makeRig(this.level.scene,this.manifest,e());for(this.applyRender(n.zs),this.exteriorGain(n.zs),n.stream.start();t();){let r=e();if(this.waitBeat=r,n.stream.setBeat(r),await n.stream.whenLite(this.manifest.zones,{exterior:!0}),await this.compile(n.zs.scene),!t()||n.ac.signal.aborted)return;if(e()===r){if(this.director.setComposition(this.host.comp()),this.director.cutTo(r),this.gpu.metal){if(await this.warmLoader(),!t()||n.ac.signal.aborted)return;if(e()!==r)continue}if(this.visKey=``,this.showPending(!0),this.applyVisibility(!0),this.sizeDirty=!0,this.measure(),this.applySize(),this.applyCamera(),this.renderNow(),this.renderer.getContext().isContextLost()||this.sceneCalls===0)throw Error(`context-rebuild-empty`);if(await Kl(),!t()||n.ac.signal.aborted)return;if(e()===r){clearTimeout(this.recoveryTimer),this.recoveryTimer=0,this.recovering=`idle`,this.syncOptionalWork(),this.waitBeat=-1,this.canvas.dataset.live=``,this.shown=!0,this.startS=this.director.s,this.last=0,performance.mark(`flight:context-recovered`,{detail:{beat:r}}),this.host.onResume?.(r),this.allowProbes(),this.upgrade(),this.warmPending();return}}}}catch(e){t()&&this.fail(e instanceof Error?e.message:`context-rebuild`)}}attach(){let e=(e,t,n,r)=>{e.addEventListener(t,n,r),this.cleanup.push(()=>e.removeEventListener(t,n,r))},t=new ResizeObserver(()=>this.invalidate());t.observe(this.host.stage),this.cleanup.push(()=>t.disconnect()),e(window,`orientationchange`,()=>this.invalidate()),e(window,`pageshow`,e=>{e.persisted&&this.invalidate()})}async protectReveal(e){this.revealing=!0;try{if(await Kl(),this.disposed)return;let t=e.getAnimations().filter(e=>e.playState===`running`&&e.effect?.getComputedTiming().endTime!==1/0);await Promise.allSettled(t.map(e=>e.finished))}finally{this.revealing=!1,this.disposed||this.syncOptionalWork()}}deferDetail(){clearTimeout(this.detailTimer),this.detailTimer=window.setTimeout(()=>{this.detailTimer=0,this.disposed||this.syncOptionalWork()},Rl)}syncOptionalWork(e=this.shown&&(this.director.moving||this.pendingDissolve>=0)){let t=this.shown&&(this.revealing||this.detailTimer>0)&&this.waitBeat<0;for(let n of this.rigs)n.stream.setOptionalPaused(document.hidden||e||t||!this.started&&!this.settling||this.recovering!==`idle`||n!==this.rig)}goTo(e){if(this.recovering!==`idle`)return this.waitBeat=this.clampBeat(e),this.rig?.stream.setBeat(this.waitBeat),`wait`;let t=this.rig;if(this.disposed||!t||!this.started)return`ok`;this.syncOptionalWork(!0);try{let n=this.zonesLive(e),r=!this.moving()&&Math.abs(e-this.director.target)===1,i=e=>{let n=t.stream.status(e,`lite`);return n===`applied`||n===`loading`||n===`loaded`},a=!n&&r&&this.host.onWait&&vl(this.route,e).every(i);if(!this.shown||!n&&!a)return t.stream.setBeat(e),n?(this.waitBeat=e,this.checkHold(),`ok`):`wait`;this.showPending(!0);let o=this.director.goTo(e);if(!n&&o!==`fly`)return`wait`;if(o===`none`)return this.pendingPath||t.stream.setBeat(e),`ok`;this.pendingPath=void 0,this.gestured=!0;let s=this.visibleZones(),c=t.stream.liteReady(s);return this.pendingDissolve=o===`dissolve`||!c?this.director.target:-1,r&&o===`fly`&&!c&&(a||s.every(i))&&(this.pendingPath={zones:s,until:performance.now()+Hl}),this.pendingPath||t.stream.setBeat(e),this.request(),`ok`}finally{this.syncOptionalWork()}}recompose(){!this.disposed&&this.office&&this.recovering===`idle`&&(this.director.setComposition(this.host.comp()),this.invalidate())}invalidate(){this.sizeDirty=!0,this.request()}request(){this.raf||this.disposed||!this.office||!this.shown||document.hidden||this.recovering!==`idle`||(this.raf=requestAnimationFrame(this.frame))}pause(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.last=0,this.qc.pause()}cameraStep(e){if(e<=0)return this.priorGap=this.lastGap=1e3/60,1/60;let t=e;if(r){let n=Math.max(this.priorGap,this.lastGap);n>0&&e>1.5*n&&(t=n),this.priorGap=this.lastGap,this.lastGap=e}return Math.min(t/1e3,this.maxDt)}frame=e=>{let t=performance.now();if(this.raf=0,!this.disposed&&this.office&&this.renderer&&this.shown)try{if(this.pendingPath){let t=this.pendingPath,{zones:n,until:r}=t,i=this.rig.stream,a=this.director.target,o=i.liteReady(n),s=!o&&i.liteFailed(n).length>0;if(o||!s&&this.manifest&&(t.flying||this.pathClear(n)))t.flying=!o,this.showPending(!0),this.pendingDissolve=-1;else if(!t.flying&&e<r&&!s){this.request();return}else if(this.zonesLive(a))this.pendingDissolve=a;else{this.pendingPath=void 0,this.host.onWait?.(a);return}(o||this.pendingDissolve>=0)&&(this.pendingPath=void 0,i.setBeat(a))}let n=this.last?e-this.last:0;this.last=e,this.sizeDirty&&=(this.measure(),this.applySize(),!1);let i=this.cameraStep(n)*(this.host.test?.timeScale??1),a=this.pendingDissolve<0&&this.director.update(i*this.pace);if(this.updateHand(i,a),this.applyCamera(),this.pendingPath?.flying&&(!a||!this.pathClear(this.pendingPath.zones))){if(this.pendingPath=void 0,this.rig.stream.setBeat(this.director.target),this.last=0,this.qc.pause(),!this.zonesLive(this.director.target)){this.host.onWait?.(this.director.target);return}if(a){this.dissolve(this.director.target),this.atRest();return}}if(this.pendingDissolve>=0?this.dissolve(this.pendingDissolve):this.renderNow(),a&&this.gestured&&!this.motionMarked&&Math.abs(this.director.s-this.startS)>.001&&(this.motionMarked=!0,performance.mark(`flight:first-motion`,{detail:{beat:this.director.target}})),this.dbg?.frame(e,n,a,performance.now()-t),a){if(n>0&&!this.host.test?.lockQuality){let e=this.qc.sample(n);e!==null&&this.setLevel(e)}this.request()}else this.last=0,this.qc.pause(),n>0&&r&&this.deferDetail(),this.atRest()}catch(e){this.fail(e instanceof Error?e.message:`render-error`)}};pathClear(e){let t=this.manifest.tiers[this.rig.zs.tier].zones;return this.flightBounds.update(this.camera),e.every(e=>this.rig.stream.status(e,`lite`)===`applied`||this.flightBounds.outside(t[e]?.lite.bounds))}prepareTargets(){for(let e=0;e<5;e++){if(this.post&&!this.postChecked){if(!this.post.healthy()){this.nextAllocationAttempt();continue}this.postChecked=!0}if(this.frameAA&&!this.frameAA.healthy())this.nextAllocationAttempt();else return}throw Error(`render-targets-unavailable`)}nextAllocationAttempt(){if(!this.post)throw Error(`frame-aa-unavailable`);let e=fa(++this.allocationFailures,this.post.multisamples);if(e.mode===`poster`)throw Error(`render-targets-unavailable`);this.allocationScale=Math.min(this.allocationScale,e.scale),e.mode===`direct`?this.dropPostNow():(this.post.setSamples(e.samples),this.postChecked=!1,this.applySize()),console.warn(`[vikilini-flight] target allocation fallback`,this.allocationFailures,e.mode)}renderNow(){this.applyVisibility();for(let e=0;e<5;e++){this.prepareTargets(),this.cameraFrame(),this.level.refl&&this.office.floorReflection?.update(this.camera);let e=this.renderer,t=e.info.autoReset?0:e.info.render.calls;this.post?(this.post.render(this.office.scene,this.camera),this.sceneCalls=this.post.sceneCalls):(e.setRenderTarget(null),e.render(this.office.scene,this.camera),this.sceneCalls=e.info.render.calls-t);try{this.frameAA?.render()}catch{this.nextAllocationAttempt();continue}this.frames++;return}throw Error(`render-targets-unavailable`)}dropReflection(e){e.floorReflection?.setEnabled(!1)}syncReflection(e){let t=e?.floorReflection;t&&this.level.refl&&(this.post?t.setScale(.5,this.post.width,this.post.height):t.setScale(.5))}dropPostNow(e=!0){let t=this.post?{width:this.post.width,height:this.post.height}:this.targetPlan?.canvas;t&&(this.canvasCeiling={width:Math.min(this.canvasCeiling?.width??1/0,t.width),height:Math.min(this.canvasCeiling?.height??1/0,t.height)}),this.emergency=!0,this.post?.dispose(),this.post=void 0,this.postChecked=!1,this.level={...this.level,post:!1,refl:!1,bloomEnabled:!1},this.office&&this.dropReflection(this.office),this.nextRig&&this.dropReflection(this.nextRig.zs),this.exteriorGain(),e&&this.applySize(),this.gpu.metal&&this.rig&&(this.queueScene(this.rig),this.started&&Promise.resolve().then(()=>this.warmPending()))}async warmSamples(e,t){if(!e.loadSamples)return;let n=new S,r=[];try{if(r=await e.loadSamples(t),!r.length||t.aborted||e.ac.signal.aborted||document.hidden)return;for(let e of r)this.configureCoverage(e.group),n.add(e.group);if(await this.compile(n),e.ac.signal.aborted||t.aborted||document.hidden||!this.warmObject(n))return;for(let t of r)e.zs.holdsLite(t.zone)||e.samples.set(t.zone,t)}catch{}finally{n.clear();for(let t of r)e.samples.has(t.zone)||t.dispose()}}warmObject(e){try{return this.post?this.post.warm(e,this.camera,this.level.refl):Oa(this.renderer,e,this.camera),!0}catch{return!1}}warming;queueScene(e){let t=e.zs.scene.children.flatMap(e=>e.children.length?e.children:[e]),n=[...e.prewarm];e.prewarm.clear();for(let r of[...t,...n])e.prewarm.add(r)}async warmLoader(){let e=this.rig,t=performance.now()+zl;this.queueScene(e);for(let n of[...e.zs.scene.children]){if(this.disposed||e!==this.rig||performance.now()>t)return;for(let t of n.children.length?n.children:[n])e.prewarm.delete(t);n.parent&&this.warmObject(n),await this.drainWarmup()}}async warmPending(){let e=this.rig;if(!e||this.warming===e)return;this.warming=e;let t=!1;try{for(let n of e.prewarm){if(this.disposed||e!==this.rig||this.moving())break;e.prewarm.delete(n),n.parent&&(this.warmObject(n),this.restoreFrame(),t=!0,await this.drainWarmup())}t&&!e.prewarm.size&&e===this.rig&&!this.disposed&&(this.showPending(),this.upgrade())}catch(e){if(!this.started)throw e;this.fail(e instanceof Error?e.message:`render-error`)}finally{this.warming===e&&(this.warming=void 0)}}restoreFrame(){!this.post&&this.started&&this.recovering===`idle`&&this.renderNow()}async drainWarmup(){let e=this.renderer.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(t)try{e.flush(),await Pa();let n=performance.now()+2500;for(;!this.disposed&&performance.now()<n&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(e=>setTimeout(e,6))}finally{e.deleteSync(t)}}compile(e){return this.post?this.post.compileAsync(e,this.camera):this.renderer.compileAsync(e,this.camera).then(()=>void 0)}measure(){let e=this.host.stage.getBoundingClientRect();this.w=Math.max(2,Math.round(e.width)),this.h=Math.max(2,Math.round(e.height))}applySize(){let e=this.renderer,t=da({cssW:this.w,cssH:this.h,requestedDpr:this.levels[0].dpr,strong:this.gpu.strong,post:!!this.post,format:this.post?.format??`r11`,samples:this.post?.multisamples??0,budgetSamples:this.budgetSamples,bloomEnabled:this.level.bloomEnabled,bloomFirst:this.post?.bloomFirst??1,resolutionScale:this.level.resolutionScale*this.allocationScale,postCap:this.host.test?.postCap,canvasSamples:this.canvasSamples,lightCanvas:this.host.tier===`light`&&this.lightCanvas.msaa,limits:this.targetLimits,canvasCeiling:this.canvasCeiling});this.targetPlan=t;let{width:n,height:r,dpr:i}=t.canvas,a=this.w*i<1||this.h*i<1,o=a?n:this.w,s=a?r:this.h,c=a?1:i,l=e.getSize(this.dbSize);(l.x!==o||l.y!==s||e.getPixelRatio()!==c||e.domElement.width!==n||e.domElement.height!==r)&&e.setDrawingBufferSize(o,s,c),this.post?.setSize(t.post.width,t.post.height,this.level.bloomEnabled)&&(this.postChecked=!1),t.frameAA?(this.frameAA??=new xo(e),this.frameAA.setSize(t.canvas.width,t.canvas.height)):(this.frameAA?.dispose(),this.frameAA=void 0);for(let e of this.coverageMaterials)Ea(e,e.userData.vkCoverageCutoff,this.post?.multisamples??this.canvasSamples);this.syncReflection(this.office),this.applyCamera()}applyCamera(){let e=this.director.sample(this.cam),[t,n]=Nl[this.director.composition],r=this.camera;r.fov=e.fov,r.aspect=this.w/this.h,r.position.set(e.px,e.py,e.pz);let i=this.hand;if(i.up||i.side){let t=e.tx-e.px,n=e.ty-e.py,a=e.tz-e.pz,o=Math.hypot(t,n,a)||1,s=Math.hypot(a,t)||1,c=-a/s,l=t/s,u=-l*n/o,d=(l*t-c*a)/o,f=c*n/o;r.position.x+=u*i.up+c*i.side,r.position.y+=d*i.up,r.position.z+=f*i.up+l*i.side}r.lookAt(e.tx,e.ty,e.tz),(i.pitch||i.yaw||i.roll)&&(r.rotateX(i.pitch),r.rotateY(i.yaw),r.rotateZ(i.roll)),r.updateProjectionMatrix(),fl(r,e.shift,e.shiftX,this.w,this.h,t/n)}updateHand(e,t){let n=(this.reducedMq??=window.matchMedia(`(prefers-reduced-motion: reduce)`)).matches||document.documentElement.dataset.motion===`off`,r=this.director;if(!t||n){this.vPrev=0,this.handRig.update(e,0,0,0,null,0,this.hand);return}let i=r.tangentRadius(.05),a=r.sampleAt(r.s-i,this.camA),o=r.sampleAt(r.s+i,this.camB),s=r.v*this.pace,c=Math.hypot(o.px-a.px,o.py-a.py,o.pz-a.pz)/(2*i),l=c*Math.abs(s),u=Math.atan2(-(a.tx-a.px),-(a.tz-a.pz)),d=Math.atan2(-(o.tx-o.px),-(o.tz-o.pz)),f=Math.atan2(Math.sin(d-u),Math.cos(d-u)),p=e>0?c*(Math.abs(s)-this.vPrev)/e:0;this.vPrev=Math.abs(s),this.handRig.update(e,l,p,f/(2*i)*s,Do[this.profile],1,this.hand)}cameraFrame(){let e=this.renderer,t=this.office;if(!t)return;let n=this.director.composition;if(this.evs?.comp!==n){let e=this.manifest?.render,r=Math.log2(t.render.toneMappingExposure),i=s.map(t=>e?.beatEV?.[n]?.[t]??r),a=e?.beatMired?.[n];this.evs={comp:n,ev:i,mired:a?s.map(e=>a[e]??0):void 0,evMin:Math.min(...i),rail:e?.railEV?.[n]}}let r=this.director,i=r.moving?r.v*this.pace:0,a=Io(r.s,r.beatS,this.evs.ev)+Lo(r.s,this.evs.rail);this.ev=a+Bo(r.s,i,r.beatS,this.evs.ev),e.toneMappingExposure=2**this.ev,ma.vkWB.value.fromArray(Vo(r.s,i,r.beatS,this.evs.mired,this.wb));let o=ha[t.tier],c=this.camera.projectionMatrix.elements;ma.vkLens.value.set(c[8]/c[0],c[9]/c[5],1/c[0],1/c[5]);let l=e.getDrawingBufferSize(this.dbSize);ma.vkScreen.value.set(1/l.x,1/l.y),ma.vkLensVig.value=o.lens,ma.vkNoise.value.set(o.noiseA,o.noiseB,Ho(a,this.evs.evMin),o.cell),ma.vkDither.value=o.dither,ma.vkSeed.value.set(0,0)}dbSize=new J;applyRender(e){let t=this.renderer;t.toneMapping=e.render.toneMapping,t.toneMappingExposure=e.render.toneMappingExposure,t.outputColorSpace=e.render.outputColorSpace,this.syncReflection(e),this.refreshBloom(e,!0)}dissolve(e){this.pendingDissolve=-1,this.director.cutTo(e),this.applyCamera(),this.renderNow()}applyLook(e){this.shown&&Fl++,e(),this.renderNow()}upgrade(){let e=this.rig;if(this.disposed||!e||this.recovering!==`idle`)return;let t=e.zs,n=t.stagedHq().filter(n=>!this.started||!t.hqObjects(n).some(t=>e.prewarm.has(t)));if(!n.length)return;let r=this.route,i=this.director.target,a=!this.director.moving&&this.pendingDissolve<0&&!this.resuming,o=new Set(this.shown?this.visibleZones():[]);for(let e of n)o.has(e)||t.swapHq(e);if(!a||!this.shown)return this.request();let s=vl(r,i).filter(e=>t.hasLite(e)),c=_l(r,i).filter(e=>n.includes(e)&&t.hasLite(e));c.length&&(s.some(r=>!t.swappedHq(r)&&!n.includes(r)&&(t.stagedHq().includes(r)||e.stream.status(r,`hq`)!==`error`&&e.stream.hqComing(r)))||this.applyLook(()=>c.forEach(e=>t.swapHq(e))))}wantScene;wantLevel=0;qualityLookQueued=!1;dropping=!1;setLevel(e){let t=this.levels[e],n=t&&(this.emergency?{...t,post:!1,refl:!1,bloomEnabled:!1}:t);n&&this.renderer&&(this.wantLevel=e,!this.dropping&&(this.post&&!n.post?(this.dropping=!0,this.renderer.compileAsync(this.office.scene,this.camera).catch(()=>void 0).then(()=>{this.dropping=!1,this.disposed||this.applyLevel(this.wantLevel),this.request()})):this.applyLevel(e)))}applyLevel(e,t=!1){let n=this.levels[e],r=n&&(this.emergency?{...n,post:!1,refl:!1,bloomEnabled:!1}:n);if(!r||!this.renderer)return;if(this.wantLevel=e,!t&&(r.post!==this.level.post||r.refl!==this.level.refl||r.bloomEnabled!==this.level.bloomEnabled)){(r.dpr!==this.level.dpr||r.resolutionScale!==this.level.resolutionScale)&&(this.level={...this.level,dpr:r.dpr,resolutionScale:r.resolutionScale},this.applySize(),this.request()),this.qualityLookQueued||(this.qualityLookQueued=!0,this.later(()=>{this.qualityLookQueued=!1,this.applyLevel(this.wantLevel,!0)}));return}let i=r.scene!==this.level.scene;this.level=r,!r.refl&&this.office?.floorReflection&&this.dropReflection(this.office),!r.post&&this.post&&(this.post.dispose(),this.post=void 0,this.exteriorGain()),this.applySize(),console.info(`[vikilini-flight] quality -> level ${e} (scene ${r.scene}, dpr ${r.dpr}, image pipeline ${r.post?`on`:`off`}) after sustained slow frames`),i&&(this.wantScene=r.scene),this.request()}atRest(){if(this.warmPending(),this.syncOptionalWork(),this.rig?.stream.enforce(),this.motionMarked&&this.allowProbes(),this.nextRig)return this.commitSwap();this.showPending(),this.upgrade(),this.wantScene&&!this.swapping&&this.prepareSwap(this.wantScene)}async prepareSwap(e){if(this.recovering!==`idle`)return;let t=this.generation;this.swapping=!0;let n=this.rig,r;try{if(!n||!this.manifest)return;let i=this.director.target;if(n.stream.pause(),r=this.makeRig(e,this.manifest,i),r.stream.start(),await r.stream.whenLite(this.manifest.zones,{exterior:!0}),await this.compile(r.zs.scene),this.disposed||t!==this.generation||r.ac.signal.aborted)return this.disposeRig(r);this.nextRig=r,this.wantScene=void 0,this.director.moving||this.commitSwap()}catch{if(this.disposeRig(r),t!==this.generation)return;this.wantScene=void 0,n?.stream.resume()}finally{t===this.generation&&(this.swapping=!1)}}commitSwap(){let e=this.nextRig;if(!e||!this.renderer||this.director.moving||this.recovering!==`idle`)return;this.nextRig=void 0;let t=this.rig,n=()=>{this.rig=e,this.syncOptionalWork(),this.applyRender(e.zs),this.exteriorGain(e.zs),this.applyVisibility(!0),e.stream.setBeat(this.director.target)};this.shown?this.applyLook(n):(n(),this.renderNow()),this.disposeRig(t),this.gpu.metal&&(this.queueScene(e),this.warmPending()),this.request(),this.upgrade()}reflMB(){return Math.round((this.office?.floorReflection?.memoryMB()??0)*10)/10}canvasMB(){let e=this.renderer.getDrawingBufferSize(new J);return Math.round(ua(e.x,e.y,this.canvasSamples,!1)/1048576*10)/10}msaaInfo(){return{requested:!!this.renderer.getContext().getContextAttributes()?.antialias,samples:this.canvasSamples,estimateMB:this.canvasMB()}}debugHandle(){return{sample:()=>{let e=this.director,t=this.evs?Io(e.s,e.beatS,this.evs.ev):0,n=this.evs?Lo(e.s,this.evs.rail):0;return{s:e.s,v:e.v,target:e.target,moving:e.moving,ev:this.ev,evBase:t,evRail:n,evLag:this.ev-t-n,exposure:this.renderer?.toneMappingExposure,wb:[...this.wb],quality:this.wantLevel,tier:this.office?.tier,resolutionScale:this.level.resolutionScale,dpr:this.targetPlan?.canvas.dpr,canvasW:this.canvas?.width,canvasH:this.canvas?.height,post:!!this.post,postW:this.post?.width,postH:this.post?.height,reflection:this.level.refl,waitBeat:this.waitBeat,shown:this.shown,resuming:this.resuming,recovering:this.recovering,pendingDissolve:this.pendingDissolve,sceneCalls:this.sceneCalls}},state:()=>({tier:this.office?.tier,dpr:this.renderer?.getPixelRatio(),requestedDpr:this.level.dpr,resolutionScale:this.level.resolutionScale,emergency:this.emergency,allocationFailures:this.allocationFailures,sceneCalls:this.sceneCalls,frameAA:!!this.frameAA,frameAAMB:(this.frameAA?.bytes??0)/1048576,fadeMB:0,canvas:this.targetPlan?{w:this.targetPlan.canvas.width,h:this.targetPlan.canvas.height}:null,scene:this.level.scene,comp:this.director.composition,target:this.director.target,s:this.director.s,v:this.director.v,moving:this.director.moving,frames:this.frames,w:this.w,h:this.h,stats:this.office?.stats,emissive:this.office?.emissive,tone:this.renderer?.toneMapping,exposure:this.renderer?.toneMappingExposure,colorSpace:this.renderer?.outputColorSpace,post:this.post?{fmt:this.post.format,samples:this.post.multisamples,mem:this.post.memoryMB(),bloomEnabled:this.level.bloomEnabled,w:this.post.width,h:this.post.height}:null,reflMB:this.reflMB(),canvasMB:this.canvasMB(),msaa:this.msaaInfo(),postLevel:this.level.post,refl:!!this.office?.floorReflection&&this.level.refl,bloom:this.post?{threshold:this.post.params.threshold,knee:this.post.params.knee,cap:this.post.params.cap}:null}),cam:()=>[this.cam.px,this.cam.py,this.cam.pz,this.cam.tx,this.cam.ty,this.cam.tz,this.camera.fov],pose:()=>this.cam,hand:()=>({...this.hand,ev:this.ev,profile:this.profile}),target:()=>this.director.target,s:()=>this.director.s,beatS:()=>this.director.beatS,gl:()=>this.renderer?.getContext(),renderer:()=>this.renderer,scene:()=>this.office?.scene,flat:(e,t)=>this.post?this.post.renderClean(e,t):this.renderer.render(e,t),post:()=>this.post,setLevel:e=>this.setLevel(e),frameCalls:()=>{let e=this.renderer,t=e.info.autoReset;e.info.autoReset=!1,e.info.reset(),this.renderNow();let n={total:e.info.render.calls,triangles:e.info.render.triangles};return e.info.autoReset=t,e.info.reset(),n},breakPost:()=>{this.post?.breakForTest(),this.postChecked=!1,this.invalidate()},redraw:()=>this.invalidate(),looks:()=>Fl,info:()=>({...this.renderer?.info.render,...this.renderer?.info.memory}),canvasCount:()=>this.host.stage.querySelectorAll(`canvas`).length,zones:()=>({beat:this.director.target,shown:this.shown,waitBeat:this.waitBeat,started:this.started,motionMarked:this.motionMarked,textureMB:this.rig?.zs.textureMB()??0,liteZones:this.rig?.zs.liteZones()??[],staged:this.rig?.zs.stagedHq()??[],swapped:(this.rig?.zs.liteZones()??[]).filter(e=>this.rig?.zs.swappedHq(e)),exterior:this.rig?.stream.exteriorReady()??!1,bytes:this.rig?.stream.bytesLoaded()??0,summary:this.rig?.stream.summary()??[],timeline:this.rig?.stream.timeline??[],hold:e=>this.hold(e)})}}};export{ma as n,ql as startRuntime,Ml as t};