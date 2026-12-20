"use strict";var Studio=(()=>{var se=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var Kn=se((Bf,Ao)=>{Ao.exports=[{p:"SkillFlare",title:"SkillFlare",ko:"2D \uC774\uD399\uD2B8 \uC81C\uC791",group:0},{p:"SkillJudge",title:"SkillJudge",ko:"\uD53C\uACA9 \uD310\uC815 \uAC80\uC99D",group:1},{p:"SkillBalanceLab",title:"SkillBalance Lab",ko:"\uC804\uD22C \uBC38\uB7F0\uC2A4",group:2},{p:"SkillForgeAI",title:"SkillForge AI",ko:"\uC2A4\uD0AC \uC124\uACC4",group:0},{p:"SkillCombo",title:"SkillCombo",ko:"\uBB34\uD55C \uC5F0\uACC4",group:1},{p:"SkillEvolution",title:"SkillEvolution",ko:"\uC2A4\uD0AC \uC9C4\uD654",group:0},{p:"SkillReadability",title:"SkillReadability",ko:"\uD654\uBA74 \uAC00\uB9BC",group:3},{p:"SkillTrace",title:"SkillTrace",ko:"\uC804\uD22C \uB85C\uADF8 \uCD94\uC801",group:1},{p:"SkillStatusLab",title:"SkillStatus Lab",ko:"\uC0C1\uD0DC\uC774\uC0C1 \uC2E4\uD5D8\uC2E4",group:1},{p:"SkillTest",title:"SkillTest",ko:"\uC2A4\uD0AC \uD14C\uC2A4\uD2B8 \uC0DD\uC131\uAE30",group:1},{p:"SkillTooltipAI",title:"SkillTooltip AI",ko:"\uC2A4\uD0AC \uC124\uBA85 \uAC80\uC218",group:0},{p:"SkillTimeline",title:"SkillTimeline",ko:"\uC2A4\uD0AC \uD0C0\uC784\uB77C\uC778",group:0},{p:"SkillSynergy",title:"SkillSynergy",ko:"\uC2DC\uB108\uC9C0 \uD0D0\uC0C9",group:2},{p:"SkillBossLab",title:"SkillBoss Lab",ko:"\uBCF4\uC2A4 \uD68C\uD53C \uACBD\uB85C",group:1},{p:"SkillPerformance",title:"SkillPerformance",ko:"\uC774\uD399\uD2B8 \uC131\uB2A5 \uBD84\uC11D",group:3},{p:"SkillFormula",title:"SkillFormula",ko:"\uD53C\uD574 \uACF5\uC2DD \uAC80\uC99D",group:2},{p:"SkillMigration",title:"SkillMigration",ko:"\uC5D4\uC9C4 \uB370\uC774\uD130 \uBCC0\uD658",group:3},{p:"SkillAudio",title:"SkillAudio",ko:"\uD6A8\uACFC\uC74C \uBBF9\uC2A4 \uAC80\uC0AC",group:3},{p:"SkillRegression",title:"SkillRegression",ko:"\uBCC0\uACBD \uC804\uD6C4 \uD68C\uADC0 \uAC80\uC0AC",group:3},{p:"SkillFlare3D",title:"SkillFlare 3D",ko:"3D \uC774\uD399\uD2B8 \uC81C\uC791",group:0}]});var Qn=se(()=>{(function(e){let t=[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate","#54daff"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash","#ac82ff"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst","#ff752e"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike","#859eff"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom","#43efaf"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex","#d65eff"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis","#ffc856"],["comet","\uD61C\uC131 \uB099\uD558","Meteor","#ff507e"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut","#36efe8"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare","#ffe4a0"]],i=[["\uC77C\uBC18","Common","#a9b6cf"],["\uACE0\uAE09","Fine","#52eabc"],["\uD76C\uADC0","Rare","#60bdff"],["\uC601\uC6C5","Epic","#c094ff"],["\uC804\uC124","Legendary","#ffb853"],["\uC2E0\uD654","Mythic","#ff799d"]],n=[["fire","\uD654\uC5FC","Fire","#ff7735"],["ice","\uC5BC\uC74C","Ice","#51ddff"],["bolt","\uBC88\uAC1C","Bolt","#ffe66d"],["void","\uC554\uD751","Void","#be65ff"],["leaf","\uC790\uC5F0","Nature","#5affb3"]],r=[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam",0,1],["plasma","\uB1CC\uC5FC","Plasma",0,2],["eclipse","\uD751\uC5FC","Eclipse",0,3],["bloom","\uD64D\uB828","Ember bloom",0,4],["storm","\uBE59\uB8B0","Frost storm",1,2],["obsidian","\uD751\uBE59","Black ice",1,3],["lotus","\uC124\uB828","Snow lotus",1,4],["rift","\uACF5\uD5C8\uB8B0","Rift",2,3],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn",2,4],["venom","\uB3C5\uBB34","Venom",3,4]],a=[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]];function o(f,x,w,A,S){let I=f[x]??w;if(!Number.isInteger(I)||I<A||I>S)throw Error(x+" "+A+"\u2013"+S);return I}function c(f){let x=t.find(A=>A[0]===f.id);if(!x)throw Error("Unknown preset");let w={id:x[0],fusion:f.fusion??"none",motion:f.motion??"still",color:f.color??a.find(A=>A[0]===f.motion)?.[3]??x[3],visible:f.visible??!0,blend:f.blend??"lighter",size:f.size??90};if(!a.some(A=>A[0]===w.motion)||w.fusion!=="none"&&!r.some(A=>A[0]===w.fusion))throw Error("Unknown motion or fusion");if(typeof w.color!="string"||!/^#[0-9a-f]{6}$/i.test(w.color))throw Error("Use #rrggbb");if(typeof w.visible!="boolean"||!["lighter","source-over","screen"].includes(w.blend))throw Error("Invalid layer");if(!Number.isFinite(w.size)||w.size<20||w.size>120)throw Error("Size 20\u2013120");for(let A of[["power",78,0,100],["particles",56,0,120],["start",0,0,99],["end",100,1,100],["angle",0,-180,180],["tier",0,0,5],["opacity",100,0,100],["x",0,-128,128],["y",0,-128,128]])w[A[0]]=o(f,...A);for(let A of[["heading",0,-180,180],["reach",90,10,104],["shots",8,2,16],["spread",80,10,180],["trail",64,0,100]])w[A[0]]=o(f,...A);if(f.phase!==void 0){if(!["cast","attack","echo","finish","aura","state"].includes(f.phase))throw Error("Invalid phase");w.phase=f.phase}if(f.keys!==void 0){if(!Array.isArray(f.keys)||f.keys.length>48)throw Error("Up to 48 keys");if(w.keys=f.keys.map(A=>{let S=A.ease??"linear";if(!["linear","smooth","hold"].includes(S))throw Error("Invalid easing");return{at:o(A,"at",-1,0,1e3),x:o(A,"x",0,-128,128),y:o(A,"y",0,-128,128),scale:o(A,"scale",100,1,300),turn:o(A,"turn",0,-1080,1080),alpha:o(A,"alpha",100,0,100),ease:S}}).sort((A,S)=>A.at-S.at),w.keys.some((A,S)=>S&&A.at===w.keys[S-1].at))throw Error("Duplicate key time")}if(w.start>=w.end)throw Error("Start must precede end");return w}function l(f={}){if(!f||typeof f!="object"||Array.isArray(f))throw Error("Expected recipe");let x=o(f,"frames",24,8,48),w=o(f,"fps",20,6,48),A;if(f.layers!==void 0){if(!Array.isArray(f.layers)||!f.layers.length||f.layers.length>8)throw Error("1\u20138 layers");A=f.layers.map(c)}else{let I=c({id:"nova",...f});A=[I],f.overlay&&A.push(c({...I,id:f.overlay,color:f.tint,start:f.delay??30,size:Math.max(20,I.size*.83),particles:Math.floor(I.particles*.5)}))}let S={frames:x,fps:w,layers:A};if(f.kind!==void 0){if(!["normal","ultimate"].includes(f.kind))throw Error("Invalid kind");S.kind=f.kind}return S}let s=Math.PI*2;function u(f,x){let w=Math.min(x-1,Math.ceil(f.start*x/100));return[w,Math.max(w,Math.ceil(f.end*x/100)-1)]}let h=new WeakMap;function d(f,x){let w={at:x,x:0,y:0,turn:0,scale:100,alpha:100,ease:"linear"};if(!f?.length)return w;let A=f.findIndex(D=>D.at>=x);if(A<=0||f[A].at===x)return{...f[Math.max(0,A<0?f.length-1:A)],at:x};let S=f[A-1],I=f[A],k=(x-S.at)/(I.at-S.at),H=S.ease==="hold"?0:S.ease==="smooth"?k*k*(3-2*k):k;for(let D of["x","y","scale","turn","alpha"])w[D]=S[D]+H*(I[D]-S[D]);return w.ease=S.ease,w}function m(f,x,w,A){f.translate((x.x+w.x)*A/256,(x.y+w.y)*A/256),(w.turn||w.scale!==100)&&(f.translate(A/2,A/2),f.rotate(w.turn*s/360),f.scale(w.scale/100,w.scale/100),f.translate(-A/2,-A/2))}function p(f,x,w,A){for(let S of x.layers){let[I,k]=u(S,x.frames),H=Math.floor(w*x.frames+1e-8);if(!S.visible||!S.opacity||H<I||H>k)continue;let D=y(S.motion)?k===I?.5:(H-I)/(k-I):(w-S.start/100)/(S.end/100-S.start/100),P=d(S.keys,Math.round(1e3*(H-I)/Math.max(1,k-I))),G=S.opacity*P.alpha/100;if(!G)continue;if(G===100&&S.blend==="lighter"){f.save(),m(f,S,P,A),_(f,S,Math.max(0,D),A),f.restore();continue}let q=h.get(f);(!q||q.width!==A)&&(q=typeof document>"u"?new f.canvas.constructor(A,A):document.createElement("canvas"),q.width=q.height=A,h.set(f,q));let X=q.getContext("2d",{willReadFrequently:!!f.getContextAttributes?.().willReadFrequently});X.clearRect(0,0,A,A),X.save(),m(X,S,P,A),_(X,S,Math.max(0,D),A),X.restore(),f.save(),f.globalCompositeOperation=S.blend,f.globalAlpha=G/100,f.drawImage(q,0,0),f.restore()}}let g=new Set(a.slice(10).map(f=>f[0])),y=f=>g.has(f)||!!e.Flare?.extras?.has(f),M=new WeakMap;function b(f,x,w,A){let S=x.color,I=x.size/90,k=x.reach,H=x.motion,D=R=>Math.max(0,Math.min(1,R));function P(R,L,O,z=1,W=!1){f.globalAlpha=D(z),f.strokeStyle=f.fillStyle=O,f.lineWidth=L,f.beginPath();for(let[U,Z]of R)f.lineTo(U,Z);W?f.fill():f.stroke()}function G(R,L,O,z=1,W=S){let U=f.createRadialGradient(R,L,0,R,L,O);U.addColorStop(0,"#ffffff"),U.addColorStop(.18,W),U.addColorStop(1,W+"00"),f.globalAlpha=D(z*x.power/85),f.fillStyle=U,f.fillRect(R-O,L-O,2*O,2*O)}function q(R,L,O,z=1){f.globalAlpha=D(z),f.drawImage(A,R-O,L-O,O*2,O*2)}function X(R,L,O,z,W,U,Z=S){f.beginPath(),f.ellipse(R,L,O,O*z,0,0,s),f.globalAlpha=D(U),f.lineWidth=W,f.strokeStyle=Z,f.stroke()}function B(R,L,O,z){let W=1-O*.57;X(R,L,z*Math.sqrt(O),.25,2,W),X(R,L,z*Math.sqrt(O)*.8,.24,1,W,"white"),G(R,L,z*.85,1.7*W),q(R,L-5,z*(.3+.42*Math.sin(O*Math.PI)),W);for(let U=0;U<x.particles;U++){let Z=Math.sin(U*42)*(.45+.55*Math.cos(U*74)),$=.45+.8*Math.abs(Math.sin(U*53)),E=R+z*Z*O,T=L-z*($*O*2.1-1.58*O*O);P([[E,T],[E-7*Z,T+6*($-1.5*O)]],1+U%3*.45,U%4?S:"white",W)}}if(e.Flare.extras?.has(H)){e.Flare.extraFX({c:f,p:x,t:w,M:H,S:I,R:k,col:S,orb:q,halo:G,ring:X,line:P,tau:s});return}if(H==="meteor"||H==="rain"){let R=H==="rain"?x.shots:1;for(let L=0;L<R;L++){let O=R===1?w:(w-.52*L/(R-1))/.48;if(O<0||O>1)continue;let z=R===1?0:((L*.618+.5)%1-.5)*159,W=R===1?k*.72:25+45*Math.sin(L*24),U=(R===1?29:13)*I;if(O>=.64){B(z,W,(O-.64)/.36,U*2.85);continue}let Z=O/.64,$=.35*Z+.65*Z*Z,E=z+(1-$)*k*(R===1?.52:.32),T=-k+(W+k)*$;f.save(),f.translate(E,T),f.rotate(R===1?.294:.23);let F=x.trail*1.9;if(F){let V=f.createLinearGradient(0,0,0,-F);V.addColorStop(0,"#fff7ce"),V.addColorStop(.22,S),V.addColorStop(1,S+"00");for(let Y=0;Y<15;Y++){let K=F*(.55+.43*Math.sin(Y*12+w*32)),ae=(Y-7)*U*.08;P([[ae-U*.16,1],[ae*1.7,-K*.45],[ae*1.5+Math.sin(Y*9+w*46)*U*.32,-K],[ae+U*.19,0]],1,V,.6,!0)}for(let Y=0;Y<x.particles/2;Y++){let K=(w*2.7+Y*.618)%1,ae=U*Math.sin(Y*42)*(1+K);P([[ae,-K*F],[ae,-K*F-7]],1.1,Y%3?S:"white",1-K)}}G(0,0,U*1.48,.76),q(0,0,U*1.2),f.restore()}}else if(H==="beam"){let R=D((w-.14)*4),L=-k+2*k*R,O=(.18+.82*Math.sin(w*Math.PI))*I;q(-k,0,22*I),G(-k,0,42);for(let[z,W]of[[48,.1],[25,.25],[13,.57],[5,1]])P([[-k,0],[L,0]],z*O,z===5?"white":S,W);for(let z=0;z<3;z++)P(Array.from({length:51},(W,U)=>[-k+(L+k)*U/50,O*13*Math.sin(U*.33+z*2.09-w*23)]),1.4,S,.9);for(let z=0;z<x.particles;z++){let W=(z*.618+w*3)%1,U=-k+(L+k)*W,Z=Math.sin(z*73)*22*O;P([[U,Z],[Math.min(L,U+12),Z]],1,S,.8)}G(L,0,42*I),q(L,0,20*I)}else if(H==="chain"){let R=O=>[-k+2*k*O/x.shots,Math.sin(O*2.17)*45],L=w*x.shots*1.32;q(...R(0),19*I);for(let O=0;O<Math.min(x.shots,L);O++){let[z,W]=R(O),[U,Z]=R(O+1),$=D(L-O),E=D(1.3-(L-O)/5),T=Array.from({length:17},(F,V)=>{let Y=V/16*$,K=Math.sin(V*113+O*30+Math.floor(w*32)*16)*10*Math.sin(Math.PI*Y);return[z+(U-z)*Y+K,W+(Z-W)*Y+K*.67]});P(T,7*I,S,E*.36),P(T,2*I,"white",E),G(...T[16],22*I,E),q(...T[16],(9+10*E)*I,Math.max(.42,E))}}else if(H==="implosion"){for(let R=0;R<x.shots;R++){f.save(),f.rotate(s*(R/x.shots+w*1.3));let L=k*(1-w),O=Array.from({length:21},(z,W)=>[(L+W)*Math.cos(-W*.07),(L+W)*Math.sin(-W*.07)]);P(O,2,S,.65),q(L,0,13*I,.9),f.restore()}q(0,0,(12+37*w*w)*I),G(0,0,45*w+3,.82)}else if(H==="wave"){let R=k*(1-(1-w)**2);q(0,0,(17+18*(1-w))*I,1-.65*w);for(let L=0;L<5;L++)X(0,0,Math.max(.1,R-L*3),1,L===1?3:1,1-L*.16,L===1?"white":S);for(let L=0;L<x.particles;L++){let O=L*2.399,z=R*(1+.1*Math.sin(L*67+w*8)),W=4+12*Math.sin(L*21)**2;P([[z*Math.cos(O),z*Math.sin(O)],[(z-W)*Math.cos(O),(z-W)*Math.sin(O)]],1.5,S,.92)}for(let L=0;L<x.shots;L++){let O=s*L/x.shots+w*.51;G(R*Math.cos(O),R*Math.sin(O),12*I)}}else for(let R=0;R<x.shots;R++){let L=(w-.65*R/(x.shots-1))/.35;if(L<0||L>1)continue;let O=-k+2*k*R/(x.shots-1),z=42+Math.sin(R*54)*6,W=Math.min(22,1.4*k/x.shots),U=(.13+.87*Math.sin(Math.PI*L)**.65)*(86+27*Math.cos(R*40))*I;P([[O-W,z],[O-7,z-U*.5],[O+U*.21,z-U],[O+W,z]],1,S,.73,!0),P([[O,z],[O+U*.21,z-U],[O+W*.65,z-U*.4]],1,"#ffffff",.71,!0),q(O,z,18*I),G(O,z,22)}}function v(f,x,w,A){let S=x.motion==="forward",I=x.motion==="fan",k=S?1:x.shots,H=x.heading*s/360,D=Math.min(1,Math.max(0,(w-.08)/.83)),P=D*(1.2-.2*D),G=S?-x.reach:I?-x.reach*.65:0,q=P*x.reach*(S?2:I?1.65:1),X=(S?28:I?16:17)*x.size/90*(.65+.35*Math.min(1,w/.1)),B=Math.max(48,Math.ceil(A*X/128)),R=M.get(f);(!R||R.width!==B)&&(R=typeof document>"u"?new f.canvas.constructor(B,B):document.createElement("canvas"),R.width=R.height=B,M.set(f,R));let L=R.getContext("2d",{willReadFrequently:!!f.getContextAttributes?.().willReadFrequently});L.clearRect(0,0,B,B),_(L,{...x,motion:"still",size:94},w,B),f.save(),f.translate(A/2,A/2),f.scale(A/256,A/256),f.rotate(H),f.translate(G,0),f.globalCompositeOperation="lighter";function O(z,W,U){f.globalAlpha=U,f.strokeStyle=x.color,f.lineWidth=1.3,f.beginPath(),f.arc(z,0,W,0,s),f.stroke()}if(!S&&!I&&x.motion!=="radial"){b(f,x,w,R),f.restore();return}w<.48&&O(0,4+52*w,1-w/.48);for(let z=0;z<k;z++){let W=S?0:I?(z/(k-1)-.5)*x.spread*s/360:z*s/k;f.save(),f.rotate(W),f.translate(q,0);let U=Math.min(q,x.trail*(S?1.25:.78))*(1-.65*Math.max(0,(w-.91)/.09));if(U>0){let Z=f.createLinearGradient(-U,0,0,0);Z.addColorStop(0,x.color+"00"),Z.addColorStop(.7,x.color+"ac"),Z.addColorStop(1,"white"),f.fillStyle=Z;for(let $ of[.48,.18,.05]){f.globalAlpha=$>.3?.42:.86;let E=X*$;f.beginPath(),f.moveTo(-U,0),f.quadraticCurveTo(-U*.25,-E*.4,0,-E),f.lineTo(0,E),f.quadraticCurveTo(-U*.25,E*.4,-U,0),f.fill()}for(let $=0;$<Math.ceil(x.particles/6);$++){let E=($*.618+w*1.7)%1,T=Math.sin($*52+z*17)*X*(.2+E*.6);f.globalAlpha=1-E,f.fillStyle=$%3?x.color:"#ffffff",f.fillRect(-U*E,T,X*.15,.9)}}w>.86&&O(0,X*(.2+(w-.86)*6),.92),f.globalAlpha=S?1:Math.min(1,1/k+P*2.4),f.drawImage(R,-X,-X,2*X,2*X),f.restore()}f.restore()}function _(f,x,w,A){if(y(x.motion))return v(f,x,w,A);let S=w*s,I=.5-.5*Math.cos(S),k=x.power/100,H=x.color,D=H.match(/\w\w/g).map(E=>parseInt(E,16)),P="rgb("+D.map(E=>Math.round(177+E*.3)).join(",")+")",G=777;function q(){return G=G*16807%2147483647,G/2147483647}switch(f.save(),f.translate(A/2,A/2),f.scale(A*x.size/51200,A*x.size/51200),x.motion){case"sweep":f.translate(270*w-135,30*Math.sin(S));break;case"fall":f.translate(0,280*w*w-140);break;case"rise":f.translate(25*Math.sin(S*2),130-260*w);break;case"orbit":f.translate(80*Math.cos(S),80*Math.sin(S));break;case"dash":f.translate(140*Math.tanh(7*(w-.5)),60-120*w),f.rotate(-.35);break;case"spiral":f.translate(110*(1-w)*Math.cos(2*S),110*(1-w)*Math.sin(2*S)),f.rotate(S);break;case"pulse":f.scale(.56+.54*I,.56+.54*I);break;case"spin":f.rotate(-S);break;case"arc":f.translate(260*w-130,75-180*Math.sin(w*Math.PI));break}f.rotate(x.angle*s/360),f.globalCompositeOperation="lighter";function X(E,T,F,V=.5,Y=H){let K=f.createRadialGradient(E,T,0,E,T,F);K.addColorStop(0,Y),K.addColorStop(.35,Y+"66"),K.addColorStop(1,Y+"00"),f.globalAlpha=Math.min(1,V*k),f.fillStyle=K,f.fillRect(E-F,T-F,2*F,2*F)}function B(E,T=2,F=1,V=H,Y=!1){f.beginPath();for(let[K,ae]of E)f.lineTo(K,ae);f.globalAlpha=Math.min(1,Math.max(0,F)),f.lineWidth=T,f.strokeStyle=f.fillStyle=V,Y?f.fill():f.stroke()}function R(E,T){return[E*Math.cos(T),E*Math.sin(T)]}function L(E,T,F,V,Y,K=H,ae=88){B(Array.from({length:ae+1},(re,Ae)=>R(E,T+F*Ae/ae)),V,Y,K)}function O(E,T,F,V=1,Y=.26){B([[E,T-F],[E+F*Y,T],[E,T+F],[E-F*Y,T]],1,V,P,!0)}function z(E,T,F,V=1){X(E,T,Math.min(F*2,215),V),O(E,T,F,V,.13),B([[E-F*.84,T],[E,T-1.8],[E+F*.84,T],[E,T+1.8]],1,V,P,!0)}function W(E,T,F){L(E,T,s,1.6,.9),L(E-5,T,s,1,.52);for(let V=0;V<F;V++){f.save(),f.rotate(T+V*s/F),B([[-5,-E+11],[0,-E+19],[5,-E+11],[0,-E+8],[-5,-E+11]],1.6,.85),B([[0,-E+12],[0,-E+24]],1,.8,P);for(let Y=1;Y<5;Y++){let K=Y*s/F/5-s/4;B([R(E-10,K),R(E-(Y%2?14:18),K)],1.4,.65)}f.restore()}}let U=r.findIndex(E=>E[0]===x.fusion);if(U>=0){let E=r[U];for(let T=0;T<2;T++){let F=E[T+3],V=n[F][3],Y=5+F;for(let K=0;K<Y;K++){f.save();let ae=s*K/Y+(T?1:-1)*S+U*.29;f.rotate(ae);let re=144+32*Math.cos(S*2+s*K/Y)+T*28;switch(X(re,0,42,.64,V),F){case 0:B([[re-12,10],[re-28,-34],[re-19,-27],[re-30,-76],[re+8,-32],[re+11,4],[re,18]],1,.82,V,!0),B([[re-2,9],[re-10,-35],[re+6,-9]],1,.93,"#ffe797",!0);break;case 1:B([[re-22,0],[re,-12],[re+45,0],[re,12],[re-22,0]],2,.93,V),B([[re-21,0],[re+43,0],[re,-11]],1,.62,V,!0);break;case 2:{let Ae=Array.from({length:15},(jt,ut)=>R(re+11*Math.sin(ut*19+5*S+K),ut*.048));B(Ae,5,.42,V),B(Ae,1.5,1,V);break}case 3:for(let Ae=0;Ae<4;Ae++)L(re+Ae*3,-.56,.48,3,.7-Ae*.13,V);z(re,0,13);break;case 4:B([[re-28,0],[re-6,-19],[re+25,-16],[re+49,0],[re+15,11],[re-6,14]],1,.69,V,!0),B([[re-28,0],[re+41,-1]],1.7,.9,P);break}f.restore()}}}if(x.tier){let E="#ffb641";for(let T=0;T<6;T++){let F=S+T*s/6,V=165+13*Math.sin(2*S+T*s/3);X(...R(V,F),40,.58),z(...R(V,F),9+6*I),L(V,F-.48,.44,2,.68)}if(x.tier>=2)for(let T=0;T<18;T++){f.save(),f.rotate(T*s/18-S/3);let F=190+7*Math.cos(S+2*T);B([[F-13,0],[F,5],[F+16,0],[F,-5],[F-13,0]],1.8,.95),B([[F-6,0],[F+11,0]],2,.87,P),f.restore()}if(x.tier>=3)for(let T=0;T<3;T++){let F=T*s/3-S;for(let V=0;V<25;V++){let Y=V/25,K=215-66*Y*Y,ae=F-Y*1.66;L(K,ae,.077,5*(1-Y),1-Y*.93,V<5?P:H,4),V%3===0&&X(...R(K,ae),22,.46*(1-Y))}z(...R(215,F),24)}if(x.tier>=4)for(let T=0;T<8;T++){f.save(),f.rotate(T*s/8+S/8);let F=224+10*I;B([[181,0],[211,10],[F+14,0],[211,-10],[181,0]],2,.96,E),B([[195,0],[211,6],[F+8,0],[211,-6]],1,.87,E,!0),X(211,0,32,.68,E),O(211,0,9),L(210,.08,.61,1.6,.85,E),f.restore()}if(x.tier===5){for(let T=0;T<12;T++){let F=T*s/12+S/6,V=[];for(let Y=0;Y<17;Y++){let K=138+Y*6+Math.sin(19*T+9*Y+S*4)*8;V.push(R(K,F+Y*.019+.03*Math.sin(T*4+Y*7+S*6)))}B(V,5,.32,"#ff4499"),B(V,1.5,.99,P),X(...V[16],32,.95,"#ff348d"),z(...V[16],8+10*I)}L(126+w*124,0,s,3,Math.sin(w*Math.PI)*.72,"#ff8fc5")}}function Z(E){f.save(),f.rotate(E);let T=[[],[],[]],F=[];for(let V=0;V<=88;V++){let Y=V/88,K=Y*3.95-3.1+.7*I,ae=Math.sin(Y*Math.PI)**1.5,re=(jt,ut)=>[197*Math.cos(ut)*jt,121*Math.sin(ut)*jt+52],Ae=re(1,K);V%3==0&&X(...Ae,58,.24*ae),F.push(Ae),[.44,.21,.067].forEach((jt,ut)=>T[ut].push(re(1-jt*ae,K)))}T.forEach((V,Y)=>B([...F,...V.reverse()],1,[.23,.8,1][Y],Y===2?P:H,!0)),f.restore()}let $=x.id;if(X(0,0,230,.24+.24*I),$==="nova"||$==="shield"){let E=148+10*I;W(E+16,S/6,12),L(E-14,0,s,2,.95),L(E-20,0,s,1,.55);for(let T=0;T<2;T++)L(E-17,S/3+T*Math.PI,s,2,.68,H,3);for(let T=0;T<6;T++){if(f.save(),f.rotate(T*s/6+S/3),X(E,0,52,.74),z(E+16,0,11+I*9),L(E+23,.05,.95,3,.65),B([[E-18,0],[E+12,-9],[E+43,0],[E+12,9],[E-18,0]],2,.95),$==="nova"){let F=114+6*I;B([[18,0],[72,-12],[F,0],[72,12]],1,.55,H,!0),B([[8,0],[F,0]],3,1,P);for(let V of[1,-1])B([[37,0],[69,31*V],[62,12*V],[94,20*V],[80,7*V]],2,.95)}f.restore()}if($==="shield"){let T=[[0,-92],[75,-55],[61,23],[42,58],[0,98],[-42,58],[-61,23],[-75,-55],[0,-92]];B(T,1,.22,H,!0),B(T,6,1),B(T,2,1,P),O(0,0,69,.85,.45)}X(0,0,105,1),z(0,0,42+I*18)}else if($==="slash"||$==="blade")Z(-.65),$==="blade"&&Z(.65),z(97,-90,34*I);else if($==="bolt"){for(let E=-2;E<=2;E++){let T=[[0,-203]];for(let F=1;F<15;F++)T.push([E*F*4+Math.sin(F*27+Math.floor(w*12)+E)*32,-203+F*24]);for(let F of T)X(...F,E?30:72,.45);B(T,E?2:12,.85),B(T,E?1:4,.9,P)}z(0,134,64),X(0,134,97)}else if($==="heal"){for(let E=0;E<8;E++)f.save(),f.rotate(E*s/8+S/8),L(144,0,.55,4,.8),O(0,110,39,.55,.45),f.restore();for(let E=0;E<2;E++)f.rotate(s/4),B([[-69,0],[69,0]],39,.87),B([[-69,0],[69,0]],25,.87,P);X(0,0,160,.9)}else if($==="void"){for(let E=0;E<8;E++){let T=[];for(let F=0;F<82;F++){let V=F/82,Y=R(51+V*V*146,S+E*s/8+V*3);T.push(Y),F%5===0&&X(...Y,43,.33)}B(T,2,.83),B(T.slice(0,35),5,.9)}L(50,0,s,4,1,P)}else if($==="comet"){f.save(),f.rotate(.76),f.translate(0,105*I-42);for(let E=0;E<28;E++){let T=q()*97-48;B([[T-9,0],[T,-90-q()*110],[T+9,0]],1,.4,H,!0)}for(let E=0;E<6;E++)X(0,-E*12,88,.68);L(55,0,s,6,1),z(0,0,60),f.restore()}else{for(let E=0;E<32;E++){f.save(),f.rotate(E*s/32+S/8);let T=(E%4?50+q()*70:184)*(.7+.3*I);B([[0,-T],[-14,-25],[14,-25]],1,.7,H,!0),O(0,-T*.49,T*.49,.7,.05),X(0,-T*.6,49,.43),f.restore()}if(L(63+116*w,0,s,5,1-w),z(0,0,$==="star"?209:83),$==="fire")for(let E=0;E<44;E++){let T=R(q()*149,q()*s);X(T[0],T[1]-40*I,20+q()*36,.72,"#ff490a")}}for(let E=0;E<x.particles;E++){let T=(q()+w)%1,F=q()*s,V=2+q()*7,Y=Math.sin(T*Math.PI),[K,ae]=R(64+T*167,F+.22*T);$==="heal"&&(ae=191-382*T),X(K,ae,V*3,.76*Y),E%6===0?z(K,ae,V*1.7,Y):O(K,ae,V,Y,.43)}f.restore()}function C(f,x,w){let A=l(f);if(!Number.isInteger(x)||!A.layers[x])throw Error("Layer index out of range");return A.layers[x]=c({...A.layers[x],...w}),A}e.Flare={all:t,recipe:l,draw:p,tiers:i,track:c,range:u,enhance:C,elements:n,fusions:r,motions:a,isShot:y,sample:d}})(globalThis)});var Is=se((tp,Ts)=>{var Fr=Object.defineProperty,Co=Object.getOwnPropertyDescriptor,Eo=Object.getOwnPropertyNames,To=Object.prototype.hasOwnProperty,Io=(e,t)=>{for(var i in t)Fr(e,i,{get:t[i],enumerable:!0})},No=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Eo(t))!To.call(e,r)&&r!==i&&Fr(e,r,{get:()=>t[r],enumerable:!(n=Co(t,r))||n.enumerable});return e},Do=e=>No(Fr({},"__esModule",{value:!0}),e),ja={};Io(ja,{bake:()=>Ad,byCode:()=>Dd,compose:()=>Es,elements:()=>Li,entries:()=>Qt,forms:()=>ki,fromForge:()=>ko,genres:()=>Cd,glb:()=>wd,layer:()=>Br,library:()=>ti,motions:()=>Rt,names:()=>Po,preset:()=>Hr,presets:()=>Xa,ranges:()=>kr,routes:()=>Wa,sample:()=>Qh,search:()=>Ed,shapes:()=>qa,validate:()=>Ri});Ts.exports=Do(ja);var Ga={forms:[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis"],["comet","\uD61C\uC131 \uB099\uD558","Meteor"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare"]],motions:[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]],elements:[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam"],["plasma","\uB1CC\uC5FC","Plasma"],["eclipse","\uD751\uC5FC","Eclipse"],["bloom","\uD64D\uB828","Ember bloom"],["storm","\uBE59\uB8B0","Frost storm"],["obsidian","\uD751\uBE59","Black ice"],["lotus","\uC124\uB828","Snow lotus"],["rift","\uACF5\uD5C8\uB8B0","Rift"],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn"],["venom","\uB3C5\uBB34","Venom"]],genres:[["summon","\uC18C\uD658 RPG","Summoner RPG"],["arena","MOBA","MOBA"],["martial","\uBB34\uD611","Wuxia"],["fighter","\uB300\uC804 \uACA9\uD22C","Fighting"],["defense","\uD0C0\uC6CC \uB514\uD39C\uC2A4","Tower defense"],["tactics","\uC804\uC220 \uC804\uB7B5","Tactics"],["scifi","SF \uC288\uD130","Sci-fi shooter"],["bullet","\uD0C4\uB9C9 \uC288\uD305","Bullet hell"],["rogue","\uB85C\uADF8\uB77C\uC774\uD06C","Roguelike"],["cards","\uB371\uBE4C\uB529","Deck builder"],["puzzle","\uD37C\uC990","Puzzle"],["rhythm","\uB9AC\uB4EC","Rhythm"],["racing","\uB808\uC774\uC2F1","Racing"],["sports","\uC2A4\uD3EC\uCE20","Sports"],["platform","\uD50C\uB7AB\uD3EC\uBA38","Platformer"],["survival","\uC0DD\uC874 \xB7 \uC81C\uC791","Survival crafting"],["cozy","\uB18D\uC7A5 \xB7 \uC0DD\uD65C","Farming sim"],["horror","\uACF5\uD3EC \xB7 \uC7A0\uC785","Stealth horror"],["nature","\uC6D0\uC18C \uB9C8\uBC95","Elemental magic"],["raid","\uD611\uB3D9 \uB808\uC774\uB4DC","Co-op raid"]],entries:[{genre:"summon",ko:"\uC815\uB839 \uC18C\uD658",en:"Wisp circle",motion:"wisp",color:"#b48aff",finish:"nova",number:0},{genre:"summon",ko:"\uC218\uD638 \uACE8\uB818",en:"Stone sentinel",motion:"sentinel",color:"#b48aff",finish:"shield",number:1},{genre:"summon",ko:"\uD658\uC601 \uB098\uBE44\uB5BC",en:"Phantom flock",motion:"flock",color:"#b48aff",finish:"vortex",number:2},{genre:"summon",ko:"\uC131\uBB3C \uAC15\uB9BC",en:"Sacred relic",motion:"relic",color:"#b48aff",finish:"heal",number:3},{genre:"summon",ko:"\uC6A9\uC758 \uC2B9\uCC9C",en:"Sky serpent",motion:"wyrm",color:"#b48aff",finish:"spiral",number:4},{genre:"arena",ko:"\uAC08\uACE0\uB9AC \uACAC\uC778",en:"Grapple",motion:"hook",color:"#50e2cb",finish:"return",number:5},{genre:"arena",ko:"\uC9C1\uC120 \uC18D\uBC15",en:"Lane snare",motion:"lane",color:"#50e2cb",finish:"slow",number:6},{genre:"arena",ko:"\uAC70\uC810 \uC7A5\uC545",en:"Capture zone",motion:"dome",color:"#50e2cb",finish:"wave",number:7},{genre:"arena",ko:"\uACF5\uAC04 \uAD50\uD658",en:"Position swap",motion:"switchgate",color:"#50e2cb",finish:"cross",number:8},{genre:"arena",ko:"\uC0DD\uBA85 \uC5F0\uACB0",en:"Life tether",motion:"tether",color:"#50e2cb",finish:"heal",number:9},{genre:"martial",ko:"\uC5B4\uAC80\uC9C4",en:"Sword array",motion:"swords",color:"#ffc25e",finish:"radial",number:10},{genre:"martial",ko:"\uC5F0\uD654\uC7A5",en:"Lotus palm",motion:"lotuspalm",color:"#ffc25e",finish:"wave",number:11},{genre:"martial",ko:"\uC77C\uC12C",en:"Flash cut",motion:"pierce",color:"#ffc25e",finish:"dash",number:12},{genre:"martial",ko:"\uAE30\uACF5\uD0C4",en:"Chi shot",motion:"qi",color:"#ffc25e",finish:"forward",number:13},{genre:"martial",ko:"\uBD09\uC778 \uBD80\uC801",en:"Sealing talisman",motion:"seal",color:"#ffc25e",finish:"curse",number:14},{genre:"fighter",ko:"\uC2B9\uB8E1\uACA9",en:"Rising uppercut",motion:"uppercut",color:"#ff755d",finish:"rise",number:15},{genre:"fighter",ko:"\uBC18\uACA9",en:"Counter",motion:"counter",color:"#ff755d",finish:"shield",number:16},{genre:"fighter",ko:"\uC5F0\uC18D \uAD8C\uACA9",en:"Fist barrage",motion:"barrage",color:"#ff755d",finish:"salvo",number:17},{genre:"fighter",ko:"\uB0B4\uB824\uCC0D\uAE30",en:"Axe kick",motion:"heel",color:"#ff755d",finish:"spikes",number:18},{genre:"fighter",ko:"\uBB34\uAE30 \uCDA9\uB3CC",en:"Weapon clash",motion:"clash",color:"#ff755d",finish:"cross",number:19},{genre:"defense",ko:"\uC790\uB3D9 \uD3EC\uD0D1",en:"Auto turret",motion:"turret",color:"#ffbb53",finish:"salvo",number:20},{genre:"defense",ko:"\uAC10\uC751 \uC9C0\uB8B0",en:"Proximity mine",motion:"mine",color:"#ffbb53",finish:"wave",number:21},{genre:"defense",ko:"\uC804\uACA9 \uCCA0\uB9DD",en:"Shock fence",motion:"fence",color:"#ffbb53",finish:"shock",number:22},{genre:"defense",ko:"\uD1B1\uB2C8 \uB36B",en:"Jaw trap",motion:"trap",color:"#ffbb53",finish:"stun",number:23},{genre:"defense",ko:"\uC99D\uD3ED \uC7A5\uCE58",en:"Amplifier",motion:"beacon",color:"#ffbb53",finish:"guard",number:24},{genre:"tactics",ko:"\uACA9\uC790 \uD3ED\uACA9",en:"Tile strike",motion:"gridstrike",color:"#6aacff",finish:"meteor",number:25},{genre:"tactics",ko:"\uC9D1\uACB0 \uAE43\uBC1C",en:"Rally flag",motion:"rally",color:"#6aacff",finish:"powerup",number:26},{genre:"tactics",ko:"\uBC29\uBCBD \uC804\uAC1C",en:"Barricade",motion:"bastion",color:"#6aacff",finish:"shield",number:27},{genre:"tactics",ko:"\uC591\uC775 \uD3EC\uC704",en:"Pincer",motion:"flank",color:"#6aacff",finish:"cross",number:28},{genre:"tactics",ko:"\uBCF4\uAE09 \uB099\uD558",en:"Supply drop",motion:"supply",color:"#6aacff",finish:"heal",number:29},{genre:"scifi",ko:"\uC804\uC790\uAE30\uD3EC",en:"Railgun",motion:"railgun",color:"#52f6ff",finish:"beam",number:30},{genre:"scifi",ko:"\uB4DC\uB860 \uD3B8\uB300",en:"Drone squadron",motion:"drone",color:"#52f6ff",finish:"parallel",number:31},{genre:"scifi",ko:"\uC57D\uC810 \uD0D0\uC0C9",en:"Target scanner",motion:"scan",color:"#52f6ff",finish:"bolt",number:32},{genre:"scifi",ko:"\uC6DC\uD640 \uB3C4\uC57D",en:"Wormhole",motion:"wormhole",color:"#52f6ff",finish:"dash",number:33},{genre:"scifi",ko:"\uADA4\uB3C4 \uD3EC\uACA9",en:"Orbital lance",motion:"orbitallance",color:"#52f6ff",finish:"meteor",number:34},{genre:"bullet",ko:"\uC7A5\uBBF8 \uD0C4\uB9C9",en:"Rose barrage",motion:"rosette",color:"#fa79f1",finish:"radial",number:35},{genre:"bullet",ko:"\uACA9\uC790 \uD0C4\uB9C9",en:"Lattice rain",motion:"lattice",color:"#fa79f1",finish:"parallel",number:36},{genre:"bullet",ko:"\uD64D\uCC44 \uAC1C\uD3D0",en:"Iris gate",motion:"iris",color:"#fa79f1",finish:"vortex",number:37},{genre:"bullet",ko:"\uD30C\uB3C4 \uD0C4\uB9C9",en:"Woven bullets",motion:"weave",color:"#fa79f1",finish:"helix",number:38},{genre:"bullet",ko:"\uC2DC\uACC4\uCD94 \uD0C4\uB9C9",en:"Clock sweep",motion:"clock",color:"#fa79f1",finish:"spin",number:39},{genre:"rogue",ko:"\uC6B4\uBA85\uC758 \uC8FC\uC0AC\uC704",en:"Fate dice",motion:"dice",color:"#b7e774",finish:"star",number:40},{genre:"rogue",ko:"\uC704\uC131 \uCE7C\uB0A0",en:"Saw satellites",motion:"satellite",color:"#b7e774",finish:"orbit",number:41},{genre:"rogue",ko:"\uBCF4\uBB3C \uBD84\uCD9C",en:"Loot shower",motion:"treasure",color:"#b7e774",finish:"rain",number:42},{genre:"rogue",ko:"\uC720\uBB3C \uC7AC\uC870\uD569",en:"Relic reroll",motion:"reroll",color:"#b7e774",finish:"spin",number:43},{genre:"rogue",ko:"\uC601\uD63C \uC218\uD655",en:"Soul harvest",motion:"reap",color:"#b7e774",finish:"implosion",number:44},{genre:"cards",ko:"\uCE74\uB4DC \uBF51\uAE30",en:"Card draw",motion:"drawcard",color:"#fbb171",finish:"rise",number:45},{genre:"cards",ko:"\uD328 \uD3BC\uCE58\uAE30",en:"Fan hand",motion:"fanhand",color:"#fbb171",finish:"fan",number:46},{genre:"cards",ko:"\uCE74\uB4DC \uC18C\uAC01",en:"Exhaust",motion:"burncard",color:"#fbb171",finish:"burn",number:47},{genre:"cards",ko:"\uCE74\uB4DC \uC735\uD569",en:"Card merge",motion:"combine",color:"#fbb171",finish:"wave",number:48},{genre:"cards",ko:"\uD328 \uAD50\uCCB4",en:"Discard",motion:"discard",color:"#fbb171",finish:"vortex",number:49},{genre:"puzzle",ko:"3\uAC1C \uC5F0\uACB0",en:"Match three",motion:"match",color:"#81dbff",finish:"star",number:50},{genre:"puzzle",ko:"\uAC00\uB85C\uC904 \uC81C\uAC70",en:"Row clear",motion:"rowclear",color:"#81dbff",finish:"beam",number:51},{genre:"puzzle",ko:"\uBE14\uB85D \uB099\uD558",en:"Gravity drop",motion:"gravity",color:"#81dbff",finish:"fall",number:52},{genre:"puzzle",ko:"\uBE14\uB85D \uAD50\uD658",en:"Tile swap",motion:"swap",color:"#81dbff",finish:"cross",number:53},{genre:"puzzle",ko:"\uC5F0\uC1C4 \uC18C\uAC70",en:"Cascade",motion:"cascade",color:"#81dbff",finish:"chain",number:54},{genre:"rhythm",ko:"\uBE44\uD2B8 \uD310\uC815",en:"Beat pulse",motion:"beat",color:"#ff87c6",finish:"wave",number:55},{genre:"rhythm",ko:"\uC74C\uB7C9 \uC99D\uD3ED",en:"Equalizer",motion:"equalizer",color:"#ff87c6",finish:"spikes",number:56},{genre:"rhythm",ko:"\uD654\uC74C",en:"Chord",motion:"chord",color:"#ff87c6",finish:"parallel",number:57},{genre:"rhythm",ko:"\uB871 \uB178\uD2B8",en:"Hold note",motion:"holdnote",color:"#ff87c6",finish:"beam",number:58},{genre:"rhythm",ko:"\uBC15\uC790 \uAC00\uC18D",en:"Tempo shift",motion:"tempo",color:"#ff87c6",finish:"haste",number:59},{genre:"racing",ko:"\uB2C8\uD2B8\uB85C \uBD84\uC0AC",en:"Nitro jets",motion:"nitro",color:"#ff7352",finish:"dash",number:60},{genre:"racing",ko:"\uB4DC\uB9AC\uD504\uD2B8",en:"Drift",motion:"drift",color:"#ff7352",finish:"arc",number:61},{genre:"racing",ko:"\uC2AC\uB9BD\uC2A4\uD2B8\uB9BC",en:"Slipstream",motion:"slipstream",color:"#ff7352",finish:"forward",number:62},{genre:"racing",ko:"\uC624\uC77C \uD2B8\uB7A9",en:"Oil slick",motion:"oil",color:"#ff7352",finish:"slow",number:63},{genre:"racing",ko:"\uAC00\uC18D \uBC1C\uD310",en:"Boost pad",motion:"boostpad",color:"#ff7352",finish:"haste",number:64},{genre:"sports",ko:"\uAC10\uC544\uCC28\uAE30",en:"Curve shot",motion:"curveball",color:"#61ffc6",finish:"arc",number:65},{genre:"sports",ko:"\uAC15\uD0C0",en:"Power smash",motion:"slam",color:"#61ffc6",finish:"wave",number:66},{genre:"sports",ko:"\uC288\uD37C \uC138\uC774\uBE0C",en:"Goal save",motion:"saveball",color:"#61ffc6",finish:"shield",number:67},{genre:"sports",ko:"\uC0BC\uAC01 \uD328\uC2A4",en:"Triangle pass",motion:"pass",color:"#61ffc6",finish:"chain",number:68},{genre:"sports",ko:"\uD3EC\uBB3C\uC120 \uC29B",en:"Hoop shot",motion:"freethrow",color:"#61ffc6",finish:"lob",number:69},{genre:"platform",ko:"\uC774\uB2E8 \uC810\uD504",en:"Double jump",motion:"jump",color:"#65ccff",finish:"rise",number:70},{genre:"platform",ko:"\uBCBD\uCC28\uAE30",en:"Wall kick",motion:"wallkick",color:"#65ccff",finish:"bounce",number:71},{genre:"platform",ko:"\uC640\uC774\uC5B4 \uC774\uB3D9",en:"Zipline",motion:"zip",color:"#65ccff",finish:"dash",number:72},{genre:"platform",ko:"\uAE09\uAC15\uD558 \uCC29\uC9C0",en:"Ground pound",motion:"stomp",color:"#65ccff",finish:"spikes",number:73},{genre:"platform",ko:"\uC21C\uAC04 \uC774\uB3D9",en:"Blink",motion:"blink",color:"#65ccff",finish:"star",number:74},{genre:"survival",ko:"\uBAA8\uB2E5\uBD88",en:"Campfire",motion:"camp",color:"#eec983",finish:"burn",number:75},{genre:"survival",ko:"\uC790\uC6D0 \uCC44\uC9D1",en:"Gather",motion:"harvest",color:"#eec983",finish:"implosion",number:76},{genre:"survival",ko:"\uB2E8\uC870",en:"Forge",motion:"forge",color:"#eec983",finish:"wave",number:77},{genre:"survival",ko:"\uAD6C\uC870\uBB3C \uAC74\uC124",en:"Construction",motion:"build",color:"#eec983",finish:"guard",number:78},{genre:"survival",ko:"\uBAA8\uB798 \uD3ED\uD48D",en:"Sandstorm",motion:"weather",color:"#eec983",finish:"vortex",number:79},{genre:"cozy",ko:"\uC0C8\uC2F9 \uC131\uC7A5",en:"Sprout",motion:"sprout",color:"#88e694",finish:"heal",number:80},{genre:"cozy",ko:"\uBB3C\uC8FC\uAE30",en:"Watering",motion:"water",color:"#88e694",finish:"rain",number:81},{genre:"cozy",ko:"\uC5F4\uB9E4 \uC218\uD655",en:"Fruit harvest",motion:"orchard",color:"#88e694",finish:"rise",number:82},{genre:"cozy",ko:"\uB09A\uC2EF\uB300 \uC785\uC9C8",en:"Fishing bite",motion:"fish",color:"#88e694",finish:"wave",number:83},{genre:"cozy",ko:"\uAF43\uAC00\uB8E8 \uC218\uBD84",en:"Pollination",motion:"pollinate",color:"#88e694",finish:"fan",number:84},{genre:"horror",ko:"\uAC10\uC2DC \uC2DC\uC57C",en:"Vision cone",motion:"vision",color:"#d492fc",finish:"stun",number:85},{genre:"horror",ko:"\uBC1C\uC790\uAD6D \uCD94\uC801",en:"Footprints",motion:"footprint",color:"#d492fc",finish:"slow",number:86},{genre:"horror",ko:"\uC2EC\uC5F0\uC758 \uB208",en:"Watcher",motion:"eye",color:"#d492fc",finish:"curse",number:87},{genre:"horror",ko:"\uADF8\uB9BC\uC790 \uC740\uC2E0",en:"Shadow cloak",motion:"mist",color:"#d492fc",finish:"implosion",number:88},{genre:"horror",ko:"\uACBD\uBCF4 \uBC1C\uC0DD",en:"Alarm",motion:"alarm",color:"#d492fc",finish:"shock",number:89},{genre:"nature",ko:"\uD654\uC0B0 \uD3ED\uBC1C",en:"Eruption",motion:"volcano",color:"#72ebbb",finish:"rain",number:90},{genre:"nature",ko:"\uD574\uC77C",en:"Tidal wave",motion:"tsunami",color:"#72ebbb",finish:"wave",number:91},{genre:"nature",ko:"\uD68C\uC624\uB9AC",en:"Cyclone",motion:"tornado",color:"#72ebbb",finish:"vortex",number:92},{genre:"nature",ko:"\uBE59\uBCBD",en:"Ice wall",motion:"glacier",color:"#72ebbb",finish:"freeze",number:93},{genre:"nature",ko:"\uAC00\uC2DC \uB369\uAD74",en:"Grasping roots",motion:"roots",color:"#72ebbb",finish:"slow",number:94},{genre:"raid",ko:"\uB3C4\uB11B \uC7A5\uD310",en:"Donut zone",motion:"donut",color:"#ff9178",finish:"wave",number:95},{genre:"raid",ko:"\uBD80\uCC44\uAF34 \uC7A5\uD310",en:"Sector zone",motion:"sector",color:"#ff9178",finish:"fan",number:96},{genre:"raid",ko:"\uD53C\uD574 \uBD84\uB2F4",en:"Stack marker",motion:"stack",color:"#ff9178",finish:"guard",number:97},{genre:"raid",ko:"\uC0B0\uAC1C \uC720\uB3C4",en:"Spread markers",motion:"spreadout",color:"#ff9178",finish:"radial",number:98},{genre:"raid",ko:"\uC548\uC804 \uAD6C\uC5ED",en:"Safe tile",motion:"safespot",color:"#ff9178",finish:"shield",number:99}]},Wa=[...Ga.motions,["return","\uC655\uBCF5","Return"],["swap","\uC21C\uAC04 \uC774\uB3D9","Blink"],["swing","\uACE1\uC120","Curve"]],qa=["sword","card","star","petal","cross","seal","nova","shards","helix","slash","orbit","beam","lightning","aegis","core","comet","embers"],Po=["\uAC80","\uCE74\uB4DC","\uBCC4","\uAF43\uC78E","\uC2ED\uC790\uAC00","\uAC01\uC778","\uCDA9\uACA9\uD30C","\uACB0\uC815 \uD30C\uD3B8","\uB098\uC120","\uCC38\uACA9","\uADA4\uB3C4","\uAD11\uC120","\uBC88\uAC1C","\uBCF4\uD638\uB9C9","\uC911\uC2EC\uD575","\uD61C\uC131","\uBD88\uD2F0"],Ee="#35e8ff",Pe="#ffb534",ht="#9974ff",xt="#57ffb0",Gt="#ff582d",si="#ff5099",je="#eafaff";function Br(e,t={}){return{type:e,color:Ee,count:{sword:6,card:5,star:3,petal:10,cross:4,seal:1,nova:3,shards:18,helix:3,slash:2,orbit:12,beam:3,lightning:4,aegis:1,core:1,comet:4,embers:56}[e],size:1,height:0,tilt:0,yaw:0,spin:.5,start:0,end:1,enabled:!0,...t}}var J=(e,t,i,n)=>Br(e,{color:t,size:i,...n}),Xa=[["Astral Bloom","\uC131\uC6B4 \uAC1C\uD654",[J("seal",Ee,1,{spin:.18}),J("helix",ht,1.05),J("orbit",Ee,1,{tilt:23}),J("shards",Ee,.95,{count:15}),J("core",je,.8,{height:1.35}),J("embers",ht,1.05)]],["Emberfall","\uD654\uC5FC \uB099\uD558",[J("seal",Gt,1.05),J("comet",Pe,1,{count:6}),J("nova",Gt,1.18,{start:.18}),J("embers",Pe,1.35),J("core",Pe,1.3,{start:.25})]],["Moon Sever","\uC6D4\uAD11 \uCC38\uACA9",[J("slash",Ee,1.25,{tilt:26}),J("slash",je,1.12,{tilt:-35,count:1,spin:-.7}),J("embers",Ee,.85),J("nova",ht,.95)]],["Thorn Citadel","\uAC00\uC2DC \uC131\uCC44",[J("seal",xt,.94),J("shards",xt,1.15,{count:24}),J("shards",Pe,.58,{count:8}),J("helix",xt,.72),J("embers",je,.84)]],["Storm Gate","\uD3ED\uD48D \uAD00\uBB38",[J("seal",ht,1),J("lightning",Ee,1.15,{count:6}),J("core",je,.75,{height:.75}),J("nova",Ee,1),J("embers",ht,1)]],["Solar Lance","\uD0DC\uC591\uC758 \uCC3D",[J("beam",Pe,1.1,{tilt:54}),J("seal",Pe,.64,{tilt:54,height:1.1}),J("orbit",Gt,.72,{tilt:54}),J("embers",je,.7)]],["Verdant Ward","\uC2E0\uB85D \uC218\uD638",[J("aegis",xt,1),J("seal",xt,.95),J("orbit",Pe,1.04,{tilt:35}),J("embers",xt,1)]],["Violet Rift","\uBCF4\uB78F\uBE5B \uADE0\uC5F4",[J("seal",ht,.94,{tilt:79,height:1.75}),J("helix",si,1,{tilt:70}),J("core",ht,1.6,{height:1.4}),J("embers",si,1.2)]],["Dawn Spiral","\uC5EC\uBA85 \uB098\uC120",[J("helix",Pe,1.25,{count:4}),J("helix",si,.78,{spin:-1}),J("core",je,.7,{height:2.4}),J("nova",si,1.1)]],["Frost Crown","\uC11C\uB9AC \uC655\uAD00",[J("seal",je,.85),J("shards",Ee,1.15,{count:10}),J("aegis",Ee,.72),J("embers",je,1.2)]],["Binary Stars","\uC30D\uC131 \uADA4\uB3C4",[J("orbit",Pe,1.05,{tilt:48}),J("orbit",Ee,1.05,{tilt:-48,spin:-.5}),J("core",je,1.4,{height:1.5}),J("embers",Ee,.95)]],["Wildfire","\uB4E4\uBD88",[J("nova",Gt,1.25,{count:4}),J("slash",Pe,.9,{count:3}),J("shards",Gt,.92),J("embers",Pe,1.35,{count:80})]]];function Hr(e=0){let[t,,i]=Xa[e];return{version:1,name:t,duration:2.4,fps:24,seed:73+e,bloom:1.05,layers:structuredClone(i)}}function pe(e,t){if(!e)throw Error("Invalid "+t)}function ea(e,t){pe(e&&typeof e=="object"&&Object.keys(e).every(i=>t.includes(i)),"fields")}var kr={size:[.05,4],count:[1,128],height:[-6,6],tilt:[-180,180],yaw:[-180,180],spin:[-4,4],start:[0,.99],end:[.01,1]};function Ri(e){ea(e,["version","name","duration","fps","seed","bloom","layers"]),pe(e.version===1&&typeof e.name=="string"&&e.name.trim().length>0&&e.name.length<=80,"v1 name"),pe(Number.isFinite(e.duration)&&e.duration>=.25&&e.duration<=10,"duration 0.25\u201310"),pe(Number.isInteger(e.fps)&&e.fps>=6&&e.fps<=60,"fps 6\u201360"),pe(Number.isInteger(e.seed)&&e.seed>=0&&e.seed<2147483648,"seed"),pe(Number.isFinite(e.bloom)&&e.bloom>=0&&e.bloom<=3,"bloom"),pe(Array.isArray(e.layers)&&e.layers.length>=1&&e.layers.length<=16,"layers 1\u201316");let t=0;for(let[i,n]of e.layers.entries()){ea(n,["type","color","enabled",...Object.keys(kr),"path","travel"]),pe(n.path===void 0||Wa.some(r=>r[0]===n.path),"motion"),pe(n.travel===void 0||Number.isFinite(n.travel)&&n.travel>=0&&n.travel<=4,"travel"),pe(qa.includes(n.type)&&typeof n.enabled=="boolean","layer "+i+" type"),pe(typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color),"layer "+i+" color");for(let[r,[a,o]]of Object.entries(kr))pe(Number.isFinite(n[r])&&n[r]>=a&&n[r]<=o,"layer "+i+" "+r);pe(n.start<n.end&&Number.isInteger(n.count),"layer "+i+" time or count"),pe(n.count<=(["embers","shards"].includes(n.type)?128:["seal","aegis","core"].includes(n.type)?4:32),"layer "+i+" count"),n.enabled&&(t+=n.count)}return pe(t>=1&&t<=400,"enabled instances 1\u2013400"),{name:e.name,layers:e.layers.length,nodes:t,frames:Math.ceil(e.duration*e.fps),duration:e.duration}}function ko(e,t){let i=e?.skills?.find(r=>r.id===t);pe(i,"skill ID");let n=Hr({slash:2,blade:2,nova:0,fire:1,bolt:4,heal:6,shield:6,comet:1,star:10,void:7}[i.effect]??0);return n.name=i.name,n.layers[0].color=i.color,n.duration=Math.max(.25,Math.min(10,i.endMs/1e3)),Ri(n),n}var Lo=1,Ro=3,Ya=0,Oo=1,Za=2,Uo=1,zo=2,Fo=100,Bo=204,Ho=205,ta=0,ia=1,ra=2,Lr=3,na=4,aa=5,sa=6,oa=7,Ja=0,Vo=1,jo=2,$a=1,Ka=2,Qa=3,es=4,ts=5,is=6,rs=7,ns=300,Go=302,Rr=1e3,Zt=1001,Or=1002,Wo=1003,qo=1004,Xo=1005,as=1006,Yo=1007,ss=1008,Zo=1009,Jo=1015,os=1023,ei=2300,Ni=2301,sr=2302,la=2303,ca=2400,ua=2401,ha=2402,$o=2500,Vr="",Te="srgb",da="srgb-linear",ma="linear",or="srgb",lr=7680,Ko=519,Qo=35044,oi=2e3,fa=2001;function el(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var ga={},Di=null;function ls(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ce(...e){e=ls(e);let t="THREE."+e.shift();if(Di)Di("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function oe(...e){e=ls(e);let t="THREE."+e.shift();if(Di)Di("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function cr(...e){let t=e.join(" ");t in ga||(ga[t]=!0,ce(...e))}var jf={[ta]:ta,[ra]:sa,[na]:na,[Lr]:aa,[ia]:ia,[sa]:ra,[oa]:oa,[aa]:Lr},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],va=1234567,jr=Math.PI/180,cs=180/Math.PI;function gt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(me[e&255]+me[e>>8&255]+me[e>>16&255]+me[e>>24&255]+"-"+me[t&255]+me[t>>8&255]+"-"+me[t>>16&15|64]+me[t>>24&255]+"-"+me[i&63|128]+me[i>>8&255]+"-"+me[i>>16&255]+me[i>>24&255]+me[n&255]+me[n>>8&255]+me[n>>16&255]+me[n>>24&255]).toLowerCase()}function ie(e,t,i){return Math.max(t,Math.min(i,e))}function Gr(e,t){return(e%t+t)%t}function il(e,t,i,n,r){return n+(e-t)*(r-n)/(i-t)}function rl(e,t,i){return e!==t?(i-e)/(t-e):0}function $t(e,t,i){return(1-i)*e+i*t}function nl(e,t,i,n){return $t(e,t,1-Math.exp(-i*n))}function al(e,t=1){return t-Math.abs(Gr(e,t*2)-t)}function sl(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function ol(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function ll(e,t){return e+Math.floor(Math.random()*(t-e+1))}function cl(e,t){return e+Math.random()*(t-e)}function ul(e){return e*(.5-Math.random())}function hl(e){e!==void 0&&(va=e);let t=va+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dl(e){return e*jr}function ml(e){return e*cs}function fl(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function pl(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function gl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function vl(e,t,i,n,r){let a=Math.cos,o=Math.sin,c=a(i/2),l=o(i/2),s=a((t+n)/2),u=o((t+n)/2),h=a((t-n)/2),d=o((t-n)/2),m=a((n-t)/2),p=o((n-t)/2);switch(r){case"XYX":e.set(c*u,l*h,l*d,c*s);break;case"YZY":e.set(l*d,c*u,l*h,c*s);break;case"ZXZ":e.set(l*h,l*d,c*u,c*s);break;case"XZX":e.set(c*u,l*p,l*m,c*s);break;case"YXY":e.set(l*m,c*u,l*p,c*s);break;case"ZYZ":e.set(l*p,l*m,c*u,c*s);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wr(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function us(e,t){if(t.constructor===Float32Array)return e;let i=Wr(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function hs(e,t){if(t.constructor===Float32Array)return e;let i=Wr(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Ur={DEG2RAD:jr,RAD2DEG:cs,generateUUID:gt,clamp:ie,euclideanModulo:Gr,mapLinear:il,inverseLerp:rl,lerp:$t,damp:nl,pingpong:al,smoothstep:sl,smootherstep:ol,randInt:ll,randFloat:cl,randFloatSpread:ul,seededRandom:hl,degToRad:dl,radToDeg:ml,isPowerOfTwo:fl,ceilPowerOfTwo:pl,floorPowerOfTwo:gl,setQuaternionFromProperEuler:vl,normalize:hs,denormalize:us},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],s=i[n+2],u=i[n+3],h=r[a+0],d=r[a+1],m=r[a+2],p=r[a+3];if(u!==p||c!==h||l!==d||s!==m){let g=c*h+l*d+s*m+u*p;g<0&&(h=-h,d=-d,m=-m,p=-p,g=-g);let y=1-o;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);y=Math.sin(y*M)/b,o=Math.sin(o*M)/b,c=c*y+h*o,l=l*y+d*o,s=s*y+m*o,u=u*y+p*o}else{c=c*y+h*o,l=l*y+d*o,s=s*y+m*o,u=u*y+p*o;let M=1/Math.sqrt(c*c+l*l+s*s+u*u);c*=M,l*=M,s*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=s,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],s=i[n+3],u=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+s*u+c*d-l*h,e[t+1]=c*m+s*h+l*u-o*d,e[t+2]=l*m+s*d+o*h-c*u,e[t+3]=s*m-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),s=o(n/2),u=o(r/2),h=c(i/2),d=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=h*s*u+l*d*m,this._y=l*d*u-h*s*m,this._z=l*s*m+h*d*u,this._w=l*s*u-h*d*m;break;case"YXZ":this._x=h*s*u+l*d*m,this._y=l*d*u-h*s*m,this._z=l*s*m-h*d*u,this._w=l*s*u+h*d*m;break;case"ZXY":this._x=h*s*u-l*d*m,this._y=l*d*u+h*s*m,this._z=l*s*m+h*d*u,this._w=l*s*u-h*d*m;break;case"ZYX":this._x=h*s*u-l*d*m,this._y=l*d*u+h*s*m,this._z=l*s*m-h*d*u,this._w=l*s*u+h*d*m;break;case"YZX":this._x=h*s*u+l*d*m,this._y=l*d*u+h*s*m,this._z=l*s*m-h*d*u,this._w=l*s*u-h*d*m;break;case"XZY":this._x=h*s*u-l*d*m,this._y=l*d*u-h*s*m,this._z=l*s*m+h*d*u,this._w=l*s*u+h*d*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],s=t[6],u=t[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(s-c)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(s-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+s)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(c+s)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ie(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,s=t._w;return this._x=i*s+a*o+n*l-r*c,this._y=n*s+a*c+r*o-i*l,this._z=r*s+a*l+i*c-n*o,this._w=a*s-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),s=Math.sin(l);c=Math.sin(c*l)/s,t=Math.sin(t*l)/s,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ya.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ya.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),s=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*s,this.y=i+c*s+o*l-r*u,this.z=n+c*u+r*s-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ur.copy(this).projectOnVector(e),this.sub(ur)}reflect(e){return this.sub(ur.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ur=new N,ya=new st,Q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let s=this.elements;return s[0]=e,s[1]=n,s[2]=o,s[3]=t,s[4]=r,s[5]=c,s[6]=i,s[7]=a,s[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],s=i[4],u=i[7],h=i[2],d=i[5],m=i[8],p=n[0],g=n[3],y=n[6],M=n[1],b=n[4],v=n[7],_=n[2],C=n[5],f=n[8];return r[0]=a*p+o*M+c*_,r[3]=a*g+o*b+c*C,r[6]=a*y+o*v+c*f,r[1]=l*p+s*M+u*_,r[4]=l*g+s*b+u*C,r[7]=l*y+s*v+u*f,r[2]=h*p+d*M+m*_,r[5]=h*g+d*b+m*C,r[8]=h*y+d*v+m*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],s=e[8];return t*a*s-t*o*l-i*r*s+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],s=e[8],u=s*a-o*l,h=o*c-s*r,d=l*r-a*c,m=t*u+i*h+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=u*p,e[1]=(n*l-s*i)*p,e[2]=(o*i-n*a)*p,e[3]=h*p,e[4]=(s*t-n*c)*p,e[5]=(n*r-o*t)*p,e[6]=d*p,e[7]=(i*c-l*t)*p,e[8]=(a*t-i*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hr.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hr.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hr=new Q,_a=new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xa=new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yl(){let e={enabled:!0,workingColorSpace:da,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===or&&(r.r=Je(r.r),r.g=Je(r.g),r.b=Je(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===or&&(r.r=Lt(r.r),r.g=Lt(r.g),r.b=Lt(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vr?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[da]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:_a,fromXYZ:xa,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:or,toXYZ:_a,fromXYZ:xa,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),e}var ke=yl();function Je(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Lt(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Mt,ds=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mt===void 0&&(Mt=pa("canvas")),Mt.width=e.width,Mt.height=e.height;let n=Mt.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Mt}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Je(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Je(t[i]/255)*255):t[i]=Je(t[i]);return{data:t,width:e.width,height:e.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_l=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_l++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(dr(n[a].image)):r.push(dr(n[a]))}else r=dr(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function dr(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ds.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var xl=0,mr=new N,Oi=class Ti extends ii{constructor(t=Ti.DEFAULT_IMAGE,i=Ti.DEFAULT_MAPPING,n=Zt,r=Zt,a=as,o=ss,c=os,l=Zo,s=Ti.DEFAULT_ANISOTROPY,u=Vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xl++}),this.uuid=gt(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=s,this.format=c,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mr).x}get height(){return this.source.getSize(mr).y}get depth(){return this.source.getSize(mr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let n=t[i];if(n===void 0){ce(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){ce(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[i]=n}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ns)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Zt:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Zt:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=ns;Oi.DEFAULT_ANISOTROPY=1;var qr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,a=e.elements,o=a[0],c=a[4],l=a[8],s=a[1],u=a[5],h=a[9],d=a[2],m=a[6],p=a[10];if(Math.abs(c-s)<.01&&Math.abs(l-d)<.01&&Math.abs(h-m)<.01){if(Math.abs(c+s)<.1&&Math.abs(l+d)<.1&&Math.abs(h+m)<.1&&Math.abs(o+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(o+1)/2,M=(u+1)/2,b=(p+1)/2,v=(c+s)/4,_=(l+d)/4,C=(h+m)/4;return y>M&&y>b?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=v/i,r=_/i):M>b?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=v/n,r=C/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=_/r,n=C/r),this.set(i,n,r,t),this}let g=Math.sqrt((m-h)*(m-h)+(l-d)*(l-d)+(s-c)*(s-c));return Math.abs(g)<.001&&(g=1),this.x=(m-h)/g,this.y=(l-d)/g,this.z=(s-c)/g,this.w=Math.acos((o+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this.w=ie(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this.w=ie(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},He=class ms{static{this.prototype.isMatrix4=!0}constructor(t,i,n,r,a,o,c,l,s,u,h,d,m,p,g,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,n,r,a,o,c,l,s,u,h,d,m,p,g,y)}set(t,i,n,r,a,o,c,l,s,u,h,d,m,p,g,y){let M=this.elements;return M[0]=t,M[4]=i,M[8]=n,M[12]=r,M[1]=a,M[5]=o,M[9]=c,M[13]=l,M[2]=s,M[6]=u,M[10]=h,M[14]=d,M[3]=m,M[7]=p,M[11]=g,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ms().fromArray(this.elements)}copy(t){let i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(t){let i=this.elements,n=t.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,n){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,i,n){return this.set(t.x,i.x,n.x,0,t.y,i.y,n.y,0,t.z,i.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,n=t.elements,r=1/bt.setFromMatrixColumn(t,0).length(),a=1/bt.setFromMatrixColumn(t,1).length(),o=1/bt.setFromMatrixColumn(t,2).length();return i[0]=n[0]*r,i[1]=n[1]*r,i[2]=n[2]*r,i[3]=0,i[4]=n[4]*a,i[5]=n[5]*a,i[6]=n[6]*a,i[7]=0,i[8]=n[8]*o,i[9]=n[9]*o,i[10]=n[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,n=t.x,r=t.y,a=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(r),s=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){let d=o*u,m=o*h,p=c*u,g=c*h;i[0]=l*u,i[4]=-l*h,i[8]=s,i[1]=m+p*s,i[5]=d-g*s,i[9]=-c*l,i[2]=g-d*s,i[6]=p+m*s,i[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*h,p=s*u,g=s*h;i[0]=d+g*c,i[4]=p*c-m,i[8]=o*s,i[1]=o*h,i[5]=o*u,i[9]=-c,i[2]=m*c-p,i[6]=g+d*c,i[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*h,p=s*u,g=s*h;i[0]=d-g*c,i[4]=-o*h,i[8]=p+m*c,i[1]=m+p*c,i[5]=o*u,i[9]=g-d*c,i[2]=-o*s,i[6]=c,i[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*h,p=c*u,g=c*h;i[0]=l*u,i[4]=p*s-m,i[8]=d*s+g,i[1]=l*h,i[5]=g*s+d,i[9]=m*s-p,i[2]=-s,i[6]=c*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*s,p=c*l,g=c*s;i[0]=l*u,i[4]=g-d*h,i[8]=p*h+m,i[1]=h,i[5]=o*u,i[9]=-c*u,i[2]=-s*u,i[6]=m*h+p,i[10]=d-g*h}else if(t.order==="XZY"){let d=o*l,m=o*s,p=c*l,g=c*s;i[0]=l*u,i[4]=-h,i[8]=s*u,i[1]=d*h+g,i[5]=o*u,i[9]=m*h-p,i[2]=p*h-m,i[6]=c*u,i[10]=g*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ml,t,bl)}lookAt(t,i,n){let r=this.elements;return Me.subVectors(t,i),Me.lengthSq()===0&&(Me.z=1),Me.normalize(),et.crossVectors(n,Me),et.lengthSq()===0&&(Math.abs(n.z)===1?Me.x+=1e-4:Me.z+=1e-4,Me.normalize(),et.crossVectors(n,Me)),et.normalize(),li.crossVectors(Me,et),r[0]=et.x,r[4]=li.x,r[8]=Me.x,r[1]=et.y,r[5]=li.y,r[9]=Me.y,r[2]=et.z,r[6]=li.z,r[10]=Me.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let n=t.elements,r=i.elements,a=this.elements,o=n[0],c=n[4],l=n[8],s=n[12],u=n[1],h=n[5],d=n[9],m=n[13],p=n[2],g=n[6],y=n[10],M=n[14],b=n[3],v=n[7],_=n[11],C=n[15],f=r[0],x=r[4],w=r[8],A=r[12],S=r[1],I=r[5],k=r[9],H=r[13],D=r[2],P=r[6],G=r[10],q=r[14],X=r[3],B=r[7],R=r[11],L=r[15];return a[0]=o*f+c*S+l*D+s*X,a[4]=o*x+c*I+l*P+s*B,a[8]=o*w+c*k+l*G+s*R,a[12]=o*A+c*H+l*q+s*L,a[1]=u*f+h*S+d*D+m*X,a[5]=u*x+h*I+d*P+m*B,a[9]=u*w+h*k+d*G+m*R,a[13]=u*A+h*H+d*q+m*L,a[2]=p*f+g*S+y*D+M*X,a[6]=p*x+g*I+y*P+M*B,a[10]=p*w+g*k+y*G+M*R,a[14]=p*A+g*H+y*q+M*L,a[3]=b*f+v*S+_*D+C*X,a[7]=b*x+v*I+_*P+C*B,a[11]=b*w+v*k+_*G+C*R,a[15]=b*A+v*H+_*q+C*L,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[12],o=t[1],c=t[5],l=t[9],s=t[13],u=t[2],h=t[6],d=t[10],m=t[14],p=t[3],g=t[7],y=t[11],M=t[15],b=l*m-s*d,v=c*m-s*h,_=c*d-l*h,C=o*m-s*u,f=o*d-l*u,x=o*h-c*u;return i*(g*b-y*v+M*_)-n*(p*b-y*C+M*f)+r*(p*v-g*C+M*x)-a*(p*_-g*f+y*x)}determinantAffine(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],s=t[6],u=t[10];return i*(o*u-c*s)-n*(a*u-c*l)+r*(a*s-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=n),this}invert(){let t=this.elements,i=t[0],n=t[1],r=t[2],a=t[3],o=t[4],c=t[5],l=t[6],s=t[7],u=t[8],h=t[9],d=t[10],m=t[11],p=t[12],g=t[13],y=t[14],M=t[15],b=i*c-n*o,v=i*l-r*o,_=i*s-a*o,C=n*l-r*c,f=n*s-a*c,x=r*s-a*l,w=u*g-h*p,A=u*y-d*p,S=u*M-m*p,I=h*y-d*g,k=h*M-m*g,H=d*M-m*y,D=b*H-v*k+_*I+C*S-f*A+x*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return t[0]=(c*H-l*k+s*I)*P,t[1]=(r*k-n*H-a*I)*P,t[2]=(g*x-y*f+M*C)*P,t[3]=(d*f-h*x-m*C)*P,t[4]=(l*S-o*H-s*A)*P,t[5]=(i*H-r*S+a*A)*P,t[6]=(y*_-p*x-M*v)*P,t[7]=(u*x-d*_+m*v)*P,t[8]=(o*k-c*S+s*w)*P,t[9]=(n*S-i*k-a*w)*P,t[10]=(p*f-g*_+M*b)*P,t[11]=(h*_-u*f-m*b)*P,t[12]=(c*A-o*I-l*w)*P,t[13]=(i*I-n*A+r*w)*P,t[14]=(g*v-p*C-y*b)*P,t[15]=(u*C-h*v+d*b)*P,this}scale(t){let i=this.elements,n=t.x,r=t.y,a=t.z;return i[0]*=n,i[4]*=r,i[8]*=a,i[1]*=n,i[5]*=r,i[9]*=a,i[2]*=n,i[6]*=r,i[10]*=a,i[3]*=n,i[7]*=r,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,n,r))}makeTranslation(t,i,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let n=Math.cos(i),r=Math.sin(i),a=1-n,o=t.x,c=t.y,l=t.z,s=a*o,u=a*c;return this.set(s*o+n,s*c-r*l,s*l+r*c,0,s*c+r*l,u*c+n,u*l-r*o,0,s*l-r*c,u*l+r*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,i,n){return this.set(t,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,i,n,r,a,o){return this.set(1,n,a,0,t,1,o,0,i,r,1,0,0,0,0,1),this}compose(t,i,n){let r=this.elements,a=i._x,o=i._y,c=i._z,l=i._w,s=a+a,u=o+o,h=c+c,d=a*s,m=a*u,p=a*h,g=o*u,y=o*h,M=c*h,b=l*s,v=l*u,_=l*h,C=n.x,f=n.y,x=n.z;return r[0]=(1-(g+M))*C,r[1]=(m+_)*C,r[2]=(p-v)*C,r[3]=0,r[4]=(m-_)*f,r[5]=(1-(d+M))*f,r[6]=(y+b)*f,r[7]=0,r[8]=(p+v)*x,r[9]=(y-b)*x,r[10]=(1-(d+g))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),i.identity(),this;let o=bt.set(r[0],r[1],r[2]).length(),c=bt.set(r[4],r[5],r[6]).length(),l=bt.set(r[8],r[9],r[10]).length();a<0&&(o=-o),Le.copy(this);let s=1/o,u=1/c,h=1/l;return Le.elements[0]*=s,Le.elements[1]*=s,Le.elements[2]*=s,Le.elements[4]*=u,Le.elements[5]*=u,Le.elements[6]*=u,Le.elements[8]*=h,Le.elements[9]*=h,Le.elements[10]*=h,i.setFromRotationMatrix(Le),n.x=o,n.y=c,n.z=l,this}makePerspective(t,i,n,r,a,o,c=oi,l=!1){let s=this.elements,u=2*a/(i-t),h=2*a/(n-r),d=(i+t)/(i-t),m=(n+r)/(n-r),p,g;if(l)p=a/(o-a),g=o*a/(o-a);else if(c===oi)p=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(c===fa)p=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return s[0]=u,s[4]=0,s[8]=d,s[12]=0,s[1]=0,s[5]=h,s[9]=m,s[13]=0,s[2]=0,s[6]=0,s[10]=p,s[14]=g,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(t,i,n,r,a,o,c=oi,l=!1){let s=this.elements,u=2/(i-t),h=2/(n-r),d=-(i+t)/(i-t),m=-(n+r)/(n-r),p,g;if(l)p=1/(o-a),g=o/(o-a);else if(c===oi)p=-2/(o-a),g=-(o+a)/(o-a);else if(c===fa)p=-1/(o-a),g=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return s[0]=u,s[4]=0,s[8]=0,s[12]=d,s[1]=0,s[5]=h,s[9]=0,s[13]=m,s[2]=0,s[6]=0,s[10]=p,s[14]=g,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(t){let i=this.elements,n=t.elements;for(let r=0;r<16;r++)if(i[r]!==n[r])return!1;return!0}fromArray(t,i=0){for(let n=0;n<16;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){let n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t[i+9]=n[9],t[i+10]=n[10],t[i+11]=n[11],t[i+12]=n[12],t[i+13]=n[13],t[i+14]=n[14],t[i+15]=n[15],t}},bt=new N,Le=new He,Ml=new N(0,0,0),bl=new N(1,1,1),et=new N,li=new N,Me=new N,Ma=new He,ba=new st,pt=class fs{constructor(t=0,i=0,n=0,r=fs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,n,r=this._order){return this._x=t,this._y=i,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,n=!0){let r=t.elements,a=r[0],o=r[4],c=r[8],l=r[1],s=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,s),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,s)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,s));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,s),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,s),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,n){return Ma.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ma,i,n)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ba.setFromEuler(this),this.setFromQuaternion(ba,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pt.DEFAULT_ORDER="XYZ";var Sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wl=0,Sa=new N,St=new st,Ge=new He,ci=new N,Wt=new N,Al=new N,Cl=new st,wa=new N(1,0,0),Aa=new N(0,1,0),Ca=new N(0,0,1),Ea={type:"added"},El={type:"removed"},wt={type:"childadded",child:null},fr={type:"childremoved",child:null},vt=class Ii extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=gt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ii.DEFAULT_UP.clone();let t=new N,i=new pt,n=new st,r=new N(1,1,1);function a(){n.setFromEuler(i,!1)}function o(){i.setFromQuaternion(n,void 0,!1)}i._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new Q}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Ii.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return St.setFromAxisAngle(t,i),this.quaternion.multiply(St),this}rotateOnWorldAxis(t,i){return St.setFromAxisAngle(t,i),this.quaternion.premultiply(St),this}rotateX(t){return this.rotateOnAxis(wa,t)}rotateY(t){return this.rotateOnAxis(Aa,t)}rotateZ(t){return this.rotateOnAxis(Ca,t)}translateOnAxis(t,i){return Sa.copy(t).applyQuaternion(this.quaternion),this.position.add(Sa.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(wa,t)}translateY(t){return this.translateOnAxis(Aa,t)}translateZ(t){return this.translateOnAxis(Ca,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ge.copy(this.matrixWorld).invert())}lookAt(t,i,n){t.isVector3?ci.copy(t):ci.set(t,i,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ge.lookAt(Wt,ci,this.up):Ge.lookAt(ci,Wt,this.up),this.quaternion.setFromRotationMatrix(Ge),r&&(Ge.extractRotation(r.matrixWorld),St.setFromRotationMatrix(Ge),this.quaternion.premultiply(St.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ea),wt.child=t,this.dispatchEvent(wt),wt.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(El),fr.child=t,this.dispatchEvent(fr),fr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ge.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ge.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ge),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ea),wt.child=t,this.dispatchEvent(wt),wt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,n=[]){this[t]===i&&n.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(t,i,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wt,t,Al),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wt,Cl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=i-a[0]*i-a[4]*n-a[8]*r,a[13]+=n-a[1]*i-a[5]*n-a[9]*r,a[14]+=r-a[2]*i-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateMatrixWorld(t)}updateWorldMatrix(t,i,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){let a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let i=t===void 0||typeof t=="string",n={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let s=0,u=l.length;s<u;s++){let h=l[s];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,s=this.material.length;l<s;l++)c.push(a(t.materials,this.material[l]));r.material=c}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];r.animations.push(a(t.animations,l))}}if(i){let c=o(t.geometries),l=o(t.materials),s=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),s.length>0&&(n.textures=s),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(c){let l=[];for(let s in c){let u=c[s];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new N(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tl=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ps={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tt={h:0,s:0,l:0},ui={h:0,s:0,l:0};function pr(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Te){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,ke.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=ke.workingColorSpace){if(e=Gr(e,1),t=ie(t,0,1),i=ie(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=pr(a,r,e+1/3),this.g=pr(a,r,e),this.b=pr(a,r,e-1/3)}return ke.colorSpaceToWorking(this,n),this}setStyle(e,t=Te){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ce("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Te){let i=ps[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Je(e.r),this.g=Je(e.g),this.b=Je(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Te){return ke.workingToColorSpace(fe.copy(this),e),Math.round(ie(fe.r*255,0,255))*65536+Math.round(ie(fe.g*255,0,255))*256+Math.round(ie(fe.b*255,0,255))}getHexString(e=Te){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(fe.copy(this),t);let i=fe.r,n=fe.g,r=fe.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,s=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=s<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=s,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(fe.copy(this),t),e.r=fe.r,e.g=fe.g,e.b=fe.b,e}getStyle(e=Te){ke.workingToColorSpace(fe.copy(this),e);let t=fe.r,i=fe.g,n=fe.b;return e!==Te?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(tt),this.setHSL(tt.h+e,tt.s+t,tt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tt),e.getHSL(ui);let i=$t(tt.h,ui.h,t),n=$t(tt.s,ui.s,t),r=$t(tt.l,ui.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fe=new ue;ue.NAMES=ps;var Ta=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pt,this.environmentIntensity=1,this.environmentRotation=new pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Re=new N,We=new N,gr=new N,qe=new N,At=new N,Ct=new N,Ia=new N,vr=new N,yr=new N,_r=new N,xr=new qr,Mr=new qr,br=new qr,Dt=class Pt{constructor(t=new N,i=new N,n=new N){this.a=t,this.b=i,this.c=n}static getNormal(t,i,n,r){r.subVectors(n,i),Re.subVectors(t,i),r.cross(Re);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,i,n,r,a){Re.subVectors(r,i),We.subVectors(n,i),gr.subVectors(t,i);let o=Re.dot(Re),c=Re.dot(We),l=Re.dot(gr),s=We.dot(We),u=We.dot(gr),h=o*s-c*c;if(h===0)return a.set(0,0,0),null;let d=1/h,m=(s*l-c*u)*d,p=(o*u-c*l)*d;return a.set(1-m-p,p,m)}static containsPoint(t,i,n,r){return this.getBarycoord(t,i,n,r,qe)===null?!1:qe.x>=0&&qe.y>=0&&qe.x+qe.y<=1}static getInterpolation(t,i,n,r,a,o,c,l){return this.getBarycoord(t,i,n,r,qe)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,qe.x),l.addScaledVector(o,qe.y),l.addScaledVector(c,qe.z),l)}static getInterpolatedAttribute(t,i,n,r,a,o){return xr.setScalar(0),Mr.setScalar(0),br.setScalar(0),xr.fromBufferAttribute(t,i),Mr.fromBufferAttribute(t,n),br.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(xr,a.x),o.addScaledVector(Mr,a.y),o.addScaledVector(br,a.z),o}static isFrontFacing(t,i,n,r){return Re.subVectors(n,i),We.subVectors(t,i),Re.cross(We).dot(r)<0}set(t,i,n){return this.a.copy(t),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(t,i,n,r){return this.a.copy(t[i]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,n,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Re.subVectors(this.c,this.b),We.subVectors(this.a,this.b),Re.cross(We).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pt.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Pt.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,n,r,a){return Pt.getInterpolation(t,this.a,this.b,this.c,i,n,r,a)}containsPoint(t){return Pt.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pt.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let n=this.a,r=this.b,a=this.c,o,c;At.subVectors(r,n),Ct.subVectors(a,n),vr.subVectors(t,n);let l=At.dot(vr),s=Ct.dot(vr);if(l<=0&&s<=0)return i.copy(n);yr.subVectors(t,r);let u=At.dot(yr),h=Ct.dot(yr);if(u>=0&&h<=u)return i.copy(r);let d=l*h-u*s;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),i.copy(n).addScaledVector(At,o);_r.subVectors(t,a);let m=At.dot(_r),p=Ct.dot(_r);if(p>=0&&m<=p)return i.copy(a);let g=m*s-l*p;if(g<=0&&s>=0&&p<=0)return c=s/(s-p),i.copy(n).addScaledVector(Ct,c);let y=u*p-m*h;if(y<=0&&h-u>=0&&m-p>=0)return Ia.subVectors(a,r),c=(h-u)/(h-u+(m-p)),i.copy(r).addScaledVector(Ia,c);let M=1/(y+g+d);return o=g*M,c=d*M,i.copy(n).addScaledVector(At,o).addScaledVector(Ct,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oe.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oe.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oe.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oe):Oe.fromBufferAttribute(r,a),Oe.applyMatrix4(e.matrixWorld),this.expandByPoint(Oe);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hi.copy(i.boundingBox)),hi.applyMatrix4(e.matrixWorld),this.union(hi)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oe),Oe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qt),di.subVectors(this.max,qt),Et.subVectors(e.a,qt),Tt.subVectors(e.b,qt),It.subVectors(e.c,qt),it.subVectors(Tt,Et),rt.subVectors(It,Tt),dt.subVectors(Et,It);let t=[0,-it.z,it.y,0,-rt.z,rt.y,0,-dt.z,dt.y,it.z,0,-it.x,rt.z,0,-rt.x,dt.z,0,-dt.x,-it.y,it.x,0,-rt.y,rt.x,0,-dt.y,dt.x,0];return!Sr(t,Et,Tt,It,di)||(t=[1,0,0,0,1,0,0,0,1],!Sr(t,Et,Tt,It,di))?!1:(mi.crossVectors(it,rt),t=[mi.x,mi.y,mi.z],Sr(t,Et,Tt,It,di))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xe),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xe=[new N,new N,new N,new N,new N,new N,new N,new N],Oe=new N,hi=new ri,Et=new N,Tt=new N,It=new N,it=new N,rt=new N,dt=new N,qt=new N,di=new N,mi=new N,mt=new N;function Sr(e,t,i,n,r){for(let a=0,o=e.length-3;a<=o;a+=3){mt.fromArray(e,a);let c=r.x*Math.abs(mt.x)+r.y*Math.abs(mt.y)+r.z*Math.abs(mt.z),l=t.dot(mt),s=i.dot(mt),u=n.dot(mt);if(Math.max(-Math.max(l,s,u),Math.min(l,s,u))>c)return!1}return!0}var le=new N,fi=new he,Il=0,we=class extends ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Il++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qo,this.updateRanges=[],this.gpuType=Jo,this.version=0,this._normalizationScale=e!==void 0?Wr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix3(e),this.setXY(t,fi.x,fi.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.applyMatrix3(e),this.setXYZ(t,le.x,le.y,le.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.applyMatrix4(e),this.setXYZ(t,le.x,le.y,le.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.applyNormalMatrix(e),this.setXYZ(t,le.x,le.y,le.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.transformDirection(e),this.setXYZ(t,le.x,le.y,le.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):us(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hs(e,this.array)}},Nl=class extends we{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Dl=class extends we{constructor(e,t,i){super(new Uint32Array(e),t,i)}},at=class extends we{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pl=new ri,Xt=new N,wr=new N,gs=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pl.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xt.subVectors(e,this.center);let t=Xt.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Xt,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xt.copy(e.center).add(wr)),this.expandByPoint(Xt.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kl=0,Ce=new He,Ar=new vt,Nt=new N,be=new ri,Yt=new ri,de=new N,Ui=class vs extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=gt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(el(t)?Dl:Nl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,n=0){this.groups.push({start:t,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Q().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ce.makeRotationFromQuaternion(t),this.applyMatrix4(Ce),this}rotateX(t){return Ce.makeRotationX(t),this.applyMatrix4(Ce),this}rotateY(t){return Ce.makeRotationY(t),this.applyMatrix4(Ce),this}rotateZ(t){return Ce.makeRotationZ(t),this.applyMatrix4(Ce),this}translate(t,i,n){return Ce.makeTranslation(t,i,n),this.applyMatrix4(Ce),this}scale(t,i,n){return Ce.makeScale(t,i,n),this.applyMatrix4(Ce),this}lookAt(t){return Ar.lookAt(t),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nt).negate(),this.translate(Nt.x,Nt.y,Nt.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,i.count);for(let r=0;r<n;r++){let a=t[r];i.setXYZ(r,a.x,a.y,a.z||0)}t.length>i.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let n=0,r=i.length;n<r;n++){let a=i[n];be.setFromBufferAttribute(a),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,be.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,be.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(be.min),this.boundingBox.expandByPoint(be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(be.setFromBufferAttribute(t),i)for(let a=0,o=i.length;a<o;a++){let c=i[a];Yt.setFromBufferAttribute(c),this.morphTargetsRelative?(de.addVectors(be.min,Yt.min),be.expandByPoint(de),de.addVectors(be.max,Yt.max),be.expandByPoint(de)):(be.expandByPoint(Yt.min),be.expandByPoint(Yt.max))}be.getCenter(n);let r=0;for(let a=0,o=t.count;a<o;a++)de.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(de));if(i)for(let a=0,o=i.length;a<o;a++){let c=i[a],l=this.morphTargetsRelative;for(let s=0,u=c.count;s<u;s++)de.fromBufferAttribute(c,s),l&&(Nt.fromBufferAttribute(t,s),de.add(Nt)),r=Math.max(r,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=i.position,r=i.normal,a=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],s=new Uint8Array(n.count);for(let A=0;A<n.count;A++)c[A]=new N,l[A]=new N;let u=new N,h=new N,d=new N,m=new he,p=new he,g=new he,y=new N,M=new N;function b(A,S,I){s[A]=s[S]=s[I]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,I),m.fromBufferAttribute(a,A),p.fromBufferAttribute(a,S),g.fromBufferAttribute(a,I),h.sub(u),d.sub(u),p.sub(m),g.sub(m);let k=1/(p.x*g.y-g.x*p.y);isFinite(k)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(k),M.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(k),c[A].add(y),c[S].add(y),c[I].add(y),l[A].add(M),l[S].add(M),l[I].add(M))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,S=v.length;A<S;++A){let I=v[A],k=I.start,H=I.count;for(let D=k,P=k+H;D<P;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new N,C=new N,f=new N,x=new N;function w(A){f.fromBufferAttribute(r,A),x.copy(f);let S=c[A];_.copy(S),_.sub(f.multiplyScalar(f.dot(S))).normalize(),C.crossVectors(x,S);let I=C.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,S=n.count;A<S;++A)s[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new we(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new N,a=new N,o=new N,c=new N,l=new N,s=new N,u=new N,h=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),g=t.getX(d+1),y=t.getX(d+2);r.fromBufferAttribute(i,p),a.fromBufferAttribute(i,g),o.fromBufferAttribute(i,y),u.subVectors(o,a),h.subVectors(r,a),u.cross(h),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),s.fromBufferAttribute(n,y),c.add(u),l.add(u),s.add(u),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(y,s.x,s.y,s.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),u.subVectors(o,a),h.subVectors(r,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,n=t.count;i<n;i++)de.fromBufferAttribute(t,i),de.normalize(),t.setXYZ(i,de.x,de.y,de.z)}toNonIndexed(){function t(c,l){let s=c.array,u=c.itemSize,h=c.normalized,d=new s.constructor(l.length*u),m=0,p=0;for(let g=0,y=l.length;g<y;g++){c.isInterleavedBufferAttribute?m=l[g]*c.data.stride+c.offset:m=l[g]*u;for(let M=0;M<u;M++)d[p++]=s[m++]}return new we(d,u,h)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new vs,n=this.index.array,r=this.attributes;for(let c in r){let l=r[c],s=t(l,n);i.setAttribute(c,s)}let a=this.morphAttributes;for(let c in a){let l=[],s=a[c];for(let u=0,h=s.length;u<h;u++){let d=s[u],m=t(d,n);l.push(m)}i.morphAttributes[c]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let s=o[c];i.addGroup(s.start,s.count,s.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let s in l)l[s]!==void 0&&(t[s]=l[s]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let n=this.attributes;for(let l in n){let s=n[l];t.data.attributes[l]=s.toJSON(t.data)}let r={},a=!1;for(let l in this.morphAttributes){let s=this.morphAttributes[l],u=[];for(let h=0,d=s.length;h<d;h++){let m=s[h];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let s in r){let u=r[s];this.setAttribute(s,u.clone(i))}let a=t.morphAttributes;for(let s in a){let u=[],h=a[s];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(i));this.morphAttributes[s]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let s=0,u=o.length;s<u;s++){let h=o[s];this.addGroup(h.start,h.count,h.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=new N,Ll=new N,Rl=new Q,Ol=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Cr.subVectors(i,t).cross(Ll.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Cr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rl.getNormalMatrix(e),n=this.coplanarPoint(Cr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ul=0,zl=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ul++}),this.uuid=gt(),this.name="",this.type="Material",this.blending=Uo,this.side=Ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=Ho,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ce(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ol().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ye=new N,Er=new N,pi=new N,gi=new N,Fl=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ye)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ye.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ye.copy(this.origin).addScaledVector(this.direction,t),Ye.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Er.copy(e).add(t).multiplyScalar(.5),pi.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(Er);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pi),o=gi.dot(this.direction),c=-gi.dot(pi),l=gi.lengthSq(),s=Math.abs(1-a*a),u,h,d,m;if(s>0)if(u=a*c-o,h=a*o-c,m=r*s,u>=0)if(h>=-m)if(h<=m){let p=1/s;u*=p,h*=p,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Er).addScaledVector(pi,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ye.subVectors(e.center,this.origin);let i=Ye.dot(this.direction),n=Ye.dot(Ye)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,s=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,n=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,n=(e.min.x-h.x)*l),s>=0?(r=(e.min.y-h.y)*s,a=(e.max.y-h.y)*s):(r=(e.max.y-h.y)*s,a=(e.min.y-h.y)*s),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ye)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,s=o.z,u=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,p=t.y-a.y,g=t.z-a.z,y=i.x-a.x,M=i.y-a.y,b=i.z-a.z,v=Math.abs(c),_=Math.abs(l),C=Math.abs(s),f,x,w,A,S,I,k,H,D,P,G,q;if(v>=_&&v>=C?(w=c,I=u,D=m,q=y,c>=0?(f=l,x=s,A=h,S=d,k=p,H=g,P=M,G=b):(f=s,x=l,A=d,S=h,k=g,H=p,P=b,G=M)):_>=C?(w=l,I=h,D=p,q=M,l>=0?(f=s,x=c,A=d,S=u,k=g,H=m,P=b,G=y):(f=c,x=s,A=u,S=d,k=m,H=g,P=y,G=b)):(w=s,I=d,D=g,q=b,s>=0?(f=c,x=l,A=u,S=h,k=m,H=p,P=y,G=M):(f=l,x=c,A=h,S=u,k=p,H=m,P=M,G=y)),w===0)return null;let X=f/w,B=x/w,R=1/w,L=A-X*I,O=S-B*I,z=k-X*D,W=H-B*D,U=P-X*q,Z=G-B*q,$=U*W-Z*z,E=L*Z-O*U,T=z*O-W*L;if(n){if($<0||E<0||T<0)return null}else if(($<0||E<0||T<0)&&($>0||E>0||T>0))return null;let F=$+E+T;if(F===0)return null;let V=R*($*I+E*D+T*q);return(F>0?V<0:V>0)?null:this.at(V/F,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends zl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pt,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Na=new He,ft=new Fl,vi=new gs,Da=new N,yi=new N,_i=new N,xi=new N,Tr=new N,Mi=new N,Pa=new N,bi=new N,Bl=class extends vt{constructor(e=new Ui,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Mi.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let s=o[c],u=r[c];s!==0&&(Tr.fromBufferAttribute(u,e),a?Mi.addScaledVector(Tr,s):Mi.addScaledVector(Tr.sub(t),s))}t.add(Mi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vi.copy(i.boundingSphere),vi.applyMatrix4(r),ft.copy(e.ray).recast(e.near),!(vi.containsPoint(ft.origin)===!1&&(ft.intersectSphere(vi,Da)===null||ft.origin.distanceToSquared(Da)>(e.far-e.near)**2))&&(Na.copy(r).invert(),ft.copy(e.ray).applyMatrix4(Na),!(i.boundingBox!==null&&ft.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ft)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,s=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,p=h.length;m<p;m++){let g=h[m],y=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,_=b;v<_;v+=3){let C=o.getX(v),f=o.getX(v+1),x=o.getX(v+2);n=Si(this,y,e,i,l,s,u,C,f,x),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),p=Math.min(o.count,d.start+d.count);for(let g=m,y=p;g<y;g+=3){let M=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);n=Si(this,a,e,i,l,s,u,M,b,v),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,p=h.length;m<p;m++){let g=h[m],y=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,_=b;v<_;v+=3){let C=v,f=v+1,x=v+2;n=Si(this,y,e,i,l,s,u,C,f,x),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),p=Math.min(c.count,d.start+d.count);for(let g=m,y=p;g<y;g+=3){let M=g,b=g+1,v=g+2;n=Si(this,a,e,i,l,s,u,M,b,v),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function Hl(e,t,i,n,r,a,o,c){let l;if(t.side===Oo?l=n.intersectTriangle(o,a,r,!0,c):l=n.intersectTriangle(r,a,o,t.side===Ya,c),l===null)return null;bi.copy(c),bi.applyMatrix4(e.matrixWorld);let s=i.ray.origin.distanceTo(bi);return s<i.near||s>i.far?null:{distance:s,point:bi.clone(),object:e}}function Si(e,t,i,n,r,a,o,c,l,s){e.getVertexPosition(c,yi),e.getVertexPosition(l,_i),e.getVertexPosition(s,xi);let u=Hl(e,t,i,n,yi,_i,xi,Pa);if(u){let h=new N;Dt.getBarycoord(Pa,yi,_i,xi,h),r&&(u.uv=Dt.getInterpolatedAttribute(r,c,l,s,h,new he)),a&&(u.uv1=Dt.getInterpolatedAttribute(a,c,l,s,h,new he)),o&&(u.normal=Dt.getInterpolatedAttribute(o,c,l,s,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:l,c:s,normal:new N,materialIndex:0};Dt.getNormal(yi,_i,xi,d.normal),u.face=d,u.barycoord=h}return u}var wi=class extends Oi{constructor(e=[],t,i,n,r,a,o,c,l,s,u,h){super(null,a,o,c,l,s,n,r,u,h),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},_s=class xs extends Ui{constructor(t=[],i=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:n,detail:r};let a=[],o=[];c(r),s(n),u(),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(a.slice(),3)),this.setAttribute("uv",new at(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let v=new N,_=new N,C=new N;for(let f=0;f<i.length;f+=3)m(i[f+0],v),m(i[f+1],_),m(i[f+2],C),l(v,_,C,b)}function l(b,v,_,C){let f=C+1,x=[];for(let w=0;w<=f;w++){x[w]=[];let A=b.clone().lerp(_,w/f),S=v.clone().lerp(_,w/f),I=f-w;for(let k=0;k<=I;k++)k===0&&w===f?x[w][k]=A:x[w][k]=A.clone().lerp(S,k/I)}for(let w=0;w<f;w++)for(let A=0;A<2*(f-w)-1;A++){let S=Math.floor(A/2);A%2===0?(d(x[w][S+1]),d(x[w+1][S]),d(x[w][S])):(d(x[w][S+1]),d(x[w+1][S+1]),d(x[w+1][S]))}}function s(b){let v=new N;for(let _=0;_<a.length;_+=3)v.x=a[_+0],v.y=a[_+1],v.z=a[_+2],v.normalize().multiplyScalar(b),a[_+0]=v.x,a[_+1]=v.y,a[_+2]=v.z}function u(){let b=new N;for(let v=0;v<a.length;v+=3){b.x=a[v+0],b.y=a[v+1],b.z=a[v+2];let _=y(b)/2/Math.PI+.5,C=M(b)/Math.PI+.5;o.push(_,1-C)}p(),h()}function h(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],C=o[b+4],f=Math.max(v,_,C),x=Math.min(v,_,C);f>.9&&x<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function d(b){a.push(b.x,b.y,b.z)}function m(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){let b=new N,v=new N,_=new N,C=new N,f=new he,x=new he,w=new he;for(let A=0,S=0;A<a.length;A+=9,S+=6){b.set(a[A+0],a[A+1],a[A+2]),v.set(a[A+3],a[A+4],a[A+5]),_.set(a[A+6],a[A+7],a[A+8]),f.set(o[S+0],o[S+1]),x.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),C.copy(b).add(v).add(_).divideScalar(3);let I=y(C);g(f,S+0,b,I),g(x,S+2,v,I),g(w,S+4,_,I)}}function g(b,v,_,C){C<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function y(b){return Math.atan2(b.z,-b.x)}function M(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.vertices,t.indices,t.radius,t.detail)}},Ai=new N,Ci=new N,Ir=new N,Ei=new Dt,Vl=class extends Ui{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),n=Math.cos(jr*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,c=[0,0,0],l=["a","b","c"],s=new Array(3),u=new Map,h=[];for(let d=0;d<o;d+=3){r?(c[0]=r.getX(d),c[1]=r.getX(d+1),c[2]=r.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:m,b:p,c:g}=Ei;if(m.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Ei.getNormal(Ir),s[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,s[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,s[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(s[0]===s[1]||s[1]===s[2]||s[2]===s[0]))for(let y=0;y<3;y++){let M=(y+1)%3,b=s[y],v=s[M],_=Ei[l[y]],C=Ei[l[M]],f=`${b}_${v}`,x=`${v}_${b}`,w=u.get(x);w?(Ir.dot(w.normal)<=n&&(h.push(_.x,_.y,_.z),h.push(C.x,C.y,C.z)),u.set(x,null)):u.has(f)||u.set(f,{index0:c[y],index1:c[M],normal:Ir.clone()})}}for(let d of u.values())if(d){let{index0:m,index1:p}=d;Ai.fromBufferAttribute(a,m),Ci.fromBufferAttribute(a,p),h.push(Ai.x,Ai.y,Ai.z),h.push(Ci.x,Ci.y,Ci.z)}this.setAttribute("position",new at(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},jl=class Ms extends _s{constructor(t=1,i=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Ms(t.radius,t.detail)}},Gl=class bs extends _s{constructor(t=1,i=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new bs(t.radius,t.detail)}};function Wl(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let r=e[i][n];if(ka(r))r.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=r.clone();else if(Array.isArray(r))if(ka(r[0])){let a=[];for(let o=0,c=r.length;o<c;o++)a[o]=r[o].clone();t[i][n]=a}else t[i][n]=r.slice();else t[i][n]=r}}return t}function xe(e){let t={};for(let i=0;i<e.length;i++){let n=Wl(e[i]);for(let r in n)t[r]=n[r]}return t}function ka(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nt(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Jt(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ql(e){function t(r,a){return e[r]-e[a]}let i=e.length,n=new Array(i);for(let r=0;r!==i;++r)n[r]=r;return n.sort(t),n}function La(e,t,i){let n=e.length,r=new e.constructor(n);for(let a=0,o=0;o!==n;++a){let c=i[a]*t;for(let l=0;l!==t;++l)r[o++]=e[c+l]}return r}function Xl(e,t,i,n){let r=1,a=e[0];for(;a!==void 0&&a[n]===void 0;)a=e[r++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(t.push(a.time),i.push(...o)),a=e[r++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(t.push(a.time),o.toArray(i,i.length)),a=e[r++];while(a!==void 0);else do o=a[n],o!==void 0&&(t.push(a.time),i.push(o)),a=e[r++];while(a!==void 0)}var ni=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{r:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends ni{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ca,endingEnd:ca}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ua:r=e,o=2*t-i;break;case ha:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ua:a=e,c=2*i-t;break;case ha:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,s=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*s,this._offsetNext=a*s}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(n-t),p=m*m,g=p*m,y=-h*g+2*h*p-h*m,M=(1+h)*g+(-1.5-2*h)*p+(-.5+h)*m+1,b=(-1-d)*g+(1.5+d)*p+.5*m,v=d*g-d*p;for(let _=0;_!==o;++_)r[_]=y*a[s+_]+M*a[l+_]+b*a[c+_]+v*a[u+_];return r}},Zl=class extends ni{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=(i-t)/(n-t),u=1-s;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*s;return r}},Jl=class extends ni{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends ni{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=this.inTangents,u=this.outTangents;if(!s||!u){let m=(i-t)/(n-t),p=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*p+a[c+g]*m;return r}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let p=a[l+m],g=a[c+m],y=d*h+m*2,M=u[y],b=u[y+1],v=e*h+m*2,_=s[v],C=s[v+1],f=Ql(i,t,M,_,n);r[m]=Ss(f,p,b,C,g)}return r}};function Ss(e,t,i,n,r){let a=1-e;return a*a*a*t+3*a*a*e*i+3*a*e*e*n+e*e*e*r}function Kl(e,t,i,n,r){let a=1-e;return 3*a*a*(i-t)+6*a*e*(n-i)+3*e*e*(r-n)}function Ql(e,t,i,n,r){let a=(e-t)/(r-t);for(let o=0;o<8;o++){let c=Ss(a,t,i,n,r)-e;if(Math.abs(c)<1e-10)break;let l=Kl(a,t,i,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-c/l))}return a}var ze=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nt(t,this.TimeBufferType),this.values=nt(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nt(e.times,Array),values:nt(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Jt(e.settings)&&(i.settings={inTangents:nt(e.settings.inTangents,Array),outTangents:nt(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ei:t=this.InterpolantFactoryMethodDiscrete;break;case Ni:t=this.InterpolantFactoryMethodLinear;break;case sr:t=this.InterpolantFactoryMethodSmooth;break;case la:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ei;case this.InterpolantFactoryMethodLinear:return Ni;case this.InterpolantFactoryMethodSmooth:return sr;case this.InterpolantFactoryMethodBezier:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Jt(this.settings)&&(Ra(this.settings.inTangents,e),Ra(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Jt(this.settings)&&(Oa(this.settings.inTangents,e),Oa(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){oe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){oe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&tl(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===sr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],s=e[o+1];if(l!==s&&(o!==1||l!==e[0]))if(n)c=!0;else{let u=o*i,h=u-i,d=u+i;for(let m=0;m!==i;++m){let p=t[u+m];if(p!==t[h+m]||p!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Jt(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ra(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function Oa(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}ze.prototype.ValueTypeName="";ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=Ni;var Ot=class extends ze{constructor(e,t,i){super(e,t,i)}};Ot.prototype.ValueTypeName="bool";Ot.prototype.ValueBufferType=Array;Ot.prototype.DefaultInterpolation=ei;Ot.prototype.InterpolantFactoryMethodLinear=void 0;Ot.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ze{constructor(e,t,i,n){super(e,t,i,n)}};ws.prototype.ValueTypeName="color";var Xr=class extends ze{constructor(e,t,i,n){super(e,t,i,n)}};Xr.prototype.ValueTypeName="number";var ec=class extends ni{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let s=l+o;l!==s;l+=4)st.slerpFlat(r,0,a,l-o,a,l,c);return r}},zi=class extends ze{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ut=class extends ze{constructor(e,t,i){super(e,t,i)}};Ut.prototype.ValueTypeName="string";Ut.prototype.ValueBufferType=Array;Ut.prototype.DefaultInterpolation=ei;Ut.prototype.InterpolantFactoryMethodLinear=void 0;Ut.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends ze{constructor(e,t,i,n){super(e,t,i,n)}};Pi.prototype.ValueTypeName="vector";var tc=class{constructor(e="",t=-1,i=[],n=$o){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=gt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(rc(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(ze.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let s=ql(c);c=La(c,1,s),l=La(l,1,s),!n&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Xr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],s=l.name.match(r);if(s&&s.length>1){let u=s[1],h=n[u];h||(n[u]=h=[]),h.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ic(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xr;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return ws;case"quaternion":return zi;case"bool":case"boolean":return Ot;case"string":return Ut}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function rc(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ic(e.type);if(e.times===void 0){let n=[],r=[];Xl(e.keys,n,r,"value"),e.times=n,e.values=r}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),Jt(e.settings)&&(i.settings={inTangents:nt(e.settings.inTangents,Float32Array),outTangents:nt(e.settings.outTangents,Float32Array)}),i}var nc=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(s){o++,r===!1&&n.onStart!==void 0&&n.onStart(s,a,o),r=!0},this.itemEnd=function(s){a++,n.onProgress!==void 0&&n.onProgress(s,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(s){n.onError!==void 0&&n.onError(s)},this.resolveURL=function(s){return s=s.normalize("NFC"),c?c(s):s},this.setURLModifier=function(s){return c=s,this},this.addHandler=function(s,u){return l.push(s,u),this},this.removeHandler=function(s){let u=l.indexOf(s);return u!==-1&&l.splice(u,2),this},this.getHandler=function(s){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(s))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ac=new nc,sc=class{constructor(e){this.manager=e!==void 0?e:ac,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr="\\[\\]\\.:\\/",oc=new RegExp("["+Yr+"]","g"),Zr="[^"+Yr+"]",lc="[^"+Yr.replace("\\.","")+"]",cc=/((?:WC+[\/:])*)/.source.replace("WC",Zr),uc=/(WCOD+)?/.source.replace("WCOD",lc),hc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zr),dc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zr),mc=new RegExp("^"+cc+uc+hc+dc+"$"),fc=["material","materials","bones","map"],pc=class{constructor(e,t,i){let n=i||ne.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ne=class kt{constructor(t,i,n){this.path=i,this.parsedPath=n||kt.parseTrackName(i),this.node=kt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,n){return t&&t.isAnimationObjectGroup?new kt.Composite(t,i,n):new kt(t,i,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oc,"")}static parseTrackName(t){let i=mc.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);fc.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(i);if(n!==void 0)return n}if(t.children){let n=function(a){for(let o=0;o<a.length;o++){let c=a[o];if(c.name===i||c.uuid===i)return c;let l=n(c.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[i++]=n[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,n=i.objectName,r=i.propertyName,a=i.propertyIndex;if(t||(t=kt.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let s=i.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===s){s=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(s!==void 0){if(t[s]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[s]}}let o=t[r];if(o===void 0){let s=i.nodeName;oe("PropertyBinding: Trying to update property for track: "+s+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=pc;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gf=new Float32Array(1),Wf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var gc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vc=`#ifdef USE_ALPHAHASH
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
#endif`,yc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_c=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bc=`#ifdef USE_AOMAP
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
#endif`,Sc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wc=`#ifdef USE_BATCHING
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
#endif`,Ac=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ec=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ic=`#ifdef USE_IRIDESCENCE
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
#endif`,Nc=`#ifdef USE_BUMPMAP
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
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Oc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fc=`#define PI 3.141592653589793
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
} // validated`,Bc=`vec3 transformedNormal = objectNormal;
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
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wc="gl_FragColor = linearToOutputTexel( gl_FragColor );",qc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iu=`#ifdef USE_GRADIENTMAP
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
}`,ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,su=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ou=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,lu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,du=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,mu=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,fu=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,gu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vu=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Au=`#if defined( USE_POINTS_UV )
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
#endif`,Cu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iu=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Du=`#ifdef USE_MORPHTARGETS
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
#endif`,Pu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zu=`#ifdef USE_NORMALMAP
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
#endif`,Fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ju=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eh=`float getShadowMask() {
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
}`,th=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ih=`#ifdef USE_SKINNING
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
#endif`,rh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nh=`#ifdef USE_SKINNING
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
#endif`,ah=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ch=`#ifdef USE_TRANSMISSION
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
#endif`,uh=`#ifdef USE_TRANSMISSION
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
#endif`,hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,fh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ph=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gh=`uniform sampler2D t2D;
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
}`,vh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yh=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mh=`#include <common>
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
}`,bh=`#if DEPTH_PACKING == 3200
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
}`,Sh=`#define DISTANCE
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
}`,wh=`#define DISTANCE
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
}`,Ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ch=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eh=`uniform float scale;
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
}`,Th=`uniform vec3 diffuse;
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
}`,Ih=`#include <common>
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
}`,Nh=`uniform vec3 diffuse;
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
}`,Dh=`#define LAMBERT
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
}`,Ph=`#define LAMBERT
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
}`,kh=`#define MATCAP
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
}`,Lh=`#define MATCAP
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
}`,Rh=`#define NORMAL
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
}`,Oh=`#define NORMAL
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
}`,Uh=`#define PHONG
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
}`,zh=`#define PHONG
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
}`,Fh=`#define STANDARD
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
}`,Bh=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,Hh=`#define TOON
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
}`,Vh=`#define TOON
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
}`,jh=`uniform float size;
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
}`,Gh=`uniform vec3 diffuse;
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
}`,Wh=`#include <common>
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
}`,qh=`uniform vec3 color;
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
}`,Xh=`uniform float rotation;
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
}`,Yh=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:gc,alphahash_pars_fragment:vc,alphamap_fragment:yc,alphamap_pars_fragment:_c,alphatest_fragment:xc,alphatest_pars_fragment:Mc,aomap_fragment:bc,aomap_pars_fragment:Sc,batching_pars_vertex:wc,batching_vertex:Ac,begin_vertex:Cc,beginnormal_vertex:Ec,bsdfs:Tc,iridescence_fragment:Ic,bumpmap_pars_fragment:Nc,clipping_planes_fragment:Dc,clipping_planes_pars_fragment:Pc,clipping_planes_pars_vertex:kc,clipping_planes_vertex:Lc,color_fragment:Rc,color_pars_fragment:Oc,color_pars_vertex:Uc,color_vertex:zc,common:Fc,defaultnormal_vertex:Bc,displacementmap_pars_vertex:Hc,displacementmap_vertex:Vc,emissivemap_fragment:jc,emissivemap_pars_fragment:Gc,colorspace_fragment:Wc,colorspace_pars_fragment:qc,envmap_fragment:Xc,envmap_common_pars_fragment:Yc,envmap_pars_fragment:Zc,envmap_pars_vertex:Jc,envmap_physical_pars_fragment:ou,envmap_vertex:$c,fog_vertex:Kc,fog_pars_vertex:Qc,fog_fragment:eu,fog_pars_fragment:tu,gradientmap_pars_fragment:iu,lightmap_pars_fragment:ru,lights_lambert_fragment:nu,lights_lambert_pars_fragment:au,lights_pars_begin:su,lights_toon_fragment:lu,lights_toon_pars_fragment:cu,lights_phong_fragment:uu,lights_phong_pars_fragment:hu,lights_physical_fragment:du,lights_physical_pars_fragment:mu,lights_fragment_begin:fu,lights_fragment_maps:pu,lights_fragment_end:gu,lightprobes_pars_fragment:vu,logdepthbuf_fragment:yu,logdepthbuf_pars_fragment:_u,logdepthbuf_pars_vertex:xu,logdepthbuf_vertex:Mu,map_fragment:bu,map_pars_fragment:Su,map_particle_fragment:wu,map_particle_pars_fragment:Au,metalnessmap_fragment:Cu,metalnessmap_pars_fragment:Eu,morphinstance_vertex:Tu,morphcolor_vertex:Iu,morphnormal_vertex:Nu,morphtarget_pars_vertex:Du,morphtarget_vertex:Pu,normal_fragment_begin:ku,normal_fragment_maps:Lu,normal_pars_fragment:Ru,normal_pars_vertex:Ou,normal_vertex:Uu,normalmap_pars_fragment:zu,clearcoat_normal_fragment_begin:Fu,clearcoat_normal_fragment_maps:Bu,clearcoat_pars_fragment:Hu,iridescence_pars_fragment:Vu,opaque_fragment:ju,packing:Gu,premultiplied_alpha_fragment:Wu,project_vertex:qu,dithering_fragment:Xu,dithering_pars_fragment:Yu,roughnessmap_fragment:Zu,roughnessmap_pars_fragment:Ju,shadowmap_pars_fragment:$u,shadowmap_pars_vertex:Ku,shadowmap_vertex:Qu,shadowmask_pars_fragment:eh,skinbase_vertex:th,skinning_pars_vertex:ih,skinning_vertex:rh,skinnormal_vertex:nh,specularmap_fragment:ah,specularmap_pars_fragment:sh,tonemapping_fragment:oh,tonemapping_pars_fragment:lh,transmission_fragment:ch,transmission_pars_fragment:uh,uv_pars_fragment:hh,uv_pars_vertex:dh,uv_vertex:mh,worldpos_vertex:fh,background_vert:ph,background_frag:gh,backgroundCube_vert:vh,backgroundCube_frag:yh,cube_vert:_h,cube_frag:xh,depth_vert:Mh,depth_frag:bh,distance_vert:Sh,distance_frag:wh,equirect_vert:Ah,equirect_frag:Ch,linedashed_vert:Eh,linedashed_frag:Th,meshbasic_vert:Ih,meshbasic_frag:Nh,meshlambert_vert:Dh,meshlambert_frag:Ph,meshmatcap_vert:kh,meshmatcap_frag:Lh,meshnormal_vert:Rh,meshnormal_frag:Oh,meshphong_vert:Uh,meshphong_frag:zh,meshphysical_vert:Fh,meshphysical_frag:Bh,meshtoon_vert:Hh,meshtoon_frag:Vh,points_vert:jh,points_frag:Gh,shadow_vert:Wh,shadow_frag:qh,sprite_vert:Xh,sprite_frag:Yh},j={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q}},envmap:{envMap:{value:null},envMapRotation:{value:new Q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0},uvTransform:{value:new Q}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}}},Ua={basic:{uniforms:xe([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:xe([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:xe([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:xe([j.common,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.roughnessmap,j.metalnessmap,j.fog,j.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:xe([j.common,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.gradientmap,j.fog,j.lights,{emissive:{value:new ue(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:xe([j.common,j.bumpmap,j.normalmap,j.displacementmap,j.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:xe([j.points,j.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:xe([j.common,j.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:xe([j.common,j.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:xe([j.common,j.bumpmap,j.normalmap,j.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:xe([j.sprite,j.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:xe([j.common,j.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:xe([j.lights,j.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Ua.physical={uniforms:xe([Ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Zh=new Q;Zh.set(-1,0,0,0,1,0,0,0,1);var qf={[$a]:"LINEAR_TONE_MAPPING",[Ka]:"REINHARD_TONE_MAPPING",[Qa]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[is]:"AGX_TONE_MAPPING",[rs]:"NEUTRAL_TONE_MAPPING",[ts]:"CUSTOM_TONE_MAPPING"},Xf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4),Jf={[$a]:"Linear",[Ka]:"Reinhard",[Qa]:"Cineon",[es]:"ACESFilmic",[is]:"AgX",[rs]:"Neutral",[ts]:"Custom"},$f={[Lo]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"},Kf={[Go]:"ENVMAP_MODE_REFRACTION"},Qf={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[Vo]:"ENVMAP_BLENDING_MIX",[jo]:"ENVMAP_BLENDING_ADD"},Jh=new Q;Jh.set(-1,0,0,0,1,0,0,0,1);var ep=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ue=2*Math.PI,za=Math.PI/180,Be=(...e)=>new N(...e);function $h(e,t){let i=[],n=[],r=(u,h)=>{i.push(...u),n.push(h,h,h)},a=(u,h,d,m,p=1,g=p)=>{r(u,p),r(h,p),r(d,g),r(u,p),r(d,g),r(m,g)},o=(u,h,d=0)=>[u*Math.cos(h),d,u*Math.sin(h)];function c(u,h,d=0,m=Ue,p=0){let g=Math.ceil(120*m/Ue);for(let y=0;y<g;y++){let M=d+m*y/g,b=d+m*(y+1)/g;a(o(u,M,p),o(u+h,M,p),o(u+h,b,p),o(u,b,p))}}function l(u,h,d){let m=Be(...h).sub(Be(...u)).normalize(),p=Math.abs(m.y)<.95?Be(0,1,0):Be(1,0,0),g=m.clone().cross(p).normalize().multiplyScalar(d),y=m.clone().cross(g);for(let M of[g,y])a(Be(...u).add(M).toArray(),Be(...u).sub(M).toArray(),Be(...h).sub(M).toArray(),Be(...h).add(M).toArray())}if(e==="petal"){let u=(h,d)=>[.14+1.85*h,.62*h*h+.25*Math.sin(h*Math.PI),d*.34*Math.sin(h*Math.PI)];for(let h=0;h<24;h++){let d=h/24,m=(h+1)/24;a(u(d,1),u(d,-1),u(m,-1),u(m,1),.18+.7*d,.18+.7*m)}}else if(["sword","card","star","cross"].includes(e)){let u=(h,d,m,p,g)=>l([h,d,0],[m,p,0],g);if(e==="sword"){u(0,-.7,0,.7,.042),u(-.25,-.41,.25,-.41,.035);for(let h of[-1,1])u(h*.09,-.36,h*.09,.56,.015),u(h*.09,.56,0,.78,.015)}else if(e==="cross")u(0,-.35,0,.35,.063),u(-.25,.06,.25,.06,.063);else{if(e==="card")for(let d of[-1,1])u(-.32,.49*d,.32,.49*d,.021),u(.32*d,-.49,.32*d,.49,.021);let h=d=>{let m=d*Math.PI/5,p=(d%2?.32:1)*(e==="card"?.21:.59);return[Math.sin(m)*p,Math.cos(m)*p,0]};for(let d=0;d<10;d++)l(h(d),h(d+1),.021)}}else if(e==="seal"){for(let[u,h]of[[1.05,.018],[1.12,.012],[1.52,.036],[1.9,.018],[2,.042]])c(u,h);for(let u=0;u<72;u++){let h=Ue*u/72;if(c(u%3?1.79:1.63,u%3?.08:.23,h,.016),u%6===0){let d=h+Math.PI/12;for(let m of[-1,1])l(o(1.57,d),o(1.73,d+m*.07),.014),l(o(1.73,d+m*.07),o(1.88,d),.014);l(o(1.46,h),o(1.46,h+Math.PI*2/3),.011),c(.84,.035,h,.27)}}}else if(e==="nova"){c(1.94,.06),c(1.8,.012);for(let u=0;u<12;u++)c(2.08,.022,u*Ue/12,.25)}else if(e==="aegis"){let u=new Vl(new jl(1.7,1),1).getAttribute("position");for(let h=0;h<u.count;h+=2)l(Be().fromBufferAttribute(u,h).toArray(),Be().fromBufferAttribute(u,h+1).toArray(),.007)}else if(e==="lightning"){let u=[0,0,0];for(let h=1;h<=15;h++){let d=[h===15?0:(t()-.5)*.35,h*3.2/15,h===15?0:(t()-.5)*.35];l(u,d,.024),h%4===2&&l(d,[d[0]+.26,d[1]+.4,d[2]+.31],.009),u=d}}else if(e==="helix"||e==="slash"){let u=function(d){let m=d*(h?4.9:7.2),p=h?Math.sin(d*Math.PI)*.14:3.2*d,g=h?1.95:1.45-.84*d+.24*Math.sin(5*d),y=.002+(h?.33:.17)*Math.sin(d*Math.PI)**.8;return[o(g,m,p),o(g-y,m,p+(h?.04:y))]},h=e==="slash";for(let d=0;d<96;d++){let[m,p]=u(d/96),[g,y]=u((d+1)/96);a(m,p,y,g,.1+.9*d/96,.1+.9*(d+1)/96)}}else if(e==="beam")for(let u=0;u<8;u++){let h=Ue*u/8,d=h+Ue/8;a(o(.044,h),o(.044,d),o(.018,d,3.8),o(.018,h,3.8),1,.55)}let s=new Ui;return s.setAttribute("position",new at(i,3)),s.setAttribute("color",new at(n,3)),s}function Kh(){let e=new Gl(1,0),t=e.attributes.position,i=[];for(let n=0;n<t.count;n++){let r=t.getY(n)>0?1:.12+.55*Math.abs(t.getX(n));i.push(r,r,r)}return e.deleteAttribute("uv"),e.setAttribute("color",new at(i,3)),e}function Jr(e){let t=Ri(e),i=new Tl;i.name="SkillEffect";let n=[],r=new Map;for(let[c,l]of e.layers.entries()){if(!l.enabled)continue;let s=e.seed+c*10007>>>0,u=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,h=l.type,d=new st().setFromEuler(new pt(l.tilt*za,l.yaw*za,0,"YXZ")),m=new ys({color:l.color,vertexColors:!0,side:Za,transparent:!0,opacity:1,depthWrite:!1,blending:zo,toneMapped:!1});for(let p=0;p<l.count;p++){let g=function(x){let w=Math.max(0,Math.min(1,(x-l.start)/(l.end-l.start))),A=Math.min(1,w*8,(1-w)*6),S=Math.sin(Math.PI*w),I=l.spin*Ue*w,k=v+I,H=1.4,D=0,P=0,G=0,q=0,X=-k,B=0,R=1,L=1,O=1,z=(T,F=k)=>{D=T*Math.cos(F),G=T*Math.sin(F)};if(h==="petal"?(B=.5*Math.sin(Ue*w+v*.5),P=.34+.28*S):["sword","card","star","cross"].includes(h)&&(z(1.3*S),P=.93+.5*Math.sin(v+3*w),X=-k+Math.PI/2,B=h==="sword"?-.65*S:h==="star"?I:0),h==="seal"&&(R=L=O=(1-.4*(1-S))*(1-.18*b),P=.01+p*.025),h==="nova"){let T=(w+b)%1;R=L=O=(.06+Math.pow(T,.6))*Math.min(1,T*20,(1-T)*10),P=.07+.24*T}else if(h==="helix")q=.085,L=.48+.6*S,R=O=.82+.17*S;else if(h==="slash")P=1.32+.45*Math.sin(k),B=.42*Math.cos(v),q=.4*Math.sin(v),R=O=.8+.2*S,X=-k-2.7*w;else if(h==="shards")z((1.05+.28*_)*(.6+.4*S),v+I*.22),P=.35+.4*S+f*.35,B=-.22-.32*C,X=-v-I*.22,R=O=.074+.09*f,L=(.28+.72*_)*(.15+.9*S);else if(h==="orbit")z(1.64,k),P=1.4+.38*Math.sin(3*k),R=L=.06+.05*_,O=.19+.13*f,q=.4*Math.cos(3*k);else if(h==="beam")z(p?.18:0),R=O=p?.52:2+.5*Math.sin(13*w),L=.3+.7*S;else if(h==="lightning")z(.78+_*.8,v+I*.04),B=-.15,L=.7+.34*C,R=O=.65+.35*Math.sin(52*w+v);else if(h==="core")P=.26+b*.5,q=I,B=I*.4,R=L=O=.19+.2*S+.055*Math.sin(Ue*w*3);else if(h==="aegis")P=1.35,q=I*.4,R=L=O=.76+.23*S;else if(h==="comet"){let T=(w+b)%1;z(.5+1.1*_,v),P=3.7*(1-T),B=.32,R=O=.16*Math.sin(T*Math.PI),L=.76*Math.sin(T*Math.PI)}else if(h==="embers"){let T=(w+f)%1;z((.24+_*1.7)*(.4+T*.76),v+I*.26),P=3.35*T*(.45+.55*C),R=O=.025*Math.sin(Math.PI*T),L=R*(1+C*4),B=-.33}let W=l.path,U=l.travel??1,Z=x,$=Math.sin(Math.PI*Z),E=Ue*Z;if(W==="sweep"&&(D+=U*(6*Z-3)),W==="fall"&&(P+=4*U*(1-Z)),W==="rise"&&(P+=4*U*Z),W==="orbit"&&(D+=2*U*Math.cos(E),G+=2*U*Math.sin(E)),W==="dash"&&(D+=U*(6*Math.min(1,Z*Z*2)-3)),W==="spiral"&&(D+=2*U*(1-Z)*Math.cos(E*2),G+=2*U*(1-Z)*Math.sin(E*2),P+=U*3*Z),W==="pulse"){let T=1+.2*U*Math.sin(3*E);R*=T,L*=T,O*=T}W==="spin"&&(X+=E*U),W==="arc"&&(D+=U*(6*Z-3),P+=3*$*U),W==="forward"&&(G+=U*(3-6*Z)),W==="fan"&&(D+=U*6*(b-.5)*Z,G-=U*4*Z),W==="radial"&&(D+=3*U*Z*Math.cos(v),G+=3*U*Z*Math.sin(v)),W==="meteor"&&(D+=4*U*(Z-1),P+=5*U*(1-Z*Z)),W==="rain"&&(D+=U*(C-.5)*5,P+=U*5*(1-Z),G+=U*(f-.5)*5),W==="beam"&&(q+=Math.PI/2,L*=1+2*$*U),W==="chain"&&(D+=U*(6*Z-3),G+=U*Math.sin(3*E)),W==="implosion"&&(D+=4*U*(1-Z)*Math.cos(v),G+=4*U*(1-Z)*Math.sin(v)),W==="wave"&&(P+=U*Math.sin(E*2+v),D+=U*(4*Z-2)),W==="spikes"&&(L*=1+3*U*Math.max(0,Math.sin(2*E+v)),D+=4*U*(b-.5)),W==="return"&&(G-=4*U*$),W==="swap"&&(D+=2*U*Math.tanh((Z-.5)*18),P+=U*$),W==="swing"&&(D+=3*U*(2*Z-1),G+=3*U*$),M.position.set(D*l.size,P*l.size,G*l.size).applyQuaternion(d),M.position.y+=l.height,M.quaternion.setFromEuler(new pt(q,X,B,"YXZ")).premultiply(d),M.scale.set(R,L,O).multiplyScalar(l.size*Math.max(1e-6,A))},y=h==="lightning"?h+"_"+c+"_"+p:h;r.has(y)||r.set(y,["core","shards","comet","orbit","embers"].includes(h)?Kh():$h(h,u));let M=new Bl(r.get(y),m);M.name="L"+c+"_"+h+"_"+p,i.add(M);let b=p/l.count,v=Ue*b,_=u(),C=u(),f=u();n.push({mesh:M,animate:g})}}let a=c=>{for(let l of n)l.animate(c);i.updateMatrixWorld(!0)},o=()=>{for(let c of r.values())c.dispose();for(let c of new Set(n.map(l=>l.mesh.material)))c.dispose()};return a(.45),{root:i,nodes:n,pose:a,dispose:o,stats:t}}function Qh(e,t){if(!Number.isFinite(t)||t<0||t>e.duration)throw Error("Time in seconds must be within clip");let i=Jr(e);i.pose(t/e.duration);let n=i.nodes.map(({mesh:r})=>({name:r.name,xyz:r.position.toArray(),rotation:r.quaternion.toArray(),scale:r.scale.toArray()}));return i.dispose(),n}var Fa={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Kt=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new ud(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new Sd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,n){let r=new cd,a=[];for(let o=0,c=this.pluginCallbacks.length;o<c;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,n).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,n,r,t)})}},ee={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Nr="KHR_mesh_quantization",Se={};Se[Wo]=ee.NEAREST;Se[qo]=ee.NEAREST_MIPMAP_NEAREST;Se[Xo]=ee.NEAREST_MIPMAP_LINEAR;Se[as]=ee.LINEAR;Se[Yo]=ee.LINEAR_MIPMAP_NEAREST;Se[ss]=ee.LINEAR_MIPMAP_LINEAR;Se[Zt]=ee.CLAMP_TO_EDGE;Se[Rr]=ee.REPEAT;Se[Or]=ee.MIRRORED_REPEAT;var Ba={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},ed=new ue,Ha=12,td=1179937895,id=2,Va=8,rd=1313821514,nd=5130562;function Ze(e,t){return e.length===t.length&&e.every(function(i,n){return i===t[n]})}function ad(e){return new TextEncoder().encode(e).buffer}function sd(e){return Ze(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function od(e,t,i){let n={min:new Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=t;r<t+i;r++)for(let a=0;a<e.itemSize;a++){let o;e.itemSize>4?o=e.array[r*e.itemSize+a]:(a===0?o=e.getX(r):a===1?o=e.getY(r):a===2?o=e.getZ(r):a===3&&(o=e.getW(r)),e.normalized===!0&&(o=Ur.normalize(o,e.array))),n.min[a]=Math.min(n.min[a],o),n.max[a]=Math.max(n.max[a],o)}return n}function As(e){return Math.ceil(e/4)*4}function Dr(e,t=0){let i=As(e.byteLength);if(i!==e.byteLength){let n=new Uint8Array(i);if(n.set(new Uint8Array(e)),t!==0)for(let r=e.byteLength;r<i;r++)n[r]=t;return n.buffer}return e}function Pr(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function ld(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let i;return t==="image/jpeg"?i=.92:t==="image/webp"&&(i=.8),e.convertToBlob({type:t,quality:i})}else return new Promise(i=>e.toBlob(i,t))}var cd=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let n=this,r=n.buffers,a=n.json;i=n.options;let o=n.extensionsUsed,c=n.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),s=Object.keys(o),u=Object.keys(c);if(s.length>0&&(a.extensionsUsed=s),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=l.size),i.copyright&&(a.asset.copyright=i.copyright),i.binary===!0){let h=new FileReader;h.readAsArrayBuffer(l),h.onloadend=function(){let d=Dr(h.result),m=new DataView(new ArrayBuffer(Va));m.setUint32(0,d.byteLength,!0),m.setUint32(4,nd,!0);let p=Dr(ad(JSON.stringify(a)),32),g=new DataView(new ArrayBuffer(Va));g.setUint32(0,p.byteLength,!0),g.setUint32(4,rd,!0);let y=new ArrayBuffer(Ha),M=new DataView(y);M.setUint32(0,td,!0),M.setUint32(4,id,!0);let b=Ha+g.byteLength+p.byteLength+m.byteLength+d.byteLength;M.setUint32(8,b,!0);let v=new Blob([y,g,p,m,d],{type:"application/octet-stream"}),_=new FileReader;_.readAsArrayBuffer(v),_.onloadend=function(){t(_.result)}}}else if(a.buffers&&a.buffers.length>0){let h=new FileReader;h.readAsDataURL(l),h.onloadend=function(){let d=h.result;a.buffers[0].uri=d,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,n=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],n[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new N;for(let i=0,n=e.count;i<n;i++)if(Math.abs(t.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),n=new N;for(let r=0,a=i.count;r<a;r++)n.fromBufferAttribute(i,r),n.x===0&&n.y===0&&n.z===0?n.setX(1):n.normalize(),i.setXYZ(r,n.x,n.y,n.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,n={};(t.offset.x!==0||t.offset.y!==0)&&(n.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(n.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(n.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=n,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(h){return h.colorSpace===Te?function(d){return d<.04045?d*.0773993808:Math.pow(d*.9478672986+.0521327014,2.4)}:function(d){return d}}e instanceof wi&&(e=await this.decompressTextureAsync(e)),t instanceof wi&&(t=await this.decompressTextureAsync(t));let n=e?e.image:null,r=t?t.image:null,a=Math.max(n?n.width:0,r?r.width:0),o=Math.max(n?n.height:0,r?r.height:0),c=Pr();c.width=a,c.height=o;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,a,o);let s=l.getImageData(0,0,a,o);if(n){l.drawImage(n,0,0,a,o);let h=i(e),d=l.getImageData(0,0,a,o).data;for(let m=2;m<d.length;m+=4)s.data[m]=h(d[m]/256)*256}if(r){l.drawImage(r,0,0,a,o);let h=i(t),d=l.getImageData(0,0,a,o).data;for(let m=1;m<d.length;m+=4)s.data[m]=h(d[m]/256)*256}l.putImageData(s,0,0);let u=(e||t).clone();return u.source=new zr(c),u.colorSpace=Vr,u.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),u}async buildNormalMapTextureAsync(e,t,i){e instanceof wi&&(e=await this.decompressTextureAsync(e));let n=e.image,r=Pr();r.width=n.width,r.height=n.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),c=o.data;for(let s=0;s<c.length;s+=4)t&&(c[s+0]=255-c[s+0]),i&&(c[s+1]=255-c[s+1]);a.putImageData(o,0,0);let l=e.clone();return l.source=new zr(r),l}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,n,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case ee.BYTE:case ee.UNSIGNED_BYTE:o=1;break;case ee.SHORT:case ee.UNSIGNED_SHORT:o=2;break;default:o=4}let c=e.itemSize*o;r===ee.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=As(n*c),s=new DataView(new ArrayBuffer(l)),u=0;for(let d=i;d<i+n;d++){for(let m=0;m<e.itemSize;m++){let p;e.itemSize>4?p=e.array[d*e.itemSize+m]:(m===0?p=e.getX(d):m===1?p=e.getY(d):m===2?p=e.getZ(d):m===3&&(p=e.getW(d)),e.normalized===!0&&(p=Ur.normalize(p,e.array))),t===ee.FLOAT?s.setFloat32(u,p,!0):t===ee.INT?s.setInt32(u,p,!0):t===ee.UNSIGNED_INT?s.setUint32(u,p,!0):t===ee.SHORT?s.setInt16(u,p,!0):t===ee.UNSIGNED_SHORT?s.setUint16(u,p,!0):t===ee.BYTE?s.setInt8(u,p):t===ee.UNSIGNED_BYTE&&s.setUint8(u,p),u+=o}u%c!==0&&(u+=c-u%c)}let h={buffer:this.processBuffer(s.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(h.target=r),r===ee.ARRAY_BUFFER&&(h.byteStride=c),this.byteOffset+=l,a.bufferViews.push(h),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(n){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=Dr(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,n(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,n){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=ee.FLOAT;else if(e.array.constructor===Int32Array)o=ee.INT;else if(e.array.constructor===Uint32Array)o=ee.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=ee.SHORT;else if(e.array.constructor===Uint16Array)o=ee.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=ee.BYTE;else if(e.array.constructor===Uint8Array)o=ee.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(n===void 0||n===1/0)&&(n=e.count),n===0)return null;let c=od(e,i,n),l;t!==void 0&&(l=e===t.index?ee.ELEMENT_ARRAY_BUFFER:ee.ARRAY_BUFFER);let s=this.processBufferView(e,o,i,n,l),u={bufferView:s.id,byteOffset:s.byteOffset,componentType:o,count:n,max:c.max,min:c.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,i,n="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,c=r.options,l=r.pending;a.images.has(e)||a.images.set(e,{});let s=a.images.get(e),u=n+":flipY/"+i.toString();if(s[u]!==void 0)return s[u];o.images||(o.images=[]);let h={mimeType:n},d=Pr();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==os&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let g=new Uint8ClampedArray(e.height*e.width*4);for(let y=0;y<g.length;y+=4)g[y+0]=e.data[y+0],g[y+1]=e.data[y+1],g[y+2]=e.data[y+2],g[y+3]=e.data[y+3];m.putImageData(new ImageData(g,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(ld(d,n).then(g=>r.processBufferViewImage(g)).then(g=>{h.bufferView=g})):h.uri=ds.getDataURL(d,n);let p=o.images.push(h)-1;return s[u]=p,p}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:Se[e.magFilter],minFilter:Se[e.minFilter],wrapS:Se[e.wrapS],wrapT:Se[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let t=this.options,i=this.cache,n=this.json;if(i.textures.has(e))return i.textures.get(e);n.textures||(n.textures=[]),e instanceof wi&&(e=await this.decompressTextureAsync(e,t.maxTextureSize));let r=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,r),o={sampler:this.processSampler(e)};r==="image/webp"?(o.extensions=o.extensions||{},o.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):o.source=a,e.name&&(o.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,o)});let c=n.textures.push(o)-1;return i.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,n=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(a))return i.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let c=e.color.toArray().concat([e.opacity]);if(Ze(c,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=c),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let s=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(s),texCoord:s.channel};this.applyTextureTransform(u,s),o.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let s={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(s,e.map),o.pbrMetallicRoughness.baseColorTexture=s}if(e.emissive){let s=e.emissive;if(Math.max(s.r,s.g,s.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let u={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(u,e.emissiveMap),o.emissiveTexture=u}}if(e.normalMap){let s=e.normalScale,u=s.x<0,h=r?s.y<0:s.y>0,d=e.normalMap;if(u||h){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let p=i.normalMaps.get(e.normalMap),g=`${u}:${h}`;p[g]===void 0&&(p[g]=await this.buildNormalMapTextureAsync(e.normalMap,u,h)),d=p[g]}let m={index:await this.processTextureAsync(d),texCoord:e.normalMap.channel};Math.abs(s.x)!==1&&(m.scale=Math.abs(s.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let s={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(s.strength=e.aoMapIntensity),this.applyTextureTransform(s,e.aoMap),o.occlusionTexture=s}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===Za&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(s){s.writeMaterialAsync&&await s.writeMaterialAsync(e,o)});let l=n.materials.push(o)-1;return i.materials.set(a,l),l}async processMeshAsync(e){let t=this.cache,i=this.json,n=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,_=e.material.length;v<_;v++)n.push(e.material[v].uuid);else n.push(e.material.uuid);let r=n.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=ee.LINES:e.isLineLoop?o=ee.LINE_LOOP:e.isLine?o=ee.LINE_STRIP:e.isPoints?o=ee.POINTS:o=e.material.wireframe?ee.LINES:ee.TRIANGLES;let c={},l={},s=[],u=[],h={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=a.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let v in a.attributes){if(v.slice(0,5)==="morph")continue;let _=a.attributes[v];if(v=h[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),t.attributes.has(this.getUID(_))){l[v]=t.attributes.get(this.getUID(_));continue}m=null;let C=_.array;v==="JOINTS_0"&&!(C instanceof Uint16Array)&&!(C instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=Kt.Utils.toTypedBufferAttribute(_,Uint16Array)):(C instanceof Uint32Array||C instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),m=Kt.Utils.toTypedBufferAttribute(_,Float32Array));let f=this.processAccessor(m||_,a);f!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,_),l[v]=f,t.attributes.set(this.getUID(_),f))}if(d!==void 0&&a.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],_=[],C={};if(e.morphTargetDictionary!==void 0)for(let f in e.morphTargetDictionary)C[e.morphTargetDictionary[f]]=f;for(let f=0;f<e.morphTargetInfluences.length;++f){let x={},w=!1;for(let A in a.morphAttributes){if(A!=="position"&&A!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let S=a.morphAttributes[A][f],I=A.toUpperCase(),k=a.attributes[A];if(t.attributes.has(this.getUID(S,!0))){x[I]=t.attributes.get(this.getUID(S,!0));continue}let H=S.clone();if(!a.morphTargetsRelative)for(let D=0,P=S.count;D<P;D++)for(let G=0;G<S.itemSize;G++)G===0&&H.setX(D,S.getX(D)-k.getX(D)),G===1&&H.setY(D,S.getY(D)-k.getY(D)),G===2&&H.setZ(D,S.getZ(D)-k.getZ(D)),G===3&&H.setW(D,S.getW(D)-k.getW(D));x[I]=this.processAccessor(H,a),t.attributes.set(this.getUID(k,!0),x[I])}u.push(x),v.push(e.morphTargetInfluences[f]),e.morphTargetDictionary!==void 0&&_.push(C[f])}c.weights=v,_.length>0&&(c.extras={},c.extras.targetNames=_)}let p=Array.isArray(e.material);if(p&&a.groups.length===0)return null;let g=!1;if(p&&a.index===null){let v=[];for(let _=0,C=a.attributes.position.count;_<C;_++)v[_]=_;a.setIndex(v),g=!0}let y=p?e.material:[e.material],M=p?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,_=M.length;v<_;v++){let C={mode:o,attributes:l};if(this.serializeUserData(a,C),u.length>0&&(C.targets=u),a.index!==null){let x=this.getUID(a.index);(M[v].start!==void 0||M[v].count!==void 0)&&(x+=":"+M[v].start+":"+M[v].count),t.attributes.has(x)?C.indices=t.attributes.get(x):(C.indices=this.processAccessor(a.index,a,M[v].start,M[v].count),t.attributes.set(x,C.indices)),C.indices===null&&delete C.indices}let f=await this.processMaterialAsync(y[M[v].materialIndex],a);f!==null&&(C.material=f),s.push(C)}g===!0&&a.setIndex(null),c.primitives=s,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,c)});let b=i.meshes.push(c)-1;return t.meshes.set(r,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[Nr])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let n=e.split("_",1)[0];Fa[n]&&Fa[n].includes(i)&&(this.extensionsUsed[Nr]=!0,this.extensionsRequired[Nr]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,n={type:i?"orthographic":"perspective"};return i?n.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:n.perspective={aspectRatio:e.aspect,yfov:Ur.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(n.name=e.type),t.cameras.push(n)-1}processAnimation(e,t){let i=this.json,n=this.nodeMap;i.animations||(i.animations=[]),e=Kt.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let l=0;l<r.length;++l){let s=r[l],u=ne.parseTrackName(s.name),h=ne.findNode(t,u.nodeName),d=Ba[u.propertyName];if(u.objectName==="bones"&&(h.isSkinnedMesh===!0?h=h.skeleton.getBoneByName(u.objectIndex):h=void 0),!h||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',s.name);continue}let m=1,p=s.values.length/s.times.length;d===Ba.morphTargetInfluences&&(p/=h.morphTargetInfluences.length);let g;s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",p/=3):s.getInterpolation()===ei?g="STEP":g="LINEAR",o.push({input:this.processAccessor(new we(s.times,m)),output:this.processAccessor(new we(s.values,p)),interpolation:g}),a.push({sampler:o.length-1,target:{node:n.get(h),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:o,channels:a};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,n=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],c=new Float32Array(r.bones.length*16),l=new He;for(let s=0;s<r.bones.length;++s)o.push(i.get(r.bones[s])),l.copy(r.boneInverses[s]),l.multiply(e.bindMatrix).toArray(c,s*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new we(c,16)),joints:o,skeleton:i.get(a)}),n.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,n=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let o=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Ze(o,[0,0,0,1])||(r.rotation=o),Ze(c,[0,0,0])||(r.translation=c),Ze(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),sd(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(n.set(e,a),e.children.length>0){let o=[];for(let c=0,l=e.children.length;c<l;c++){let s=e.children[c];if(s.visible||i.onlyVisible===!1){let u=await this.processNodeAsync(s);u!==null&&o.push(u)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,n=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),c=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],l=e.scale.toArray();Ze(o,[0,0,0,1])||(a.rotation=o),Ze(c,[0,0,0])||(a.translation=c),Ze(l,[1,1,1])||(a.scale=l),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let s=t.nodes.push(a)-1;n.set(e,s);let u={},h=[-r.x,-r.y,-r.z];if(Ze(h,[0,0,0])||(u.translation=h),e.isMesh||e.isLine||e.isPoints){let m=await this.processMeshAsync(e);m!==null&&(u.mesh=m)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let d=[t.nodes.push(u)-1];if(e.children.length>0){let m=[];for(let p=0,g=e.children.length;p<g;p++){let y=e.children[p];if(y.visible||i.onlyVisible===!1){let M=await this.processNodeAsync(y);M!==null&&m.push(M)}}m.length>0&&(u.children=m)}return a.children=d,await this._invokeAllAsync(function(m){m.writeNode&&m.writeNode(e,a)}),s}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let n={};e.name!==""&&(n.name=e.name),t.scenes.push(n);let r=[];for(let a=0,o=e.children.length;a<o;a++){let c=e.children[a];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(n.nodes=r),this.serializeUserData(e,n)}async processObjectsAsync(e){let t=new Ta;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(n){n.beforeParse&&n.beforeParse(e)});let i=[];for(let n=0;n<e.length;n++)e[n]instanceof Ta?await this.processSceneAsync(e[n]):i.push(e[n]);i.length>0&&await this.processObjectsAsync(i);for(let n=0;n<this.skins.length;++n)this.processSkin(this.skins[n]);if(e.length===1)for(let n=0;n<t.animations.length;++n)this.processAnimation(t.animations[n],e[0]);else for(let n=0;n<e.length;n++){let r=t.animations[n]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[n])}await this._invokeAllAsync(function(n){n.afterParse&&n.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},ud=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,n=i.json,r=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(n.extensions=n.extensions||{},n.extensions[this.name]={lights:[]},r[this.name]=!0);let o=n.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},hd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},dd=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},md=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,n={};n.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},fd=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},pd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},gd=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},vd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,n={};n.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},yd=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(ed)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},_d=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},xd=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Md=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,n={};n.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},bd=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.bumpMap){let a={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Sd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,n=e,r=new Float32Array(n.count*3),a=new Float32Array(n.count*4),o=new Float32Array(n.count*3),c=new He,l=new N,s=new st,u=new N;for(let d=0;d<n.count;d++)n.getMatrixAt(d,c),c.decompose(l,s,u),l.toArray(r,d*3),s.toArray(a,d*4),u.toArray(o,d*3);let h={TRANSLATION:i.processAccessor(new we(r,3)),ROTATION:i.processAccessor(new we(a,4)),SCALE:i.processAccessor(new we(o,3))};n.instanceColor&&(h._COLOR_0=i.processAccessor(n.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:h},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};Kt.Utils={insertKeyframe:function(e,t){let i=e.getValueSize(),n=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),a=e.createInterpolant(new e.ValueBufferType(i)),o;if(e.times.length===0){n[0]=t;for(let c=0;c<i;c++)r[c]=0;o=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<.001)return 0;n[0]=t,n.set(e.times,1),r.set(a.evaluate(t),0),r.set(e.values,i),o=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<.001)return e.times.length-1;n[n.length-1]=t,n.set(e.times,0),r.set(e.values,0),r.set(a.evaluate(t),e.values.length),o=n.length-1}else for(let c=0;c<e.times.length;c++){if(Math.abs(e.times[c]-t)<.001)return c;if(e.times[c]<t&&e.times[c+1]>t){n.set(e.times.slice(0,c+1),0),n[c+1]=t,n.set(e.times.slice(c+1),c+2),r.set(e.values.slice(0,(c+1)*i),0),r.set(a.evaluate(t),(c+1)*i),r.set(e.values.slice((c+1)*i),(c+2)*i),o=c+1;break}}return e.times=n,e.values=r,o},mergeMorphTargetTracks:function(e,t){let i=[],n={},r=e.tracks;for(let a=0;a<r.length;++a){let o=r[a],c=ne.parseTrackName(o.name),l=ne.findNode(t,c.nodeName);if(c.propertyName!=="morphTargetInfluences"||c.propertyIndex===void 0){i.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Ni)}let s=l.morphTargetInfluences.length,u=l.morphTargetDictionary[c.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+c.propertyIndex);let h;if(n[l.uuid]===void 0){h=o.clone();let m=new h.ValueBufferType(s*h.times.length);for(let p=0;p<h.times.length;p++)m[p*s+u]=h.values[p];h.name=(c.nodeName||"")+".morphTargetInfluences",h.values=m,n[l.uuid]=h,i.push(h);continue}let d=o.createInterpolant(new o.ValueBufferType(1));h=n[l.uuid];for(let m=0;m<h.times.length;m++)h.values[m*s+u]=d.evaluate(h.times[m]);for(let m=0;m<o.times.length;m++){let p=this.insertKeyframe(h,o.times[m]);h.values[p*s+u]=o.values[m]}}return e.tracks=i,e},toTypedBufferAttribute:function(e,t){let i=new we(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return i.array.set(e.array),i;for(let n=0,r=e.count;n<r;n++)for(let a=0;a<e.itemSize;a++)i.setComponent(n,a,e.getComponent(n,a));return i}};async function wd(e){let t=Jr(e);try{let i=Math.max(8,t.stats.frames),n=[],r=[];for(let{mesh:o,animate:c}of t.nodes){let l=[],s=[],u=[],h=null;for(let d=0;d<=i;d++)n.length<=i&&n.push(e.duration*d/i),c(d/i),h&&h.dot(o.quaternion)<0&&o.quaternion.set(...o.quaternion.toArray().map(m=>-m)),h=o.quaternion.clone(),l.push(...o.position.toArray()),s.push(...o.quaternion.toArray()),u.push(...o.scale.toArray());r.push(new Pi(o.name+".position",n,l),new zi(o.name+".quaternion",n,s),new Pi(o.name+".scale",n,u))}t.pose(.45);let a=new tc("Cast",e.duration,r);return await new Kt().parseAsync(t.root,{binary:!0,trs:!0,animations:[a]})}finally{t.dispose()}}function Ad(e){let t=Jr(e);try{let i=t.stats.frames,n=t.nodes.map(({mesh:r,animate:a})=>{let o=r.geometry.getAttribute("position").array,c=[];for(let l=0;l<=i;l++)a(l/i),c.push(...r.position.toArray(),...r.quaternion.toArray(),...r.scale.toArray());return{name:r.name,color:"#"+r.material.color.getHexString(),vertices:Array.from(o),intensity:Array.from(r.geometry.getAttribute("color").array),keys:c}});return{version:1,name:e.name,duration:e.duration,frames:i,nodes:n}}finally{t.dispose()}}var{forms:ki,elements:Li,motions:Rt,genres:Cd,entries:Qt}=Ga,ti=[];function Cs(e,t,i,n=""){let r="SF"+String(ti.length+1).padStart(4,"0"),a=ki[e],o=Li[t];ti.push({code:r,form:a[0],element:o[0],motion:i[0],genre:n,ko:(n?i[1]:o[1])+" \xB7 "+a[1]+(n?"":" \xB7 "+i[1]),en:(n?i[2]:o[2])+" \xB7 "+a[2]+(n?"":" \xB7 "+i[2])})}for(let e of[Rt.slice(0,10),Rt.slice(10,13),Rt.slice(13)])for(let t=0;t<10;t++)for(let i=0;i<10;i++)for(let n of e)Cs(t,i,n);for(let[e,t]of Qt.entries())for(let i=0;i<10;i++)Cs(i,(e+i)%10,[t.motion,t.ko,t.en],t.genre);function Ed(e=""){let t=e.toLowerCase().trim().split(/\s+/);return ti.filter(i=>{let n=Object.values(i).join(" ").toLowerCase();return t.every(r=>n.includes(r))})}var Td=["76eafa ffa06f helix","ff462a b782ff lightning","a772ff ff515a slash","ff5983 ffbe5c petal","55dfff e5faff shards","896fff 56afff aegis","9afaff f1a3ff petal","b345ff 71fcff beam","c2ff50 ffea84 sword","61ffa5 c456ff embers"],Id=[["nova","shards"],["slash","sword"],["core","embers"],["lightning","nova"],["petal","cross"],["helix","orbit"],["aegis","seal"],["comet","shards"],["sword","slash"],["star","orbit"]],Nd="star aegis petal seal helix sword beam aegis seal lightning sword petal sword helix seal beam aegis sword slash nova core seal beam sword star nova sword aegis slash comet beam orbit seal helix lightning petal sword petal helix slash core sword star orbit slash card card card card card core beam shards core nova nova beam star beam orbit beam slash helix seal nova core comet aegis star core petal sword lightning nova orbit seal sword beam core comet petal beam star helix petal slash seal core helix beam shards nova helix shards sword nova slash seal star seal".split(" ");function Es({form:e,element:t,motion:i,seed:n=73}){let r=(M,b)=>M.findIndex(v=>v[0]===b),a=r(ki,e),o=r(Li,t),c=Qt.findIndex(M=>M.motion===i),l=r(Rt,i);if(a<0||o<0||c<0&&l<0)throw Error("Unknown form, element or motion");let[s,u,h]=Td[o].split(" "),[d,m]=Id[a],p=c<0?i:Pd[c],g=Hr();g.seed=n,g.duration=c<0?2.4:2.8,g.name=[Li[o][2],ki[a][2],c<0?Rt[l][2]:Qt[c].en].join(" / ");let y=(M,b,v,_,C,f={})=>Br(M,{color:"#"+b,size:v,start:_,end:C,...f});return g.layers=[y("seal",u,.58,0,.34,{spin:-.26}),y(d,s,.88,.1,.94,{path:p,travel:1}),y(m,u,.83,.18,1,{path:p,travel:1,spin:-.6}),y(h,u,.68,.25,.94,{path:p,travel:1,spin:1+o*.12}),y("nova",s,1,.68,1,{count:2,path:p,travel:1}),y("embers",u,.83,.22,1,{count:24,path:p,travel:1})],c>=0&&g.layers.push(y(Nd[c],Qt[c].color.slice(1),1.12,.06,.96,{path:p,travel:1,yaw:c%5*30,spin:(c%5-2)*.42})),Ri(g),g}function Dd(e){let t=ti[Number(e.slice(2))-1];if(!t||t.code!==e)throw Error("Unknown SF code");let i=Es({...t,seed:73+Number(e.slice(2))});return i.name=t.code+" "+t.en,i}var Pd=`orbit rise fan fall spiral
return forward pulse swap chain
rain wave dash rise spin
rise return fan fall pulse
forward pulse spikes implosion rise
rain rise spikes fan fall
forward orbit spin swap meteor
radial rain implosion wave swing
arc orbit radial swap implosion
rise fan fall implosion sweep
chain sweep fall swap rain
pulse spikes wave forward spin
dash swing forward still pulse
swing meteor return sweep arc
arc return dash fall swap
still implosion pulse rise rain
rise rain fall arc orbit
fan forward pulse wave spin
radial wave spiral spikes rise
pulse fan implosion radial orbit`.trim().split(/\s+/);typeof globalThis.FileReader>"u"&&(globalThis.FileReader=class{readAsArrayBuffer(e){e.arrayBuffer().then(t=>{this.result=t,this.onloadend()})}});});var Ns=se((l0,$r)=>{"use strict";function kd(e){let t=(g,y)=>{if(!g)throw new Error("Invalid "+y)},i=(g,y,M=0)=>t(Number.isFinite(g)&&g>=M&&g<=1e9,y);t(e?.version===1,"version (expected 1)"),t(typeof e.name=="string"&&e.name.trim().length,"name"),t(e.draft===void 0||typeof e.draft=="boolean","draft");for(let g of["tolerance","timeToleranceMs","telegraphMs","minWarningMs","visualStartMs","visualEndMs","damageStartMs","damageEndMs"])i(e[g],g);for(let g of["visual","damage",..."mirror"in e?["mirror"]:[]]){let y=e[g];for(let M of["x","y"])i(y?.[M],g+"."+M,-1e9);i(y.r,g+".r",1e-6)}for(let g of["visual","damage"])t(e[g+"EndMs"]>e[g+"StartMs"],g+" duration");t(Number.isSafeInteger(e.expectedHits)&&e.expectedHits>0,"expectedHits"),t(Array.isArray(e.hitsMs),"hitsMs"),e.hitsMs.forEach((g,y)=>i(g,"hitsMs["+y+"]"));let n=[],r=(g,y,M,b)=>n.push({code:g,actual:y,expected:M,unit:b}),a=e.visual,o=e.damage,c=e.mirror,l=Math.hypot(o.x-a.x,o.y-a.y),s=l+o.r-a.r,u=l+a.r-o.r;if(e.draft&&r("UNCONFIRMED","draft","verified inputs","state"),s>e.tolerance&&r("OUTSIDE",s,e.tolerance,"units max"),u>e.tolerance&&r("UNCOVERED",u,e.tolerance,"units max"),c){let g=Math.hypot(c.x+o.x,c.y-o.y)+Math.abs(c.r-o.r);g>e.tolerance&&r("MIRROR",g,e.tolerance,"units max")}let h=e.damageStartMs-e.visualStartMs;Math.abs(h)>e.timeToleranceMs&&r(h<0?"EARLY":"LATE",e.damageStartMs,e.visualStartMs,"ms");let d=e.damageEndMs-e.visualEndMs;Math.abs(d)>e.timeToleranceMs&&r(d>0?"LINGER":"SHORT",e.damageEndMs,e.visualEndMs,"ms");let m=e.damageStartMs-e.telegraphMs;m<e.minWarningMs&&r("WARNING",m,e.minWarningMs,"ms min"),e.hitsMs.length!==e.expectedHits&&r("COUNT",e.hitsMs.length,e.expectedHits,"hits");let p=e.hitsMs.filter(g=>g<e.damageStartMs||g>=e.damageEndMs);return p.length&&r("STRAY",p,[e.damageStartMs,e.damageEndMs],"ms [start,end)"),{name:e.name,status:n.length?"failed":"passed",mirrorChecked:!!c,issues:n}}function Ld(e){if(!Number.isSafeInteger(e?.frames)||e.frames<1||!Number.isFinite(e.fps)||e.fps<=0||!(e.id||Array.isArray(e.layers)))throw Error("Expected SkillFlare frames, fps and id/layers");let t=e.frames*1e3/e.fps,i={x:0,y:0,r:100};return{version:1,name:String(e.id||"SkillFlare"),draft:!0,visual:i,damage:{...i},telegraphMs:0,minWarningMs:0,visualStartMs:0,visualEndMs:t,damageStartMs:0,damageEndMs:t,expectedHits:1,hitsMs:[],tolerance:0,timeToleranceMs:0}}typeof $r<"u"&&($r.exports={judge:kd,fromFlare:Ld})});var Ds=se((c0,en)=>{"use strict";function tn(e){let t=(l,s)=>{if(!l)throw Error("Invalid "+s)};function i(l,s,u){t(l&&typeof l=="object"&&!Array.isArray(l),s);for(let h of Object.keys(l))t(Object.hasOwn(u,h),s+"."+h+" (unknown)");for(let[h,d]of Object.entries(u)){let m=l[h],p=s+"."+h;if(d==="name")t(typeof m=="string"&&m.trim()===m&&m.length>0&&m.length<=80&&!/[\x00-\x1f]/.test(m),p);else if(typeof d=="number")t(Array.isArray(m)&&m.length<=d&&(h==="rotations"||m.length>0),p);else{let[g,y,M]=d;t(Number.isFinite(m)&&m>=g&&m<=y&&(!M||Number.isInteger(m)),p+" ["+g+","+y+"]")}}}i(e,"lab",{version:[1,1],rank:[1,100,!0],thresholdPct:[0,100],skills:500,scenarios:20,rotations:50});let n=[0,1e9],r=[0,6e5,!0],a=[1,1e3,!0],o=[0,100],c=new Set;for(let l of["skills","rotations","scenarios"]){let s=l==="scenarios"?new Set:c;e[l].forEach((u,h)=>{let d=l+"["+h+"]";i(u,d,l==="skills"?{name:"name",damage:n,cooldownMs:r,lockMs:[50,6e5,!0],mana:n,targets:a,hits:[1,1e3,!0],intervalMs:r,delayMs:r,critPct:o,critMult:[1,100],growthPct:[0,1e3],ampPct:[0,1e3],ampMs:r}:l==="scenarios"?{name:"name",durationMs:[1,6e5,!0],targets:a,mana:n,regen:n,reductionPct:o}:{name:"name",priority:32}),t(!s.has(u.name),d+".name (duplicate)"),s.add(u.name),l==="rotations"&&t(new Set(u.priority).size===u.priority.length&&u.priority.every(m=>e.skills.some(p=>p.name===m)),d+".priority")})}return e}function Kr(e,t,i,n=!1){let r=e.map(()=>0),a=e.map(()=>0),o=[],c=0,l=0,s=t.mana,u=0,h=0,d=0,m=0,p=0,g=0,y=0,M=[];for(;c<t.durationMs;){let x=function(D){return f>=D?0:_.intervalMs===0?_.hits:Math.min(_.hits,Math.ceil((D-f)/_.intervalMs))};s=Math.min(t.mana,s+(c-l)*t.regen/1e3),l=c;let v=e.findIndex((D,P)=>r[P]<=c&&D.mana<=s+1e-9&&D.mana<=t.mana);if(v<0){let D=Math.min(t.durationMs,...e.map((P,G)=>P.mana>t.mana?1/0:Math.max(r[G],P.mana<=s?c:t.regen?c+Math.max(1,Math.ceil((P.mana-s)*1e3/t.regen-1e-9)):1/0)));h+=Math.max(0,D-Math.max(c,Math.min(...r))),c=D;continue}let _=e[v];s=Math.max(0,s-_.mana),u+=_.mana,a[v]++,r[v]=c+_.cooldownMs,M=M.filter(D=>D.until>c);let C=Math.max(0,...M.map(D=>D.pct)),f=c+_.delayMs,w=Math.min(t.targets,_.targets),A=x(t.durationMs)*w,S=_.damage*(1+(i-1)*_.growthPct/100)*(1-t.reductionPct/100),I=_.critPct/100,k=S*(1+I*(_.critMult-1)),H=1+C/100;m+=k*A,d+=k*A*H,y+=A,g+=A*I*(1-I)*(S*H*(_.critMult-1))**2,p+=k*H*w*x(Math.min(3e3,t.durationMs)),n&&o.push({ms:c,skill:_.name,manaAfter:s,bonusPct:C,hits:A,damage:k*A*H}),_.ampPct&&_.ampMs&&(M=M.filter(D=>D.index!==v),M.push({index:v,pct:_.ampPct,until:c+_.ampMs})),c+=_.lockMs}let b=t.durationMs/1e3;return{dps:d/b,damage:d,first3s:p,dpsSD:Math.sqrt(g)/b,casts:a.reduce((v,_)=>v+_,0),hits:y,manaSpent:u,damagePerMana:u?d/u:null,manaWaitMs:h,ampGainPct:m?(d/m-1)*100:0,breakdown:e.map((v,_)=>({name:v.name,casts:a[_]})),...n?{events:o}:{}}}function Qr(e,t){if(tn(e),t!==void 0&&![...e.skills,...e.rotations].some(r=>r.name===t))throw Error("Unknown trace name");let i=[...e.skills.map(r=>({name:r.name,skills:[r],type:"solo"})),...e.rotations.map(r=>({name:r.name,skills:r.priority.map(a=>e.skills.find(o=>o.name===a)),type:"rotation"}))],n=e.scenarios.map(r=>{let a=i.map(l=>({name:l.name,type:l.type,...Kr(l.skills,r,e.rank,t===l.name)})),o=a.filter(l=>l.type==="solo").sort((l,s)=>l.dps-s.dps),c=(o[Math.floor((o.length-1)/2)].dps+o[Math.floor(o.length/2)].dps)/2;for(let l of a)l.deltaPct=c?(l.dps/c-1)*100:null,l.flags=[],l.casts?l.hits||l.flags.push("NO_HIT"):l.flags.push("NO_CAST"),l.type==="solo"&&o.length>=3&&c>0&&Math.abs(l.deltaPct)>e.thresholdPct+1e-9&&l.flags.push(l.deltaPct>0?"HIGH":"LOW"),l.ampGainPct>e.thresholdPct+1e-9&&l.flags.push("AMP"),l.manaWaitMs>=r.durationMs*.25&&l.flags.push("MANA");return{name:r.name,median:c,rows:a.sort((l,s)=>s.dps-l.dps)}});return{version:1,rank:e.rank,thresholdPct:e.thresholdPct,scenarios:n}}function Rd(e,t){let i=Qr(e),n=Qr(t);if(e.scenarios.length!==t.scenarios.length||e.scenarios.some(r=>!t.scenarios.some(a=>Object.keys(r).every(o=>r[o]===a[o]))))throw Error("Scenario conditions differ");return n.scenarios.map(r=>{let a=i.scenarios.find(o=>o.name===r.name);return{name:r.name,rows:[...new Set([...r.rows,...a.rows].map(o=>o.name))].map(o=>{let c=a.rows.find(s=>s.name===o),l=r.rows.find(s=>s.name===o);return{name:o,before:c?.dps??null,after:l?.dps??null,changePct:c?.dps&&l?(l.dps/c.dps-1)*100:null}})}})}function Od(e){let t=["name","type","dps","damage","first3s","dpsSD","casts","hits","manaSpent","damagePerMana","manaWaitMs","ampGainPct","deltaPct","flags"],i=n=>'"'+String(n??"").replace(/^([=+@-])/,r=>typeof n=="string"?"'"+r:r).replaceAll('"','""')+'"';return[["scenario","rank",...t],...e.scenarios.flatMap(n=>n.rows.map(r=>[n.name,e.rank,...t.map(a=>r[a])]))].map(n=>n.map(i).join(",")).join(`\r
`)}typeof en<"u"&&(en.exports={validate:tn,analyze:Qr,compare:Rd,csv:Od,pairs:Ud});function Ud(e,t,i=10){tn(e);let n=e.scenarios.find(o=>o.name===t);if(!n)throw Error("Unknown scenario");if(e.skills.length>64)throw Error("Pair search: choose up to 64 skills");let r=new Map(e.skills.map(o=>[o.name,Kr([o],n,e.rank).dps])),a=[];for(let o of e.skills)for(let c of e.skills){if(o===c)continue;let l=Kr([o,c],n,e.rank),s=Math.max(r.get(o.name),r.get(c.name));l.breakdown.every(u=>u.casts)&&a.push({priority:[o.name,c.name],dps:l.dps,vsBestSoloPct:s?(l.dps/s-1)*100:null,ampGainPct:l.ampGainPct})}return a.sort((o,c)=>c.dps-o.dps).slice(0,i)}});var Rs=se((u0,sn)=>{"use strict";function ge(e,t){if(!e)throw Error(t)}var Fi=e=>new Set(e).size===e.length,Ps={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},ks={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},Ke=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),rn=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),nn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function an(e,t,i="$"){let n=(r,a)=>ge(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))an(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>an(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function on(e){an(e,Ls);let t=e.skills||e.nodes||[];return ge(Fi(t.map(i=>i.id)),"Duplicate ID"),ge(Fi(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function zd(e,t){ge(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=on(i);for(let r of t){ge(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);ge(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),ge(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Bi(i),i}var $e=(e=0,t=1e6)=>Ke(e,t,"number"),Fd={id:Ps,name:ks,effect:{enum:["nova","slash","fire","bolt","void","comet","blade","star","shield","heal"]},color:{type:"string",pattern:"^#[a-fA-F0-9]{6}$"},damage:$e(),cooldownMs:Ke(),mana:$e(),hits:Ke(1,1e3),intervalMs:Ke(),delayMs:Ke(),endMs:Ke(1),lockMs:Ke(50),radius:$e(.001),x:$e(-1e6),y:$e(-1e6),targets:Ke(1,1e3),critPct:$e(0,100),critMult:$e(1,100),growthPct:$e(0,1e3),ampPct:$e(0,1e3),ampMs:Ke()},Ls=rn({version:{const:1},skills:nn(rn(Fd),1),rotations:nn(rn({name:ks,priority:nn(Ps,1,32)}),0,50)});function Bi(e){let t=on(e),i=[];ge(Fi([...e.skills,...e.rotations].map(r=>r.name)),"Duplicate rotation or skill name");for(let r of e.rotations)ge(Fi(r.priority)&&r.priority.every(a=>t.has(a)),r.name+": unknown or duplicate priority ID");let n=e.skills.map(r=>{ge(!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(r.id),r.id+": reserved filename"),ge(Math.abs(Math.round(r.mana*1e3)/1e3-r.mana)<1e-8,"Mana supports up to 3 decimals");let a=r.delayMs+(r.hits-1)*r.intervalMs;return ge(a<r.endMs,r.id+": last hit "+a+" ms must precede endMs"),ge(!!r.ampPct==!!r.ampMs,r.id+": set both ampPct and ampMs or neither"),r.lockMs<r.endMs&&i.push(r.id+": action unlocks before the attack ends"),r.cooldownMs<r.lockMs&&i.push(r.id+": lock limits solo cast rate"),r.hits>1&&!r.intervalMs&&i.push(r.id+": simultaneous hits"),{id:r.id,lastHitMs:a,perTarget:r.damage*r.hits,earliestRecastMs:Math.max(r.lockMs,r.cooldownMs)}});return{status:i.length?"review":"valid",skills:n,warnings:i}}function Bd(e){let t=Bi(e),i={},n=on(e),r=[["Boss",3e4,1,200,12,25],["Wave",1e4,5,150,10,0],["Endurance",9e4,1,80,4,10]].map(([a,o,c,l,s,u])=>({name:a,durationMs:o,targets:c,mana:l,regen:s,reductionPct:u}));i["balance/lab.json"]={version:1,rank:1,thresholdPct:25,scenarios:r,skills:e.skills.map(({id:a,effect:o,color:c,x:l,y:s,radius:u,endMs:h,...d})=>d),rotations:e.rotations.map(a=>({name:a.name,priority:a.priority.map(o=>n.get(o).name)}))};for(let a of e.skills){let o={x:a.x,y:a.y,r:a.radius};i["judge/"+a.id+".json"]={version:1,name:a.name,draft:!0,visual:o,damage:{...o},telegraphMs:0,minWarningMs:a.delayMs,visualStartMs:a.delayMs,visualEndMs:a.endMs,damageStartMs:a.delayMs,damageEndMs:a.endMs,expectedHits:a.hits,hitsMs:[],tolerance:0,timeToleranceMs:0},i["flare/"+a.id+".json"]={frames:24,fps:20,layers:[{id:a.effect,color:a.color,size:82,power:75,particles:48,start:0,end:100}]}}return i["evolution/tree.json"]={version:1,level:1,budget:10,owned:[],nodes:e.skills.map(({id:a,name:o})=>({id:a,name:o,level:1,cost:1,requires:[]}))},i["combo/links.json"]={version:1,mana:100,regenPerSec:0,starters:e.skills.map(a=>a.id),skills:e.skills.map(a=>({id:a.id,name:a.name,cooldownMs:a.cooldownMs,stunMs:0,cost:a.mana,gain:0})),links:[]},i["engine/catalog.json"]=e,i["review.json"]={...t,assumptions:["Judge geometry is intended only. Supply observed hits and actual collision data.","Flare recipes are 1.2 s styling previews only.","Lab encounters are examples. Combo stun/links and evolution dependencies require authoring."]},i}function Hd(e){ge(e&&typeof e=="object"&&Array.isArray(e.skills),"Provide skills[] with at least id and name"),ge(Object.keys(e).every(n=>["skills","rotations","version"].includes(n))&&(!Object.hasOwn(e,"version")||e.version===1),"Unexpected brief field or version");let t=[],i={version:1,skills:e.skills.map(n=>{ge(n&&n.id&&n.name,"id and name required");let a={...{effect:"nova",color:"#70dcff",damage:100,cooldownMs:1500,mana:10,hits:1,intervalMs:100,delayMs:250,radius:60,x:0,y:0,targets:1,critPct:0,critMult:2,growthPct:0,ampPct:0,ampMs:0},...n};return a.endMs=n.endMs===void 0?a.delayMs+(a.hits-1)*a.intervalMs+100:n.endMs,a.lockMs=n.lockMs===void 0?Math.max(50,a.endMs):n.lockMs,t.push({id:n.id,fields:Object.keys(a).filter(o=>!Object.hasOwn(n,o))}),a}),rotations:e.rotations===void 0?[]:e.rotations};return{catalog:i,assumed:t,report:Bi(i)}}var Vd={schema:Ls,run:Bi,compile:Bd,revise:zd,draft:Hd};typeof sn<"u"&&(sn.exports=Vd)});var zs=se((h0,hn)=>{"use strict";function Fe(e,t){if(!e)throw Error(t)}var Gi=e=>new Set(e).size===e.length,Hi={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},jd={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},ji=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),ln=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),cn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function un(e,t,i="$"){let n=(r,a)=>Fe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))un(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>un(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Os(e){un(e,Us);let t=e.skills||e.nodes||[];return Fe(Gi(t.map(i=>i.id)),"Duplicate ID"),Fe(Gi(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Gd(e,t){Fe(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Os(i);for(let r of t){Fe(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);Fe(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),Fe(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return dn(i),i}var Vi=ji(0,1e6,"number"),Us=ln({version:{const:1},mana:Vi,regenPerSec:Vi,starters:cn(Hi,1),skills:cn(ln({id:Hi,name:jd,cooldownMs:ji(),stunMs:ji(),cost:Vi,gain:Vi}),1),links:cn(ln({from:Hi,to:Hi,atMs:ji(1),reset:{type:"boolean"}}),0,4e3)});function dn(e){let t=Os(e),{skills:i,links:n}=e,r=C=>{let f=Math.round(C*1e3);return Fe(Math.abs(f/1e3-C)<1e-8,"Use at most three decimal places for resources"),f},a=r(e.mana),o=r(e.regenPerSec),c=new Map(i.map((C,f)=>[C.id,f])),l=i.map(()=>[]),s=new Set,u=new Set;Fe(Gi(e.starters)&&e.starters.every(C=>t.has(C)),"Invalid starter IDs"),Fe(Gi(n.map(C=>[C.from,C.to,C.atMs,C.reset].join())),"Duplicate link");for(let C of i)r(C.cost),r(C.gain);n.forEach((C,f)=>{Fe(t.has(C.from)&&t.has(C.to),"Unknown link #"+f),l[c.get(C.from)].push(f)});let h=new Set,d=new Map,m=[],p=[],g=Math.min(25e3,Math.floor(15e5/i.length)),y=!1,M=null,b=0,v=[];function _(C,f,x,w,A){let S=c.get(C),I=i[S];f=Math.min(a,f-r(I.cost)+r(I.gain)),x[S]=I.cooldownMs;let k=[S,f,...x].join(),H={id:C,ms:w,via:A,mana:f/1e3};if(d.has(k)){let D=d.get(k);M={prefix:m.slice(0,D),cycle:[...m.slice(D),H],periodMs:w-m[D].ms};return}if(!h.has(k)){if(h.size>=g){y=!0;return}h.add(k),d.set(k,m.length),m.push(H),p.push({key:k,i:S,cd:x,mana:f,ms:w,next:0})}}for(let C of e.starters){if(r(t.get(C).cost)>a){s.add("starter "+C+": mana");continue}for(_(C,a,i.map(()=>0),0,null);p.length&&!M&&!y;){let f=p.at(-1);if(f.next===l[f.i].length){v.length||(v=m.slice()),p.pop(),d.delete(f.key),m.pop();continue}if(++b>2e5){y=!0;break}let x=l[f.i][f.next++],w=n[x],A=w.atMs,S=t.get(w.to);if(A>=i[f.i].stunMs){s.add("#"+x+": stun expired");continue}if(!w.reset&&f.cd[c.get(w.to)]>A){s.add("#"+x+": cooldown");continue}let I=Math.min(a,f.mana+Math.floor(A*o/1e3));if(I<r(S.cost)){s.add("#"+x+": mana");continue}u.add(x),_(w.to,I,f.cd.map(k=>Math.max(0,k-A)),f.ms+A,x)}if(M||y)break}return{status:M?"loop":y?"inconclusive":"finite",states:h.size,limit:g,loop:M,sample:M?[]:v,blockedSamples:[...s],traversed:[...u]}}function Wd(e){return{"engine/combo.json":e,"review.json":dn(e)}}var qd={schema:Us,run:dn,compile:Wd,revise:Gd};typeof hn<"u"&&(hn.exports=qd)});var Vs=se((d0,gn)=>{"use strict";function ve(e,t){if(!e)throw Error(t)}var qi=e=>new Set(e).size===e.length,mn={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Xd={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},Wi=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),Fs=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),fn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function pn(e,t,i="$"){let n=(r,a)=>ve(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))pn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>pn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Bs(e){pn(e,Hs);let t=e.skills||e.nodes||[];return ve(qi(t.map(i=>i.id)),"Duplicate ID"),ve(qi(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Yd(e,t){ve(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Bs(i);for(let r of t){ve(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);ve(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),ve(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Xi(i),i}var Hs=Fs({version:{const:1},level:Wi(1,1e4),budget:Wi(0,1e9),owned:fn(mn),nodes:fn(Fs({id:mn,name:Xd,requires:fn(mn),level:Wi(1,1e4),cost:Wi(0,1e6)}),1)});function Xi(e){let t=Bs(e),i=new Set(e.owned),n=new Map,r=[],a=new Set;ve(qi(e.owned)&&e.owned.every(l=>t.has(l)),"Invalid owned IDs");function o(l,s){if(ve(t.has(l),"Unknown requirement "+l),ve(!a.has(l),"Cycle: "+[...s,l].join(" \u2192 ")),n.has(l))return n.get(l);let u=t.get(l),h=new Set;ve(qi(u.requires),l+": duplicate requirement"),a.add(l);let d=0,m=u.level;for(let p of u.requires){let g=o(p,[...s,l]);for(let y of g.deps)h.add(y);h.add(p),d=Math.max(d,g.tier+1),m=Math.max(m,g.level)}return a.delete(l),r.push(l),n.set(l,{tier:d,level:m,deps:h}),n.get(l)}for(let l of e.nodes)o(l.id,[]);for(let l of i)ve([...n.get(l).deps].every(s=>i.has(s)),l+": owned without prerequisites"),ve(n.get(l).level<=e.level,l+": owned above player level");let c=r.map(l=>{let s=n.get(l),u=t.get(l),h=[...s.deps,l].filter(m=>!i.has(m)),d=h.reduce((m,p)=>m+t.get(p).cost,0);return{id:l,name:u.name,tier:s.tier,level:s.level,plan:h,total:d,shortfall:Math.max(0,d-e.budget),fusion:u.requires.length>1,status:i.has(l)?"owned":s.level>e.level?"level":d>e.budget?"budget":h.length===1?"ready":"reachable"}});return{status:"valid",tiers:1+Math.max(...c.map(l=>l.tier)),nodes:c}}function Zd(e){ve(Array.isArray(e?.skills)&&e.skills.length,"Expected skills array"),ve(e.fusion===void 0||typeof e.fusion=="boolean","fusion must be boolean");let t=e.width??2;ve(Number.isInteger(t)&&t>=1&&t<=10,"Width 1..10");let i=e.skills.map(({id:a,name:o},c)=>{let l=Math.floor((c-1)/t),s=1,u=c?[e.skills[l].id]:[];return e.fusion===!0&&c===e.skills.length-1&&c>=3&&u.splice(0,1,e.skills[c-2].id,e.skills[c-1].id),{id:a,name:o,level:s,cost:s,requires:u}}),n={version:1,level:1,budget:1,owned:[],nodes:i},r=Xi(n);for(let a of r.nodes){let o=i.find(c=>c.id===a.id);o.level=o.cost=a.tier+1}return n}function Jd(e){let t=Xi(e);return{"engine/tree.json":e,"review.json":t,"tree.mmd":`flowchart TD
`+e.nodes.map(i=>"  n_"+i.id+'["'+i.name.replace(/[^\p{L}\p{N} _-]/gu," ")+`"]
`+i.requires.map(n=>"  n_"+n+" --> n_"+i.id).join(`
`)).join(`
`)}}var $d={schema:Hs,run:Xi,compile:Jd,revise:Yd,generate:Zd};typeof gn<"u"&&(gn.exports=$d)});var Xs=se((m0,yn)=>{"use strict";function Ie(e,t){if(!e)throw Error(t)}var js=e=>new Set(e).size===e.length,ai=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),Gs=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1});function vn(e,t,i="$"){let n=(r,a)=>Ie(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))vn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>vn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Ws(e){vn(e,qs);let t=e.skills||e.nodes||[];return Ie(js(t.map(i=>i.id)),"Duplicate ID"),Ie(js(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Kd(e,t){Ie(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Ws(i);for(let r of t){Ie(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);Ie(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),Ie(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return _n(i),i}var zt=ai(0,100,"number"),qs=Gs({version:{const:1},mode:{enum:["overlay","difference"]},columns:ai(1,500),rows:ai(1,500),frames:ai(1,4096),threshold:ai(1,255),screenLimit:zt,focusLimit:zt,focus:Gs({x:zt,y:zt,w:zt,h:zt})});function Qd(){let i=new Uint8ClampedArray(921600);for(let n=0;n<360;n++)for(let r=0;r<640;r++){let a=Math.hypot(r-355,n-178),o=Math.atan2(n-178,r-355),c=Math.max(0,1-a/190),l=Math.max(0,1-Math.abs(a-100-10*Math.sin(o*7))/22),s=(n*640+r)*4;i.set([255,120+100*l,70+100*l,Math.min(255,255*(c**1.4+l+.5*c*Math.cos(12*o+a*.04)**6))],s)}return{width:640,height:360,data:i}}function _n(e,t,i){Ws(e);let{focus:n,columns:r,rows:a,frames:o,mode:c}=e;if(Ie(n.w>0&&n.h>0&&n.x+n.w<=100&&n.y+n.h<=100,"Invalid focus rectangle"),Ie(o<=r*a,"Frames exceed sheet capacity"),!t)return{status:"needs_image"};Ie(t.width%r===0&&t.height%a===0,"Sheet does not divide evenly");let l=t.width/r,s=t.height/a,u=c==="difference";u&&Ie(i&&t.width===i.width&&t.height===i.height,"Supply a matching clean PNG");let h=Math.floor(l*n.x/100),d=Math.ceil(l*(n.x+n.w)/100),m=Math.floor(s*n.y/100),p=Math.ceil(s*(n.y+n.h)/100),g=[],y=!0,M=0,b=0;for(let C=0;C<o;C++){let f=C%r*l,x=Math.floor(C/r)*s,w=0,A=0,S=0;for(let D=0;D<s;D++)for(let P=0;P<l;P++){let G=((x+D)*t.width+f+P)*4,q=t.data,X=i?.data;if(q[G+3]<255&&(y=!1),u&&(q[G+3]!==255||X[G+3]!==255))throw Error("Difference mode requires opaque screenshot pairs");let B=u?Math.max(Math.abs(q[G]-X[G]),Math.abs(q[G+1]-X[G+1]),Math.abs(q[G+2]-X[G+2])):q[G+3];S+=B,B>=e.threshold&&(w++,P>=h&&P<d&&D>=m&&D<p&&A++)}let I=100*w/(l*s),k=100*A/((d-h)*(p-m)),H=I>e.screenLimit||k>e.focusLimit;M=H?M+1:0,b=Math.max(b,M),g.push({frame:C+1,screenPct:I,focusPct:k,meanSignal:S/(l*s),over:H})}let v=C=>g.reduce((f,x)=>f[C]>=x[C]?f:x),_=y&&!u?["Fully opaque input. Use difference mode for screenshots."]:[];return{status:b||_.length?"review":"within_limits",mode:c,width:l,height:s,warnings:_,peakScreen:v("screenPct"),peakFocus:v("focusPct"),longestRun:b,frames:g}}function em(e,t,i){let n=_n(e,t,i);return Ie(n.frames,"PNG required"),{"engine/visibility.json":e,"review.json":n,"frames.csv":`frame,screenPct,focusPct,meanSignal,over
`+n.frames.map(r=>Object.values(r).join(",")).join(`
`)}}var tm={schema:qs,run:_n,compile:em,revise:Kd,synthetic:Qd};typeof yn<"u"&&(yn.exports=tm)});var Zs=se((f0,Mn)=>{"use strict";function ot(e,t){if(!e)throw Error(t)}var im=e=>new Set(e).size===e.length;function xn(e,t,i="$"){let n=(r,a)=>ot(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))xn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>xn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var rm=e=>Math.round(e*1e6)/1e6,nm=(e,t)=>ot(im(e.map(i=>i[t])),"Duplicate "+t),am=e=>(nm(e,"id"),new Map(e.map(t=>[t.id,t])));function Yi(e){xn(e,Ys);let t=[],i=[],n={},c=lm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:rm(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function sm(e){let{artifacts:t,...i}=Yi(e);return{"engine/input.json":e,"review.json":i,...t}}function om(e,t){ot(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;ot(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];ot(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(ot(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Yi(i),i}var Ys={type:"object",properties:{version:{const:1},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},kind:{enum:["cast","spend","hit","cancel","end"]},cast:{type:"string",maxLength:500,pattern:"\\S"},skill:{type:"string",maxLength:500,pattern:"\\S"},actor:{type:"string",maxLength:500,pattern:"\\S"},target:{type:"string",maxLength:500,pattern:"\\S"},token:{type:"string",maxLength:500,pattern:"\\S"},value:{type:"number",minimum:0,maximum:1e9}},required:["ms","kind","cast","skill","actor","target","token","value"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","skills","events"],additionalProperties:!1};function lm(e,{flag:t,point:i,file:n}){let r=am(e.skills),a=new Map,o=new Map,c=[];e.events.length||t("NO_EVENTS","input","Provide recorded casts");let l=-1,s=0;for(let[h,d]of e.events.entries()){let m=JSON.stringify([d.actor,d.cast]),p=JSON.stringify([d.actor,d.skill]),g=r.get(d.skill);ot(g,"Unknown skill "+d.skill),d.ms<l&&t("UNSORTED",h,d.ms),l=d.ms;let y=a.get(m);if(d.kind==="cast"){if(y){t("DUPLICATE_CAST",h,d.cast);continue}d.ms<(o.get(p)||0)&&t("COOLDOWN",h,o.get(p)-d.ms),o.set(p,d.ms+g.cooldownMs),y={cast:d.cast,actor:d.actor,skill:d.skill,start:d.ms,spent:0,seen:new Set,counts:new Map,damage:0,closed:!1},a.set(m,y)}else if(y)if(d.skill!==y.skill){t("SKILL_CHANGED",h,d.cast);continue}else if(y.closed){t("AFTER_CLOSE",h,d.kind);continue}else if(d.kind==="spend")y.spent+=d.value,y.spent>g.mana+1e-6&&t("OVERSPEND",h,y.spent);else if(d.kind==="hit"){let M=JSON.stringify([d.target,d.token]);y.seen.has(M)&&t("DUPLICATE_HIT",h,d.target+" / "+d.token),y.seen.add(M);let b=1+(y.counts.get(d.target)||0);y.counts.set(d.target,b),b>g.hits&&t("HIT_LIMIT",h,b),y.damage+=d.value,s+=d.value}else y.closed=d.kind;else{t("ORPHAN",h,d.cast);continue}c.push({index:h,ms:d.ms,kind:d.kind,cast:d.cast,elapsed:d.ms-y.start}),i(d.ms+" ms \xB7 "+d.kind,d.ms,d.skill+" / "+d.cast)}let u=[];for(let h of a.values())h.closed||t("UNCLOSED",h.cast,h.skill),h.closed!=="cancel"&&Math.abs(h.spent-r.get(h.skill).mana)>1e-6&&t("COST",h.cast,h.spent),u.push({actor:h.actor,cast:h.cast,skill:h.skill,spent:h.spent,damage:h.damage,closed:h.closed});return n("casts.json",u),{metrics:{casts:a.size,damage:s,events:e.events.length},rows:c}}function cm(e,t){function i(a){return ot(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,skills:i(e),events:[]};return Yi(r),r}var um={schema:Ys,run:Yi,compile:sm,revise:om,fromForge:cm};typeof Mn<"u"&&(Mn.exports=um)});var $s=se((p0,Sn)=>{"use strict";function Ne(e,t){if(!e)throw Error(t)}var hm=e=>new Set(e).size===e.length;function bn(e,t,i="$"){let n=(r,a)=>Ne(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))bn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>bn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Zi=e=>Math.round(e*1e6)/1e6,dm=(e,t)=>Ne(hm(e.map(i=>i[t])),"Duplicate "+t),mm=e=>(dm(e,"id"),new Map(e.map(t=>[t.id,t])));function wn(e){bn(e,Js);let t=[],i=[],n={},c=gm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Zi(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function fm(e){let{artifacts:t,...i}=wn(e);return{"engine/input.json":e,"review.json":i,...t}}function pm(e,t){Ne(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Ne(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Ne(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Ne(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return wn(i),i}var Js={type:"object",properties:{version:{const:1},durationMs:{type:"integer",minimum:1,maximum:6e5},hp:{type:"number",minimum:1,maximum:1e9},enemyHp:{type:"number",minimum:1,maximum:1e9},definitions:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},kind:{enum:["dot","boost","resist","reflect","immune","stun","silence"]},power:{type:"number",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},tickMs:{type:"integer",minimum:0,maximum:1e9},cap:{type:"integer",minimum:1,maximum:1e4},policy:{enum:["ignore","stack","refresh"]}},required:["id","kind","power","durationMs","tickMs","cap","policy"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},action:{enum:["apply","cleanse","attack","heal"]},status:{type:"string",maxLength:500},target:{enum:["A","B"]},amount:{type:"number",minimum:0,maximum:1e9}},required:["ms","action","status","target","amount"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","durationMs","hp","enemyHp","definitions","events"],additionalProperties:!1};function gm(e,{flag:t,point:i,file:n}){let r=mm(e.definitions),a={A:e.hp,B:e.enemyHp},o={A:new Map,B:new Map},c=[...e.events].sort((b,v)=>b.ms-v.ms);for(let b of c)Ne(b.ms<e.durationMs,"Event outside duration"),["attack","heal"].includes(b.action)||Ne(r.has(b.status),"Unknown status "+b.status);for(let b of r.values())b.kind==="dot"&&Ne(b.tickMs>=1,"DOT interval required");let l=(b,v)=>[...o[b].values()].filter(_=>_.kind===v),s=(b,v)=>l(b,v).reduce((_,C)=>_+C.power*C.stacks,0),u=b=>b==="A"?"B":"A",h=0,d=0,m=0,p=0,g=[],y=0;function M(b,v,_,C=!1){if(a[b]<=0)return;l(b,"immune").length&&(v=0),v=Math.max(0,Zi(v*(1-Math.min(100,s(b,"resist"))/100))),p+=Math.min(a[b],v),a[b]=Zi(Math.max(0,a[b]-v)),g.push({ms:h,target:b,kind:_,amount:v,hp:a[b]}),i(h+" ms \xB7 "+b,v,_+" / HP "+a[b]);let f=s(b,"reflect");if(v>0&&f>0){if(C){t("REFLECT_GUARD",h,"Reciprocal reflection suppressed");return}M(u(b),v*f/100,"reflection",!0)}}for(;h<e.durationMs;){Ne(++m<=3e4,"Simulation step limit");for(let v of Object.values(o))for(let[_,C]of v)h>=C.end&&v.delete(_);for(;d<c.length&&c[d].ms===h;){let v=c[d++],_=o[v.target],C=r.get(v.status),f=_.get(v.status);if(v.action==="heal")a[v.target]>0&&(a[v.target]=Math.min(v.target==="A"?e.hp:e.enemyHp,a[v.target]+v.amount));else if(v.action==="attack"){let x=u(v.target);a[x]<=0||l(x,"stun").length||l(x,"silence").length?t("BLOCKED_ATTACK",h,x):M(v.target,v.amount*(1+s(x,"boost")/100),"attack")}else if(v.action==="cleanse")_.delete(v.status);else if(["stun","silence","dot"].includes(C.kind)&&l(v.target,"immune").length)t("STATUS_BLOCKED",h,C.id);else if(!(f&&C.policy==="ignore")){let x=f&&C.policy==="stack"?Math.min(C.cap,f.stacks+1):1;_.set(C.id,{...C,stacks:x,end:h+C.durationMs,next:f?.next??(C.kind==="dot"?h+C.tickMs:1/0)})}}let b=c[d]?.ms??e.durationMs;for(let v of["A","B"])for(let _ of o[v].values())Ne(++y<=2e6,"Reduce status workload"),_.next===h&&(M(v,_.power*_.stacks,_.id),_.next+=_.tickMs),b=Math.min(b,_.next,_.end);Ne(b>h,"Invalid event interval"),h=b}return n("damage-log.json",g),{metrics:{hpA:a.A,hpB:a.B,damage:Zi(p)},hp:a}}var vm={schema:Js,run:wn,compile:fm,revise:pm};typeof Sn<"u"&&(Sn.exports=vm)});var eo=se((g0,Cn)=>{"use strict";function yt(e,t){if(!e)throw Error(t)}var ym=e=>new Set(e).size===e.length;function An(e,t,i="$"){let n=(r,a)=>yt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))An(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>An(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var _m=e=>Math.round(e*1e6)/1e6,Ks=(e,t)=>yt(ym(e.map(i=>i[t])),"Duplicate "+t),xm=e=>(Ks(e,"id"),new Map(e.map(t=>[t.id,t])));function Ji(e){An(e,Qs);let t=[],i=[],n={},c=Sm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:_m(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Mm(e){let{artifacts:t,...i}=Ji(e);return{"engine/input.json":e,"review.json":i,...t}}function bm(e,t){yt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;yt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];yt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(yt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Ji(i),i}var Qs={type:"object",properties:{version:{const:1},range:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},observed:{type:"array",items:{type:"object",properties:{caseId:{type:"string",maxLength:500,pattern:"\\S"},actual:{type:"boolean"}},required:["caseId","actual"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","range","skills","observed"],additionalProperties:!1};function Sm(e,{flag:t,point:i,file:n}){xm(e.skills),Ks(e.observed,"caseId");let r=new Map(e.observed.map(l=>[l.caseId,l.actual])),a=[],o=0,c=0;for(let l of e.skills){let s={skill:l.id,mana:l.mana,alive:!0,silenced:!1,elapsedMs:l.cooldownMs,distance:e.range},u=(h,d,m)=>{let p=l.id+"."+h,g=r.get(p);r.delete(p),g===void 0?c++:g!==m?t("FAILED",p,{expected:m,actual:g}):o++,a.push({caseId:p,input:{...s,...d},expected:m,actual:g??null}),i(p,g===void 0?0:g===m?1:-1,g===void 0?"PENDING":g===m?"PASS":"FAIL")};u("ready",{},!0),u("dead",{alive:!1},!1),u("silenced",{silenced:!0},!1),l.mana>0&&u("mana_low",{mana:Math.max(0,l.mana-1)},!1),l.cooldownMs>0&&u("cooldown",{elapsedMs:l.cooldownMs-1},!1),u("out_of_range",{distance:e.range+1},!1)}for(let l of r.keys())t("UNKNOWN_CASE",l,"Unused observation");return c&&t("PENDING","observed",c),n("cases.json",a),n("runner.cjs",`// node runner.cjs ./adapter.cjs > observations.json
const path=require("node:path")
const adapter=require(path.resolve(process.argv[2]))
;(async()=>{
 const out=[]
 for(const c of require("./cases.json")){
 const actual=await adapter(c.input)
 if(typeof actual!=="boolean")throw Error("Adapter must return boolean")
 out.push({caseId:c.caseId,actual})
 }
 console.log(JSON.stringify(out,null,2))
})().catch(e=>{console.error(e);process.exitCode=2})`),{metrics:{cases:a.length,passed:o,pending:c}}}function wm(e,t){function i(a){return yt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,range:400,skills:i(e),observed:[]};return Ji(r),r}var Am={schema:Qs,run:Ji,compile:Mm,revise:bm,fromForge:wm};typeof Cn<"u"&&(Cn.exports=Am)});var io=se((v0,Tn)=>{"use strict";function Qe(e,t){if(!e)throw Error(t)}var Cm=e=>new Set(e).size===e.length;function En(e,t,i="$"){let n=(r,a)=>Qe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))En(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>En(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Em=e=>Math.round(e*1e6)/1e6,Tm=(e,t)=>Qe(Cm(e.map(i=>i[t])),"Duplicate "+t),Im=e=>(Tm(e,"id"),new Map(e.map(t=>[t.id,t])));function $i(e){En(e,to);let t=[],i=[],n={},c=Pm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Em(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Nm(e){let{artifacts:t,...i}=$i(e);return{"engine/input.json":e,"review.json":i,...t}}function Dm(e,t){Qe(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Qe(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Qe(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Qe(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return $i(i),i}var to={type:"object",properties:{version:{const:1},maxWidth:{type:"integer",minimum:1,maximum:5e3},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},translations:{type:"array",items:{type:"object",properties:{skill:{type:"string",maxLength:500,pattern:"\\S"},locale:{enum:["ko","en","ja","zh"]},label:{type:"string",maxLength:500,pattern:"\\S"},template:{type:"string",maxLength:500,pattern:"\\S"},displayed:{type:"string",maxLength:500}},required:["skill","locale","label","template","displayed"],additionalProperties:!1},minItems:0,maxItems:3e3}},required:["version","maxWidth","skills","translations"],additionalProperties:!1};function Pm(e,{flag:t,point:i,file:n}){let r=Im(e.skills),a=[],o=new Set;for(let s of e.translations){let u=r.get(s.skill),h=s.skill+"."+s.locale;Qe(u,"Unknown skill "+s.skill),Qe(!o.has(h),"Duplicate translation "+h),o.add(h);let d={name:s.label,damage:u.damage,mana:u.mana,hits:u.hits,seconds:u.cooldownMs/1e3},m=s.template.replace(/\{([^{}]*)\}/g,(g,y)=>Object.hasOwn(d,y)?d[y]:g);/[{}]/.test(m)&&t("TOKEN",h,m);for(let g of Object.keys(d))s.template.includes("{"+g+"}")||t("OMITTED",h,g);let p=[...m].reduce((g,y)=>g+(/\p{Mark}/u.test(y)?0:y.codePointAt(0)>255?2:1),0);p>e.maxWidth&&t("WIDTH",h,p),s.displayed&&m!==s.displayed&&t("MISMATCH",h,{expected:m,actual:s.displayed}),a.push({skill:u.id,locale:s.locale,text:m,width:p}),i(h,p,m)}for(let s of r.keys())for(let u of["ko","en","ja","zh"])o.has(s+"."+u)||t("MISSING",s,u);let c={ko:"{name} \uD53C\uD574 {damage} \xD7 {hits}\uD68C \xB7 \uB9C8\uB098 {mana} \xB7 {seconds}\uCD08",en:"{name} {damage} \xD7 {hits} hits \xB7 {mana} MP \xB7 {seconds}s",ja:"{name} {damage} \xD7 {hits}\u56DE \xB7 MP {mana} \xB7 {seconds}\u79D2",zh:"{name} \u4F24\u5BB3 {damage} \xD7 {hits}\u6B21 \xB7 \u6CD5\u529B {mana} \xB7 {seconds}\u79D2"},l=[];for(let s of e.skills)for(let u of Object.keys(c))o.has(s.id+"."+u)||l.push({skill:s.id,locale:u,label:s.name,template:c[u],displayed:""});return n("strings.json",a),n("all-locales.json",{...e,translations:[...e.translations,...l]}),{metrics:{skills:r.size,strings:a.length,longest:Math.max(...a.map(s=>s.width))}}}function km(e,t){function i(a){return Qe(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,maxWidth:65,skills:i(e),translations:[]};return $i(r),r}var Lm={schema:to,run:$i,compile:Nm,revise:Dm,fromForge:km};typeof Tn<"u"&&(Tn.exports=Lm)});var no=se((y0,Nn)=>{"use strict";function Ft(e,t){if(!e)throw Error(t)}function In(e,t,i="$"){let n=(r,a)=>Ft(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))In(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>In(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Rm=e=>Math.round(e*1e6)/1e6;function Ki(e){In(e,ro);let t=[],i=[],n={},c=zm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Rm(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Om(e){let{artifacts:t,...i}=Ki(e);return{"engine/input.json":e,"review.json":i,...t}}function Um(e,t){Ft(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Ft(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Ft(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Ft(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Ki(i),i}var ro={type:"object",properties:{version:{const:1},fps:{type:"number",minimum:1,maximum:1e3},durationMs:{type:"integer",minimum:1,maximum:6e5},toleranceMs:{type:"number",minimum:0,maximum:1e9},cues:{type:"array",items:{type:"object",properties:{group:{type:"string",maxLength:500,pattern:"\\S"},track:{enum:["animation","hit","audio","vfx"]},ms:{type:"integer",minimum:0,maximum:1e9},offsetMs:{type:"integer",minimum:-6e5,maximum:6e5}},required:["group","track","ms","offsetMs"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","fps","durationMs","toleranceMs","cues"],additionalProperties:!1};function zm(e,{flag:t,point:i,file:n}){let r=new Map,a=[];for(let o of e.cues)r.has(o.group)||r.set(o.group,[]),r.get(o.group).push(o);for(let[o,c]of r){let l=c.filter(s=>s.track==="hit");l.length!==1&&t("HIT_COUNT",o,l.length);for(let s of["animation","vfx","audio"])c.some(u=>u.track===s)||t("MISSING",o,s);for(let s of c){let u=Math.round(s.ms*e.fps/1e3),h=l.length===1?l[0].ms+s.offsetMs:null,d=h===null?null:s.ms-h;(s.ms>=e.durationMs||h!==null&&(h<0||h>=e.durationMs))&&t("OUTSIDE",o,s.track),s.track==="hit"&&s.offsetMs!==0&&t("HIT_OFFSET",o,s.offsetMs),d!==null&&Math.abs(d)>e.toleranceMs&&t("DRIFT",o+"."+s.track,d),a.push({...s,frame:u,driftMs:d,suggestedMs:h})}}a.sort((o,c)=>o.ms-c.ms);for(let o of a)i(o.group+" \xB7 "+o.track,o.ms,"F"+o.frame+" / \u0394 "+(o.driftMs??"?")+" ms");return n("timeline.json",a),n("aligned.json",{...e,cues:a.map(({suggestedMs:o,driftMs:c,frame:l,...s})=>({...s,ms:s.track==="hit"||o===null||o<0||o>=e.durationMs?s.ms:o}))}),{metrics:{groups:r.size,cues:a.length,maxDrift:Math.max(...a.map(o=>Math.abs(o.driftMs??0)))}}}function Fm(e,t){function i(a){return Ft(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let n=i(e),r={version:1,fps:60,durationMs:Math.max(...e.skills.map(a=>a.endMs)),toleranceMs:35,cues:e.skills.flatMap(a=>Array.from({length:a.hits},(o,c)=>({group:a.id+"_"+c,track:"hit",ms:a.delayMs+c*a.intervalMs,offsetMs:0})))};return Ki(r),r}var Bm={schema:ro,run:Ki,compile:Om,revise:Um,fromForge:Fm};typeof Nn<"u"&&(Nn.exports=Bm)});var so=se((_0,Pn)=>{"use strict";function De(e,t){if(!e)throw Error(t)}var Hm=e=>new Set(e).size===e.length;function Dn(e,t,i="$"){let n=(r,a)=>De(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Dn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Dn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Bt=e=>Math.round(e*1e6)/1e6,Vm=(e,t)=>De(Hm(e.map(i=>i[t])),"Duplicate "+t),jm=e=>(Vm(e,"id"),new Map(e.map(t=>[t.id,t])));function Qi(e){Dn(e,ao);let t=[],i=[],n={},c=qm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Bt(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Gm(e){let{artifacts:t,...i}=Qi(e);return{"engine/input.json":e,"review.json":i,...t}}function Wm(e,t){De(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;De(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];De(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(De(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Qi(i),i}var ao={type:"object",properties:{version:{const:1},manaPerSec:{type:"number",minimum:0,maximum:1e9},maxSize:{type:"integer",minimum:2,maximum:3},limit:{type:"integer",minimum:1,maximum:500},warningPct:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4},uptimePct:{type:"number",minimum:0,maximum:100}},required:["id","name","damage","mana","cooldownMs","hits","uptimePct"],additionalProperties:!1},minItems:1,maxItems:500},effects:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:500,pattern:"\\S"},to:{type:"string",maxLength:500,pattern:"\\S"},bonusPct:{type:"number",minimum:-100,maximum:1e3}},required:["from","to","bonusPct"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","manaPerSec","maxSize","limit","warningPct","skills","effects"],additionalProperties:!1};function qm(e,{flag:t,point:i,file:n}){let r=jm(e.skills),a=new Map;for(let m of e.effects){De(r.has(m.from)&&r.has(m.to)&&m.from!==m.to,"Unknown or self effect");let p=JSON.stringify([m.from,m.to]);De(!a.has(p),"Duplicate edge"),a.set(p,m.bonusPct)}let o=e.skills.length;De(e.maxSize===2||o<=120,"Triples support at most 120 skills. Use pairs for up to 500."),De(o>=2,"Two skills required");let c=e.skills.map(m=>{De(m.cooldownMs>0,"Positive cooldown required");let p=m.uptimePct*10/m.cooldownMs;return{...m,base:p*m.damage*m.hits,cost:p*m.mana}}),l=0,s=0,u=[],h=[];function d(m){l++;let p=m.reduce((v,_)=>v+_.cost,0),g=p?Math.min(1,e.manaPerSec/p):1,y=0,M=0;for(let v of m){let _=0;for(let C of m)C!==v&&(_+=(a.get(JSON.stringify([C.id,v.id]))||0)*C.uptimePct/100);y+=v.base*g,M+=v.base*g*Math.max(0,1+_/100)}let b=y?(M/y-1)*100:0;b>e.warningPct+1e-8&&s++,b>0&&(h.length<e.limit||b>h.at(-1).gainPct)&&(h.push({members:m.map(v=>v.id),gainPct:Bt(b),dps:Bt(M)}),h.sort((v,_)=>_.gainPct-v.gainPct),h.length>e.limit&&h.pop()),(u.length<e.limit||M>u.at(-1).dps)&&(u.push({members:m.map(v=>v.id),dps:M,base:y,gainPct:Bt(b),manaScale:Bt(g)}),u.sort((v,_)=>_.dps-v.dps),u.length>e.limit&&u.pop())}for(let m=0;m<o;m++)for(let p=m+1;p<o;p++)if(d([c[m],c[p]]),e.maxSize===3)for(let g=p+1;g<o;g++)d([c[m],c[p],c[g]]);for(let m of u)i(m.members.join(" + "),m.dps,m.gainPct+"% \xB7 MP \xD7"+m.manaScale);return s&&t("AMPLIFIED","all",s),n("ranking.json",u),n("amplifiers.json",h),{metrics:{tested:l,alerts:s,bestDps:Bt(u[0].dps)},top:u}}function Xm(e,t){function i(a){return De(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let n=i(e),r={version:1,manaPerSec:20,maxSize:n.length<=120?3:2,limit:12,warningPct:30,skills:n.map(a=>({...a,uptimePct:100})),effects:[]};return Qi(r),r}var Ym={schema:ao,run:Qi,compile:Gm,revise:Wm,fromForge:Xm};typeof Pn<"u"&&(Pn.exports=Ym)});var lo=se((x0,Rn)=>{"use strict";function Ve(e,t){if(!e)throw Error(t)}function kn(e,t,i="$"){let n=(r,a)=>Ve(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))kn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>kn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Ln=e=>Math.round(e*1e6)/1e6;function On(e){kn(e,oo);let t=[],i=[],n={},c=$m(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Ln(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Zm(e){let{artifacts:t,...i}=On(e);return{"engine/input.json":e,"review.json":i,...t}}function Jm(e,t){Ve(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Ve(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Ve(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Ve(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return On(i),i}var oo={type:"object",properties:{version:{const:1},width:{type:"integer",minimum:1,maximum:80},height:{type:"integer",minimum:1,maximum:80},startX:{type:"integer",minimum:0,maximum:1e9},startY:{type:"integer",minimum:0,maximum:1e9},stepMs:{type:"integer",minimum:1,maximum:1e4},speed:{type:"number",minimum:0,maximum:1e4},steps:{type:"integer",minimum:1,maximum:300},radius:{type:"number",minimum:0,maximum:1e9},hazards:{type:"array",items:{type:"object",properties:{shape:{enum:["circle","cone","beam","projectile","homing"]},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},size:{type:"number",minimum:0,maximum:1e9},angle:{type:"number",minimum:-360,maximum:360},spread:{type:"number",minimum:0,maximum:360},warningMs:{type:"integer",minimum:0,maximum:1e9},startMs:{type:"integer",minimum:0,maximum:1e9},endMs:{type:"integer",minimum:0,maximum:1e9}},required:["shape","x","y","size","angle","spread","warningMs","startMs","endMs"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","width","height","startX","startY","stepMs","speed","steps","radius","hazards"],additionalProperties:!1};function $m(e,{flag:t,point:i,file:n}){let{width:r,height:a,startX:o,startY:c,stepMs:l,speed:s,radius:u}=e;Ve(o<r&&c<a,"Start outside arena"),Ve(e.steps*r*a*e.hazards.length<=6e6,"Reduce grid, attacks or steps");for(let _ of e.hazards)Ve(_.warningMs<=_.startMs&&_.startMs<_.endMs,"Invalid warning or attack time"),(_.startMs%l||_.endMs%l)&&t("SUBSTEP",_.shape,"Align activity to grid or lower stepMs"),_.endMs>e.steps*l+l&&t("TRUNCATED",_.shape,_.endMs);function h(_,C,f){return e.hazards.some(x=>{if(x.shape==="homing"||f<x.startMs||f>=x.endMs)return!1;let w=x.angle*Math.PI/180,A=_-x.x,S=C-x.y,I=A*Math.cos(w)+S*Math.sin(w),k=Math.abs(S*Math.cos(w)-A*Math.sin(w));if(x.shape==="circle")return Math.hypot(A,S)<=x.size+u;if(x.shape==="beam")return I>=-u&&I<=x.size+u&&k<=x.spread/2+u;if(x.shape==="cone"){let H=Math.atan2(k,I),D=Math.hypot(A,S);return D<=x.size+u&&(D<=u||H<=x.spread*Math.PI/360+Math.asin(u/D))}return Math.hypot(_-(x.x+Math.cos(w)*x.spread*(f-x.startMs)/1e3),C-(x.y+Math.sin(w)*x.spread*(f-x.startMs)/1e3))<=x.size+u})}let d=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],m=e.hazards.filter(_=>_.shape==="homing");Ve(m.length<=4,"At most four homing orbs");let p=0;Math.abs(s*l-1e3)>1e-6&&t("GRID_SPEED","cells/step",s*l/1e3);let g=new Map([[c*r+o,null]]),y=[],M=0,b=null;for(let _=0;_<=e.steps;_++){let C=new Map,f=_*l,x=[];for(let A=0;A<r*a;A++)h(A%r,Math.floor(A/r),f)&&x.push(A);let w=new Set(x);for(let[A,S]of g)for(let[I,k]of _&&Math.floor(_*s*l/1e3)>Math.floor((_-1)*s*l/1e3)?d:[[0,0]]){let H=S?S.y*r+S.x:A;Ve(++p<=1e6,"Homing search limit: reduce horizon or grid");let D=H%r+I,P=Math.floor(H/r)+k,G=P*r+D;if(D<0||D>=r||P<0||P>=a||w.has(G))continue;let q=m.map((B,R)=>{if(f<B.startMs||f>=B.endMs)return null;let L=S?.orbs[R]||{x:B.x,y:B.y},O=Math.hypot(D-L.x,P-L.y),z=O?Math.min(1,B.spread*Math.min(l,f-B.startMs)/1e3/O):0;return{x:Ln(L.x+z*(D-L.x)),y:Ln(L.y+z*(P-L.y))}});if(q.some((B,R)=>B&&Math.hypot(B.x-D,B.y-P)<=m[R].size+u))continue;let X=m.length?G+":"+JSON.stringify(q):G;C.has(X)||C.set(X,{x:D,y:P,ms:f,parent:S,orbs:q})}!C.size&&b===null&&(b=f,t("NO_ROUTE",f,"No reachable safe cell")),M=Math.max(M,w.size),y.push({ms:f,danger:x,reachable:new Set([...C.values()].map(A=>A.y*r+A.x)).size}),i(f+" ms",C.size,w.size+" danger"),g=C}let v=[];for(let _=g.values().next().value;_;_=_.parent)v.unshift({x:_.x,y:_.y,ms:_.ms,orbs:_.orbs});return n("route.json",v),{metrics:{route:v.length,blockedMs:b??"\u2014",peakCells:M},route:v,frames:y}}var Km={schema:oo,run:On,compile:Zm,revise:Jm};typeof Rn<"u"&&(Rn.exports=Km)});var uo=se((M0,zn)=>{"use strict";function Ht(e,t){if(!e)throw Error(t)}function Un(e,t,i="$"){let n=(r,a)=>Ht(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Un(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Un(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var er=e=>Math.round(e*1e6)/1e6;function Fn(e){Un(e,co);let t=[],i=[],n={},c=tf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:er(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Qm(e){let{artifacts:t,...i}=Fn(e);return{"engine/input.json":e,"review.json":i,...t}}function ef(e,t){Ht(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Ht(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Ht(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Ht(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Fn(i),i}var co={type:"object",properties:{version:{const:1},targetFps:{type:"number",minimum:1,maximum:1e3},particleLimit:{type:"number",minimum:0,maximum:1e9},drawLimit:{type:"number",minimum:0,maximum:1e9},frames:{type:"array",items:{type:"object",properties:{frame:{type:"integer",minimum:0,maximum:1e9},ms:{type:"number",minimum:1e-5,maximum:1e9},cpuMs:{type:"number",minimum:0,maximum:1e9},gpuMs:{type:"number",minimum:0,maximum:1e9},particles:{type:"integer",minimum:0,maximum:1e9},draws:{type:"integer",minimum:0,maximum:1e9},active:{type:"string",maxLength:500}},required:["frame","ms","cpuMs","gpuMs","particles","draws","active"],additionalProperties:!1},minItems:1,maxItems:1e5}},required:["version","targetFps","particleLimit","drawLimit","frames"],additionalProperties:!1};function tf(e,{flag:t,point:i,file:n}){let r=1e3/e.targetFps,a=e.frames.map(g=>g.ms).sort((g,y)=>g-y),o=g=>a[Math.ceil(g*a.length)-1],c=0,l=0,s=0,u=0,h=-1,d=new Map,m=[];for(let g of e.frames){Ht(g.frame>h,"Frame indices must strictly increase"),g.frame!==h+1&&(l=0),h=g.frame,u+=g.ms;let y=g.ms>r;y&&c++,l=y?l+1:0,s=Math.max(l,s);let M=[];y&&M.push("FRAME"),g.draws>e.drawLimit&&M.push("DRAWS"),g.particles>e.particleLimit&&M.push("PARTICLES"),M.length&&m.push({frame:g.frame,reasons:M,ms:g.ms,cpuMs:g.cpuMs,gpuMs:g.gpuMs});for(let b of new Set(g.active.split(",").map(v=>v.trim()).filter(Boolean))){let v=d.get(b)||{id:b,frames:0,slow:0,total:0};v.frames++,v.total+=g.ms,y&&v.slow++,d.set(b,v)}i("#"+g.frame,g.ms,g.active+" \xB7 "+(M.join(" / ")||"OK"))}m.length&&t("OVER_BUDGET","frames",m.length);let p=[...d.values()].map(g=>({id:g.id,frames:g.frames,meanMs:er(g.total/g.frames),slowPct:er(g.slow*100/g.frames)}));return n("overruns.json",m),n("by-effect.json",p),{metrics:{avgFPS:er(1e3*a.length/u),p95ms:o(.95),slow:c},p99ms:o(.99),budgetMs:r,longest:s,summary:p}}var rf={schema:co,run:Fn,compile:Qm,revise:ef};typeof zn<"u"&&(zn.exports=rf)});var mo=se((b0,Vn)=>{"use strict";function ye(e,t){if(!e)throw Error(t)}var nf=e=>new Set(e).size===e.length;function Bn(e,t,i="$"){let n=(r,a)=>ye(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Bn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Bn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Hn=e=>Math.round(e*1e6)/1e6,af=(e,t)=>ye(nf(e.map(i=>i[t])),"Duplicate "+t);function jn(e){Bn(e,ho);let t=[],i=[],n={},c=cf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Hn(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function sf(e){let{artifacts:t,...i}=jn(e);return{"engine/input.json":e,"review.json":i,...t}}function of(e,t){ye(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;ye(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];ye(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(ye(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return jn(i),i}var ho={type:"object",properties:{version:{const:1},expression:{type:"string",maxLength:500,pattern:"\\S"},axis:{type:"string",maxLength:500,pattern:"\\S"},start:{type:"number",minimum:-1e9,maximum:1e9},end:{type:"number",minimum:-1e9,maximum:1e9},step:{type:"number",minimum:1e-7,maximum:1e9},expected:{enum:["increasing","decreasing","any"]},maxJump:{type:"number",minimum:0,maximum:1e9},variables:{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},value:{type:"number",minimum:-1e9,maximum:1e9}},required:["name","value"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","expression","axis","start","end","step","expected","maxJump","variables"],additionalProperties:!1};function lf(e){let t=e.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z_]\w*|\S/g)||[];ye(t.length&&t.length<=200,"Use 1..200 tokens");let i=0,n={"+":[1,(s,u)=>s+u],"-":[1,(s,u)=>s-u],"*":[2,(s,u)=>s*u],"/":[2,(s,u)=>s/u],"%":[2,(s,u)=>s%u],"^":[4,(s,u)=>s**u]},r={min:[2,Math.min],max:[2,Math.max],abs:[1,Math.abs],floor:[1,Math.floor],ceil:[1,Math.ceil],sqrt:[1,Math.sqrt],round:[1,Math.round],clamp:[3,(s,u,h)=>Math.min(h,Math.max(u,s))]},a=s=>(ye(Number.isFinite(s),"Non-finite result"),s);function o(s){ye(t[i++]===s,"Expected "+s+" at token "+i)}function c(s=0){let u=t[i++],h;if(u==="(")h=c(),o(")");else if(u==="-"||u==="+"){let d=c(3);h=m=>u==="-"?-d(m):d(m)}else if(Number.isFinite(Number(u)))h=()=>Number(u);else if(u&&/^[A-Za-z_]\w*$/.test(u))if(t[i]==="("){ye(Object.hasOwn(r,u),"Unknown function "+u),i++;let[d,m]=r[u],p=[c()];for(;t[i]===",";)i++,p.push(c());o(")"),ye(p.length===d,"Arity of "+u),h=g=>a(m(...p.map(y=>y(g))))}else h=d=>a(d.get(u));else throw Error("Unexpected token "+String(u));for(;Object.hasOwn(n,t[i])&&n[t[i]][0]>=s;){let d=t[i++],[m,p]=n[d],g=h,y=c(m+(d==="^"?0:1));h=M=>a(p(g(M),y(M)))}return h}let l=c();return ye(i===t.length,"Unexpected trailing token"),l}function cf(e,{flag:t,point:i,file:n}){af(e.variables,"name");let r=new Map(e.variables.map(d=>[d.name,d.value]));ye(r.has(e.axis)&&e.start<=e.end,"Invalid sweep axis or bounds"),ye(e.variables.every(d=>/^[A-Za-z_]\w*$/.test(d.name)),"Invalid variable name");let a=lf(e.expression),o=Math.floor((e.end-e.start)/e.step+1e-10)+1;ye(o<=10001,"Max 10001 samples");let c=null,l=null,s=null,u=null;try{u=a(r)}catch{t("INVALID_BASE",e.axis,r.get(e.axis))}let h=[];for(let d=0;d<o;d++){let m=e.start+d*e.step;r.set(e.axis,m);let p;try{p=a(r),ye(Math.abs(p)<=1e15,"Magnitude exceeds 1e15")}catch(y){t("DOMAIN",m,y.message),h.push({x:m,y:null}),c=null;continue}p<0&&t("NEGATIVE",m,p);let g=c===null?0:p-c;(e.expected==="increasing"&&g<0||e.expected==="decreasing"&&g>0)&&t("REVERSAL",m,g),Math.abs(g)>e.maxJump&&t("JUMP",m,g),l=l===null?p:Math.min(l,p),s=s===null?p:Math.max(s,p),h.push({x:m,y:p,delta:g}),i(e.axis+" "+Hn(m),p,"\u0394 "+Hn(g)),c=p}return n("sweep.json",h),{metrics:{current:u??"\u2014",min:l??"\u2014",max:s??"\u2014"}}}var uf={schema:ho,run:jn,compile:sf,revise:of};typeof Vn<"u"&&(Vn.exports=uf)});var fo=se((S0,Wn)=>{"use strict";function lt(e,t){if(!e)throw Error(t)}var hf=e=>new Set(e).size===e.length;function tr(e,t,i="$"){let n=(r,a)=>lt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))tr(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>tr(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Gn=e=>Math.round(e*1e6)/1e6,df=(e,t)=>lt(hf(e.map(i=>i[t])),"Duplicate "+t),mf=e=>(df(e,"id"),new Map(e.map(t=>[t.id,t])));function ir(e){tr(e,qn);let t=[],i=[],n={},c=gf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Gn(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function ff(e){let{artifacts:t,...i}=ir(e);return{"engine/input.json":e,"review.json":i,...t}}function pf(e,t){lt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;lt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];lt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(lt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return ir(i),i}var qn={type:"object",properties:{version:{const:1},source:{enum:["unity","godot","unreal"]},target:{enum:["unity","godot","unreal"]},pixelsPerMeter:{type:"number",minimum:.001,maximum:1e7},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},z:{type:"number",minimum:-1e12,maximum:1e12},radius:{type:"number",minimum:0,maximum:1e9},cooldown:{type:"number",minimum:0,maximum:1e12},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","x","y","z","radius","cooldown","damage","mana","hits"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","source","target","pixelsPerMeter","skills"],additionalProperties:!1};function gf(e,{flag:t,point:i,file:n}){mf(e.skills);let r={unity:1,godot:e.pixelsPerMeter,unreal:100};function a(s,u,h){let d=r[u],m=r[h];lt(u==="unreal"?s.y===0:s.z===0,s.id+": non-planar coordinates");let p=s.x/d,g=u==="unreal"?s.z/d:u==="godot"?-s.y/d:s.y/d,y=u==="godot"?s.cooldown/1e3:s.cooldown;return{...s,x:p*m,y:h==="unreal"?0:(h==="godot"?-g:g)*m,z:h==="unreal"?g*m:0,radius:s.radius*m/d,cooldown:h==="godot"?y*1e3:y}}let o=0,c=e.skills.map(s=>{let u=a(s,e.source,e.target),h=a(u,e.target,e.source),d=Math.max(...["x","y","z","radius","cooldown"].map(m=>Math.abs(s[m]-h[m])));return o=Math.max(d,o),d>1e-7&&t("PRECISION",s.id,d),i(s.name,u.radius,"("+[u.x,u.y,u.z].map(Gn).join(", ")+")"),u});e.source===e.target&&t("NO_CHANGE",e.source,"Same source and target");let l={...e,source:e.target,target:e.source,skills:c};return tr(l,qn),n("converted.json",l),n("mapping.json",{from:e.source,to:e.target,pixelsPerMeter:e.pixelsPerMeter,roundTripMaxError:o,fields:["x","y","z","radius","cooldown"]}),{metrics:{rows:c.length,distanceScale:Gn(r[e.target]/r[e.source]),maxError:o},converted:l}}function vf(e,t){function i(a){return lt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let n=i(e),r={version:1,source:"unity",target:"godot",pixelsPerMeter:100,skills:e.skills.map(({id:a,name:o,x:c,y:l,radius:s,cooldownMs:u,damage:h,mana:d,hits:m})=>({id:a,name:o,x:c,y:l,z:0,radius:s,cooldown:u/1e3,damage:h,mana:d,hits:m}))};return ir(r),r}var yf={schema:qn,run:ir,compile:ff,revise:pf,fromForge:vf};typeof Wn<"u"&&(Wn.exports=yf)});var go=se((w0,Xn)=>{"use strict";function _e(e,t){if(!e)throw Error(t)}var _f=e=>new Set(e).size===e.length;function rr(e,t,i="$"){let n=(r,a)=>_e(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))rr(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>rr(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Vt=e=>Math.round(e*1e6)/1e6,xf=(e,t)=>_e(_f(e.map(i=>i[t])),"Duplicate "+t),po=e=>(xf(e,"id"),new Map(e.map(t=>[t.id,t])));function Yn(e){rr(e,Zn);let t=[],i=[],n={},c=Sf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Vt(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Mf(e){let{artifacts:t,...i}=Yn(e);return{"engine/input.json":e,"review.json":i,...t}}function bf(e,t){_e(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;_e(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];_e(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(_e(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Yn(i),i}var Zn={type:"object",properties:{version:{const:1},voiceLimit:{type:"integer",minimum:1,maximum:500},ceilingDb:{type:"number",minimum:-80,maximum:0},cues:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},ms:{type:"integer",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},gainDb:{type:"number",minimum:-100,maximum:30},peakDb:{type:"number",minimum:-100,maximum:12},pan:{type:"number",minimum:-1,maximum:1}},required:["id","ms","durationMs","gainDb","peakDb","pan"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","voiceLimit","ceilingDb","cues"],additionalProperties:!1};function Sf(e,{flag:t,point:i,file:n}){po(e.cues),_e(e.cues.every(m=>!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i.test(m.id)),"Reserved device name");let r=[];for(let m of e.cues){let p=10**((m.peakDb+m.gainDb)/20),g=p*Math.min(1,1-m.pan),y=p*Math.min(1,1+m.pan);r.push({ms:m.ms,L:g,R:y,id:m.id,sign:1},{ms:m.ms+m.durationMs,L:-g,R:-y,id:m.id,sign:-1})}r.sort((m,p)=>m.ms-p.ms||m.sign-p.sign);let a=0,o=0,c=0,l=0,s=0,u=new Set,h=[];for(let m=0;m<r.length;m++){let p=r[m];p.sign===1?u.add(p.id):u.delete(p.id),a+=p.L,o+=p.R;let g=r[m+1]?.ms;if(!g||p.ms===g)continue;let y=Math.max(0,a,o),M=y>1e-10?Vt(20*Math.log10(y)):null;c=Math.max(c,y),l=Math.max(l,u.size),u.size>e.voiceLimit&&t("VOICES",p.ms,u.size),M!==null&&M>e.ceilingDb&&(t("HEADROOM",p.ms,M),s+=g-p.ms),h.push({ms:p.ms,end:g,active:[...u],peakBoundDb:M}),i(p.ms+" ms",y,(M??"\u2212\u221E")+" dB \xB7 "+[...u].join(", "))}let d=Vt(20*Math.log10(c));return n("segments.json",h),{metrics:{voices:l,peakDb:d,overMs:s},suggestedTrimDb:Math.min(0,Vt(e.ceilingDb-d))}}function wf(e){let t=new DataView(e),i=s=>t.getUint16(s,!0),n=s=>t.getUint32(s,!0),r=s=>String.fromCharCode(...new Uint8Array(e,s,4));_e(r(0)==="RIFF"&&r(8)==="WAVE","Expected RIFF/WAVE");let a,o,c,l;for(let s=12;s+8<=t.byteLength;){let u=n(s+4);_e(s+8+u<=t.byteLength,"Truncated WAV"),r(s)==="fmt "&&(_e(u>=16&&i(s+8)===1&&i(s+22)===16,"Use signed PCM16 WAV"),o=i(s+10),a=n(s+12)),r(s)==="data"&&(c=s+8,l=u),s+=8+u+u%2}return _e(a>=8e3&&a<=192e3&&(o===1||o===2)&&l&&l%(2*o)===0,"Invalid sample format"),{rate:a,count:l/(o*2),read:(s,u)=>t.getInt16(c+2*(s*o+Math.min(u,o-1)),!0)/32768}}function Af(e,t){rr(e,Zn),po(e.cues);let i=e.cues.map(d=>(_e(t.has(d.id),"Missing "+d.id+".wav"),wf(t.get(d.id)))),n=i[0].rate;_e(i.every(d=>d.rate===n),"Sample rates must match");let r=Math.ceil(Math.max(...e.cues.map(d=>d.ms+d.durationMs))*n/1e3);_e(r<=12e6,"Mix exceeds 12M sample frames");let a=new Float32Array(r),o=new Float32Array(r),c=0;for(let[d,m]of e.cues.entries()){let p=Math.round(m.ms*n/1e3),g=i[d],y=Math.min(g.count,Math.round(m.durationMs*n/1e3));c+=y,_e(c<=5e7,"Too many overlapping samples");let M=10**(m.gainDb/20);for(let b=0;b<y;b++)a[p+b]+=M*g.read(b,0)*Math.min(1,1-m.pan),o[p+b]+=M*g.read(b,1)*Math.min(1,1+m.pan)}let l=0,s=0,u=0,h=0;for(let d=0;d<r;d++){let m=Math.max(Math.abs(a[d]),Math.abs(o[d]));m>l&&(l=m,s=d),m>10**(e.ceilingDb/20)&&u++,m>=1&&h++}return{status:u?"review":"valid",rate:n,sampleFrames:r,peak:l,peakDb:l?Vt(20*Math.log10(l)):null,peakMs:Vt(1e3*s/n),over:u,clipped:h}}var Cf={schema:Zn,run:Yn,compile:Mf,revise:bf,mix:Af};typeof Xn<"u"&&(Xn.exports=Cf)});var xo=se((A0,$n)=>{"use strict";function _t(e,t){if(!e)throw Error(t)}var Ef=e=>new Set(e).size===e.length;function Jn(e,t,i="$"){let n=(r,a)=>_t(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Jn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Jn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var yo=e=>Math.round(e*1e6)/1e6,Tf=(e,t)=>_t(Ef(e.map(i=>i[t])),"Duplicate "+t),vo=e=>(Tf(e,"id"),new Map(e.map(t=>[t.id,t])));function nr(e){Jn(e,_o);let t=[],i=[],n={},c=Df(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:yo(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function If(e){let{artifacts:t,...i}=nr(e);return{"engine/input.json":e,"review.json":i,...t}}function Nf(e,t){_t(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;_t(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];_t(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(_t(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return nr(i),i}var _o={type:"object",properties:{version:{const:1},tolerancePct:{type:"number",minimum:0,maximum:1e9},before:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500},after:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","tolerancePct","before","after"],additionalProperties:!1};function Df(e,{flag:t,point:i,file:n}){let r=vo(e.before),a=vo(e.after),o=[],c=h=>h.cooldownMs?1e3*h.hits*h.damage/h.cooldownMs:null,l=0,s=0,u=0;for(let h of new Set([...r.keys(),...a.keys()])){let d=r.get(h),m=a.get(h);if(!d||!m){d?(s++,t("REMOVED",h,d.name)):l++,o.push({id:h,kind:d?"removed":"added",value:d||m}),i(h,0,d?"REMOVED":"ADDED");continue}let p=[];for(let M of["name","damage","hits","cooldownMs","mana","nominalDps"]){let b=M==="nominalDps"?c(d):d[M],v=M==="nominalDps"?c(m):m[M];if(b===v)continue;let _=typeof b=="number"&&typeof v=="number"&&b!==0?yo((v/b-1)*100):null;if(p.push({k:M,before:b,after:v,pct:_}),M!=="name"&&(_===null||Math.abs(_)>e.tolerancePct)){let C=M==="mana"||M==="cooldownMs"?v>b:v<b;t(_===null?"BASELINE_CHANGE":C?"REGRESSION":"INCREASE",h+"."+M,{before:b,after:v,pct:_})}}p.length&&(u++,o.push({id:h,kind:"changed",diff:p}));let g=c(d),y=c(m);i(h,g&&y!==null?(y/g-1)*100:0,p.map(M=>M.k).join(", ")||"=")}return n("changes.json",o),{metrics:{added:l,removed:s,changed:u},changes:o}}function Pf(e,t){function i(a){return _t(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,tolerancePct:10,before:i(e),after:i(t)};return nr(r),r}var kf={schema:_o,run:nr,compile:If,revise:Nf,fromForge:Pf};typeof $n<"u"&&($n.exports=kf)});var zf=se((C0,wo)=>{var Mo=Kn();Qn();var ct={SkillFlare3D:Is(),SkillJudge:Ns(),SkillBalanceLab:Ds(),SkillForgeAI:Rs(),SkillCombo:zs(),SkillEvolution:Vs(),SkillReadability:Xs(),SkillTrace:Zs(),SkillStatusLab:$s(),SkillTest:eo(),SkillTooltipAI:io(),SkillTimeline:no(),SkillSynergy:so(),SkillBossLab:lo(),SkillPerformance:uo(),SkillFormula:mo(),SkillMigration:fo(),SkillAudio:go(),SkillRegression:xo()},Lf=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),bo=Mo.map(e=>e.p);function ar(e,t){if(!bo.includes(e))throw Error("Unknown tool "+e);if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected an input object");if(e==="SkillFlare3D")return{status:"recipe",...ct[e].validate(t)};if(e==="SkillFlare"){if(!t.id&&!t.layers)throw Error("Missing effect");return{status:"recipe",recipe:globalThis.Flare.recipe(t)}}if(e==="SkillJudge")return ct[e].judge(t);if(e==="SkillBalanceLab"){let i=ct[e].analyze(t),n=i.scenarios.reduce((r,a)=>r+a.rows.filter(o=>o.flags.length).length,0);return{status:n?"review":"valid",flags:n,...i}}return ct[e].run(t)}function So(e){if(e?.version!==1||typeof e.name!="string"||!e.name.trim()||!e.inputs||Array.isArray(e.inputs)||typeof e.inputs!="object")throw Error("Expected SkillStudio project v1");for(let[t,i]of Object.entries(e.inputs))try{ar(t,i)}catch(n){throw Error(t+" \xB7 "+n.message)}return e}function Rf(e){So(e);let t=Object.entries(e.inputs).map(([i,n])=>{let r=ar(i,n);return{tool:i,status:r.status,count:r.flags??r.issues?.length??r.warnings?.length??(r.loop?1:0),metrics:r.metrics||null}});return{name:e.name,rows:t,review:t.filter(i=>["review","failed","loop","inconclusive","needs_image"].includes(i.status)).length,unassigned:bo.filter(i=>!Lf(e.inputs,i))}}function Of(e,t,i){let n=ct.SkillForgeAI.compile(e),r=t||e.skills[0].id;if(!e.skills.some(c=>c.id===r))throw Error("Unknown skill ID");let a={SkillForgeAI:e,SkillFlare:n["flare/"+r+".json"],SkillJudge:n["judge/"+r+".json"],SkillBalanceLab:n["balance/lab.json"],SkillCombo:n["combo/links.json"],SkillEvolution:n["evolution/tree.json"]},o=[];for(let[c,l]of Object.entries(ct))if(l.fromForge)try{if(c==="SkillRegression"){if(!i)continue;a[c]=l.fromForge(i,e)}else c==="SkillFlare3D"?a[c]=l.fromForge(e,r):a[c]=l.fromForge(e)}catch(s){o.push({tool:c,error:s.message})}return{inputs:a,skipped:o,assumptions:n["review.json"].assumptions}}function Uf(e,t){let i=ar(e,t);return e==="SkillReadability"||!ct[e]?.compile?{"review.json":i}:ct[e].compile(t)}wo.exports={registry:Mo,validate:So,batch:Rf,check:ar,derive:Of,compile:Uf}});return zf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
