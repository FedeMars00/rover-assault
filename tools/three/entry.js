/* three.js per il gioco: solo le parti usate, con la stessa resa delle luci della r128 (vedi docs/grafica.md). Si costruisce con build.sh -> three.min.js */
import * as T from 'three';
T.ColorManagement.enabled=false;/* i colori del gioco sono gia' quelli dello schermo */
const C=T.ShaderChunk,rep=(k,a,b)=>{if(!C[k].includes(a))throw new Error('three '+k+': '+a.slice(0,60));C[k]=C[k].replace(a,b)};
/* luci non fisiche: intensita' senza dividere per PI, attenuazione che arriva a zero alla portata */
rep('lights_physical_pars_fragment','vec3 irradiance = dotNL * directLight.color;','vec3 irradiance = dotNL * directLight.color * PI;');
rep('lights_physical_pars_fragment','reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );','reflectedLight.directDiffuse += irradiance * diffuseBRDF;');
rep('lights_pars_begin','vec3 irradiance = ambientLightColor;','vec3 irradiance = ambientLightColor * PI;');
rep('lights_pars_begin','vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );','vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight ) * PI;');
C.lights_pars_begin=C.lights_pars_begin.replace(/float getDistanceAttenuation\([\s\S]*?\n}\n/,'float getDistanceAttenuation( const in float d, const in float c, const in float e ) { return c > 0.0 && e > 0.0 ? pow( saturate( - d / c + 1.0 ), e ) : 1.0; }\n');
rep('lights_fragment_begin','vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );','vec3 radiance = vec3( 0.0 );');
rep('opaque_fragment','diffuseColor.a = 1.0;','');/* l'opacita' dei materiali opachi resta: e' il marcatore letto dalla tavolozza (0.25, 0.35, 0.75) */
class PointLight extends T.PointLight{constructor(c,i,d,e=1){super(c,i,d,e)}}
class SpotLight extends T.SpotLight{constructor(c,i,d,a,p,e=1){super(c,i,d,a,p,e)}}
class WebGLRenderer extends T.WebGLRenderer{constructor(o){super(o);this.outputColorSpace=T.LinearSRGBColorSpace}}
const {/*USATI*/}=T;
export {PointLight,SpotLight,WebGLRenderer,/*USATI*/};
