/* =====================================================================
   SKY: where the Sun, Moon, planets and stars are, for stars.html.
   Plain sums, no internet. Good to a fraction of a degree, which is finer
   than you can see on the map.
   Sources: planets and Sun from JPL's "Approximate Positions of the
   Planets" (Keplerian elements, 1800 to 2050); the Moon from the low
   precision formula in the Astronomical Almanac; sidereal time and
   precession from Meeus, Astronomical Algorithms.
   Times are milliseconds since 1970 (UTC); angles are degrees.
   ===================================================================== */
var Sky=(function(){
'use strict';
var D=Math.PI/180;
function sin(x){return Math.sin(x*D)}function cos(x){return Math.cos(x*D)}
function atan2(y,x){return Math.atan2(y,x)/D}function asin(x){return Math.asin(x<-1?-1:x>1?1:x)/D}
function rev(x){x=x%360;return x<0?x+360:x}
function days(t){return t/86400000-10957.5}          /* days from J2000 */
function cent(t){return (days(t)+0.0008)/36525}       /* centuries, with about 69 s of delta T */
var EL={   /* a, e, I, L, long. peri., long. node, then the change in each per century */
  mercury:[0.38709927,0.20563593,7.00497902,252.25032350,77.45779628,48.33076593,0.00000037,0.00001906,-0.00594749,149472.67411175,0.16047689,-0.12534081],
  venus:[0.72333566,0.00677672,3.39467605,181.97909950,131.60246718,76.67984255,0.00000390,-0.00004107,-0.00078890,58517.81538729,0.00268329,-0.27769418],
  earth:[1.00000261,0.01671123,-0.00001531,100.46457166,102.93768193,0,0.00000562,-0.00004392,-0.01294668,35999.37244981,0.32327364,0],
  mars:[1.52371034,0.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891,0.00001847,0.00007882,-0.00813131,19140.30268499,0.44441088,-0.29257343],
  jupiter:[5.20288700,0.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-0.00011607,-0.00013253,-0.00183714,3034.74612775,0.21252668,0.20469106],
  saturn:[9.53667594,0.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-0.00125060,-0.00050991,0.00193609,1222.49362201,-0.41897216,-0.28867794]
};
function helio(p,T){
  var e=EL[p],v=[],i,M,E,k,x,y,w,O,I;for(i=0;i<6;i++)v.push(e[i]+e[i+6]*T);
  M=rev(v[3]-v[4]);E=M+v[1]/D*sin(M);for(k=0;k<8;k++)E=E-(E-v[1]/D*sin(E)-M)/(1-v[1]*cos(E));
  x=v[0]*(cos(E)-v[1]);y=v[0]*Math.sqrt(1-v[1]*v[1])*sin(E);w=v[4]-v[5];O=v[5];I=v[2];
  return [(cos(w)*cos(O)-sin(w)*sin(O)*cos(I))*x+(-sin(w)*cos(O)-cos(w)*sin(O)*cos(I))*y,
          (cos(w)*sin(O)+sin(w)*cos(O)*cos(I))*x+(-sin(w)*sin(O)+cos(w)*cos(O)*cos(I))*y,
          sin(w)*sin(I)*x+cos(w)*sin(I)*y];
}
function toEq(x,y,z,o){var Y=y*cos(o)-z*sin(o),Z=y*sin(o)+z*cos(o);return {ra:rev(atan2(Y,x)),dec:atan2(Z,Math.sqrt(x*x+Y*Y)),r:Math.sqrt(x*x+Y*Y+Z*Z)}}
/* J2000 to the date's own equator */
function precess(ra,dec,T){
  var z=(0.6406161+0.0000839*T)*T,ze=(0.6406161+0.0003041*T)*T,th=(0.5567530-0.0001185*T)*T,
      A=cos(dec)*sin(ra+z),B=cos(th)*cos(dec)*cos(ra+z)-sin(th)*sin(dec),C=sin(th)*cos(dec)*cos(ra+z)+cos(th)*sin(dec);
  return {ra:rev(atan2(A,B)+ze),dec:asin(C)};
}
function planet(p,t){
  var T=cent(t),e=helio('earth',T),b,q,r,k,tt=T;
  if(p==='sun')q=toEq(-e[0],-e[1],-e[2],23.43928);
  else for(k=0;k<2;k++){b=helio(p,tt);q=toEq(b[0]-e[0],b[1]-e[1],b[2]-e[2],23.43928);tt=T-q.r*0.0057755/36525}   /* light takes time to get here */
  r=precess(q.ra,q.dec,T);r.r=q.r;return r;
}
function moon(t){
  var T=cent(t),l,b,p,o=23.4393-0.0130*T,q;
  l=218.32+481267.881*T+6.29*sin(135.0+477198.87*T)-1.27*sin(259.3-413335.36*T)+0.66*sin(235.7+890534.22*T)+0.21*sin(269.9+954397.74*T)-0.19*sin(357.5+35999.05*T)-0.11*sin(186.5+966404.03*T);
  b=5.13*sin(93.3+483202.02*T)+0.28*sin(228.2+960400.89*T)-0.28*sin(318.3+6003.15*T)-0.17*sin(217.6-407332.21*T);
  p=0.9508+0.0518*cos(135.0+477198.87*T)+0.0095*cos(259.3-413335.36*T)+0.0078*cos(235.7+890534.22*T)+0.0028*cos(269.9+954397.74*T);
  q=toEq(cos(b)*cos(l),cos(b)*sin(l),sin(b),o);q.par=p;return q;
}
function lst(t,lon){var d=days(t);return rev(280.46061837+360.98564736629*d+lon)}
/* height above the horizon and compass direction (0 north, 90 east), as seen from lat, lon */
function altaz(q,t,lat,lon){
  var H=lst(t,lon)-q.ra,a=asin(sin(lat)*sin(q.dec)+cos(lat)*cos(q.dec)*cos(H)),z=rev(atan2(-cos(q.dec)*sin(H),sin(q.dec)*cos(lat)-cos(q.dec)*cos(H)*sin(lat)));
  if(q.par)a-=q.par*cos(a);          /* the Moon is close enough for where you stand to matter */
  return {alt:a,az:z};
}
function body(p,t){return p==='moon'?moon(t):planet(p,t)}
function where(p,t,pl){return altaz(body(p,t),t,pl.lat,pl.lon)}
/* the next time after t that the body goes up (dir 1) or down (dir -1) through a height, within a day, or 0 */
function cross(p,h,dir,t,pl,span){
  var st=600000,a=where(p,t,pl).alt-h,b,x=t,lo,hi,m,k,end=t+(span||86400000);
  for(;x<end;x+=st){b=where(p,x+st,pl).alt-h;if(a*dir<0&&b*dir>=0){lo=x;hi=x+st;for(k=0;k<14;k++){m=(lo+hi)/2;if((where(p,m,pl).alt-h)*dir<0)lo=m;else hi=m}return hi}a=b}
  return 0;
}
/* how much of the Moon is lit (0 to 1) and whether it's growing */
function phase(t){var s=planet('sun',t),m=moon(t),c=sin(s.dec)*sin(m.dec)+cos(s.dec)*cos(m.dec)*cos(s.ra-m.ra);return {lit:(1-c)/2,up:rev(m.ra-s.ra)<180}}
/* New Zealand clock: summer time from the last Sunday of September to the first Sunday of April, changing at 2 am standard time */
function sunday(y,m,first){var d;if(first){d=new Date(Date.UTC(y,m,1));return 1+(7-d.getUTCDay())%7}d=new Date(Date.UTC(y,m+1,0));return d.getUTCDate()-d.getUTCDay()}
function offset(t){
  var y=new Date(t+43200000).getUTCFullYear(),off=Date.UTC(y,3,sunday(y,3,true),2)-43200000,on=Date.UTC(y,8,sunday(y,8,false),2)-43200000;
  return t>=off&&t<on?12:13;
}
/* a Date whose getUTC... parts read as the New Zealand clock, and back again */
function nz(t){return new Date(t+offset(t)*3600000)}
function fromNz(y,m,d,h,mi){var u=Date.UTC(y,m,d,h,mi||0)-13*3600000;return offset(u)===13?u:u+3600000}
return {planet:planet,moon:moon,body:body,altaz:altaz,where:where,cross:cross,phase:phase,precess:precess,lst:lst,cent:cent,nz:nz,fromNz:fromNz,offset:offset};
})();
if(typeof module!=='undefined')module.exports=Sky;
