import { palette } from './site-palette.js';
const shots=[{p:0,r:28,elev:.23,az:.25,tx:6.4,ty:4.0},{p:.48,r:26,elev:.21,az:.46,tx:6.15,ty:4.15},{p:1,r:29.5,elev:.32,az:.14,tx:6.85,ty:3.9}];
const shotsLtr=[{p:0,r:30,elev:.23,az:-.25,tx:-6.6,ty:4.02},{p:.48,r:28,elev:.23,az:-.47,tx:-6.55,ty:4.12},{p:1,r:30,elev:.31,az:-.14,tx:-6.7,ty:3.9}];
const common={id:'mizan',shots,shotsLtr,introTo:.85,introSeconds:2.6,mobileRadius:1.04,mobileRadiusLtr:1.04,mobileLift:-2.0,fullWidthArt:true};
const light={...common,palette:palette({field:'#bdc1ce',band:'#e5e8ec',ground:'#a9b0c1',horizon:'#d0d2d8',mass:'#101725',rim:'#272f3b',accent:'#ad843b',hot:'#f8dfa2',dim:'#ded2b8',shadow:[.12,.14,.20]})};
const dark={...common,palette:palette({dark:true,field:'#111425',band:'#282d43',ground:'#20263d',horizon:'#282d42',mass:'#0d1322',rim:'#252d40',accent:'#c09448',hot:'#ffe1a0',dim:'#e3d2a7',shadow:[.02,.018,.03]})};
export const site={light,dark,loadObject:()=>import('./mizanObject.js')};
