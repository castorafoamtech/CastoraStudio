import {Color} from 'three';
export const C={navy:'#10284F',cobalt:'#1B5FD0',sky:'#2FA4E7',teal:'#0FA89B',leaf:'#3FAE5A',yellow:'#FFC22E',orange:'#F77F1E',coral:'#EF4B36',rose:'#D42F5F',cream:'#FFF1D8',white:'#FFFFFF'};
// one colour per part type, used when parts are spread out, in the list and on labels
export const CODE={corner:'#F77F1E',camL:'#EF4B36',camR:'#D42F5F',keepL:'#FFC22E',keepR:'#F2A20C',handle:'#1B5FD0',hub:'#2FA4E7',catch:'#0FA89B',plate:'#3FAE5A',bush:'#FF8FA3',brL:'#0E8FB3',brS:'#7CC243',spL:'#3D57C4',spS:'#5E8BE8',rivet:'#FF5C8A',ring:'#FF9F45',hinge:'#19B3D1',gasket:'#C2366B',vent:'#F5D06B'};
const hsl={h:0,s:0,l:0},t=new Color();
export const lum=h=>{t.set(h);return .3*t.r+.59*t.g+.11*t.b};
export const on=h=>lum(h)>.3?C.navy:'#FFFFFF';
// second colours and floor colour that sit well with the chosen container colour
export function scheme(base,accent){t.set(base).getHSL(hsl,'srgb');const h=hsl.h*360;let r;if(hsl.s<.22)r=hsl.l>.6?{a:C.teal,b:C.orange,pad:C.cobalt}:{a:C.orange,b:C.yellow,pad:C.teal};else if(h>200&&h<270)r={a:C.orange,b:C.yellow,pad:C.yellow};else if(h>=80&&h<=200)r={a:C.yellow,b:C.white,pad:C.orange};else if(h>18&&h<80)r={a:C.cobalt,b:C.white,pad:C.teal};else r={a:C.yellow,b:C.white,pad:'#1799C4'};if(accent&&accent!=='auto')r.a=accent;return r}
