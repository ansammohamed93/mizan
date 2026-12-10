import { CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Shape, Vector2 } from 'three';
import { drawing, curve } from './drawing.js';
import { makeDeck, contactShadow } from './deck.js';

export function createObject(palette) {
  const d=drawing(palette); const {root,fill,line}=d;
  const top=makeDeck(d,palette,17.5,9.7);
  contactShadow(root,palette,.7,top+.014,-.62,9,7,.87);
  const y0=top+.03;
  const ring=(x,y,z,r,n=72)=>curve(n,a=>[x+r*Math.cos(a),y,z+r*Math.sin(a)]);
  function lathe(parent, profile, x,y,z, a,b, color=palette.face) {
    const part=fill(parent,new LatheGeometry(profile.map(([r,h])=>new Vector2(r,h)), 64),a,b,color);
    part.position.set(x,y,z);
    return part;
  }
  const post=[ [2.83,0],[2.83,.18],[2.63,.25],[2.42,.44],[1.82,.48],[1.5,.64],[1.05,.75],[.82,1.05],[.60,1.31],[.5,1.63],[.42,5.95],[.61,6.25],[.56,6.82],[.38,7.12],[.20,7.57],[0,7.83] ];
  lathe(root,post,0,y0,0,.09,.48);
  line(root,post.slice(0,-1).map(([r,h])=>ring(0,y0+h,0,r+.012)),.03,.73);
  const flutes=[];
  for(let i=0;i<12;i++){
    const a=i/12*Math.PI*2;
    flutes.push(post.slice(5).map(([r,h])=>[(r+.014)*Math.cos(a),y0+h,(r+.014)*Math.sin(a)]));
  }
  line(root,flutes,.25,.73,palette.line,.77);
  const beam=new Group(); beam.position.y=y0+6.28; root.add(beam);
  const outline=[[-6.55,.02],[-5.45,.37],[-3.56,.25],[-1.13,.54],[-.38,.42],[.38,.42],[1.13,.54],[3.56,.25],[5.45,.37],[6.55,.02],[5.38,-.18],[3.46,-.2],[1.05,-.08],[0,-.32],[-1.05,-.08],[-3.46,-.2],[-5.38,-.18],[-6.55,.02]];
  const arms=outline.map(([x,y])=>[x,y,.105]);
  const reverse=outline.map(([x,y])=>[x,y,-.105]);
  line(beam,[arms,reverse,[arms[0],reverse[0]],[arms[arms.length-1],reverse[arms.length-1]]],.15,.69);
  const section=new Shape();
  outline.forEach(([x,y],i)=>{ if(i) section.lineTo(x,y); else section.moveTo(x,y); });
  section.closePath();
  const geometry=new ExtrudeGeometry(section,{depth:.18,bevelEnabled:false});
  geometry.translate(0,0,-.09);
  fill(beam,geometry,.25,.53);
  const pivot=fill(beam,new CylinderGeometry(.68,.68,.46,60),.28,.56,palette.face);
  pivot.rotation.x=Math.PI/2;
  for(const z of [-.27,.27]) line(beam,[...[[.68,0],[.51,0],[.23,0]].map(([r])=>curve(54,a=>[r*Math.cos(a),r*Math.sin(a),z]))],.34,.76,palette.warmHot);
  const pans=[];
  for(const side of [-1,1]){
    const x=6.34*side;
    const pan=new Group(); pan.position.set(x,-3.55,0); beam.add(pan); pans.push(pan);
    const profile=[[0,0],[.82,.015],[1.31,.11],[1.79,.31],[2.19,.58],[2.27,.66],[2.19,.78],[2.10,.70],[1.72,.46],[1.29,.26],[.80,.17],[0,.145]];
    lathe(pan,profile,0,0,0,.48,.73);
    line(pan,profile.slice(1,-1).map(([r,h])=>ring(0,h,0,r+.007)),.41,.89);
    const ribs=[];
    for(let k=0;k<30;k++){
      const a=k/30*Math.PI*2;
      ribs.push(profile.slice(2,7).map(([r,h])=>[(r+.015)*Math.cos(a),h,(r+.015)*Math.sin(a)]));
    }
    line(pan,ribs,.61,.99,palette.warmHot,.67);
    for(const z of [-.34,.34]){
      const chain=[[0,3.40,z],[.17,3.27,z],[.17,3.09,z],[.17,.99,z],[0,.87,z],[-.16,.80,z]];
      line(pan,[chain],.31,.88,palette.line,.88);
    }
  }
  d.setIdle=(t)=>{const angle=.028*Math.sin(t*.9); beam.rotation.z=angle; for(const p of pans)p.rotation.z=-angle; };
  return d;
}
