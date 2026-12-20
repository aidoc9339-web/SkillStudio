"use strict";var Studio=(()=>{var se=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var Wn=se((bp,go)=>{go.exports=[{p:"SkillFlare",title:"SkillFlare",ko:"2D \uC774\uD399\uD2B8 \uC81C\uC791",group:0},{p:"SkillJudge",title:"SkillJudge",ko:"\uD53C\uACA9 \uD310\uC815 \uAC80\uC99D",group:1},{p:"SkillBalanceLab",title:"SkillBalance Lab",ko:"\uC804\uD22C \uBC38\uB7F0\uC2A4",group:2},{p:"SkillForgeAI",title:"SkillForge AI",ko:"\uC2A4\uD0AC \uC124\uACC4",group:0},{p:"SkillCombo",title:"SkillCombo",ko:"\uBB34\uD55C \uC5F0\uACC4",group:1},{p:"SkillEvolution",title:"SkillEvolution",ko:"\uC2A4\uD0AC \uC9C4\uD654",group:0},{p:"SkillReadability",title:"SkillReadability",ko:"\uD654\uBA74 \uAC00\uB9BC",group:3},{p:"SkillTrace",title:"SkillTrace",ko:"\uC804\uD22C \uB85C\uADF8 \uCD94\uC801",group:1},{p:"SkillStatusLab",title:"SkillStatus Lab",ko:"\uC0C1\uD0DC\uC774\uC0C1 \uC2E4\uD5D8\uC2E4",group:1},{p:"SkillTest",title:"SkillTest",ko:"\uC2A4\uD0AC \uD14C\uC2A4\uD2B8 \uC0DD\uC131\uAE30",group:1},{p:"SkillTooltipAI",title:"SkillTooltip AI",ko:"\uC2A4\uD0AC \uC124\uBA85 \uAC80\uC218",group:0},{p:"SkillTimeline",title:"SkillTimeline",ko:"\uC2A4\uD0AC \uD0C0\uC784\uB77C\uC778",group:0},{p:"SkillSynergy",title:"SkillSynergy",ko:"\uC2DC\uB108\uC9C0 \uD0D0\uC0C9",group:2},{p:"SkillBossLab",title:"SkillBoss Lab",ko:"\uBCF4\uC2A4 \uD68C\uD53C \uACBD\uB85C",group:1},{p:"SkillPerformance",title:"SkillPerformance",ko:"\uC774\uD399\uD2B8 \uC131\uB2A5 \uBD84\uC11D",group:3},{p:"SkillFormula",title:"SkillFormula",ko:"\uD53C\uD574 \uACF5\uC2DD \uAC80\uC99D",group:2},{p:"SkillMigration",title:"SkillMigration",ko:"\uC5D4\uC9C4 \uB370\uC774\uD130 \uBCC0\uD658",group:3},{p:"SkillAudio",title:"SkillAudio",ko:"\uD6A8\uACFC\uC74C \uBBF9\uC2A4 \uAC80\uC0AC",group:3},{p:"SkillRegression",title:"SkillRegression",ko:"\uBCC0\uACBD \uC804\uD6C4 \uD68C\uADC0 \uAC80\uC0AC",group:3},{p:"SkillFlare3D",title:"SkillFlare 3D",ko:"3D \uC774\uD399\uD2B8 \uC81C\uC791",group:0}]});var qn=se(()=>{(function(e){let t=[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate","#54daff"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash","#ac82ff"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst","#ff752e"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike","#859eff"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom","#43efaf"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex","#d65eff"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis","#ffc856"],["comet","\uD61C\uC131 \uB099\uD558","Meteor","#ff507e"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut","#36efe8"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare","#ffe4a0"]],i=[["\uC77C\uBC18","Common","#a9b6cf"],["\uACE0\uAE09","Fine","#52eabc"],["\uD76C\uADC0","Rare","#60bdff"],["\uC601\uC6C5","Epic","#c094ff"],["\uC804\uC124","Legendary","#ffb853"],["\uC2E0\uD654","Mythic","#ff799d"]],n=[["fire","\uD654\uC5FC","Fire","#ff7735"],["ice","\uC5BC\uC74C","Ice","#51ddff"],["bolt","\uBC88\uAC1C","Bolt","#ffe66d"],["void","\uC554\uD751","Void","#be65ff"],["leaf","\uC790\uC5F0","Nature","#5affb3"]],r=[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam",0,1],["plasma","\uB1CC\uC5FC","Plasma",0,2],["eclipse","\uD751\uC5FC","Eclipse",0,3],["bloom","\uD64D\uB828","Ember bloom",0,4],["storm","\uBE59\uB8B0","Frost storm",1,2],["obsidian","\uD751\uBE59","Black ice",1,3],["lotus","\uC124\uB828","Snow lotus",1,4],["rift","\uACF5\uD5C8\uB8B0","Rift",2,3],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn",2,4],["venom","\uB3C5\uBB34","Venom",3,4]],a=[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]];function o(p,x,b,A,w){let T=p[x]??b;if(!Number.isInteger(T)||T<A||T>w)throw Error(x+" "+A+"\u2013"+w);return T}function c(p){let x=t.find(A=>A[0]===p.id);if(!x)throw Error("Unknown preset");let b={id:x[0],fusion:p.fusion??"none",motion:p.motion??"still",color:p.color??a.find(A=>A[0]===p.motion)?.[3]??x[3],visible:p.visible??!0,blend:p.blend??"lighter",size:p.size??90};if(!a.some(A=>A[0]===b.motion)||b.fusion!=="none"&&!r.some(A=>A[0]===b.fusion))throw Error("Unknown motion or fusion");if(typeof b.color!="string"||!/^#[0-9a-f]{6}$/i.test(b.color))throw Error("Use #rrggbb");if(typeof b.visible!="boolean"||!["lighter","source-over","screen"].includes(b.blend))throw Error("Invalid layer");if(!Number.isFinite(b.size)||b.size<20||b.size>120)throw Error("Size 20\u2013120");for(let A of[["power",78,0,100],["particles",56,0,120],["start",0,0,99],["end",100,1,100],["angle",0,-180,180],["tier",0,0,5],["opacity",100,0,100],["x",0,-128,128],["y",0,-128,128]])b[A[0]]=o(p,...A);for(let A of[["heading",0,-180,180],["reach",90,10,104],["shots",8,2,16],["spread",80,10,180],["trail",64,0,100]])b[A[0]]=o(p,...A);if(p.phase!==void 0){if(!["cast","attack","echo","finish","aura","state"].includes(p.phase))throw Error("Invalid phase");b.phase=p.phase}if(p.keys!==void 0){if(!Array.isArray(p.keys)||p.keys.length>48)throw Error("Up to 48 keys");if(b.keys=p.keys.map(A=>{let w=A.ease??"linear";if(!["linear","smooth","hold"].includes(w))throw Error("Invalid easing");return{at:o(A,"at",-1,0,1e3),x:o(A,"x",0,-128,128),y:o(A,"y",0,-128,128),scale:o(A,"scale",100,1,300),turn:o(A,"turn",0,-1080,1080),alpha:o(A,"alpha",100,0,100),ease:w}}).sort((A,w)=>A.at-w.at),b.keys.some((A,w)=>w&&A.at===b.keys[w-1].at))throw Error("Duplicate key time")}if(b.start>=b.end)throw Error("Start must precede end");return b}function l(p={}){if(!p||typeof p!="object"||Array.isArray(p))throw Error("Expected recipe");let x=o(p,"frames",24,8,48),b=o(p,"fps",20,6,48),A;if(p.layers!==void 0){if(!Array.isArray(p.layers)||!p.layers.length||p.layers.length>8)throw Error("1\u20138 layers");A=p.layers.map(c)}else{let T=c({id:"nova",...p});A=[T],p.overlay&&A.push(c({...T,id:p.overlay,color:p.tint,start:p.delay??30,size:Math.max(20,T.size*.83),particles:Math.floor(T.particles*.5)}))}let w={frames:x,fps:b,layers:A};if(p.kind!==void 0){if(!["normal","ultimate"].includes(p.kind))throw Error("Invalid kind");w.kind=p.kind}return w}let s=Math.PI*2;function h(p,x){let b=Math.min(x-1,Math.ceil(p.start*x/100));return[b,Math.max(b,Math.ceil(p.end*x/100)-1)]}let u=new WeakMap;function d(p,x){let b={at:x,x:0,y:0,turn:0,scale:100,alpha:100,ease:"linear"};if(!p?.length)return b;let A=p.findIndex(D=>D.at>=x);if(A<=0||p[A].at===x)return{...p[Math.max(0,A<0?p.length-1:A)],at:x};let w=p[A-1],T=p[A],P=(x-w.at)/(T.at-w.at),B=w.ease==="hold"?0:w.ease==="smooth"?P*P*(3-2*P):P;for(let D of["x","y","scale","turn","alpha"])b[D]=w[D]+B*(T[D]-w[D]);return b.ease=w.ease,b}function m(p,x,b,A){p.translate((x.x+b.x)*A/256,(x.y+b.y)*A/256),(b.turn||b.scale!==100)&&(p.translate(A/2,A/2),p.rotate(b.turn*s/360),p.scale(b.scale/100,b.scale/100),p.translate(-A/2,-A/2))}function g(p,x,b,A){for(let w of x.layers){let[T,P]=h(w,x.frames),B=Math.floor(b*x.frames+1e-8);if(!w.visible||!w.opacity||B<T||B>P)continue;let D=_(w.motion)?P===T?.5:(B-T)/(P-T):(b-w.start/100)/(w.end/100-w.start/100),R=d(w.keys,Math.round(1e3*(B-T)/Math.max(1,P-T))),X=w.opacity*R.alpha/100;if(!X)continue;if(X===100&&w.blend==="lighter"){p.save(),m(p,w,R,A),v(p,w,Math.max(0,D),A),p.restore();continue}let j=u.get(p);(!j||j.width!==A)&&(j=typeof document>"u"?new p.canvas.constructor(A,A):document.createElement("canvas"),j.width=j.height=A,u.set(p,j));let W=j.getContext("2d",{willReadFrequently:!!p.getContextAttributes?.().willReadFrequently});W.clearRect(0,0,A,A),W.save(),m(W,w,R,A),v(W,w,Math.max(0,D),A),W.restore(),p.save(),p.globalCompositeOperation=w.blend,p.globalAlpha=X/100,p.drawImage(j,0,0),p.restore()}}let f=new Set(a.slice(10).map(p=>p[0])),_=p=>f.has(p)||!!e.Flare?.extras?.has(p),M=new WeakMap;function S(p,x,b,A){let w=x.color,T=x.size/90,P=x.reach,B=x.motion,D=k=>Math.max(0,Math.min(1,k));function R(k,L,O,U=1,q=!1){p.globalAlpha=D(U),p.strokeStyle=p.fillStyle=O,p.lineWidth=L,p.beginPath();for(let[Y,re]of k)p.lineTo(Y,re);q?p.fill():p.stroke()}function X(k,L,O,U=1,q=w){let Y=p.createRadialGradient(k,L,0,k,L,O);Y.addColorStop(0,"#ffffff"),Y.addColorStop(.18,q),Y.addColorStop(1,q+"00"),p.globalAlpha=D(U*x.power/85),p.fillStyle=Y,p.fillRect(k-O,L-O,2*O,2*O)}function j(k,L,O,U=1){p.globalAlpha=D(U),p.drawImage(A,k-O,L-O,O*2,O*2)}function W(k,L,O,U,q,Y,re=w){p.beginPath(),p.ellipse(k,L,O,O*U,0,0,s),p.globalAlpha=D(Y),p.lineWidth=q,p.strokeStyle=re,p.stroke()}function F(k,L,O,U){let q=1-O*.57;W(k,L,U*Math.sqrt(O),.25,2,q),W(k,L,U*Math.sqrt(O)*.8,.24,1,q,"white"),X(k,L,U*.85,1.7*q),j(k,L-5,U*(.3+.42*Math.sin(O*Math.PI)),q);for(let Y=0;Y<x.particles;Y++){let re=Math.sin(Y*42)*(.45+.55*Math.cos(Y*74)),K=.45+.8*Math.abs(Math.sin(Y*53)),I=k+U*re*O,C=L-U*(K*O*2.1-1.58*O*O);R([[I,C],[I-7*re,C+6*(K-1.5*O)]],1+Y%3*.45,Y%4?w:"white",q)}}if(e.Flare.extras?.has(B)){e.Flare.extraFX({c:p,p:x,t:b,M:B,S:T,R:P,col:w,orb:j,halo:X,ring:W,line:R,tau:s});return}if(B==="meteor"||B==="rain"){let k=B==="rain"?x.shots:1;for(let L=0;L<k;L++){let O=k===1?b:(b-.52*L/(k-1))/.48;if(O<0||O>1)continue;let U=k===1?0:((L*.618+.5)%1-.5)*159,q=k===1?P*.72:25+45*Math.sin(L*24),Y=(k===1?29:13)*T;if(O>=.64){F(U,q,(O-.64)/.36,Y*2.85);continue}let re=O/.64,K=.35*re+.65*re*re,I=U+(1-K)*P*(k===1?.52:.32),C=-P+(q+P)*K;p.save(),p.translate(I,C),p.rotate(k===1?.294:.23);let z=x.trail*1.9;if(z){let H=p.createLinearGradient(0,0,0,-z);H.addColorStop(0,"#fff7ce"),H.addColorStop(.22,w),H.addColorStop(1,w+"00");for(let G=0;G<15;G++){let J=z*(.55+.43*Math.sin(G*12+b*32)),ae=(G-7)*Y*.08;R([[ae-Y*.16,1],[ae*1.7,-J*.45],[ae*1.5+Math.sin(G*9+b*46)*Y*.32,-J],[ae+Y*.19,0]],1,H,.6,!0)}for(let G=0;G<x.particles/2;G++){let J=(b*2.7+G*.618)%1,ae=Y*Math.sin(G*42)*(1+J);R([[ae,-J*z],[ae,-J*z-7]],1.1,G%3?w:"white",1-J)}}X(0,0,Y*1.48,.76),j(0,0,Y*1.2),p.restore()}}else if(B==="beam"){let k=D((b-.14)*4),L=-P+2*P*k,O=(.18+.82*Math.sin(b*Math.PI))*T;j(-P,0,22*T),X(-P,0,42);for(let[U,q]of[[48,.1],[25,.25],[13,.57],[5,1]])R([[-P,0],[L,0]],U*O,U===5?"white":w,q);for(let U=0;U<3;U++)R(Array.from({length:51},(q,Y)=>[-P+(L+P)*Y/50,O*13*Math.sin(Y*.33+U*2.09-b*23)]),1.4,w,.9);for(let U=0;U<x.particles;U++){let q=(U*.618+b*3)%1,Y=-P+(L+P)*q,re=Math.sin(U*73)*22*O;R([[Y,re],[Math.min(L,Y+12),re]],1,w,.8)}X(L,0,42*T),j(L,0,20*T)}else if(B==="chain"){let k=O=>[-P+2*P*O/x.shots,Math.sin(O*2.17)*45],L=b*x.shots*1.32;j(...k(0),19*T);for(let O=0;O<Math.min(x.shots,L);O++){let[U,q]=k(O),[Y,re]=k(O+1),K=D(L-O),I=D(1.3-(L-O)/5),C=Array.from({length:17},(z,H)=>{let G=H/16*K,J=Math.sin(H*113+O*30+Math.floor(b*32)*16)*10*Math.sin(Math.PI*G);return[U+(Y-U)*G+J,q+(re-q)*G+J*.67]});R(C,7*T,w,I*.36),R(C,2*T,"white",I),X(...C[16],22*T,I),j(...C[16],(9+10*I)*T,Math.max(.42,I))}}else if(B==="implosion"){for(let k=0;k<x.shots;k++){p.save(),p.rotate(s*(k/x.shots+b*1.3));let L=P*(1-b),O=Array.from({length:21},(U,q)=>[(L+q)*Math.cos(-q*.07),(L+q)*Math.sin(-q*.07)]);R(O,2,w,.65),j(L,0,13*T,.9),p.restore()}j(0,0,(12+37*b*b)*T),X(0,0,45*b+3,.82)}else if(B==="wave"){let k=P*(1-(1-b)**2);j(0,0,(17+18*(1-b))*T,1-.65*b);for(let L=0;L<5;L++)W(0,0,Math.max(.1,k-L*3),1,L===1?3:1,1-L*.16,L===1?"white":w);for(let L=0;L<x.particles;L++){let O=L*2.399,U=k*(1+.1*Math.sin(L*67+b*8)),q=4+12*Math.sin(L*21)**2;R([[U*Math.cos(O),U*Math.sin(O)],[(U-q)*Math.cos(O),(U-q)*Math.sin(O)]],1.5,w,.92)}for(let L=0;L<x.shots;L++){let O=s*L/x.shots+b*.51;X(k*Math.cos(O),k*Math.sin(O),12*T)}}else for(let k=0;k<x.shots;k++){let L=(b-.65*k/(x.shots-1))/.35;if(L<0||L>1)continue;let O=-P+2*P*k/(x.shots-1),U=42+Math.sin(k*54)*6,q=Math.min(22,1.4*P/x.shots),Y=(.13+.87*Math.sin(Math.PI*L)**.65)*(86+27*Math.cos(k*40))*T;R([[O-q,U],[O-7,U-Y*.5],[O+Y*.21,U-Y],[O+q,U]],1,w,.73,!0),R([[O,U],[O+Y*.21,U-Y],[O+q*.65,U-Y*.4]],1,"#ffffff",.71,!0),j(O,U,18*T),X(O,U,22)}}function y(p,x,b,A){let w=x.motion==="forward",T=x.motion==="fan",P=w?1:x.shots,B=x.heading*s/360,D=Math.min(1,Math.max(0,(b-.08)/.83)),R=D*(1.2-.2*D),X=w?-x.reach:T?-x.reach*.65:0,j=R*x.reach*(w?2:T?1.65:1),W=(w?28:T?16:17)*x.size/90*(.65+.35*Math.min(1,b/.1)),F=Math.max(48,Math.ceil(A*W/128)),k=M.get(p);(!k||k.width!==F)&&(k=typeof document>"u"?new p.canvas.constructor(F,F):document.createElement("canvas"),k.width=k.height=F,M.set(p,k));let L=k.getContext("2d",{willReadFrequently:!!p.getContextAttributes?.().willReadFrequently});L.clearRect(0,0,F,F),v(L,{...x,motion:"still",size:94},b,F),p.save(),p.translate(A/2,A/2),p.scale(A/256,A/256),p.rotate(B),p.translate(X,0),p.globalCompositeOperation="lighter";function O(U,q,Y){p.globalAlpha=Y,p.strokeStyle=x.color,p.lineWidth=1.3,p.beginPath(),p.arc(U,0,q,0,s),p.stroke()}if(!w&&!T&&x.motion!=="radial"){S(p,x,b,k),p.restore();return}b<.48&&O(0,4+52*b,1-b/.48);for(let U=0;U<P;U++){let q=w?0:T?(U/(P-1)-.5)*x.spread*s/360:U*s/P;p.save(),p.rotate(q),p.translate(j,0);let Y=Math.min(j,x.trail*(w?1.25:.78))*(1-.65*Math.max(0,(b-.91)/.09));if(Y>0){let re=p.createLinearGradient(-Y,0,0,0);re.addColorStop(0,x.color+"00"),re.addColorStop(.7,x.color+"ac"),re.addColorStop(1,"white"),p.fillStyle=re;for(let K of[.48,.18,.05]){p.globalAlpha=K>.3?.42:.86;let I=W*K;p.beginPath(),p.moveTo(-Y,0),p.quadraticCurveTo(-Y*.25,-I*.4,0,-I),p.lineTo(0,I),p.quadraticCurveTo(-Y*.25,I*.4,-Y,0),p.fill()}for(let K=0;K<Math.ceil(x.particles/6);K++){let I=(K*.618+b*1.7)%1,C=Math.sin(K*52+U*17)*W*(.2+I*.6);p.globalAlpha=1-I,p.fillStyle=K%3?x.color:"#ffffff",p.fillRect(-Y*I,C,W*.15,.9)}}b>.86&&O(0,W*(.2+(b-.86)*6),.92),p.globalAlpha=w?1:Math.min(1,1/P+R*2.4),p.drawImage(k,-W,-W,2*W,2*W),p.restore()}p.restore()}function v(p,x,b,A){if(_(x.motion))return y(p,x,b,A);let w=b*s,T=.5-.5*Math.cos(w),P=x.power/100,B=x.color,D=B.match(/\w\w/g).map(I=>parseInt(I,16)),R="rgb("+D.map(I=>Math.round(177+I*.3)).join(",")+")",X=777;function j(){return X=X*16807%2147483647,X/2147483647}switch(p.save(),p.translate(A/2,A/2),p.scale(A*x.size/51200,A*x.size/51200),x.motion){case"sweep":p.translate(270*b-135,30*Math.sin(w));break;case"fall":p.translate(0,280*b*b-140);break;case"rise":p.translate(25*Math.sin(w*2),130-260*b);break;case"orbit":p.translate(80*Math.cos(w),80*Math.sin(w));break;case"dash":p.translate(140*Math.tanh(7*(b-.5)),60-120*b),p.rotate(-.35);break;case"spiral":p.translate(110*(1-b)*Math.cos(2*w),110*(1-b)*Math.sin(2*w)),p.rotate(w);break;case"pulse":p.scale(.56+.54*T,.56+.54*T);break;case"spin":p.rotate(-w);break;case"arc":p.translate(260*b-130,75-180*Math.sin(b*Math.PI));break}p.rotate(x.angle*s/360),p.globalCompositeOperation="lighter";function W(I,C,z,H=.5,G=B){let J=p.createRadialGradient(I,C,0,I,C,z);J.addColorStop(0,G),J.addColorStop(.35,G+"66"),J.addColorStop(1,G+"00"),p.globalAlpha=Math.min(1,H*P),p.fillStyle=J,p.fillRect(I-z,C-z,2*z,2*z)}function F(I,C=2,z=1,H=B,G=!1){p.beginPath();for(let[J,ae]of I)p.lineTo(J,ae);p.globalAlpha=Math.min(1,Math.max(0,z)),p.lineWidth=C,p.strokeStyle=p.fillStyle=H,G?p.fill():p.stroke()}function k(I,C){return[I*Math.cos(C),I*Math.sin(C)]}function L(I,C,z,H,G,J=B,ae=88){F(Array.from({length:ae+1},(ie,Ae)=>k(I,C+z*Ae/ae)),H,G,J)}function O(I,C,z,H=1,G=.26){F([[I,C-z],[I+z*G,C],[I,C+z],[I-z*G,C]],1,H,R,!0)}function U(I,C,z,H=1){W(I,C,Math.min(z*2,215),H),O(I,C,z,H,.13),F([[I-z*.84,C],[I,C-1.8],[I+z*.84,C],[I,C+1.8]],1,H,R,!0)}function q(I,C,z){L(I,C,s,1.6,.9),L(I-5,C,s,1,.52);for(let H=0;H<z;H++){p.save(),p.rotate(C+H*s/z),F([[-5,-I+11],[0,-I+19],[5,-I+11],[0,-I+8],[-5,-I+11]],1.6,.85),F([[0,-I+12],[0,-I+24]],1,.8,R);for(let G=1;G<5;G++){let J=G*s/z/5-s/4;F([k(I-10,J),k(I-(G%2?14:18),J)],1.4,.65)}p.restore()}}let Y=r.findIndex(I=>I[0]===x.fusion);if(Y>=0){let I=r[Y];for(let C=0;C<2;C++){let z=I[C+3],H=n[z][3],G=5+z;for(let J=0;J<G;J++){p.save();let ae=s*J/G+(C?1:-1)*w+Y*.29;p.rotate(ae);let ie=144+32*Math.cos(w*2+s*J/G)+C*28;switch(W(ie,0,42,.64,H),z){case 0:F([[ie-12,10],[ie-28,-34],[ie-19,-27],[ie-30,-76],[ie+8,-32],[ie+11,4],[ie,18]],1,.82,H,!0),F([[ie-2,9],[ie-10,-35],[ie+6,-9]],1,.93,"#ffe797",!0);break;case 1:F([[ie-22,0],[ie,-12],[ie+45,0],[ie,12],[ie-22,0]],2,.93,H),F([[ie-21,0],[ie+43,0],[ie,-11]],1,.62,H,!0);break;case 2:{let Ae=Array.from({length:15},(Vt,ht)=>k(ie+11*Math.sin(ht*19+5*w+J),ht*.048));F(Ae,5,.42,H),F(Ae,1.5,1,H);break}case 3:for(let Ae=0;Ae<4;Ae++)L(ie+Ae*3,-.56,.48,3,.7-Ae*.13,H);U(ie,0,13);break;case 4:F([[ie-28,0],[ie-6,-19],[ie+25,-16],[ie+49,0],[ie+15,11],[ie-6,14]],1,.69,H,!0),F([[ie-28,0],[ie+41,-1]],1.7,.9,R);break}p.restore()}}}if(x.tier){let I="#ffb641";for(let C=0;C<6;C++){let z=w+C*s/6,H=165+13*Math.sin(2*w+C*s/3);W(...k(H,z),40,.58),U(...k(H,z),9+6*T),L(H,z-.48,.44,2,.68)}if(x.tier>=2)for(let C=0;C<18;C++){p.save(),p.rotate(C*s/18-w/3);let z=190+7*Math.cos(w+2*C);F([[z-13,0],[z,5],[z+16,0],[z,-5],[z-13,0]],1.8,.95),F([[z-6,0],[z+11,0]],2,.87,R),p.restore()}if(x.tier>=3)for(let C=0;C<3;C++){let z=C*s/3-w;for(let H=0;H<25;H++){let G=H/25,J=215-66*G*G,ae=z-G*1.66;L(J,ae,.077,5*(1-G),1-G*.93,H<5?R:B,4),H%3===0&&W(...k(J,ae),22,.46*(1-G))}U(...k(215,z),24)}if(x.tier>=4)for(let C=0;C<8;C++){p.save(),p.rotate(C*s/8+w/8);let z=224+10*T;F([[181,0],[211,10],[z+14,0],[211,-10],[181,0]],2,.96,I),F([[195,0],[211,6],[z+8,0],[211,-6]],1,.87,I,!0),W(211,0,32,.68,I),O(211,0,9),L(210,.08,.61,1.6,.85,I),p.restore()}if(x.tier===5){for(let C=0;C<12;C++){let z=C*s/12+w/6,H=[];for(let G=0;G<17;G++){let J=138+G*6+Math.sin(19*C+9*G+w*4)*8;H.push(k(J,z+G*.019+.03*Math.sin(C*4+G*7+w*6)))}F(H,5,.32,"#ff4499"),F(H,1.5,.99,R),W(...H[16],32,.95,"#ff348d"),U(...H[16],8+10*T)}L(126+b*124,0,s,3,Math.sin(b*Math.PI)*.72,"#ff8fc5")}}function re(I){p.save(),p.rotate(I);let C=[[],[],[]],z=[];for(let H=0;H<=88;H++){let G=H/88,J=G*3.95-3.1+.7*T,ae=Math.sin(G*Math.PI)**1.5,ie=(Vt,ht)=>[197*Math.cos(ht)*Vt,121*Math.sin(ht)*Vt+52],Ae=ie(1,J);H%3==0&&W(...Ae,58,.24*ae),z.push(Ae),[.44,.21,.067].forEach((Vt,ht)=>C[ht].push(ie(1-Vt*ae,J)))}C.forEach((H,G)=>F([...z,...H.reverse()],1,[.23,.8,1][G],G===2?R:B,!0)),p.restore()}let K=x.id;if(W(0,0,230,.24+.24*T),K==="nova"||K==="shield"){let I=148+10*T;q(I+16,w/6,12),L(I-14,0,s,2,.95),L(I-20,0,s,1,.55);for(let C=0;C<2;C++)L(I-17,w/3+C*Math.PI,s,2,.68,B,3);for(let C=0;C<6;C++){if(p.save(),p.rotate(C*s/6+w/3),W(I,0,52,.74),U(I+16,0,11+T*9),L(I+23,.05,.95,3,.65),F([[I-18,0],[I+12,-9],[I+43,0],[I+12,9],[I-18,0]],2,.95),K==="nova"){let z=114+6*T;F([[18,0],[72,-12],[z,0],[72,12]],1,.55,B,!0),F([[8,0],[z,0]],3,1,R);for(let H of[1,-1])F([[37,0],[69,31*H],[62,12*H],[94,20*H],[80,7*H]],2,.95)}p.restore()}if(K==="shield"){let C=[[0,-92],[75,-55],[61,23],[42,58],[0,98],[-42,58],[-61,23],[-75,-55],[0,-92]];F(C,1,.22,B,!0),F(C,6,1),F(C,2,1,R),O(0,0,69,.85,.45)}W(0,0,105,1),U(0,0,42+T*18)}else if(K==="slash"||K==="blade")re(-.65),K==="blade"&&re(.65),U(97,-90,34*T);else if(K==="bolt"){for(let I=-2;I<=2;I++){let C=[[0,-203]];for(let z=1;z<15;z++)C.push([I*z*4+Math.sin(z*27+Math.floor(b*12)+I)*32,-203+z*24]);for(let z of C)W(...z,I?30:72,.45);F(C,I?2:12,.85),F(C,I?1:4,.9,R)}U(0,134,64),W(0,134,97)}else if(K==="heal"){for(let I=0;I<8;I++)p.save(),p.rotate(I*s/8+w/8),L(144,0,.55,4,.8),O(0,110,39,.55,.45),p.restore();for(let I=0;I<2;I++)p.rotate(s/4),F([[-69,0],[69,0]],39,.87),F([[-69,0],[69,0]],25,.87,R);W(0,0,160,.9)}else if(K==="void"){for(let I=0;I<8;I++){let C=[];for(let z=0;z<82;z++){let H=z/82,G=k(51+H*H*146,w+I*s/8+H*3);C.push(G),z%5===0&&W(...G,43,.33)}F(C,2,.83),F(C.slice(0,35),5,.9)}L(50,0,s,4,1,R)}else if(K==="comet"){p.save(),p.rotate(.76),p.translate(0,105*T-42);for(let I=0;I<28;I++){let C=j()*97-48;F([[C-9,0],[C,-90-j()*110],[C+9,0]],1,.4,B,!0)}for(let I=0;I<6;I++)W(0,-I*12,88,.68);L(55,0,s,6,1),U(0,0,60),p.restore()}else{for(let I=0;I<32;I++){p.save(),p.rotate(I*s/32+w/8);let C=(I%4?50+j()*70:184)*(.7+.3*T);F([[0,-C],[-14,-25],[14,-25]],1,.7,B,!0),O(0,-C*.49,C*.49,.7,.05),W(0,-C*.6,49,.43),p.restore()}if(L(63+116*b,0,s,5,1-b),U(0,0,K==="star"?209:83),K==="fire")for(let I=0;I<44;I++){let C=k(j()*149,j()*s);W(C[0],C[1]-40*T,20+j()*36,.72,"#ff490a")}}for(let I=0;I<x.particles;I++){let C=(j()+b)%1,z=j()*s,H=2+j()*7,G=Math.sin(C*Math.PI),[J,ae]=k(64+C*167,z+.22*C);K==="heal"&&(ae=191-382*C),W(J,ae,H*3,.76*G),I%6===0?U(J,ae,H*1.7,G):O(J,ae,H,G,.43)}p.restore()}function E(p,x,b){let A=l(p);if(!Number.isInteger(x)||!A.layers[x])throw Error("Layer index out of range");return A.layers[x]=c({...A.layers[x],...b}),A}e.Flare={all:t,recipe:l,draw:g,tiers:i,track:c,range:h,enhance:E,elements:n,fusions:r,motions:a,isShot:_,sample:d}})(globalThis)});var xs=se((zp,_s)=>{var Rr=Object.defineProperty,yo=Object.getOwnPropertyDescriptor,vo=Object.getOwnPropertyNames,_o=Object.prototype.hasOwnProperty,xo=(e,t)=>{for(var i in t)Rr(e,i,{get:t[i],enumerable:!0})},Mo=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of vo(t))!_o.call(e,r)&&r!==i&&Rr(e,r,{get:()=>t[r],enumerable:!(n=yo(t,r))||n.enumerable});return e},So=e=>Mo(Rr({},"__esModule",{value:!0}),e),Oa={};xo(Oa,{bake:()=>gd,fromForge:()=>wo,glb:()=>fd,layer:()=>za,names:()=>bo,preset:()=>Ba,presets:()=>Fa,ranges:()=>Tr,sample:()=>Gu,shapes:()=>Ua,validate:()=>Dr});_s.exports=So(Oa);var Ua=["seal","nova","shards","helix","slash","orbit","beam","lightning","aegis","core","comet","embers"],bo=["\uAC01\uC778","\uCDA9\uACA9\uD30C","\uACB0\uC815 \uD30C\uD3B8","\uB098\uC120","\uCC38\uACA9","\uADA4\uB3C4","\uAD11\uC120","\uBC88\uAC1C","\uBCF4\uD638\uB9C9","\uC911\uC2EC\uD575","\uD61C\uC131","\uBD88\uD2F0"],Te="#35e8ff",Le="#ffb534",ut="#9974ff",xt="#57ffb0",jt="#ff582d",ri="#ff5099",Ve="#eafaff";function za(e,t={}){return{type:e,color:Te,count:{seal:1,nova:3,shards:18,helix:3,slash:2,orbit:12,beam:3,lightning:4,aegis:1,core:1,comet:4,embers:56}[e],size:1,height:0,tilt:0,yaw:0,spin:.5,start:0,end:1,enabled:!0,...t}}var Z=(e,t,i,n)=>za(e,{color:t,size:i,...n}),Fa=[["Astral Bloom","\uC131\uC6B4 \uAC1C\uD654",[Z("seal",Te,1,{spin:.18}),Z("helix",ut,1.05),Z("orbit",Te,1,{tilt:23}),Z("shards",Te,.95,{count:15}),Z("core",Ve,.8,{height:1.35}),Z("embers",ut,1.05)]],["Emberfall","\uD654\uC5FC \uB099\uD558",[Z("seal",jt,1.05),Z("comet",Le,1,{count:6}),Z("nova",jt,1.18,{start:.18}),Z("embers",Le,1.35),Z("core",Le,1.3,{start:.25})]],["Moon Sever","\uC6D4\uAD11 \uCC38\uACA9",[Z("slash",Te,1.25,{tilt:26}),Z("slash",Ve,1.12,{tilt:-35,count:1,spin:-.7}),Z("embers",Te,.85),Z("nova",ut,.95)]],["Thorn Citadel","\uAC00\uC2DC \uC131\uCC44",[Z("seal",xt,.94),Z("shards",xt,1.15,{count:24}),Z("shards",Le,.58,{count:8}),Z("helix",xt,.72),Z("embers",Ve,.84)]],["Storm Gate","\uD3ED\uD48D \uAD00\uBB38",[Z("seal",ut,1),Z("lightning",Te,1.15,{count:6}),Z("core",Ve,.75,{height:.75}),Z("nova",Te,1),Z("embers",ut,1)]],["Solar Lance","\uD0DC\uC591\uC758 \uCC3D",[Z("beam",Le,1.1,{tilt:54}),Z("seal",Le,.64,{tilt:54,height:1.1}),Z("orbit",jt,.72,{tilt:54}),Z("embers",Ve,.7)]],["Verdant Ward","\uC2E0\uB85D \uC218\uD638",[Z("aegis",xt,1),Z("seal",xt,.95),Z("orbit",Le,1.04,{tilt:35}),Z("embers",xt,1)]],["Violet Rift","\uBCF4\uB78F\uBE5B \uADE0\uC5F4",[Z("seal",ut,.94,{tilt:79,height:1.75}),Z("helix",ri,1,{tilt:70}),Z("core",ut,1.6,{height:1.4}),Z("embers",ri,1.2)]],["Dawn Spiral","\uC5EC\uBA85 \uB098\uC120",[Z("helix",Le,1.25,{count:4}),Z("helix",ri,.78,{spin:-1}),Z("core",Ve,.7,{height:2.4}),Z("nova",ri,1.1)]],["Frost Crown","\uC11C\uB9AC \uC655\uAD00",[Z("seal",Ve,.85),Z("shards",Te,1.15,{count:10}),Z("aegis",Te,.72),Z("embers",Ve,1.2)]],["Binary Stars","\uC30D\uC131 \uADA4\uB3C4",[Z("orbit",Le,1.05,{tilt:48}),Z("orbit",Te,1.05,{tilt:-48,spin:-.5}),Z("core",Ve,1.4,{height:1.5}),Z("embers",Te,.95)]],["Wildfire","\uB4E4\uBD88",[Z("nova",jt,1.25,{count:4}),Z("slash",Le,.9,{count:3}),Z("shards",jt,.92),Z("embers",Le,1.35,{count:80})]]];function Ba(e=0){let[t,,i]=Fa[e];return{version:1,name:t,duration:2.4,fps:24,seed:73+e,bloom:1.05,layers:structuredClone(i)}}function xe(e,t){if(!e)throw Error("Invalid "+t)}function Yn(e,t){xe(e&&typeof e=="object"&&Object.keys(e).every(i=>t.includes(i)),"fields")}var Tr={size:[.05,4],count:[1,128],height:[-6,6],tilt:[-180,180],yaw:[-180,180],spin:[-4,4],start:[0,.99],end:[.01,1]};function Dr(e){Yn(e,["version","name","duration","fps","seed","bloom","layers"]),xe(e.version===1&&typeof e.name=="string"&&e.name.trim().length>0&&e.name.length<=80,"v1 name"),xe(Number.isFinite(e.duration)&&e.duration>=.25&&e.duration<=10,"duration 0.25\u201310"),xe(Number.isInteger(e.fps)&&e.fps>=6&&e.fps<=60,"fps 6\u201360"),xe(Number.isInteger(e.seed)&&e.seed>=0&&e.seed<2147483648,"seed"),xe(Number.isFinite(e.bloom)&&e.bloom>=0&&e.bloom<=3,"bloom"),xe(Array.isArray(e.layers)&&e.layers.length>=1&&e.layers.length<=16,"layers 1\u201316");let t=0;for(let[i,n]of e.layers.entries()){Yn(n,["type","color","enabled",...Object.keys(Tr)]),xe(Ua.includes(n.type)&&typeof n.enabled=="boolean","layer "+i+" type"),xe(typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color),"layer "+i+" color");for(let[r,[a,o]]of Object.entries(Tr))xe(Number.isFinite(n[r])&&n[r]>=a&&n[r]<=o,"layer "+i+" "+r);xe(n.start<n.end&&Number.isInteger(n.count),"layer "+i+" time or count"),xe(n.count<=(["embers","shards"].includes(n.type)?128:["seal","aegis","core"].includes(n.type)?4:32),"layer "+i+" count"),n.enabled&&(t+=n.count)}return xe(t>=1&&t<=400,"enabled instances 1\u2013400"),{name:e.name,layers:e.layers.length,nodes:t,frames:Math.ceil(e.duration*e.fps),duration:e.duration}}function wo(e,t){let i=e?.skills?.find(r=>r.id===t);xe(i,"skill ID");let n=Ba({slash:2,blade:2,nova:0,fire:1,bolt:4,heal:6,shield:6,comet:1,star:10,void:7}[i.effect]??0);return n.name=i.name,n.layers[0].color=i.color,n.duration=Math.max(.25,Math.min(10,i.endMs/1e3)),Dr(n),n}var Ao=1,Eo=3,Ha=0,To=1,Va=2,Io=1,No=2,Co=100,Po=204,Lo=205,Xn=0,Zn=1,Jn=2,Ir=3,$n=4,Kn=5,Qn=6,ea=7,ja=0,Ro=1,Do=2,Ga=1,Wa=2,qa=3,Ya=4,Xa=5,Za=6,Ja=7,$a=300,ko=302,Nr=1e3,Xt=1001,Cr=1002,Oo=1003,Uo=1004,zo=1005,Ka=1006,Fo=1007,Qa=1008,Bo=1009,Ho=1015,es=1023,Kt=2300,Ti=2301,er=2302,ta=2303,ia=2400,ra=2401,na=2402,Vo=2500,kr="",Ie="srgb",aa="srgb-linear",sa="linear",tr="srgb",ir=7680,jo=519,Go=35044,ni=2e3,oa=2001;function Wo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function la(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var ca={},Ii=null;function ts(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ce(...e){e=ts(e);let t="THREE."+e.shift();if(Ii)Ii("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function oe(...e){e=ts(e);let t="THREE."+e.shift();if(Ii)Ii("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function rr(...e){let t=e.join(" ");t in ca||(ca[t]=!0,ce(...e))}var Ep={[Xn]:Xn,[Jn]:Qn,[$n]:$n,[Ir]:Kn,[Zn]:Zn,[Qn]:Jn,[ea]:ea,[Kn]:Ir},Qt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ha=1234567,Or=Math.PI/180,is=180/Math.PI;function gt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(me[e&255]+me[e>>8&255]+me[e>>16&255]+me[e>>24&255]+"-"+me[t&255]+me[t>>8&255]+"-"+me[t>>16&15|64]+me[t>>24&255]+"-"+me[i&63|128]+me[i>>8&255]+"-"+me[i>>16&255]+me[i>>24&255]+me[n&255]+me[n>>8&255]+me[n>>16&255]+me[n>>24&255]).toLowerCase()}function te(e,t,i){return Math.max(t,Math.min(i,e))}function Ur(e,t){return(e%t+t)%t}function Yo(e,t,i,n,r){return n+(e-t)*(r-n)/(i-t)}function Xo(e,t,i){return e!==t?(i-e)/(t-e):0}function Jt(e,t,i){return(1-i)*e+i*t}function Zo(e,t,i,n){return Jt(e,t,1-Math.exp(-i*n))}function Jo(e,t=1){return t-Math.abs(Ur(e,t*2)-t)}function $o(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Ko(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Qo(e,t){return e+Math.floor(Math.random()*(t-e+1))}function el(e,t){return e+Math.random()*(t-e)}function tl(e){return e*(.5-Math.random())}function il(e){e!==void 0&&(ha=e);let t=ha+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rl(e){return e*Or}function nl(e){return e*is}function al(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function sl(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ol(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function ll(e,t,i,n,r){let a=Math.cos,o=Math.sin,c=a(i/2),l=o(i/2),s=a((t+n)/2),h=o((t+n)/2),u=a((t-n)/2),d=o((t-n)/2),m=a((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":e.set(c*h,l*u,l*d,c*s);break;case"YZY":e.set(l*d,c*h,l*u,c*s);break;case"ZXZ":e.set(l*u,l*d,c*h,c*s);break;case"XZX":e.set(c*h,l*g,l*m,c*s);break;case"YXY":e.set(l*m,c*h,l*g,c*s);break;case"ZYZ":e.set(l*g,l*m,c*h,c*s);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zr(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rs(e,t){if(t.constructor===Float32Array)return e;let i=zr(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function ns(e,t){if(t.constructor===Float32Array)return e;let i=zr(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Pr={DEG2RAD:Or,RAD2DEG:is,generateUUID:gt,clamp:te,euclideanModulo:Ur,mapLinear:Yo,inverseLerp:Xo,lerp:Jt,damp:Zo,pingpong:Jo,smoothstep:$o,smootherstep:Ko,randInt:Qo,randFloat:el,randFloatSpread:tl,seededRandom:il,degToRad:rl,radToDeg:nl,isPowerOfTwo:al,ceilPowerOfTwo:sl,floorPowerOfTwo:ol,setQuaternionFromProperEuler:ll,normalize:ns,denormalize:rs},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(te(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],s=i[n+2],h=i[n+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(h!==g||c!==u||l!==d||s!==m){let f=c*u+l*d+s*m+h*g;f<0&&(u=-u,d=-d,m=-m,g=-g,f=-f);let _=1-o;if(f<.9995){let M=Math.acos(f),S=Math.sin(M);_=Math.sin(_*M)/S,o=Math.sin(o*M)/S,c=c*_+u*o,l=l*_+d*o,s=s*_+m*o,h=h*_+g*o}else{c=c*_+u*o,l=l*_+d*o,s=s*_+m*o,h=h*_+g*o;let M=1/Math.sqrt(c*c+l*l+s*s+h*h);c*=M,l*=M,s*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=s,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],s=i[n+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+s*h+c*d-l*u,e[t+1]=c*m+s*u+l*h-o*d,e[t+2]=l*m+s*d+o*u-c*h,e[t+3]=s*m-o*h-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),s=o(n/2),h=o(r/2),u=c(i/2),d=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=u*s*h+l*d*m,this._y=l*d*h-u*s*m,this._z=l*s*m+u*d*h,this._w=l*s*h-u*d*m;break;case"YXZ":this._x=u*s*h+l*d*m,this._y=l*d*h-u*s*m,this._z=l*s*m-u*d*h,this._w=l*s*h+u*d*m;break;case"ZXY":this._x=u*s*h-l*d*m,this._y=l*d*h+u*s*m,this._z=l*s*m+u*d*h,this._w=l*s*h-u*d*m;break;case"ZYX":this._x=u*s*h-l*d*m,this._y=l*d*h+u*s*m,this._z=l*s*m-u*d*h,this._w=l*s*h+u*d*m;break;case"YZX":this._x=u*s*h+l*d*m,this._y=l*d*h+u*s*m,this._z=l*s*m-u*d*h,this._w=l*s*h-u*d*m;break;case"XZY":this._x=u*s*h-l*d*m,this._y=l*d*h-u*s*m,this._z=l*s*m+u*d*h,this._w=l*s*h+u*d*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],s=t[6],h=t[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(s-c)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(s-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+s)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(c+s)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(te(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,s=t._w;return this._x=i*s+a*o+n*l-r*c,this._y=n*s+a*c+r*o-i*l,this._z=r*s+a*l+i*c-n*o,this._w=a*s-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),s=Math.sin(l);c=Math.sin(c*l)/s,t=Math.sin(t*l)/s,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ua.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ua.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),s=2*(o*t-r*n),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*s,this.y=i+c*s+o*l-r*h,this.z=n+c*h+r*s-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this.z=te(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this.z=te(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nr.copy(this).projectOnVector(e),this.sub(nr)}reflect(e){return this.sub(nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(te(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nr=new N,ua=new st,$=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let s=this.elements;return s[0]=e,s[1]=n,s[2]=o,s[3]=t,s[4]=r,s[5]=c,s[6]=i,s[7]=a,s[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],s=i[4],h=i[7],u=i[2],d=i[5],m=i[8],g=n[0],f=n[3],_=n[6],M=n[1],S=n[4],y=n[7],v=n[2],E=n[5],p=n[8];return r[0]=a*g+o*M+c*v,r[3]=a*f+o*S+c*E,r[6]=a*_+o*y+c*p,r[1]=l*g+s*M+h*v,r[4]=l*f+s*S+h*E,r[7]=l*_+s*y+h*p,r[2]=u*g+d*M+m*v,r[5]=u*f+d*S+m*E,r[8]=u*_+d*y+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],s=e[8];return t*a*s-t*o*l-i*r*s+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],s=e[8],h=s*a-o*l,u=o*c-s*r,d=l*r-a*c,m=t*h+i*u+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(n*l-s*i)*g,e[2]=(o*i-n*a)*g,e[3]=u*g,e[4]=(s*t-n*c)*g,e[5]=(n*r-o*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ar.makeScale(e,t)),this}rotate(e){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ar.makeRotation(-e)),this}translate(e,t){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ar=new $,da=new $().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ma=new $().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cl(){let e={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===tr&&(r.r=Je(r.r),r.g=Je(r.g),r.b=Je(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tr&&(r.r=Dt(r.r),r.g=Dt(r.g),r.b=Dt(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kr?sa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[aa]:{primaries:t,whitePoint:n,transfer:sa,toXYZ:da,fromXYZ:ma,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:da,fromXYZ:ma,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var Re=cl();function Je(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Dt(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Mt,as=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mt===void 0&&(Mt=la("canvas")),Mt.width=e.width,Mt.height=e.height;let n=Mt.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Mt}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Je(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Je(t[i]/255)*255):t[i]=Je(t[i]);return{data:t,width:e.width,height:e.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hl=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(sr(n[a].image)):r.push(sr(n[a]))}else r=sr(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function sr(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?as.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var ul=0,or=new N,Ci=class Ai extends Qt{constructor(t=Ai.DEFAULT_IMAGE,i=Ai.DEFAULT_MAPPING,n=Xt,r=Xt,a=Ka,o=Qa,c=es,l=Bo,s=Ai.DEFAULT_ANISOTROPY,h=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ul++}),this.uuid=gt(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=s,this.format=c,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let n=t[i];if(n===void 0){ce(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){ce(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[i]=n}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$a)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Xt:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Xt:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=$a;Ci.DEFAULT_ANISOTROPY=1;var Fr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,a=e.elements,o=a[0],c=a[4],l=a[8],s=a[1],h=a[5],u=a[9],d=a[2],m=a[6],g=a[10];if(Math.abs(c-s)<.01&&Math.abs(l-d)<.01&&Math.abs(u-m)<.01){if(Math.abs(c+s)<.1&&Math.abs(l+d)<.1&&Math.abs(u+m)<.1&&Math.abs(o+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(o+1)/2,M=(h+1)/2,S=(g+1)/2,y=(c+s)/4,v=(l+d)/4,E=(u+m)/4;return _>M&&_>S?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=y/i,r=v/i):M>S?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=y/n,r=E/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=v/r,n=E/r),this.set(i,n,r,t),this}let f=Math.sqrt((m-u)*(m-u)+(l-d)*(l-d)+(s-c)*(s-c));return Math.abs(f)<.001&&(f=1),this.x=(m-u)/f,this.y=(l-d)/f,this.z=(s-c)/f,this.w=Math.acos((o+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this.z=te(this.z,e.z,t.z),this.w=te(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this.z=te(this.z,e,t),this.w=te(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Be=class ss{static{this.prototype.isMatrix4=!0}constructor(t,i,n,r,a,o,c,l,s,h,u,d,m,g,f,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,n,r,a,o,c,l,s,h,u,d,m,g,f,_)}set(t,i,n,r,a,o,c,l,s,h,u,d,m,g,f,_){let M=this.elements;return M[0]=t,M[4]=i,M[8]=n,M[12]=r,M[1]=a,M[5]=o,M[9]=c,M[13]=l,M[2]=s,M[6]=h,M[10]=u,M[14]=d,M[3]=m,M[7]=g,M[11]=f,M[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ss().fromArray(this.elements)}copy(t){let i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(t){let i=this.elements,n=t.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,n){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,i,n){return this.set(t.x,i.x,n.x,0,t.y,i.y,n.y,0,t.z,i.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,n=t.elements,r=1/St.setFromMatrixColumn(t,0).length(),a=1/St.setFromMatrixColumn(t,1).length(),o=1/St.setFromMatrixColumn(t,2).length();return i[0]=n[0]*r,i[1]=n[1]*r,i[2]=n[2]*r,i[3]=0,i[4]=n[4]*a,i[5]=n[5]*a,i[6]=n[6]*a,i[7]=0,i[8]=n[8]*o,i[9]=n[9]*o,i[10]=n[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,n=t.x,r=t.y,a=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(r),s=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){let d=o*h,m=o*u,g=c*h,f=c*u;i[0]=l*h,i[4]=-l*u,i[8]=s,i[1]=m+g*s,i[5]=d-f*s,i[9]=-c*l,i[2]=f-d*s,i[6]=g+m*s,i[10]=o*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=s*h,f=s*u;i[0]=d+f*c,i[4]=g*c-m,i[8]=o*s,i[1]=o*u,i[5]=o*h,i[9]=-c,i[2]=m*c-g,i[6]=f+d*c,i[10]=o*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=s*h,f=s*u;i[0]=d-f*c,i[4]=-o*u,i[8]=g+m*c,i[1]=m+g*c,i[5]=o*h,i[9]=f-d*c,i[2]=-o*s,i[6]=c,i[10]=o*l}else if(t.order==="ZYX"){let d=o*h,m=o*u,g=c*h,f=c*u;i[0]=l*h,i[4]=g*s-m,i[8]=d*s+f,i[1]=l*u,i[5]=f*s+d,i[9]=m*s-g,i[2]=-s,i[6]=c*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*s,g=c*l,f=c*s;i[0]=l*h,i[4]=f-d*u,i[8]=g*u+m,i[1]=u,i[5]=o*h,i[9]=-c*h,i[2]=-s*h,i[6]=m*u+g,i[10]=d-f*u}else if(t.order==="XZY"){let d=o*l,m=o*s,g=c*l,f=c*s;i[0]=l*h,i[4]=-u,i[8]=s*h,i[1]=d*u+f,i[5]=o*h,i[9]=m*u-g,i[2]=g*u-m,i[6]=c*h,i[10]=f*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dl,t,ml)}lookAt(t,i,n){let r=this.elements;return Me.subVectors(t,i),Me.lengthSq()===0&&(Me.z=1),Me.normalize(),et.crossVectors(n,Me),et.lengthSq()===0&&(Math.abs(n.z)===1?Me.x+=1e-4:Me.z+=1e-4,Me.normalize(),et.crossVectors(n,Me)),et.normalize(),ai.crossVectors(Me,et),r[0]=et.x,r[4]=ai.x,r[8]=Me.x,r[1]=et.y,r[5]=ai.y,r[9]=Me.y,r[2]=et.z,r[6]=ai.z,r[10]=Me.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let n=t.elements,r=i.elements,a=this.elements,o=n[0],c=n[4],l=n[8],s=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],f=n[6],_=n[10],M=n[14],S=n[3],y=n[7],v=n[11],E=n[15],p=r[0],x=r[4],b=r[8],A=r[12],w=r[1],T=r[5],P=r[9],B=r[13],D=r[2],R=r[6],X=r[10],j=r[14],W=r[3],F=r[7],k=r[11],L=r[15];return a[0]=o*p+c*w+l*D+s*W,a[4]=o*x+c*T+l*R+s*F,a[8]=o*b+c*P+l*X+s*k,a[12]=o*A+c*B+l*j+s*L,a[1]=h*p+u*w+d*D+m*W,a[5]=h*x+u*T+d*R+m*F,a[9]=h*b+u*P+d*X+m*k,a[13]=h*A+u*B+d*j+m*L,a[2]=g*p+f*w+_*D+M*W,a[6]=g*x+f*T+_*R+M*F,a[10]=g*b+f*P+_*X+M*k,a[14]=g*A+f*B+_*j+M*L,a[3]=S*p+y*w+v*D+E*W,a[7]=S*x+y*T+v*R+E*F,a[11]=S*b+y*P+v*X+E*k,a[15]=S*A+y*B+v*j+E*L,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[12],o=t[1],c=t[5],l=t[9],s=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],f=t[7],_=t[11],M=t[15],S=l*m-s*d,y=c*m-s*u,v=c*d-l*u,E=o*m-s*h,p=o*d-l*h,x=o*u-c*h;return i*(f*S-_*y+M*v)-n*(g*S-_*E+M*p)+r*(g*y-f*E+M*x)-a*(g*v-f*p+_*x)}determinantAffine(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],s=t[6],h=t[10];return i*(o*h-c*s)-n*(a*h-c*l)+r*(a*s-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=n),this}invert(){let t=this.elements,i=t[0],n=t[1],r=t[2],a=t[3],o=t[4],c=t[5],l=t[6],s=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],f=t[13],_=t[14],M=t[15],S=i*c-n*o,y=i*l-r*o,v=i*s-a*o,E=n*l-r*c,p=n*s-a*c,x=r*s-a*l,b=h*f-u*g,A=h*_-d*g,w=h*M-m*g,T=u*_-d*f,P=u*M-m*f,B=d*M-m*_,D=S*B-y*P+v*T+E*w-p*A+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/D;return t[0]=(c*B-l*P+s*T)*R,t[1]=(r*P-n*B-a*T)*R,t[2]=(f*x-_*p+M*E)*R,t[3]=(d*p-u*x-m*E)*R,t[4]=(l*w-o*B-s*A)*R,t[5]=(i*B-r*w+a*A)*R,t[6]=(_*v-g*x-M*y)*R,t[7]=(h*x-d*v+m*y)*R,t[8]=(o*P-c*w+s*b)*R,t[9]=(n*w-i*P-a*b)*R,t[10]=(g*p-f*v+M*S)*R,t[11]=(u*v-h*p-m*S)*R,t[12]=(c*A-o*T-l*b)*R,t[13]=(i*T-n*A+r*b)*R,t[14]=(f*y-g*E-_*S)*R,t[15]=(h*E-u*y+d*S)*R,this}scale(t){let i=this.elements,n=t.x,r=t.y,a=t.z;return i[0]*=n,i[4]*=r,i[8]*=a,i[1]*=n,i[5]*=r,i[9]*=a,i[2]*=n,i[6]*=r,i[10]*=a,i[3]*=n,i[7]*=r,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,n,r))}makeTranslation(t,i,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let n=Math.cos(i),r=Math.sin(i),a=1-n,o=t.x,c=t.y,l=t.z,s=a*o,h=a*c;return this.set(s*o+n,s*c-r*l,s*l+r*c,0,s*c+r*l,h*c+n,h*l-r*o,0,s*l-r*c,h*l+r*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,i,n){return this.set(t,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,i,n,r,a,o){return this.set(1,n,a,0,t,1,o,0,i,r,1,0,0,0,0,1),this}compose(t,i,n){let r=this.elements,a=i._x,o=i._y,c=i._z,l=i._w,s=a+a,h=o+o,u=c+c,d=a*s,m=a*h,g=a*u,f=o*h,_=o*u,M=c*u,S=l*s,y=l*h,v=l*u,E=n.x,p=n.y,x=n.z;return r[0]=(1-(f+M))*E,r[1]=(m+v)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(m-v)*p,r[5]=(1-(d+M))*p,r[6]=(_+S)*p,r[7]=0,r[8]=(g+y)*x,r[9]=(_-S)*x,r[10]=(1-(d+f))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),i.identity(),this;let o=St.set(r[0],r[1],r[2]).length(),c=St.set(r[4],r[5],r[6]).length(),l=St.set(r[8],r[9],r[10]).length();a<0&&(o=-o),De.copy(this);let s=1/o,h=1/c,u=1/l;return De.elements[0]*=s,De.elements[1]*=s,De.elements[2]*=s,De.elements[4]*=h,De.elements[5]*=h,De.elements[6]*=h,De.elements[8]*=u,De.elements[9]*=u,De.elements[10]*=u,i.setFromRotationMatrix(De),n.x=o,n.y=c,n.z=l,this}makePerspective(t,i,n,r,a,o,c=ni,l=!1){let s=this.elements,h=2*a/(i-t),u=2*a/(n-r),d=(i+t)/(i-t),m=(n+r)/(n-r),g,f;if(l)g=a/(o-a),f=o*a/(o-a);else if(c===ni)g=-(o+a)/(o-a),f=-2*o*a/(o-a);else if(c===oa)g=-o/(o-a),f=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return s[0]=h,s[4]=0,s[8]=d,s[12]=0,s[1]=0,s[5]=u,s[9]=m,s[13]=0,s[2]=0,s[6]=0,s[10]=g,s[14]=f,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(t,i,n,r,a,o,c=ni,l=!1){let s=this.elements,h=2/(i-t),u=2/(n-r),d=-(i+t)/(i-t),m=-(n+r)/(n-r),g,f;if(l)g=1/(o-a),f=o/(o-a);else if(c===ni)g=-2/(o-a),f=-(o+a)/(o-a);else if(c===oa)g=-1/(o-a),f=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return s[0]=h,s[4]=0,s[8]=0,s[12]=d,s[1]=0,s[5]=u,s[9]=0,s[13]=m,s[2]=0,s[6]=0,s[10]=g,s[14]=f,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(t){let i=this.elements,n=t.elements;for(let r=0;r<16;r++)if(i[r]!==n[r])return!1;return!0}fromArray(t,i=0){for(let n=0;n<16;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){let n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t[i+9]=n[9],t[i+10]=n[10],t[i+11]=n[11],t[i+12]=n[12],t[i+13]=n[13],t[i+14]=n[14],t[i+15]=n[15],t}},St=new N,De=new Be,dl=new N(0,0,0),ml=new N(1,1,1),et=new N,ai=new N,Me=new N,pa=new Be,fa=new st,ft=class os{constructor(t=0,i=0,n=0,r=os.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,n,r=this._order){return this._x=t,this._y=i,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,n=!0){let r=t.elements,a=r[0],o=r[4],c=r[8],l=r[1],s=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,s),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,s)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,s));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,s),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,s),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,n){return pa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pa,i,n)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return fa.setFromEuler(this),this.setFromQuaternion(fa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ft.DEFAULT_ORDER="XYZ";var pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fl=0,ga=new N,bt=new st,je=new Be,si=new N,Gt=new N,gl=new N,yl=new st,ya=new N(1,0,0),va=new N(0,1,0),_a=new N(0,0,1),xa={type:"added"},vl={type:"removed"},wt={type:"childadded",child:null},lr={type:"childremoved",child:null},yt=class Ei extends Qt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=gt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ei.DEFAULT_UP.clone();let t=new N,i=new ft,n=new st,r=new N(1,1,1);function a(){n.setFromEuler(i,!1)}function o(){i.setFromQuaternion(n,void 0,!1)}i._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new $}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Ei.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return bt.setFromAxisAngle(t,i),this.quaternion.multiply(bt),this}rotateOnWorldAxis(t,i){return bt.setFromAxisAngle(t,i),this.quaternion.premultiply(bt),this}rotateX(t){return this.rotateOnAxis(ya,t)}rotateY(t){return this.rotateOnAxis(va,t)}rotateZ(t){return this.rotateOnAxis(_a,t)}translateOnAxis(t,i){return ga.copy(t).applyQuaternion(this.quaternion),this.position.add(ga.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(ya,t)}translateY(t){return this.translateOnAxis(va,t)}translateZ(t){return this.translateOnAxis(_a,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(je.copy(this.matrixWorld).invert())}lookAt(t,i,n){t.isVector3?si.copy(t):si.set(t,i,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?je.lookAt(Gt,si,this.up):je.lookAt(si,Gt,this.up),this.quaternion.setFromRotationMatrix(je),r&&(je.extractRotation(r.matrixWorld),bt.setFromRotationMatrix(je),this.quaternion.premultiply(bt.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xa),wt.child=t,this.dispatchEvent(wt),wt.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(vl),lr.child=t,this.dispatchEvent(lr),lr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),je.multiply(t.parent.matrixWorld)),t.applyMatrix4(je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xa),wt.child=t,this.dispatchEvent(wt),wt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,n=[]){this[t]===i&&n.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(t,i,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gt,t,gl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gt,yl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=i-a[0]*i-a[4]*n-a[8]*r,a[13]+=n-a[1]*i-a[5]*n-a[9]*r,a[14]+=r-a[2]*i-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateMatrixWorld(t)}updateWorldMatrix(t,i,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){let a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let i=t===void 0||typeof t=="string",n={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let s=0,h=l.length;s<h;s++){let u=l[s];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,s=this.material.length;l<s;l++)c.push(a(t.materials,this.material[l]));r.material=c}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];r.animations.push(a(t.animations,l))}}if(i){let c=o(t.geometries),l=o(t.materials),s=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),s.length>0&&(n.textures=s),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(c){let l=[];for(let s in c){let h=c[s];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new N(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _l=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ls={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tt={h:0,s:0,l:0},oi={h:0,s:0,l:0};function cr(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Re.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Re.workingColorSpace){return this.r=e,this.g=t,this.b=i,Re.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Re.workingColorSpace){if(e=Ur(e,1),t=te(t,0,1),i=te(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=cr(a,r,e+1/3),this.g=cr(a,r,e),this.b=cr(a,r,e-1/3)}return Re.colorSpaceToWorking(this,n),this}setStyle(e,t=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ce("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let i=ls[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Je(e.r),this.g=Je(e.g),this.b=Je(e.b),this}copyLinearToSRGB(e){return this.r=Dt(e.r),this.g=Dt(e.g),this.b=Dt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return Re.workingToColorSpace(pe.copy(this),e),Math.round(te(pe.r*255,0,255))*65536+Math.round(te(pe.g*255,0,255))*256+Math.round(te(pe.b*255,0,255))}getHexString(e=Ie){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Re.workingColorSpace){Re.workingToColorSpace(pe.copy(this),t);let i=pe.r,n=pe.g,r=pe.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,s=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=s<=.5?h/(a+o):h/(2-a-o),a){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=s,e}getRGB(e,t=Re.workingColorSpace){return Re.workingToColorSpace(pe.copy(this),t),e.r=pe.r,e.g=pe.g,e.b=pe.b,e}getStyle(e=Ie){Re.workingToColorSpace(pe.copy(this),e);let t=pe.r,i=pe.g,n=pe.b;return e!==Ie?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(tt),this.setHSL(tt.h+e,tt.s+t,tt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tt),e.getHSL(oi);let i=Jt(tt.h,oi.h,t),n=Jt(tt.s,oi.s,t),r=Jt(tt.l,oi.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new he;he.NAMES=ls;var Ma=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ft,this.environmentIntensity=1,this.environmentRotation=new ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ke=new N,Ge=new N,hr=new N,We=new N,At=new N,Et=new N,Sa=new N,ur=new N,dr=new N,mr=new N,pr=new Fr,fr=new Fr,gr=new Fr,Pt=class Lt{constructor(t=new N,i=new N,n=new N){this.a=t,this.b=i,this.c=n}static getNormal(t,i,n,r){r.subVectors(n,i),ke.subVectors(t,i),r.cross(ke);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,i,n,r,a){ke.subVectors(r,i),Ge.subVectors(n,i),hr.subVectors(t,i);let o=ke.dot(ke),c=ke.dot(Ge),l=ke.dot(hr),s=Ge.dot(Ge),h=Ge.dot(hr),u=o*s-c*c;if(u===0)return a.set(0,0,0),null;let d=1/u,m=(s*l-c*h)*d,g=(o*h-c*l)*d;return a.set(1-m-g,g,m)}static containsPoint(t,i,n,r){return this.getBarycoord(t,i,n,r,We)===null?!1:We.x>=0&&We.y>=0&&We.x+We.y<=1}static getInterpolation(t,i,n,r,a,o,c,l){return this.getBarycoord(t,i,n,r,We)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,We.x),l.addScaledVector(o,We.y),l.addScaledVector(c,We.z),l)}static getInterpolatedAttribute(t,i,n,r,a,o){return pr.setScalar(0),fr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(t,i),fr.fromBufferAttribute(t,n),gr.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(pr,a.x),o.addScaledVector(fr,a.y),o.addScaledVector(gr,a.z),o}static isFrontFacing(t,i,n,r){return ke.subVectors(n,i),Ge.subVectors(t,i),ke.cross(Ge).dot(r)<0}set(t,i,n){return this.a.copy(t),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(t,i,n,r){return this.a.copy(t[i]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,n,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ke.subVectors(this.c,this.b),Ge.subVectors(this.a,this.b),ke.cross(Ge).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Lt.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Lt.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,n,r,a){return Lt.getInterpolation(t,this.a,this.b,this.c,i,n,r,a)}containsPoint(t){return Lt.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Lt.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let n=this.a,r=this.b,a=this.c,o,c;At.subVectors(r,n),Et.subVectors(a,n),ur.subVectors(t,n);let l=At.dot(ur),s=Et.dot(ur);if(l<=0&&s<=0)return i.copy(n);dr.subVectors(t,r);let h=At.dot(dr),u=Et.dot(dr);if(h>=0&&u<=h)return i.copy(r);let d=l*u-h*s;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),i.copy(n).addScaledVector(At,o);mr.subVectors(t,a);let m=At.dot(mr),g=Et.dot(mr);if(g>=0&&m<=g)return i.copy(a);let f=m*s-l*g;if(f<=0&&s>=0&&g<=0)return c=s/(s-g),i.copy(n).addScaledVector(Et,c);let _=h*g-m*u;if(_<=0&&u-h>=0&&m-g>=0)return Sa.subVectors(a,r),c=(u-h)/(u-h+(m-g)),i.copy(r).addScaledVector(Sa,c);let M=1/(_+f+d);return o=f*M,c=d*M,i.copy(n).addScaledVector(At,o).addScaledVector(Et,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oe.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oe.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oe.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oe):Oe.fromBufferAttribute(r,a),Oe.applyMatrix4(e.matrixWorld),this.expandByPoint(Oe);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),li.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),li.copy(i.boundingBox)),li.applyMatrix4(e.matrixWorld),this.union(li)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oe),Oe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wt),ci.subVectors(this.max,Wt),Tt.subVectors(e.a,Wt),It.subVectors(e.b,Wt),Nt.subVectors(e.c,Wt),it.subVectors(It,Tt),rt.subVectors(Nt,It),dt.subVectors(Tt,Nt);let t=[0,-it.z,it.y,0,-rt.z,rt.y,0,-dt.z,dt.y,it.z,0,-it.x,rt.z,0,-rt.x,dt.z,0,-dt.x,-it.y,it.x,0,-rt.y,rt.x,0,-dt.y,dt.x,0];return!yr(t,Tt,It,Nt,ci)||(t=[1,0,0,0,1,0,0,0,1],!yr(t,Tt,It,Nt,ci))?!1:(hi.crossVectors(it,rt),t=[hi.x,hi.y,hi.z],yr(t,Tt,It,Nt,ci))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qe),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qe=[new N,new N,new N,new N,new N,new N,new N,new N],Oe=new N,li=new ei,Tt=new N,It=new N,Nt=new N,it=new N,rt=new N,dt=new N,Wt=new N,ci=new N,hi=new N,mt=new N;function yr(e,t,i,n,r){for(let a=0,o=e.length-3;a<=o;a+=3){mt.fromArray(e,a);let c=r.x*Math.abs(mt.x)+r.y*Math.abs(mt.y)+r.z*Math.abs(mt.z),l=t.dot(mt),s=i.dot(mt),h=n.dot(mt);if(Math.max(-Math.max(l,s,h),Math.min(l,s,h))>c)return!1}return!0}var le=new N,ui=new ue,xl=0,we=class extends Qt{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Go,this.updateRanges=[],this.gpuType=Ho,this.version=0,this._normalizationScale=e!==void 0?zr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXY(t,ui.x,ui.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.applyMatrix3(e),this.setXYZ(t,le.x,le.y,le.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.applyMatrix4(e),this.setXYZ(t,le.x,le.y,le.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.applyNormalMatrix(e),this.setXYZ(t,le.x,le.y,le.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)le.fromBufferAttribute(this,t),le.transformDirection(e),this.setXYZ(t,le.x,le.y,le.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rs(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ns(e,this.array)}},Ml=class extends we{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Sl=class extends we{constructor(e,t,i){super(new Uint32Array(e),t,i)}},at=class extends we{constructor(e,t,i){super(new Float32Array(e),t,i)}},bl=new ei,qt=new N,vr=new N,cs=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bl.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qt.subVectors(e,this.center);let t=qt.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(qt,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qt.copy(e.center).add(vr)),this.expandByPoint(qt.copy(e.center).sub(vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wl=0,Ee=new Be,_r=new yt,Ct=new N,Se=new ei,Yt=new ei,de=new N,Pi=class hs extends Qt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=gt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wo(t)?Sl:Ml)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,n=0){this.groups.push({start:t,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new $().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ee.makeRotationFromQuaternion(t),this.applyMatrix4(Ee),this}rotateX(t){return Ee.makeRotationX(t),this.applyMatrix4(Ee),this}rotateY(t){return Ee.makeRotationY(t),this.applyMatrix4(Ee),this}rotateZ(t){return Ee.makeRotationZ(t),this.applyMatrix4(Ee),this}translate(t,i,n){return Ee.makeTranslation(t,i,n),this.applyMatrix4(Ee),this}scale(t,i,n){return Ee.makeScale(t,i,n),this.applyMatrix4(Ee),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ct).negate(),this.translate(Ct.x,Ct.y,Ct.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,i.count);for(let r=0;r<n;r++){let a=t[r];i.setXYZ(r,a.x,a.y,a.z||0)}t.length>i.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let n=0,r=i.length;n<r;n++){let a=i[n];Se.setFromBufferAttribute(a),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,Se.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,Se.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(Se.min),this.boundingBox.expandByPoint(Se.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Se.setFromBufferAttribute(t),i)for(let a=0,o=i.length;a<o;a++){let c=i[a];Yt.setFromBufferAttribute(c),this.morphTargetsRelative?(de.addVectors(Se.min,Yt.min),Se.expandByPoint(de),de.addVectors(Se.max,Yt.max),Se.expandByPoint(de)):(Se.expandByPoint(Yt.min),Se.expandByPoint(Yt.max))}Se.getCenter(n);let r=0;for(let a=0,o=t.count;a<o;a++)de.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(de));if(i)for(let a=0,o=i.length;a<o;a++){let c=i[a],l=this.morphTargetsRelative;for(let s=0,h=c.count;s<h;s++)de.fromBufferAttribute(c,s),l&&(Ct.fromBufferAttribute(t,s),de.add(Ct)),r=Math.max(r,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=i.position,r=i.normal,a=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],s=new Uint8Array(n.count);for(let A=0;A<n.count;A++)c[A]=new N,l[A]=new N;let h=new N,u=new N,d=new N,m=new ue,g=new ue,f=new ue,_=new N,M=new N;function S(A,w,T){s[A]=s[w]=s[T]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),m.fromBufferAttribute(a,A),g.fromBufferAttribute(a,w),f.fromBufferAttribute(a,T),u.sub(h),d.sub(h),g.sub(m),f.sub(m);let P=1/(g.x*f.y-f.x*g.y);isFinite(P)&&(_.copy(u).multiplyScalar(f.y).addScaledVector(d,-g.y).multiplyScalar(P),M.copy(d).multiplyScalar(g.x).addScaledVector(u,-f.x).multiplyScalar(P),c[A].add(_),c[w].add(_),c[T].add(_),l[A].add(M),l[w].add(M),l[T].add(M))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){let T=y[A],P=T.start,B=T.count;for(let D=P,R=P+B;D<R;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new N,E=new N,p=new N,x=new N;function b(A){p.fromBufferAttribute(r,A),x.copy(p);let w=c[A];v.copy(w),v.sub(p.multiplyScalar(p.dot(w))).normalize(),E.crossVectors(x,w);let T=E.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,T)}for(let A=0,w=n.count;A<w;++A)s[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new we(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new N,a=new N,o=new N,c=new N,l=new N,s=new N,h=new N,u=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),f=t.getX(d+1),_=t.getX(d+2);r.fromBufferAttribute(i,g),a.fromBufferAttribute(i,f),o.fromBufferAttribute(i,_),h.subVectors(o,a),u.subVectors(r,a),h.cross(u),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),s.fromBufferAttribute(n,_),c.add(h),l.add(h),s.add(h),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(_,s.x,s.y,s.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),h.subVectors(o,a),u.subVectors(r,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,n=t.count;i<n;i++)de.fromBufferAttribute(t,i),de.normalize(),t.setXYZ(i,de.x,de.y,de.z)}toNonIndexed(){function t(c,l){let s=c.array,h=c.itemSize,u=c.normalized,d=new s.constructor(l.length*h),m=0,g=0;for(let f=0,_=l.length;f<_;f++){c.isInterleavedBufferAttribute?m=l[f]*c.data.stride+c.offset:m=l[f]*h;for(let M=0;M<h;M++)d[g++]=s[m++]}return new we(d,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new hs,n=this.index.array,r=this.attributes;for(let c in r){let l=r[c],s=t(l,n);i.setAttribute(c,s)}let a=this.morphAttributes;for(let c in a){let l=[],s=a[c];for(let h=0,u=s.length;h<u;h++){let d=s[h],m=t(d,n);l.push(m)}i.morphAttributes[c]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let s=o[c];i.addGroup(s.start,s.count,s.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let s in l)l[s]!==void 0&&(t[s]=l[s]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let n=this.attributes;for(let l in n){let s=n[l];t.data.attributes[l]=s.toJSON(t.data)}let r={},a=!1;for(let l in this.morphAttributes){let s=this.morphAttributes[l],h=[];for(let u=0,d=s.length;u<d;u++){let m=s[u];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let s in r){let h=r[s];this.setAttribute(s,h.clone(i))}let a=t.morphAttributes;for(let s in a){let h=[],u=a[s];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(i));this.morphAttributes[s]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let s=0,h=o.length;s<h;s++){let u=o[s];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=new N,Al=new N,El=new $,Tl=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=xr.subVectors(i,t).cross(Al.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(xr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||El.getNormalMatrix(e),n=this.coplanarPoint(xr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Il=0,Nl=class extends Qt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Il++}),this.uuid=gt(),this.name="",this.type="Material",this.blending=Io,this.side=Ha,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ce(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new he().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tl().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ye=new N,Mr=new N,di=new N,mi=new N,Cl=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ye)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ye.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ye.copy(this.origin).addScaledVector(this.direction,t),Ye.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Mr.copy(e).add(t).multiplyScalar(.5),di.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(Mr);let r=e.distanceTo(t)*.5,a=-this.direction.dot(di),o=mi.dot(this.direction),c=-mi.dot(di),l=mi.lengthSq(),s=Math.abs(1-a*a),h,u,d,m;if(s>0)if(h=a*c-o,u=a*o-c,m=r*s,h>=0)if(u>=-m)if(u<=m){let g=1/s;h*=g,u*=g,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Mr).addScaledVector(di,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ye.subVectors(e.center,this.origin);let i=Ye.dot(this.direction),n=Ye.dot(Ye)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,s=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),s>=0?(r=(e.min.y-u.y)*s,a=(e.max.y-u.y)*s):(r=(e.max.y-u.y)*s,a=(e.min.y-u.y)*s),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ye)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,s=o.z,h=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,f=t.z-a.z,_=i.x-a.x,M=i.y-a.y,S=i.z-a.z,y=Math.abs(c),v=Math.abs(l),E=Math.abs(s),p,x,b,A,w,T,P,B,D,R,X,j;if(y>=v&&y>=E?(b=c,T=h,D=m,j=_,c>=0?(p=l,x=s,A=u,w=d,P=g,B=f,R=M,X=S):(p=s,x=l,A=d,w=u,P=f,B=g,R=S,X=M)):v>=E?(b=l,T=u,D=g,j=M,l>=0?(p=s,x=c,A=d,w=h,P=f,B=m,R=S,X=_):(p=c,x=s,A=h,w=d,P=m,B=f,R=_,X=S)):(b=s,T=d,D=f,j=S,s>=0?(p=c,x=l,A=h,w=u,P=m,B=g,R=_,X=M):(p=l,x=c,A=u,w=h,P=g,B=m,R=M,X=_)),b===0)return null;let W=p/b,F=x/b,k=1/b,L=A-W*T,O=w-F*T,U=P-W*D,q=B-F*D,Y=R-W*j,re=X-F*j,K=Y*q-re*U,I=L*re-O*Y,C=U*O-q*L;if(n){if(K<0||I<0||C<0)return null}else if((K<0||I<0||C<0)&&(K>0||I>0||C>0))return null;let z=K+I+C;if(z===0)return null;let H=k*(K*T+I*D+C*j);return(z>0?H<0:H>0)?null:this.at(H/z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends Nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ft,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ba=new Be,pt=new Cl,pi=new cs,wa=new N,fi=new N,gi=new N,yi=new N,Sr=new N,vi=new N,Aa=new N,_i=new N,Pl=class extends yt{constructor(e=new Pi,t=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){vi.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let s=o[c],h=r[c];s!==0&&(Sr.fromBufferAttribute(h,e),a?vi.addScaledVector(Sr,s):vi.addScaledVector(Sr.sub(t),s))}t.add(vi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pi.copy(i.boundingSphere),pi.applyMatrix4(r),pt.copy(e.ray).recast(e.near),!(pi.containsPoint(pt.origin)===!1&&(pt.intersectSphere(pi,wa)===null||pt.origin.distanceToSquared(wa)>(e.far-e.near)**2))&&(ba.copy(r).invert(),pt.copy(e.ray).applyMatrix4(ba),!(i.boundingBox!==null&&pt.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pt)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,s=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let f=u[m],_=a[f.materialIndex],M=Math.max(f.start,d.start),S=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));for(let y=M,v=S;y<v;y+=3){let E=o.getX(y),p=o.getX(y+1),x=o.getX(y+2);n=xi(this,_,e,i,l,s,h,E,p,x),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let f=m,_=g;f<_;f+=3){let M=o.getX(f),S=o.getX(f+1),y=o.getX(f+2);n=xi(this,a,e,i,l,s,h,M,S,y),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let f=u[m],_=a[f.materialIndex],M=Math.max(f.start,d.start),S=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let y=M,v=S;y<v;y+=3){let E=y,p=y+1,x=y+2;n=xi(this,_,e,i,l,s,h,E,p,x),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let f=m,_=g;f<_;f+=3){let M=f,S=f+1,y=f+2;n=xi(this,a,e,i,l,s,h,M,S,y),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}};function Ll(e,t,i,n,r,a,o,c){let l;if(t.side===To?l=n.intersectTriangle(o,a,r,!0,c):l=n.intersectTriangle(r,a,o,t.side===Ha,c),l===null)return null;_i.copy(c),_i.applyMatrix4(e.matrixWorld);let s=i.ray.origin.distanceTo(_i);return s<i.near||s>i.far?null:{distance:s,point:_i.clone(),object:e}}function xi(e,t,i,n,r,a,o,c,l,s){e.getVertexPosition(c,fi),e.getVertexPosition(l,gi),e.getVertexPosition(s,yi);let h=Ll(e,t,i,n,fi,gi,yi,Aa);if(h){let u=new N;Pt.getBarycoord(Aa,fi,gi,yi,u),r&&(h.uv=Pt.getInterpolatedAttribute(r,c,l,s,u,new ue)),a&&(h.uv1=Pt.getInterpolatedAttribute(a,c,l,s,u,new ue)),o&&(h.normal=Pt.getInterpolatedAttribute(o,c,l,s,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:c,b:l,c:s,normal:new N,materialIndex:0};Pt.getNormal(fi,gi,yi,d.normal),h.face=d,h.barycoord=u}return h}var Mi=class extends Ci{constructor(e=[],t,i,n,r,a,o,c,l,s,h,u){super(null,a,o,c,l,s,n,r,h,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},ds=class ms extends Pi{constructor(t=[],i=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:n,detail:r};let a=[],o=[];c(r),s(n),h(),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(a.slice(),3)),this.setAttribute("uv",new at(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(S){let y=new N,v=new N,E=new N;for(let p=0;p<i.length;p+=3)m(i[p+0],y),m(i[p+1],v),m(i[p+2],E),l(y,v,E,S)}function l(S,y,v,E){let p=E+1,x=[];for(let b=0;b<=p;b++){x[b]=[];let A=S.clone().lerp(v,b/p),w=y.clone().lerp(v,b/p),T=p-b;for(let P=0;P<=T;P++)P===0&&b===p?x[b][P]=A:x[b][P]=A.clone().lerp(w,P/T)}for(let b=0;b<p;b++)for(let A=0;A<2*(p-b)-1;A++){let w=Math.floor(A/2);A%2===0?(d(x[b][w+1]),d(x[b+1][w]),d(x[b][w])):(d(x[b][w+1]),d(x[b+1][w+1]),d(x[b+1][w]))}}function s(S){let y=new N;for(let v=0;v<a.length;v+=3)y.x=a[v+0],y.y=a[v+1],y.z=a[v+2],y.normalize().multiplyScalar(S),a[v+0]=y.x,a[v+1]=y.y,a[v+2]=y.z}function h(){let S=new N;for(let y=0;y<a.length;y+=3){S.x=a[y+0],S.y=a[y+1],S.z=a[y+2];let v=_(S)/2/Math.PI+.5,E=M(S)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],v=o[S+2],E=o[S+4],p=Math.max(y,v,E),x=Math.min(y,v,E);p>.9&&x<.1&&(y<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function d(S){a.push(S.x,S.y,S.z)}function m(S,y){let v=S*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let S=new N,y=new N,v=new N,E=new N,p=new ue,x=new ue,b=new ue;for(let A=0,w=0;A<a.length;A+=9,w+=6){S.set(a[A+0],a[A+1],a[A+2]),y.set(a[A+3],a[A+4],a[A+5]),v.set(a[A+6],a[A+7],a[A+8]),p.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),E.copy(S).add(y).add(v).divideScalar(3);let T=_(E);f(p,w+0,S,T),f(x,w+2,y,T),f(b,w+4,v,T)}}function f(S,y,v,E){E<0&&S.x===1&&(o[y]=S.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function M(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.vertices,t.indices,t.radius,t.detail)}},Si=new N,bi=new N,br=new N,wi=new Pt,Rl=class extends Pi{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),n=Math.cos(Or*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,c=[0,0,0],l=["a","b","c"],s=new Array(3),h=new Map,u=[];for(let d=0;d<o;d+=3){r?(c[0]=r.getX(d),c[1]=r.getX(d+1),c[2]=r.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:m,b:g,c:f}=wi;if(m.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),wi.getNormal(br),s[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,s[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,s[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(s[0]===s[1]||s[1]===s[2]||s[2]===s[0]))for(let _=0;_<3;_++){let M=(_+1)%3,S=s[_],y=s[M],v=wi[l[_]],E=wi[l[M]],p=`${S}_${y}`,x=`${y}_${S}`,b=h.get(x);b?(br.dot(b.normal)<=n&&(u.push(v.x,v.y,v.z),u.push(E.x,E.y,E.z)),h.set(x,null)):h.has(p)||h.set(p,{index0:c[_],index1:c[M],normal:br.clone()})}}for(let d of h.values())if(d){let{index0:m,index1:g}=d;Si.fromBufferAttribute(a,m),bi.fromBufferAttribute(a,g),u.push(Si.x,Si.y,Si.z),u.push(bi.x,bi.y,bi.z)}this.setAttribute("position",new at(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Dl=class ps extends ds{constructor(t=1,i=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new ps(t.radius,t.detail)}},kl=class fs extends ds{constructor(t=1,i=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new fs(t.radius,t.detail)}};function Ol(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let r=e[i][n];if(Ea(r))r.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=r.clone();else if(Array.isArray(r))if(Ea(r[0])){let a=[];for(let o=0,c=r.length;o<c;o++)a[o]=r[o].clone();t[i][n]=a}else t[i][n]=r.slice();else t[i][n]=r}}return t}function _e(e){let t={};for(let i=0;i<e.length;i++){let n=Ol(e[i]);for(let r in n)t[r]=n[r]}return t}function Ea(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nt(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Zt(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ul(e){function t(r,a){return e[r]-e[a]}let i=e.length,n=new Array(i);for(let r=0;r!==i;++r)n[r]=r;return n.sort(t),n}function Ta(e,t,i){let n=e.length,r=new e.constructor(n);for(let a=0,o=0;o!==n;++a){let c=i[a]*t;for(let l=0;l!==t;++l)r[o++]=e[c+l]}return r}function zl(e,t,i,n){let r=1,a=e[0];for(;a!==void 0&&a[n]===void 0;)a=e[r++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(t.push(a.time),i.push(...o)),a=e[r++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(t.push(a.time),o.toArray(i,i.length)),a=e[r++];while(a!==void 0);else do o=a[n],o!==void 0&&(t.push(a.time),i.push(o)),a=e[r++];while(a!==void 0)}var ti=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{r:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends ti{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ia,endingEnd:ia}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ra:r=e,o=2*t-i;break;case na:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ra:a=e,c=2*i-t;break;case na:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,s=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*s,this._offsetNext=a*s}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(n-t),g=m*m,f=g*m,_=-u*f+2*u*g-u*m,M=(1+u)*f+(-1.5-2*u)*g+(-.5+u)*m+1,S=(-1-d)*f+(1.5+d)*g+.5*m,y=d*f-d*g;for(let v=0;v!==o;++v)r[v]=_*a[s+v]+M*a[l+v]+S*a[c+v]+y*a[h+v];return r}},Bl=class extends ti{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=(i-t)/(n-t),h=1-s;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*s;return r}},Hl=class extends ti{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends ti{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=this.inTangents,h=this.outTangents;if(!s||!h){let m=(i-t)/(n-t),g=1-m;for(let f=0;f!==o;++f)r[f]=a[l+f]*g+a[c+f]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let g=a[l+m],f=a[c+m],_=d*u+m*2,M=h[_],S=h[_+1],y=e*u+m*2,v=s[y],E=s[y+1],p=Gl(i,t,M,v,n);r[m]=gs(p,g,S,E,f)}return r}};function gs(e,t,i,n,r){let a=1-e;return a*a*a*t+3*a*a*e*i+3*a*e*e*n+e*e*e*r}function jl(e,t,i,n,r){let a=1-e;return 3*a*a*(i-t)+6*a*e*(n-i)+3*e*e*(r-n)}function Gl(e,t,i,n,r){let a=(e-t)/(r-t);for(let o=0;o<8;o++){let c=gs(a,t,i,n,r)-e;if(Math.abs(c)<1e-10)break;let l=jl(a,t,i,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-c/l))}return a}var Ue=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nt(t,this.TimeBufferType),this.values=nt(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nt(e.times,Array),values:nt(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Zt(e.settings)&&(i.settings={inTangents:nt(e.settings.inTangents,Array),outTangents:nt(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kt:t=this.InterpolantFactoryMethodDiscrete;break;case Ti:t=this.InterpolantFactoryMethodLinear;break;case er:t=this.InterpolantFactoryMethodSmooth;break;case ta:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kt;case this.InterpolantFactoryMethodLinear:return Ti;case this.InterpolantFactoryMethodSmooth:return er;case this.InterpolantFactoryMethodBezier:return ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Zt(this.settings)&&(Ia(this.settings.inTangents,e),Ia(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Zt(this.settings)&&(Na(this.settings.inTangents,e),Na(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){oe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){oe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&qo(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===er,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],s=e[o+1];if(l!==s&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Zt(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ia(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function Na(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}Ue.prototype.ValueTypeName="";Ue.prototype.TimeBufferType=Float32Array;Ue.prototype.ValueBufferType=Float32Array;Ue.prototype.DefaultInterpolation=Ti;var kt=class extends Ue{constructor(e,t,i){super(e,t,i)}};kt.prototype.ValueTypeName="bool";kt.prototype.ValueBufferType=Array;kt.prototype.DefaultInterpolation=Kt;kt.prototype.InterpolantFactoryMethodLinear=void 0;kt.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Ue{constructor(e,t,i,n){super(e,t,i,n)}};ys.prototype.ValueTypeName="color";var Br=class extends Ue{constructor(e,t,i,n){super(e,t,i,n)}};Br.prototype.ValueTypeName="number";var Wl=class extends ti{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let s=l+o;l!==s;l+=4)st.slerpFlat(r,0,a,l-o,a,l,c);return r}},Li=class extends Ue{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ot=class extends Ue{constructor(e,t,i){super(e,t,i)}};Ot.prototype.ValueTypeName="string";Ot.prototype.ValueBufferType=Array;Ot.prototype.DefaultInterpolation=Kt;Ot.prototype.InterpolantFactoryMethodLinear=void 0;Ot.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Ue{constructor(e,t,i,n){super(e,t,i,n)}};Ni.prototype.ValueTypeName="vector";var ql=class{constructor(e="",t=-1,i=[],n=Vo){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=gt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Xl(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ue.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let s=Ul(c);c=Ta(c,1,s),l=Ta(l,1,s),!n&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Br(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],s=l.name.match(r);if(s&&s.length>1){let h=s[1],u=n[h];u||(n[h]=u=[]),u.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yl(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Br;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return ys;case"quaternion":return Li;case"bool":case"boolean":return kt;case"string":return Ot}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Xl(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Yl(e.type);if(e.times===void 0){let n=[],r=[];zl(e.keys,n,r,"value"),e.times=n,e.values=r}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),Zt(e.settings)&&(i.settings={inTangents:nt(e.settings.inTangents,Float32Array),outTangents:nt(e.settings.outTangents,Float32Array)}),i}var Zl=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(s){o++,r===!1&&n.onStart!==void 0&&n.onStart(s,a,o),r=!0},this.itemEnd=function(s){a++,n.onProgress!==void 0&&n.onProgress(s,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(s){n.onError!==void 0&&n.onError(s)},this.resolveURL=function(s){return s=s.normalize("NFC"),c?c(s):s},this.setURLModifier=function(s){return c=s,this},this.addHandler=function(s,h){return l.push(s,h),this},this.removeHandler=function(s){let h=l.indexOf(s);return h!==-1&&l.splice(h,2),this},this.getHandler=function(s){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(s))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jl=new Zl,$l=class{constructor(e){this.manager=e!==void 0?e:Jl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr="\\[\\]\\.:\\/",Kl=new RegExp("["+Hr+"]","g"),Vr="[^"+Hr+"]",Ql="[^"+Hr.replace("\\.","")+"]",ec=/((?:WC+[\/:])*)/.source.replace("WC",Vr),tc=/(WCOD+)?/.source.replace("WCOD",Ql),ic=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vr),rc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vr),nc=new RegExp("^"+ec+tc+ic+rc+"$"),ac=["material","materials","bones","map"],sc=class{constructor(e,t,i){let n=i||ne.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ne=class Rt{constructor(t,i,n){this.path=i,this.parsedPath=n||Rt.parseTrackName(i),this.node=Rt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,n){return t&&t.isAnimationObjectGroup?new Rt.Composite(t,i,n):new Rt(t,i,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kl,"")}static parseTrackName(t){let i=nc.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);ac.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(i);if(n!==void 0)return n}if(t.children){let n=function(a){for(let o=0;o<a.length;o++){let c=a[o];if(c.name===i||c.uuid===i)return c;let l=n(c.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[i++]=n[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,n=i.objectName,r=i.propertyName,a=i.propertyIndex;if(t||(t=Rt.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let s=i.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===s){s=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(s!==void 0){if(t[s]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[s]}}let o=t[r];if(o===void 0){let s=i.nodeName;oe("PropertyBinding: Trying to update property for track: "+s+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=sc;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tp=new Float32Array(1),Ip=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var oc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lc=`#ifdef USE_ALPHAHASH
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
#endif`,cc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mc=`#ifdef USE_AOMAP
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
#endif`,pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fc=`#ifdef USE_BATCHING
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
#endif`,gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_c=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xc=`#ifdef USE_IRIDESCENCE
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
#endif`,Mc=`#ifdef USE_BUMPMAP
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
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ec=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ic=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cc=`#define PI 3.141592653589793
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
} // validated`,Pc=`vec3 transformedNormal = objectNormal;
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
#endif`,Lc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zc=`#ifdef USE_ENVMAP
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
#endif`,Fc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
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
#endif`,jc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yc=`#ifdef USE_GRADIENTMAP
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
}`,Xc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$c=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,th=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ih=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rh=`PhysicalMaterial material;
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
#endif`,nh=`uniform sampler2D dfgLUT;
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
}`,ah=`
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
#endif`,sh=`#if defined( RE_IndirectDiffuse )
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
#endif`,oh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ch=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ph=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gh=`#if defined( USE_POINTS_UV )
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
#endif`,yh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_h=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sh=`#ifdef USE_MORPHTARGETS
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
#endif`,bh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ah=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ih=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nh=`#ifdef USE_NORMALMAP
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
#endif`,Ch=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ph=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wh=`float getShadowMask() {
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
}`,qh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,Xh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zh=`#ifdef USE_SKINNING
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
#endif`,Jh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$h=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eu=`#ifdef USE_TRANSMISSION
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
#endif`,tu=`#ifdef USE_TRANSMISSION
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
#endif`,iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,au=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,su=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ou=`uniform sampler2D t2D;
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
}`,lu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cu=`uniform float backgroundBlurriness;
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
}`,hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,du=`#include <common>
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
}`,mu=`#if DEPTH_PACKING == 3200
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
}`,pu=`#define DISTANCE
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
}`,fu=`#define DISTANCE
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
}`,gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vu=`uniform float scale;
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
}`,_u=`uniform vec3 diffuse;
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
}`,xu=`#include <common>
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
}`,Mu=`uniform vec3 diffuse;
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
}`,Su=`#define LAMBERT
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
}`,bu=`#define LAMBERT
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
}`,wu=`#define MATCAP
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
}`,Au=`#define MATCAP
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
}`,Eu=`#define NORMAL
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
}`,Tu=`#define NORMAL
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
}`,Iu=`#define PHONG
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
}`,Nu=`#define PHONG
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
}`,Cu=`#define STANDARD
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
}`,Pu=`#define STANDARD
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
}`,Lu=`#define TOON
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
}`,Ru=`#define TOON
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
}`,Du=`uniform float size;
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
}`,ku=`uniform vec3 diffuse;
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
}`,Ou=`#include <common>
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
}`,Uu=`uniform vec3 color;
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
}`,zu=`uniform float rotation;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:oc,alphahash_pars_fragment:lc,alphamap_fragment:cc,alphamap_pars_fragment:hc,alphatest_fragment:uc,alphatest_pars_fragment:dc,aomap_fragment:mc,aomap_pars_fragment:pc,batching_pars_vertex:fc,batching_vertex:gc,begin_vertex:yc,beginnormal_vertex:vc,bsdfs:_c,iridescence_fragment:xc,bumpmap_pars_fragment:Mc,clipping_planes_fragment:Sc,clipping_planes_pars_fragment:bc,clipping_planes_pars_vertex:wc,clipping_planes_vertex:Ac,color_fragment:Ec,color_pars_fragment:Tc,color_pars_vertex:Ic,color_vertex:Nc,common:Cc,defaultnormal_vertex:Pc,displacementmap_pars_vertex:Lc,displacementmap_vertex:Rc,emissivemap_fragment:Dc,emissivemap_pars_fragment:kc,colorspace_fragment:Oc,colorspace_pars_fragment:Uc,envmap_fragment:zc,envmap_common_pars_fragment:Fc,envmap_pars_fragment:Bc,envmap_pars_vertex:Hc,envmap_physical_pars_fragment:Kc,envmap_vertex:Vc,fog_vertex:jc,fog_pars_vertex:Gc,fog_fragment:Wc,fog_pars_fragment:qc,gradientmap_pars_fragment:Yc,lightmap_pars_fragment:Xc,lights_lambert_fragment:Zc,lights_lambert_pars_fragment:Jc,lights_pars_begin:$c,lights_toon_fragment:Qc,lights_toon_pars_fragment:eh,lights_phong_fragment:th,lights_phong_pars_fragment:ih,lights_physical_fragment:rh,lights_physical_pars_fragment:nh,lights_fragment_begin:ah,lights_fragment_maps:sh,lights_fragment_end:oh,lightprobes_pars_fragment:lh,logdepthbuf_fragment:ch,logdepthbuf_pars_fragment:hh,logdepthbuf_pars_vertex:uh,logdepthbuf_vertex:dh,map_fragment:mh,map_pars_fragment:ph,map_particle_fragment:fh,map_particle_pars_fragment:gh,metalnessmap_fragment:yh,metalnessmap_pars_fragment:vh,morphinstance_vertex:_h,morphcolor_vertex:xh,morphnormal_vertex:Mh,morphtarget_pars_vertex:Sh,morphtarget_vertex:bh,normal_fragment_begin:wh,normal_fragment_maps:Ah,normal_pars_fragment:Eh,normal_pars_vertex:Th,normal_vertex:Ih,normalmap_pars_fragment:Nh,clearcoat_normal_fragment_begin:Ch,clearcoat_normal_fragment_maps:Ph,clearcoat_pars_fragment:Lh,iridescence_pars_fragment:Rh,opaque_fragment:Dh,packing:kh,premultiplied_alpha_fragment:Oh,project_vertex:Uh,dithering_fragment:zh,dithering_pars_fragment:Fh,roughnessmap_fragment:Bh,roughnessmap_pars_fragment:Hh,shadowmap_pars_fragment:Vh,shadowmap_pars_vertex:jh,shadowmap_vertex:Gh,shadowmask_pars_fragment:Wh,skinbase_vertex:qh,skinning_pars_vertex:Yh,skinning_vertex:Xh,skinnormal_vertex:Zh,specularmap_fragment:Jh,specularmap_pars_fragment:$h,tonemapping_fragment:Kh,tonemapping_pars_fragment:Qh,transmission_fragment:eu,transmission_pars_fragment:tu,uv_pars_fragment:iu,uv_pars_vertex:ru,uv_vertex:nu,worldpos_vertex:au,background_vert:su,background_frag:ou,backgroundCube_vert:lu,backgroundCube_frag:cu,cube_vert:hu,cube_frag:uu,depth_vert:du,depth_frag:mu,distance_vert:pu,distance_frag:fu,equirect_vert:gu,equirect_frag:yu,linedashed_vert:vu,linedashed_frag:_u,meshbasic_vert:xu,meshbasic_frag:Mu,meshlambert_vert:Su,meshlambert_frag:bu,meshmatcap_vert:wu,meshmatcap_frag:Au,meshnormal_vert:Eu,meshnormal_frag:Tu,meshphong_vert:Iu,meshphong_frag:Nu,meshphysical_vert:Cu,meshphysical_frag:Pu,meshtoon_vert:Lu,meshtoon_frag:Ru,points_vert:Du,points_frag:ku,shadow_vert:Ou,shadow_frag:Uu,sprite_vert:zu,sprite_frag:Fu},V={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $}},envmap:{envMap:{value:null},envMapRotation:{value:new $},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0},uvTransform:{value:new $}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}}},Ca={basic:{uniforms:_e([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:_e([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:_e([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:_e([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:_e([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new he(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:_e([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:_e([V.points,V.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:_e([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:_e([V.common,V.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:_e([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:_e([V.sprite,V.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:_e([V.common,V.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:_e([V.lights,V.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ca.physical={uniforms:_e([Ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Bu=new $;Bu.set(-1,0,0,0,1,0,0,0,1);var Np={[Ga]:"LINEAR_TONE_MAPPING",[Wa]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"},Cp=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4),Rp={[Ga]:"Linear",[Wa]:"Reinhard",[qa]:"Cineon",[Ya]:"ACESFilmic",[Za]:"AgX",[Ja]:"Neutral",[Xa]:"Custom"},Dp={[Ao]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"},kp={[ko]:"ENVMAP_MODE_REFRACTION"},Op={[ja]:"ENVMAP_BLENDING_MULTIPLY",[Ro]:"ENVMAP_BLENDING_MIX",[Do]:"ENVMAP_BLENDING_ADD"},Hu=new $;Hu.set(-1,0,0,0,1,0,0,0,1);var Up=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ze=2*Math.PI,Pa=Math.PI/180,Fe=(...e)=>new N(...e);function Vu(e,t){let i=[],n=[],r=(h,u)=>{i.push(...h),n.push(u,u,u)},a=(h,u,d,m,g=1,f=g)=>{r(h,g),r(u,g),r(d,f),r(h,g),r(d,f),r(m,f)},o=(h,u,d=0)=>[h*Math.cos(u),d,h*Math.sin(u)];function c(h,u,d=0,m=Ze,g=0){let f=Math.ceil(120*m/Ze);for(let _=0;_<f;_++){let M=d+m*_/f,S=d+m*(_+1)/f;a(o(h,M,g),o(h+u,M,g),o(h+u,S,g),o(h,S,g))}}function l(h,u,d){let m=Fe(...u).sub(Fe(...h)).normalize(),g=Math.abs(m.y)<.95?Fe(0,1,0):Fe(1,0,0),f=m.clone().cross(g).normalize().multiplyScalar(d),_=m.clone().cross(f);for(let M of[f,_])a(Fe(...h).add(M).toArray(),Fe(...h).sub(M).toArray(),Fe(...u).sub(M).toArray(),Fe(...u).add(M).toArray())}if(e==="seal"){for(let[h,u]of[[1.05,.018],[1.12,.012],[1.52,.036],[1.9,.018],[2,.042]])c(h,u);for(let h=0;h<72;h++){let u=Ze*h/72;if(c(h%3?1.79:1.63,h%3?.08:.23,u,.016),h%6===0){let d=u+Math.PI/12;for(let m of[-1,1])l(o(1.57,d),o(1.73,d+m*.07),.014),l(o(1.73,d+m*.07),o(1.88,d),.014);l(o(1.46,u),o(1.46,u+Math.PI*2/3),.011),c(.84,.035,u,.27)}}}else if(e==="nova"){c(1.94,.06),c(1.8,.012);for(let h=0;h<12;h++)c(2.08,.022,h*Ze/12,.25)}else if(e==="aegis"){let h=new Rl(new Dl(1.7,1),1).getAttribute("position");for(let u=0;u<h.count;u+=2)l(Fe().fromBufferAttribute(h,u).toArray(),Fe().fromBufferAttribute(h,u+1).toArray(),.007)}else if(e==="lightning"){let h=[0,0,0];for(let u=1;u<=15;u++){let d=[u===15?0:(t()-.5)*.35,u*3.2/15,u===15?0:(t()-.5)*.35];l(h,d,.024),u%4===2&&l(d,[d[0]+.26,d[1]+.4,d[2]+.31],.009),h=d}}else if(e==="helix"||e==="slash"){let h=function(d){let m=d*(u?4.9:7.2),g=u?Math.sin(d*Math.PI)*.14:3.2*d,f=u?1.95:1.45-.84*d+.24*Math.sin(5*d),_=.002+(u?.33:.17)*Math.sin(d*Math.PI)**.8;return[o(f,m,g),o(f-_,m,g+(u?.04:_))]},u=e==="slash";for(let d=0;d<96;d++){let[m,g]=h(d/96),[f,_]=h((d+1)/96);a(m,g,_,f,.1+.9*d/96,.1+.9*(d+1)/96)}}else if(e==="beam")for(let h=0;h<8;h++){let u=Ze*h/8,d=u+Ze/8;a(o(.044,u),o(.044,d),o(.018,d,3.8),o(.018,u,3.8),1,.55)}let s=new Pi;return s.setAttribute("position",new at(i,3)),s.setAttribute("color",new at(n,3)),s}function ju(){let e=new kl(1,0),t=e.attributes.position,i=[];for(let n=0;n<t.count;n++){let r=t.getY(n)>0?1:.12+.55*Math.abs(t.getX(n));i.push(r,r,r)}return e.deleteAttribute("uv"),e.setAttribute("color",new at(i,3)),e}function jr(e){let t=Dr(e),i=new _l;i.name="SkillEffect";let n=[],r=new Map;for(let[c,l]of e.layers.entries()){if(!l.enabled)continue;let s=e.seed+c*10007>>>0,h=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,u=l.type,d=new st().setFromEuler(new ft(l.tilt*Pa,l.yaw*Pa,0,"YXZ")),m=new us({color:l.color,vertexColors:!0,side:Va,transparent:!0,opacity:1,depthWrite:!1,blending:No,toneMapped:!1});for(let g=0;g<l.count;g++){let f=function(x){let b=Math.max(0,Math.min(1,(x-l.start)/(l.end-l.start))),A=Math.min(1,b*8,(1-b)*6),w=Math.sin(Math.PI*b),T=l.spin*Ze*b,P=y+T,B=1.4,D=0,R=0,X=0,j=0,W=-P,F=0,k=1,L=1,O=1,U=(q,Y=P)=>{D=q*Math.cos(Y),X=q*Math.sin(Y)};if(u==="seal"&&(k=L=O=(1-.4*(1-w))*(1-.18*S),R=.01+g*.025),u==="nova"){let q=(b+S)%1;k=L=O=(.06+Math.pow(q,.6))*Math.min(1,q*20,(1-q)*10),R=.07+.24*q}else if(u==="helix")j=.085,L=.48+.6*w,k=O=.82+.17*w;else if(u==="slash")R=1.32+.45*Math.sin(P),F=.42*Math.cos(y),j=.4*Math.sin(y),k=O=.8+.2*w,W=-P-2.7*b;else if(u==="shards")U((1.05+.28*v)*(.6+.4*w),y+T*.22),R=.35+.4*w+p*.35,F=-.22-.32*E,W=-y-T*.22,k=O=.074+.09*p,L=(.28+.72*v)*(.15+.9*w);else if(u==="orbit")U(1.64,P),R=1.4+.38*Math.sin(3*P),k=L=.06+.05*v,O=.19+.13*p,j=.4*Math.cos(3*P);else if(u==="beam")U(g?.18:0),k=O=g?.52:2+.5*Math.sin(13*b),L=.3+.7*w;else if(u==="lightning")U(.78+v*.8,y+T*.04),F=-.15,L=.7+.34*E,k=O=.65+.35*Math.sin(52*b+y);else if(u==="core")R=.26+S*.5,j=T,F=T*.4,k=L=O=.19+.2*w+.055*Math.sin(Ze*b*3);else if(u==="aegis")R=1.35,j=T*.4,k=L=O=.76+.23*w;else if(u==="comet"){let q=(b+S)%1;U(.5+1.1*v,y),R=3.7*(1-q),F=.32,k=O=.16*Math.sin(q*Math.PI),L=.76*Math.sin(q*Math.PI)}else if(u==="embers"){let q=(b+p)%1;U((.24+v*1.7)*(.4+q*.76),y+T*.26),R=3.35*q*(.45+.55*E),k=O=.025*Math.sin(Math.PI*q),L=k*(1+E*4),F=-.33}M.position.set(D*l.size,R*l.size,X*l.size).applyQuaternion(d),M.position.y+=l.height,M.quaternion.setFromEuler(new ft(j,W,F,"YXZ")).premultiply(d),M.scale.set(k,L,O).multiplyScalar(l.size*Math.max(1e-6,A))},_=u==="lightning"?u+"_"+c+"_"+g:u;r.has(_)||r.set(_,["core","shards","comet","orbit","embers"].includes(u)?ju():Vu(u,h));let M=new Pl(r.get(_),m);M.name="L"+c+"_"+u+"_"+g,i.add(M);let S=g/l.count,y=Ze*S,v=h(),E=h(),p=h();n.push({mesh:M,animate:f})}}let a=c=>{for(let l of n)l.animate(c);i.updateMatrixWorld(!0)},o=()=>{for(let c of r.values())c.dispose();for(let c of new Set(n.map(l=>l.mesh.material)))c.dispose()};return a(.45),{root:i,nodes:n,pose:a,dispose:o,stats:t}}function Gu(e,t){if(!Number.isFinite(t)||t<0||t>e.duration)throw Error("Time in seconds must be within clip");let i=jr(e);i.pose(t/e.duration);let n=i.nodes.map(({mesh:r})=>({name:r.name,xyz:r.position.toArray(),rotation:r.quaternion.toArray(),scale:r.scale.toArray()}));return i.dispose(),n}var La={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},$t=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new td(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new pd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,n){let r=new ed,a=[];for(let o=0,c=this.pluginCallbacks.length;o<c;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,n).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,n,r,t)})}},Q={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},wr="KHR_mesh_quantization",be={};be[Oo]=Q.NEAREST;be[Uo]=Q.NEAREST_MIPMAP_NEAREST;be[zo]=Q.NEAREST_MIPMAP_LINEAR;be[Ka]=Q.LINEAR;be[Fo]=Q.LINEAR_MIPMAP_NEAREST;be[Qa]=Q.LINEAR_MIPMAP_LINEAR;be[Xt]=Q.CLAMP_TO_EDGE;be[Nr]=Q.REPEAT;be[Cr]=Q.MIRRORED_REPEAT;var Ra={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Wu=new he,Da=12,qu=1179937895,Yu=2,ka=8,Xu=1313821514,Zu=5130562;function Xe(e,t){return e.length===t.length&&e.every(function(i,n){return i===t[n]})}function Ju(e){return new TextEncoder().encode(e).buffer}function $u(e){return Xe(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Ku(e,t,i){let n={min:new Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=t;r<t+i;r++)for(let a=0;a<e.itemSize;a++){let o;e.itemSize>4?o=e.array[r*e.itemSize+a]:(a===0?o=e.getX(r):a===1?o=e.getY(r):a===2?o=e.getZ(r):a===3&&(o=e.getW(r)),e.normalized===!0&&(o=Pr.normalize(o,e.array))),n.min[a]=Math.min(n.min[a],o),n.max[a]=Math.max(n.max[a],o)}return n}function vs(e){return Math.ceil(e/4)*4}function Ar(e,t=0){let i=vs(e.byteLength);if(i!==e.byteLength){let n=new Uint8Array(i);if(n.set(new Uint8Array(e)),t!==0)for(let r=e.byteLength;r<i;r++)n[r]=t;return n.buffer}return e}function Er(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Qu(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let i;return t==="image/jpeg"?i=.92:t==="image/webp"&&(i=.8),e.convertToBlob({type:t,quality:i})}else return new Promise(i=>e.toBlob(i,t))}var ed=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let n=this,r=n.buffers,a=n.json;i=n.options;let o=n.extensionsUsed,c=n.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),s=Object.keys(o),h=Object.keys(c);if(s.length>0&&(a.extensionsUsed=s),h.length>0&&(a.extensionsRequired=h),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=l.size),i.copyright&&(a.asset.copyright=i.copyright),i.binary===!0){let u=new FileReader;u.readAsArrayBuffer(l),u.onloadend=function(){let d=Ar(u.result),m=new DataView(new ArrayBuffer(ka));m.setUint32(0,d.byteLength,!0),m.setUint32(4,Zu,!0);let g=Ar(Ju(JSON.stringify(a)),32),f=new DataView(new ArrayBuffer(ka));f.setUint32(0,g.byteLength,!0),f.setUint32(4,Xu,!0);let _=new ArrayBuffer(Da),M=new DataView(_);M.setUint32(0,qu,!0),M.setUint32(4,Yu,!0);let S=Da+f.byteLength+g.byteLength+m.byteLength+d.byteLength;M.setUint32(8,S,!0);let y=new Blob([_,f,g,m,d],{type:"application/octet-stream"}),v=new FileReader;v.readAsArrayBuffer(y),v.onloadend=function(){t(v.result)}}}else if(a.buffers&&a.buffers.length>0){let u=new FileReader;u.readAsDataURL(l),u.onloadend=function(){let d=u.result;a.buffers[0].uri=d,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,n=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],n[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new N;for(let i=0,n=e.count;i<n;i++)if(Math.abs(t.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),n=new N;for(let r=0,a=i.count;r<a;r++)n.fromBufferAttribute(i,r),n.x===0&&n.y===0&&n.z===0?n.setX(1):n.normalize(),i.setXYZ(r,n.x,n.y,n.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,n={};(t.offset.x!==0||t.offset.y!==0)&&(n.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(n.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(n.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=n,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(u){return u.colorSpace===Ie?function(d){return d<.04045?d*.0773993808:Math.pow(d*.9478672986+.0521327014,2.4)}:function(d){return d}}e instanceof Mi&&(e=await this.decompressTextureAsync(e)),t instanceof Mi&&(t=await this.decompressTextureAsync(t));let n=e?e.image:null,r=t?t.image:null,a=Math.max(n?n.width:0,r?r.width:0),o=Math.max(n?n.height:0,r?r.height:0),c=Er();c.width=a,c.height=o;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,a,o);let s=l.getImageData(0,0,a,o);if(n){l.drawImage(n,0,0,a,o);let u=i(e),d=l.getImageData(0,0,a,o).data;for(let m=2;m<d.length;m+=4)s.data[m]=u(d[m]/256)*256}if(r){l.drawImage(r,0,0,a,o);let u=i(t),d=l.getImageData(0,0,a,o).data;for(let m=1;m<d.length;m+=4)s.data[m]=u(d[m]/256)*256}l.putImageData(s,0,0);let h=(e||t).clone();return h.source=new Lr(c),h.colorSpace=kr,h.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),h}async buildNormalMapTextureAsync(e,t,i){e instanceof Mi&&(e=await this.decompressTextureAsync(e));let n=e.image,r=Er();r.width=n.width,r.height=n.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),c=o.data;for(let s=0;s<c.length;s+=4)t&&(c[s+0]=255-c[s+0]),i&&(c[s+1]=255-c[s+1]);a.putImageData(o,0,0);let l=e.clone();return l.source=new Lr(r),l}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,n,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case Q.BYTE:case Q.UNSIGNED_BYTE:o=1;break;case Q.SHORT:case Q.UNSIGNED_SHORT:o=2;break;default:o=4}let c=e.itemSize*o;r===Q.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=vs(n*c),s=new DataView(new ArrayBuffer(l)),h=0;for(let d=i;d<i+n;d++){for(let m=0;m<e.itemSize;m++){let g;e.itemSize>4?g=e.array[d*e.itemSize+m]:(m===0?g=e.getX(d):m===1?g=e.getY(d):m===2?g=e.getZ(d):m===3&&(g=e.getW(d)),e.normalized===!0&&(g=Pr.normalize(g,e.array))),t===Q.FLOAT?s.setFloat32(h,g,!0):t===Q.INT?s.setInt32(h,g,!0):t===Q.UNSIGNED_INT?s.setUint32(h,g,!0):t===Q.SHORT?s.setInt16(h,g,!0):t===Q.UNSIGNED_SHORT?s.setUint16(h,g,!0):t===Q.BYTE?s.setInt8(h,g):t===Q.UNSIGNED_BYTE&&s.setUint8(h,g),h+=o}h%c!==0&&(h+=c-h%c)}let u={buffer:this.processBuffer(s.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(u.target=r),r===Q.ARRAY_BUFFER&&(u.byteStride=c),this.byteOffset+=l,a.bufferViews.push(u),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(n){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=Ar(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,n(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,n){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=Q.FLOAT;else if(e.array.constructor===Int32Array)o=Q.INT;else if(e.array.constructor===Uint32Array)o=Q.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=Q.SHORT;else if(e.array.constructor===Uint16Array)o=Q.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=Q.BYTE;else if(e.array.constructor===Uint8Array)o=Q.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(n===void 0||n===1/0)&&(n=e.count),n===0)return null;let c=Ku(e,i,n),l;t!==void 0&&(l=e===t.index?Q.ELEMENT_ARRAY_BUFFER:Q.ARRAY_BUFFER);let s=this.processBufferView(e,o,i,n,l),h={bufferView:s.id,byteOffset:s.byteOffset,componentType:o,count:n,max:c.max,min:c.min,type:a[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,n="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,c=r.options,l=r.pending;a.images.has(e)||a.images.set(e,{});let s=a.images.get(e),h=n+":flipY/"+i.toString();if(s[h]!==void 0)return s[h];o.images||(o.images=[]);let u={mimeType:n},d=Er();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==es&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let f=new Uint8ClampedArray(e.height*e.width*4);for(let _=0;_<f.length;_+=4)f[_+0]=e.data[_+0],f[_+1]=e.data[_+1],f[_+2]=e.data[_+2],f[_+3]=e.data[_+3];m.putImageData(new ImageData(f,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(Qu(d,n).then(f=>r.processBufferViewImage(f)).then(f=>{u.bufferView=f})):u.uri=as.getDataURL(d,n);let g=o.images.push(u)-1;return s[h]=g,g}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:be[e.magFilter],minFilter:be[e.minFilter],wrapS:be[e.wrapS],wrapT:be[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let t=this.options,i=this.cache,n=this.json;if(i.textures.has(e))return i.textures.get(e);n.textures||(n.textures=[]),e instanceof Mi&&(e=await this.decompressTextureAsync(e,t.maxTextureSize));let r=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,r),o={sampler:this.processSampler(e)};r==="image/webp"?(o.extensions=o.extensions||{},o.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):o.source=a,e.name&&(o.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,o)});let c=n.textures.push(o)-1;return i.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,n=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(a))return i.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let c=e.color.toArray().concat([e.opacity]);if(Xe(c,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=c),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let s=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),h={index:await this.processTextureAsync(s),texCoord:s.channel};this.applyTextureTransform(h,s),o.pbrMetallicRoughness.metallicRoughnessTexture=h}if(e.map){let s={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(s,e.map),o.pbrMetallicRoughness.baseColorTexture=s}if(e.emissive){let s=e.emissive;if(Math.max(s.r,s.g,s.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let h={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(h,e.emissiveMap),o.emissiveTexture=h}}if(e.normalMap){let s=e.normalScale,h=s.x<0,u=r?s.y<0:s.y>0,d=e.normalMap;if(h||u){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let g=i.normalMaps.get(e.normalMap),f=`${h}:${u}`;g[f]===void 0&&(g[f]=await this.buildNormalMapTextureAsync(e.normalMap,h,u)),d=g[f]}let m={index:await this.processTextureAsync(d),texCoord:e.normalMap.channel};Math.abs(s.x)!==1&&(m.scale=Math.abs(s.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let s={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(s.strength=e.aoMapIntensity),this.applyTextureTransform(s,e.aoMap),o.occlusionTexture=s}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===Va&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(s){s.writeMaterialAsync&&await s.writeMaterialAsync(e,o)});let l=n.materials.push(o)-1;return i.materials.set(a,l),l}async processMeshAsync(e){let t=this.cache,i=this.json,n=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,v=e.material.length;y<v;y++)n.push(e.material[y].uuid);else n.push(e.material.uuid);let r=n.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=Q.LINES:e.isLineLoop?o=Q.LINE_LOOP:e.isLine?o=Q.LINE_STRIP:e.isPoints?o=Q.POINTS:o=e.material.wireframe?Q.LINES:Q.TRIANGLES;let c={},l={},s=[],h=[],u={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=a.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let y in a.attributes){if(y.slice(0,5)==="morph")continue;let v=a.attributes[y];if(y=u[y]||y.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)&&!y.startsWith("_")&&(y="_"+y),t.attributes.has(this.getUID(v))){l[y]=t.attributes.get(this.getUID(v));continue}m=null;let E=v.array;y==="JOINTS_0"&&!(E instanceof Uint16Array)&&!(E instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=$t.Utils.toTypedBufferAttribute(v,Uint16Array)):(E instanceof Uint32Array||E instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),m=$t.Utils.toTypedBufferAttribute(v,Float32Array));let p=this.processAccessor(m||v,a);p!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,v),l[y]=p,t.attributes.set(this.getUID(v),p))}if(d!==void 0&&a.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],v=[],E={};if(e.morphTargetDictionary!==void 0)for(let p in e.morphTargetDictionary)E[e.morphTargetDictionary[p]]=p;for(let p=0;p<e.morphTargetInfluences.length;++p){let x={},b=!1;for(let A in a.morphAttributes){if(A!=="position"&&A!=="normal"){b||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),b=!0);continue}let w=a.morphAttributes[A][p],T=A.toUpperCase(),P=a.attributes[A];if(t.attributes.has(this.getUID(w,!0))){x[T]=t.attributes.get(this.getUID(w,!0));continue}let B=w.clone();if(!a.morphTargetsRelative)for(let D=0,R=w.count;D<R;D++)for(let X=0;X<w.itemSize;X++)X===0&&B.setX(D,w.getX(D)-P.getX(D)),X===1&&B.setY(D,w.getY(D)-P.getY(D)),X===2&&B.setZ(D,w.getZ(D)-P.getZ(D)),X===3&&B.setW(D,w.getW(D)-P.getW(D));x[T]=this.processAccessor(B,a),t.attributes.set(this.getUID(P,!0),x[T])}h.push(x),y.push(e.morphTargetInfluences[p]),e.morphTargetDictionary!==void 0&&v.push(E[p])}c.weights=y,v.length>0&&(c.extras={},c.extras.targetNames=v)}let g=Array.isArray(e.material);if(g&&a.groups.length===0)return null;let f=!1;if(g&&a.index===null){let y=[];for(let v=0,E=a.attributes.position.count;v<E;v++)y[v]=v;a.setIndex(y),f=!0}let _=g?e.material:[e.material],M=g?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,v=M.length;y<v;y++){let E={mode:o,attributes:l};if(this.serializeUserData(a,E),h.length>0&&(E.targets=h),a.index!==null){let x=this.getUID(a.index);(M[y].start!==void 0||M[y].count!==void 0)&&(x+=":"+M[y].start+":"+M[y].count),t.attributes.has(x)?E.indices=t.attributes.get(x):(E.indices=this.processAccessor(a.index,a,M[y].start,M[y].count),t.attributes.set(x,E.indices)),E.indices===null&&delete E.indices}let p=await this.processMaterialAsync(_[M[y].materialIndex],a);p!==null&&(E.material=p),s.push(E)}f===!0&&a.setIndex(null),c.primitives=s,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let S=i.meshes.push(c)-1;return t.meshes.set(r,S),S}detectMeshQuantization(e,t){if(this.extensionsUsed[wr])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let n=e.split("_",1)[0];La[n]&&La[n].includes(i)&&(this.extensionsUsed[wr]=!0,this.extensionsRequired[wr]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,n={type:i?"orthographic":"perspective"};return i?n.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:n.perspective={aspectRatio:e.aspect,yfov:Pr.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(n.name=e.type),t.cameras.push(n)-1}processAnimation(e,t){let i=this.json,n=this.nodeMap;i.animations||(i.animations=[]),e=$t.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let l=0;l<r.length;++l){let s=r[l],h=ne.parseTrackName(s.name),u=ne.findNode(t,h.nodeName),d=Ra[h.propertyName];if(h.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(h.objectIndex):u=void 0),!u||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',s.name);continue}let m=1,g=s.values.length/s.times.length;d===Ra.morphTargetInfluences&&(g/=u.morphTargetInfluences.length);let f;s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(f="CUBICSPLINE",g/=3):s.getInterpolation()===Kt?f="STEP":f="LINEAR",o.push({input:this.processAccessor(new we(s.times,m)),output:this.processAccessor(new we(s.values,g)),interpolation:f}),a.push({sampler:o.length-1,target:{node:n.get(u),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:o,channels:a};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,n=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],c=new Float32Array(r.bones.length*16),l=new Be;for(let s=0;s<r.bones.length;++s)o.push(i.get(r.bones[s])),l.copy(r.boneInverses[s]),l.multiply(e.bindMatrix).toArray(c,s*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new we(c,16)),joints:o,skeleton:i.get(a)}),n.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,n=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let o=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Xe(o,[0,0,0,1])||(r.rotation=o),Xe(c,[0,0,0])||(r.translation=c),Xe(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),$u(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(n.set(e,a),e.children.length>0){let o=[];for(let c=0,l=e.children.length;c<l;c++){let s=e.children[c];if(s.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(s);h!==null&&o.push(h)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,n=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),c=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],l=e.scale.toArray();Xe(o,[0,0,0,1])||(a.rotation=o),Xe(c,[0,0,0])||(a.translation=c),Xe(l,[1,1,1])||(a.scale=l),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let s=t.nodes.push(a)-1;n.set(e,s);let h={},u=[-r.x,-r.y,-r.z];if(Xe(u,[0,0,0])||(h.translation=u),e.isMesh||e.isLine||e.isPoints){let m=await this.processMeshAsync(e);m!==null&&(h.mesh=m)}else e.isCamera&&(h.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let d=[t.nodes.push(h)-1];if(e.children.length>0){let m=[];for(let g=0,f=e.children.length;g<f;g++){let _=e.children[g];if(_.visible||i.onlyVisible===!1){let M=await this.processNodeAsync(_);M!==null&&m.push(M)}}m.length>0&&(h.children=m)}return a.children=d,await this._invokeAllAsync(function(m){m.writeNode&&m.writeNode(e,a)}),s}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let n={};e.name!==""&&(n.name=e.name),t.scenes.push(n);let r=[];for(let a=0,o=e.children.length;a<o;a++){let c=e.children[a];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(n.nodes=r),this.serializeUserData(e,n)}async processObjectsAsync(e){let t=new Ma;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(n){n.beforeParse&&n.beforeParse(e)});let i=[];for(let n=0;n<e.length;n++)e[n]instanceof Ma?await this.processSceneAsync(e[n]):i.push(e[n]);i.length>0&&await this.processObjectsAsync(i);for(let n=0;n<this.skins.length;++n)this.processSkin(this.skins[n]);if(e.length===1)for(let n=0;n<t.animations.length;++n)this.processAnimation(t.animations[n],e[0]);else for(let n=0;n<e.length;n++){let r=t.animations[n]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[n])}await this._invokeAllAsync(function(n){n.afterParse&&n.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},td=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,n=i.json,r=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(n.extensions=n.extensions||{},n.extensions[this.name]={lights:[]},r[this.name]=!0);let o=n.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},id=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},rd=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},nd=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,n={};n.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},ad=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},sd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},od=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},ld=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,n={};n.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},cd=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Wu)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},hd=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},ud=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},dd=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,n={};n.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},md=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.bumpMap){let a={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},pd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,n=e,r=new Float32Array(n.count*3),a=new Float32Array(n.count*4),o=new Float32Array(n.count*3),c=new Be,l=new N,s=new st,h=new N;for(let d=0;d<n.count;d++)n.getMatrixAt(d,c),c.decompose(l,s,h),l.toArray(r,d*3),s.toArray(a,d*4),h.toArray(o,d*3);let u={TRANSLATION:i.processAccessor(new we(r,3)),ROTATION:i.processAccessor(new we(a,4)),SCALE:i.processAccessor(new we(o,3))};n.instanceColor&&(u._COLOR_0=i.processAccessor(n.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:u},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};$t.Utils={insertKeyframe:function(e,t){let i=e.getValueSize(),n=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),a=e.createInterpolant(new e.ValueBufferType(i)),o;if(e.times.length===0){n[0]=t;for(let c=0;c<i;c++)r[c]=0;o=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<.001)return 0;n[0]=t,n.set(e.times,1),r.set(a.evaluate(t),0),r.set(e.values,i),o=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<.001)return e.times.length-1;n[n.length-1]=t,n.set(e.times,0),r.set(e.values,0),r.set(a.evaluate(t),e.values.length),o=n.length-1}else for(let c=0;c<e.times.length;c++){if(Math.abs(e.times[c]-t)<.001)return c;if(e.times[c]<t&&e.times[c+1]>t){n.set(e.times.slice(0,c+1),0),n[c+1]=t,n.set(e.times.slice(c+1),c+2),r.set(e.values.slice(0,(c+1)*i),0),r.set(a.evaluate(t),(c+1)*i),r.set(e.values.slice((c+1)*i),(c+2)*i),o=c+1;break}}return e.times=n,e.values=r,o},mergeMorphTargetTracks:function(e,t){let i=[],n={},r=e.tracks;for(let a=0;a<r.length;++a){let o=r[a],c=ne.parseTrackName(o.name),l=ne.findNode(t,c.nodeName);if(c.propertyName!=="morphTargetInfluences"||c.propertyIndex===void 0){i.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Ti)}let s=l.morphTargetInfluences.length,h=l.morphTargetDictionary[c.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+c.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let m=new u.ValueBufferType(s*u.times.length);for(let g=0;g<u.times.length;g++)m[g*s+h]=u.values[g];u.name=(c.nodeName||"")+".morphTargetInfluences",u.values=m,n[l.uuid]=u,i.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let m=0;m<u.times.length;m++)u.values[m*s+h]=d.evaluate(u.times[m]);for(let m=0;m<o.times.length;m++){let g=this.insertKeyframe(u,o.times[m]);u.values[g*s+h]=o.values[m]}}return e.tracks=i,e},toTypedBufferAttribute:function(e,t){let i=new we(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return i.array.set(e.array),i;for(let n=0,r=e.count;n<r;n++)for(let a=0;a<e.itemSize;a++)i.setComponent(n,a,e.getComponent(n,a));return i}};async function fd(e){let t=jr(e);try{let i=Math.max(8,t.stats.frames),n=[],r=[];for(let{mesh:o,animate:c}of t.nodes){let l=[],s=[],h=[],u=null;for(let d=0;d<=i;d++)n.length<=i&&n.push(e.duration*d/i),c(d/i),u&&u.dot(o.quaternion)<0&&o.quaternion.set(...o.quaternion.toArray().map(m=>-m)),u=o.quaternion.clone(),l.push(...o.position.toArray()),s.push(...o.quaternion.toArray()),h.push(...o.scale.toArray());r.push(new Ni(o.name+".position",n,l),new Li(o.name+".quaternion",n,s),new Ni(o.name+".scale",n,h))}t.pose(.45);let a=new ql("Cast",e.duration,r);return await new $t().parseAsync(t.root,{binary:!0,trs:!0,animations:[a]})}finally{t.dispose()}}function gd(e){let t=jr(e);try{let i=t.stats.frames,n=t.nodes.map(({mesh:r,animate:a})=>{let o=r.geometry.getAttribute("position").array,c=[];for(let l=0;l<=i;l++)a(l/i),c.push(...r.position.toArray(),...r.quaternion.toArray(),...r.scale.toArray());return{name:r.name,color:"#"+r.material.color.getHexString(),vertices:Array.from(o),intensity:Array.from(r.geometry.getAttribute("color").array),keys:c}});return{version:1,name:e.name,duration:e.duration,frames:i,nodes:n}}finally{t.dispose()}}typeof globalThis.FileReader>"u"&&(globalThis.FileReader=class{readAsArrayBuffer(e){e.arrayBuffer().then(t=>{this.result=t,this.onloadend()})}});});var Ms=se((qf,Gr)=>{"use strict";function yd(e){let t=(f,_)=>{if(!f)throw new Error("Invalid "+_)},i=(f,_,M=0)=>t(Number.isFinite(f)&&f>=M&&f<=1e9,_);t(e?.version===1,"version (expected 1)"),t(typeof e.name=="string"&&e.name.trim().length,"name"),t(e.draft===void 0||typeof e.draft=="boolean","draft");for(let f of["tolerance","timeToleranceMs","telegraphMs","minWarningMs","visualStartMs","visualEndMs","damageStartMs","damageEndMs"])i(e[f],f);for(let f of["visual","damage",..."mirror"in e?["mirror"]:[]]){let _=e[f];for(let M of["x","y"])i(_?.[M],f+"."+M,-1e9);i(_.r,f+".r",1e-6)}for(let f of["visual","damage"])t(e[f+"EndMs"]>e[f+"StartMs"],f+" duration");t(Number.isSafeInteger(e.expectedHits)&&e.expectedHits>0,"expectedHits"),t(Array.isArray(e.hitsMs),"hitsMs"),e.hitsMs.forEach((f,_)=>i(f,"hitsMs["+_+"]"));let n=[],r=(f,_,M,S)=>n.push({code:f,actual:_,expected:M,unit:S}),a=e.visual,o=e.damage,c=e.mirror,l=Math.hypot(o.x-a.x,o.y-a.y),s=l+o.r-a.r,h=l+a.r-o.r;if(e.draft&&r("UNCONFIRMED","draft","verified inputs","state"),s>e.tolerance&&r("OUTSIDE",s,e.tolerance,"units max"),h>e.tolerance&&r("UNCOVERED",h,e.tolerance,"units max"),c){let f=Math.hypot(c.x+o.x,c.y-o.y)+Math.abs(c.r-o.r);f>e.tolerance&&r("MIRROR",f,e.tolerance,"units max")}let u=e.damageStartMs-e.visualStartMs;Math.abs(u)>e.timeToleranceMs&&r(u<0?"EARLY":"LATE",e.damageStartMs,e.visualStartMs,"ms");let d=e.damageEndMs-e.visualEndMs;Math.abs(d)>e.timeToleranceMs&&r(d>0?"LINGER":"SHORT",e.damageEndMs,e.visualEndMs,"ms");let m=e.damageStartMs-e.telegraphMs;m<e.minWarningMs&&r("WARNING",m,e.minWarningMs,"ms min"),e.hitsMs.length!==e.expectedHits&&r("COUNT",e.hitsMs.length,e.expectedHits,"hits");let g=e.hitsMs.filter(f=>f<e.damageStartMs||f>=e.damageEndMs);return g.length&&r("STRAY",g,[e.damageStartMs,e.damageEndMs],"ms [start,end)"),{name:e.name,status:n.length?"failed":"passed",mirrorChecked:!!c,issues:n}}function vd(e){if(!Number.isSafeInteger(e?.frames)||e.frames<1||!Number.isFinite(e.fps)||e.fps<=0||!(e.id||Array.isArray(e.layers)))throw Error("Expected SkillFlare frames, fps and id/layers");let t=e.frames*1e3/e.fps,i={x:0,y:0,r:100};return{version:1,name:String(e.id||"SkillFlare"),draft:!0,visual:i,damage:{...i},telegraphMs:0,minWarningMs:0,visualStartMs:0,visualEndMs:t,damageStartMs:0,damageEndMs:t,expectedHits:1,hitsMs:[],tolerance:0,timeToleranceMs:0}}typeof Gr<"u"&&(Gr.exports={judge:yd,fromFlare:vd})});var Ss=se((Yf,Yr)=>{"use strict";function Xr(e){let t=(l,s)=>{if(!l)throw Error("Invalid "+s)};function i(l,s,h){t(l&&typeof l=="object"&&!Array.isArray(l),s);for(let u of Object.keys(l))t(Object.hasOwn(h,u),s+"."+u+" (unknown)");for(let[u,d]of Object.entries(h)){let m=l[u],g=s+"."+u;if(d==="name")t(typeof m=="string"&&m.trim()===m&&m.length>0&&m.length<=80&&!/[\x00-\x1f]/.test(m),g);else if(typeof d=="number")t(Array.isArray(m)&&m.length<=d&&(u==="rotations"||m.length>0),g);else{let[f,_,M]=d;t(Number.isFinite(m)&&m>=f&&m<=_&&(!M||Number.isInteger(m)),g+" ["+f+","+_+"]")}}}i(e,"lab",{version:[1,1],rank:[1,100,!0],thresholdPct:[0,100],skills:500,scenarios:20,rotations:50});let n=[0,1e9],r=[0,6e5,!0],a=[1,1e3,!0],o=[0,100],c=new Set;for(let l of["skills","rotations","scenarios"]){let s=l==="scenarios"?new Set:c;e[l].forEach((h,u)=>{let d=l+"["+u+"]";i(h,d,l==="skills"?{name:"name",damage:n,cooldownMs:r,lockMs:[50,6e5,!0],mana:n,targets:a,hits:[1,1e3,!0],intervalMs:r,delayMs:r,critPct:o,critMult:[1,100],growthPct:[0,1e3],ampPct:[0,1e3],ampMs:r}:l==="scenarios"?{name:"name",durationMs:[1,6e5,!0],targets:a,mana:n,regen:n,reductionPct:o}:{name:"name",priority:32}),t(!s.has(h.name),d+".name (duplicate)"),s.add(h.name),l==="rotations"&&t(new Set(h.priority).size===h.priority.length&&h.priority.every(m=>e.skills.some(g=>g.name===m)),d+".priority")})}return e}function Wr(e,t,i,n=!1){let r=e.map(()=>0),a=e.map(()=>0),o=[],c=0,l=0,s=t.mana,h=0,u=0,d=0,m=0,g=0,f=0,_=0,M=[];for(;c<t.durationMs;){let x=function(D){return p>=D?0:v.intervalMs===0?v.hits:Math.min(v.hits,Math.ceil((D-p)/v.intervalMs))};s=Math.min(t.mana,s+(c-l)*t.regen/1e3),l=c;let y=e.findIndex((D,R)=>r[R]<=c&&D.mana<=s+1e-9&&D.mana<=t.mana);if(y<0){let D=Math.min(t.durationMs,...e.map((R,X)=>R.mana>t.mana?1/0:Math.max(r[X],R.mana<=s?c:t.regen?c+Math.max(1,Math.ceil((R.mana-s)*1e3/t.regen-1e-9)):1/0)));u+=Math.max(0,D-Math.max(c,Math.min(...r))),c=D;continue}let v=e[y];s=Math.max(0,s-v.mana),h+=v.mana,a[y]++,r[y]=c+v.cooldownMs,M=M.filter(D=>D.until>c);let E=Math.max(0,...M.map(D=>D.pct)),p=c+v.delayMs,b=Math.min(t.targets,v.targets),A=x(t.durationMs)*b,w=v.damage*(1+(i-1)*v.growthPct/100)*(1-t.reductionPct/100),T=v.critPct/100,P=w*(1+T*(v.critMult-1)),B=1+E/100;m+=P*A,d+=P*A*B,_+=A,f+=A*T*(1-T)*(w*B*(v.critMult-1))**2,g+=P*B*b*x(Math.min(3e3,t.durationMs)),n&&o.push({ms:c,skill:v.name,manaAfter:s,bonusPct:E,hits:A,damage:P*A*B}),v.ampPct&&v.ampMs&&(M=M.filter(D=>D.index!==y),M.push({index:y,pct:v.ampPct,until:c+v.ampMs})),c+=v.lockMs}let S=t.durationMs/1e3;return{dps:d/S,damage:d,first3s:g,dpsSD:Math.sqrt(f)/S,casts:a.reduce((y,v)=>y+v,0),hits:_,manaSpent:h,damagePerMana:h?d/h:null,manaWaitMs:u,ampGainPct:m?(d/m-1)*100:0,breakdown:e.map((y,v)=>({name:y.name,casts:a[v]})),...n?{events:o}:{}}}function qr(e,t){if(Xr(e),t!==void 0&&![...e.skills,...e.rotations].some(r=>r.name===t))throw Error("Unknown trace name");let i=[...e.skills.map(r=>({name:r.name,skills:[r],type:"solo"})),...e.rotations.map(r=>({name:r.name,skills:r.priority.map(a=>e.skills.find(o=>o.name===a)),type:"rotation"}))],n=e.scenarios.map(r=>{let a=i.map(l=>({name:l.name,type:l.type,...Wr(l.skills,r,e.rank,t===l.name)})),o=a.filter(l=>l.type==="solo").sort((l,s)=>l.dps-s.dps),c=(o[Math.floor((o.length-1)/2)].dps+o[Math.floor(o.length/2)].dps)/2;for(let l of a)l.deltaPct=c?(l.dps/c-1)*100:null,l.flags=[],l.casts?l.hits||l.flags.push("NO_HIT"):l.flags.push("NO_CAST"),l.type==="solo"&&o.length>=3&&c>0&&Math.abs(l.deltaPct)>e.thresholdPct+1e-9&&l.flags.push(l.deltaPct>0?"HIGH":"LOW"),l.ampGainPct>e.thresholdPct+1e-9&&l.flags.push("AMP"),l.manaWaitMs>=r.durationMs*.25&&l.flags.push("MANA");return{name:r.name,median:c,rows:a.sort((l,s)=>s.dps-l.dps)}});return{version:1,rank:e.rank,thresholdPct:e.thresholdPct,scenarios:n}}function _d(e,t){let i=qr(e),n=qr(t);if(e.scenarios.length!==t.scenarios.length||e.scenarios.some(r=>!t.scenarios.some(a=>Object.keys(r).every(o=>r[o]===a[o]))))throw Error("Scenario conditions differ");return n.scenarios.map(r=>{let a=i.scenarios.find(o=>o.name===r.name);return{name:r.name,rows:[...new Set([...r.rows,...a.rows].map(o=>o.name))].map(o=>{let c=a.rows.find(s=>s.name===o),l=r.rows.find(s=>s.name===o);return{name:o,before:c?.dps??null,after:l?.dps??null,changePct:c?.dps&&l?(l.dps/c.dps-1)*100:null}})}})}function xd(e){let t=["name","type","dps","damage","first3s","dpsSD","casts","hits","manaSpent","damagePerMana","manaWaitMs","ampGainPct","deltaPct","flags"],i=n=>'"'+String(n??"").replace(/^([=+@-])/,r=>typeof n=="string"?"'"+r:r).replaceAll('"','""')+'"';return[["scenario","rank",...t],...e.scenarios.flatMap(n=>n.rows.map(r=>[n.name,e.rank,...t.map(a=>r[a])]))].map(n=>n.map(i).join(",")).join(`\r
`)}typeof Yr<"u"&&(Yr.exports={validate:Xr,analyze:qr,compare:_d,csv:xd,pairs:Md});function Md(e,t,i=10){Xr(e);let n=e.scenarios.find(o=>o.name===t);if(!n)throw Error("Unknown scenario");if(e.skills.length>64)throw Error("Pair search: choose up to 64 skills");let r=new Map(e.skills.map(o=>[o.name,Wr([o],n,e.rank).dps])),a=[];for(let o of e.skills)for(let c of e.skills){if(o===c)continue;let l=Wr([o,c],n,e.rank),s=Math.max(r.get(o.name),r.get(c.name));l.breakdown.every(h=>h.casts)&&a.push({priority:[o.name,c.name],dps:l.dps,vsBestSoloPct:s?(l.dps/s-1)*100:null,ampGainPct:l.ampGainPct})}return a.sort((o,c)=>c.dps-o.dps).slice(0,i)}});var Es=se((Xf,Kr)=>{"use strict";function fe(e,t){if(!e)throw Error(t)}var Ri=e=>new Set(e).size===e.length,bs={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},ws={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},Ke=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),Zr=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),Jr=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function $r(e,t,i="$"){let n=(r,a)=>fe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))$r(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>$r(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Qr(e){$r(e,As);let t=e.skills||e.nodes||[];return fe(Ri(t.map(i=>i.id)),"Duplicate ID"),fe(Ri(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Sd(e,t){fe(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Qr(i);for(let r of t){fe(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);fe(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),fe(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Di(i),i}var $e=(e=0,t=1e6)=>Ke(e,t,"number"),bd={id:bs,name:ws,effect:{enum:["nova","slash","fire","bolt","void","comet","blade","star","shield","heal"]},color:{type:"string",pattern:"^#[a-fA-F0-9]{6}$"},damage:$e(),cooldownMs:Ke(),mana:$e(),hits:Ke(1,1e3),intervalMs:Ke(),delayMs:Ke(),endMs:Ke(1),lockMs:Ke(50),radius:$e(.001),x:$e(-1e6),y:$e(-1e6),targets:Ke(1,1e3),critPct:$e(0,100),critMult:$e(1,100),growthPct:$e(0,1e3),ampPct:$e(0,1e3),ampMs:Ke()},As=Zr({version:{const:1},skills:Jr(Zr(bd),1),rotations:Jr(Zr({name:ws,priority:Jr(bs,1,32)}),0,50)});function Di(e){let t=Qr(e),i=[];fe(Ri([...e.skills,...e.rotations].map(r=>r.name)),"Duplicate rotation or skill name");for(let r of e.rotations)fe(Ri(r.priority)&&r.priority.every(a=>t.has(a)),r.name+": unknown or duplicate priority ID");let n=e.skills.map(r=>{fe(!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(r.id),r.id+": reserved filename"),fe(Math.abs(Math.round(r.mana*1e3)/1e3-r.mana)<1e-8,"Mana supports up to 3 decimals");let a=r.delayMs+(r.hits-1)*r.intervalMs;return fe(a<r.endMs,r.id+": last hit "+a+" ms must precede endMs"),fe(!!r.ampPct==!!r.ampMs,r.id+": set both ampPct and ampMs or neither"),r.lockMs<r.endMs&&i.push(r.id+": action unlocks before the attack ends"),r.cooldownMs<r.lockMs&&i.push(r.id+": lock limits solo cast rate"),r.hits>1&&!r.intervalMs&&i.push(r.id+": simultaneous hits"),{id:r.id,lastHitMs:a,perTarget:r.damage*r.hits,earliestRecastMs:Math.max(r.lockMs,r.cooldownMs)}});return{status:i.length?"review":"valid",skills:n,warnings:i}}function wd(e){let t=Di(e),i={},n=Qr(e),r=[["Boss",3e4,1,200,12,25],["Wave",1e4,5,150,10,0],["Endurance",9e4,1,80,4,10]].map(([a,o,c,l,s,h])=>({name:a,durationMs:o,targets:c,mana:l,regen:s,reductionPct:h}));i["balance/lab.json"]={version:1,rank:1,thresholdPct:25,scenarios:r,skills:e.skills.map(({id:a,effect:o,color:c,x:l,y:s,radius:h,endMs:u,...d})=>d),rotations:e.rotations.map(a=>({name:a.name,priority:a.priority.map(o=>n.get(o).name)}))};for(let a of e.skills){let o={x:a.x,y:a.y,r:a.radius};i["judge/"+a.id+".json"]={version:1,name:a.name,draft:!0,visual:o,damage:{...o},telegraphMs:0,minWarningMs:a.delayMs,visualStartMs:a.delayMs,visualEndMs:a.endMs,damageStartMs:a.delayMs,damageEndMs:a.endMs,expectedHits:a.hits,hitsMs:[],tolerance:0,timeToleranceMs:0},i["flare/"+a.id+".json"]={frames:24,fps:20,layers:[{id:a.effect,color:a.color,size:82,power:75,particles:48,start:0,end:100}]}}return i["evolution/tree.json"]={version:1,level:1,budget:10,owned:[],nodes:e.skills.map(({id:a,name:o})=>({id:a,name:o,level:1,cost:1,requires:[]}))},i["combo/links.json"]={version:1,mana:100,regenPerSec:0,starters:e.skills.map(a=>a.id),skills:e.skills.map(a=>({id:a.id,name:a.name,cooldownMs:a.cooldownMs,stunMs:0,cost:a.mana,gain:0})),links:[]},i["engine/catalog.json"]=e,i["review.json"]={...t,assumptions:["Judge geometry is intended only. Supply observed hits and actual collision data.","Flare recipes are 1.2 s styling previews only.","Lab encounters are examples. Combo stun/links and evolution dependencies require authoring."]},i}function Ad(e){fe(e&&typeof e=="object"&&Array.isArray(e.skills),"Provide skills[] with at least id and name"),fe(Object.keys(e).every(n=>["skills","rotations","version"].includes(n))&&(!Object.hasOwn(e,"version")||e.version===1),"Unexpected brief field or version");let t=[],i={version:1,skills:e.skills.map(n=>{fe(n&&n.id&&n.name,"id and name required");let a={...{effect:"nova",color:"#70dcff",damage:100,cooldownMs:1500,mana:10,hits:1,intervalMs:100,delayMs:250,radius:60,x:0,y:0,targets:1,critPct:0,critMult:2,growthPct:0,ampPct:0,ampMs:0},...n};return a.endMs=n.endMs===void 0?a.delayMs+(a.hits-1)*a.intervalMs+100:n.endMs,a.lockMs=n.lockMs===void 0?Math.max(50,a.endMs):n.lockMs,t.push({id:n.id,fields:Object.keys(a).filter(o=>!Object.hasOwn(n,o))}),a}),rotations:e.rotations===void 0?[]:e.rotations};return{catalog:i,assumed:t,report:Di(i)}}var Ed={schema:As,run:Di,compile:wd,revise:Sd,draft:Ad};typeof Kr<"u"&&(Kr.exports=Ed)});var Ns=se((Zf,nn)=>{"use strict";function ze(e,t){if(!e)throw Error(t)}var zi=e=>new Set(e).size===e.length,ki={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Td={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},Ui=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),en=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),tn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function rn(e,t,i="$"){let n=(r,a)=>ze(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))rn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>rn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Ts(e){rn(e,Is);let t=e.skills||e.nodes||[];return ze(zi(t.map(i=>i.id)),"Duplicate ID"),ze(zi(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Id(e,t){ze(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Ts(i);for(let r of t){ze(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);ze(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),ze(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return an(i),i}var Oi=Ui(0,1e6,"number"),Is=en({version:{const:1},mana:Oi,regenPerSec:Oi,starters:tn(ki,1),skills:tn(en({id:ki,name:Td,cooldownMs:Ui(),stunMs:Ui(),cost:Oi,gain:Oi}),1),links:tn(en({from:ki,to:ki,atMs:Ui(1),reset:{type:"boolean"}}),0,4e3)});function an(e){let t=Ts(e),{skills:i,links:n}=e,r=E=>{let p=Math.round(E*1e3);return ze(Math.abs(p/1e3-E)<1e-8,"Use at most three decimal places for resources"),p},a=r(e.mana),o=r(e.regenPerSec),c=new Map(i.map((E,p)=>[E.id,p])),l=i.map(()=>[]),s=new Set,h=new Set;ze(zi(e.starters)&&e.starters.every(E=>t.has(E)),"Invalid starter IDs"),ze(zi(n.map(E=>[E.from,E.to,E.atMs,E.reset].join())),"Duplicate link");for(let E of i)r(E.cost),r(E.gain);n.forEach((E,p)=>{ze(t.has(E.from)&&t.has(E.to),"Unknown link #"+p),l[c.get(E.from)].push(p)});let u=new Set,d=new Map,m=[],g=[],f=Math.min(25e3,Math.floor(15e5/i.length)),_=!1,M=null,S=0,y=[];function v(E,p,x,b,A){let w=c.get(E),T=i[w];p=Math.min(a,p-r(T.cost)+r(T.gain)),x[w]=T.cooldownMs;let P=[w,p,...x].join(),B={id:E,ms:b,via:A,mana:p/1e3};if(d.has(P)){let D=d.get(P);M={prefix:m.slice(0,D),cycle:[...m.slice(D),B],periodMs:b-m[D].ms};return}if(!u.has(P)){if(u.size>=f){_=!0;return}u.add(P),d.set(P,m.length),m.push(B),g.push({key:P,i:w,cd:x,mana:p,ms:b,next:0})}}for(let E of e.starters){if(r(t.get(E).cost)>a){s.add("starter "+E+": mana");continue}for(v(E,a,i.map(()=>0),0,null);g.length&&!M&&!_;){let p=g.at(-1);if(p.next===l[p.i].length){y.length||(y=m.slice()),g.pop(),d.delete(p.key),m.pop();continue}if(++S>2e5){_=!0;break}let x=l[p.i][p.next++],b=n[x],A=b.atMs,w=t.get(b.to);if(A>=i[p.i].stunMs){s.add("#"+x+": stun expired");continue}if(!b.reset&&p.cd[c.get(b.to)]>A){s.add("#"+x+": cooldown");continue}let T=Math.min(a,p.mana+Math.floor(A*o/1e3));if(T<r(w.cost)){s.add("#"+x+": mana");continue}h.add(x),v(b.to,T,p.cd.map(P=>Math.max(0,P-A)),p.ms+A,x)}if(M||_)break}return{status:M?"loop":_?"inconclusive":"finite",states:u.size,limit:f,loop:M,sample:M?[]:y,blockedSamples:[...s],traversed:[...h]}}function Nd(e){return{"engine/combo.json":e,"review.json":an(e)}}var Cd={schema:Is,run:an,compile:Nd,revise:Id};typeof nn<"u"&&(nn.exports=Cd)});var Rs=se((Jf,cn)=>{"use strict";function ge(e,t){if(!e)throw Error(t)}var Bi=e=>new Set(e).size===e.length,sn={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Pd={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},Fi=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),Cs=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),on=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function ln(e,t,i="$"){let n=(r,a)=>ge(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))ln(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>ln(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Ps(e){ln(e,Ls);let t=e.skills||e.nodes||[];return ge(Bi(t.map(i=>i.id)),"Duplicate ID"),ge(Bi(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Ld(e,t){ge(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Ps(i);for(let r of t){ge(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);ge(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),ge(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Hi(i),i}var Ls=Cs({version:{const:1},level:Fi(1,1e4),budget:Fi(0,1e9),owned:on(sn),nodes:on(Cs({id:sn,name:Pd,requires:on(sn),level:Fi(1,1e4),cost:Fi(0,1e6)}),1)});function Hi(e){let t=Ps(e),i=new Set(e.owned),n=new Map,r=[],a=new Set;ge(Bi(e.owned)&&e.owned.every(l=>t.has(l)),"Invalid owned IDs");function o(l,s){if(ge(t.has(l),"Unknown requirement "+l),ge(!a.has(l),"Cycle: "+[...s,l].join(" \u2192 ")),n.has(l))return n.get(l);let h=t.get(l),u=new Set;ge(Bi(h.requires),l+": duplicate requirement"),a.add(l);let d=0,m=h.level;for(let g of h.requires){let f=o(g,[...s,l]);for(let _ of f.deps)u.add(_);u.add(g),d=Math.max(d,f.tier+1),m=Math.max(m,f.level)}return a.delete(l),r.push(l),n.set(l,{tier:d,level:m,deps:u}),n.get(l)}for(let l of e.nodes)o(l.id,[]);for(let l of i)ge([...n.get(l).deps].every(s=>i.has(s)),l+": owned without prerequisites"),ge(n.get(l).level<=e.level,l+": owned above player level");let c=r.map(l=>{let s=n.get(l),h=t.get(l),u=[...s.deps,l].filter(m=>!i.has(m)),d=u.reduce((m,g)=>m+t.get(g).cost,0);return{id:l,name:h.name,tier:s.tier,level:s.level,plan:u,total:d,shortfall:Math.max(0,d-e.budget),fusion:h.requires.length>1,status:i.has(l)?"owned":s.level>e.level?"level":d>e.budget?"budget":u.length===1?"ready":"reachable"}});return{status:"valid",tiers:1+Math.max(...c.map(l=>l.tier)),nodes:c}}function Rd(e){ge(Array.isArray(e?.skills)&&e.skills.length,"Expected skills array"),ge(e.fusion===void 0||typeof e.fusion=="boolean","fusion must be boolean");let t=e.width??2;ge(Number.isInteger(t)&&t>=1&&t<=10,"Width 1..10");let i=e.skills.map(({id:a,name:o},c)=>{let l=Math.floor((c-1)/t),s=1,h=c?[e.skills[l].id]:[];return e.fusion===!0&&c===e.skills.length-1&&c>=3&&h.splice(0,1,e.skills[c-2].id,e.skills[c-1].id),{id:a,name:o,level:s,cost:s,requires:h}}),n={version:1,level:1,budget:1,owned:[],nodes:i},r=Hi(n);for(let a of r.nodes){let o=i.find(c=>c.id===a.id);o.level=o.cost=a.tier+1}return n}function Dd(e){let t=Hi(e);return{"engine/tree.json":e,"review.json":t,"tree.mmd":`flowchart TD
`+e.nodes.map(i=>"  n_"+i.id+'["'+i.name.replace(/[^\p{L}\p{N} _-]/gu," ")+`"]
`+i.requires.map(n=>"  n_"+n+" --> n_"+i.id).join(`
`)).join(`
`)}}var kd={schema:Ls,run:Hi,compile:Dd,revise:Ld,generate:Rd};typeof cn<"u"&&(cn.exports=kd)});var zs=se(($f,un)=>{"use strict";function Ne(e,t){if(!e)throw Error(t)}var Ds=e=>new Set(e).size===e.length,ii=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),ks=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1});function hn(e,t,i="$"){let n=(r,a)=>Ne(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))hn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>hn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function Os(e){hn(e,Us);let t=e.skills||e.nodes||[];return Ne(Ds(t.map(i=>i.id)),"Duplicate ID"),Ne(Ds(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Od(e,t){Ne(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=Os(i);for(let r of t){Ne(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);Ne(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),Ne(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return dn(i),i}var Ut=ii(0,100,"number"),Us=ks({version:{const:1},mode:{enum:["overlay","difference"]},columns:ii(1,500),rows:ii(1,500),frames:ii(1,4096),threshold:ii(1,255),screenLimit:Ut,focusLimit:Ut,focus:ks({x:Ut,y:Ut,w:Ut,h:Ut})});function Ud(){let i=new Uint8ClampedArray(921600);for(let n=0;n<360;n++)for(let r=0;r<640;r++){let a=Math.hypot(r-355,n-178),o=Math.atan2(n-178,r-355),c=Math.max(0,1-a/190),l=Math.max(0,1-Math.abs(a-100-10*Math.sin(o*7))/22),s=(n*640+r)*4;i.set([255,120+100*l,70+100*l,Math.min(255,255*(c**1.4+l+.5*c*Math.cos(12*o+a*.04)**6))],s)}return{width:640,height:360,data:i}}function dn(e,t,i){Os(e);let{focus:n,columns:r,rows:a,frames:o,mode:c}=e;if(Ne(n.w>0&&n.h>0&&n.x+n.w<=100&&n.y+n.h<=100,"Invalid focus rectangle"),Ne(o<=r*a,"Frames exceed sheet capacity"),!t)return{status:"needs_image"};Ne(t.width%r===0&&t.height%a===0,"Sheet does not divide evenly");let l=t.width/r,s=t.height/a,h=c==="difference";h&&Ne(i&&t.width===i.width&&t.height===i.height,"Supply a matching clean PNG");let u=Math.floor(l*n.x/100),d=Math.ceil(l*(n.x+n.w)/100),m=Math.floor(s*n.y/100),g=Math.ceil(s*(n.y+n.h)/100),f=[],_=!0,M=0,S=0;for(let E=0;E<o;E++){let p=E%r*l,x=Math.floor(E/r)*s,b=0,A=0,w=0;for(let D=0;D<s;D++)for(let R=0;R<l;R++){let X=((x+D)*t.width+p+R)*4,j=t.data,W=i?.data;if(j[X+3]<255&&(_=!1),h&&(j[X+3]!==255||W[X+3]!==255))throw Error("Difference mode requires opaque screenshot pairs");let F=h?Math.max(Math.abs(j[X]-W[X]),Math.abs(j[X+1]-W[X+1]),Math.abs(j[X+2]-W[X+2])):j[X+3];w+=F,F>=e.threshold&&(b++,R>=u&&R<d&&D>=m&&D<g&&A++)}let T=100*b/(l*s),P=100*A/((d-u)*(g-m)),B=T>e.screenLimit||P>e.focusLimit;M=B?M+1:0,S=Math.max(S,M),f.push({frame:E+1,screenPct:T,focusPct:P,meanSignal:w/(l*s),over:B})}let y=E=>f.reduce((p,x)=>p[E]>=x[E]?p:x),v=_&&!h?["Fully opaque input. Use difference mode for screenshots."]:[];return{status:S||v.length?"review":"within_limits",mode:c,width:l,height:s,warnings:v,peakScreen:y("screenPct"),peakFocus:y("focusPct"),longestRun:S,frames:f}}function zd(e,t,i){let n=dn(e,t,i);return Ne(n.frames,"PNG required"),{"engine/visibility.json":e,"review.json":n,"frames.csv":`frame,screenPct,focusPct,meanSignal,over
`+n.frames.map(r=>Object.values(r).join(",")).join(`
`)}}var Fd={schema:Us,run:dn,compile:zd,revise:Od,synthetic:Ud};typeof un<"u"&&(un.exports=Fd)});var Bs=se((Kf,pn)=>{"use strict";function ot(e,t){if(!e)throw Error(t)}var Bd=e=>new Set(e).size===e.length;function mn(e,t,i="$"){let n=(r,a)=>ot(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))mn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>mn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Hd=e=>Math.round(e*1e6)/1e6,Vd=(e,t)=>ot(Bd(e.map(i=>i[t])),"Duplicate "+t),jd=e=>(Vd(e,"id"),new Map(e.map(t=>[t.id,t])));function Vi(e){mn(e,Fs);let t=[],i=[],n={},c=qd(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Hd(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Gd(e){let{artifacts:t,...i}=Vi(e);return{"engine/input.json":e,"review.json":i,...t}}function Wd(e,t){ot(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;ot(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];ot(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(ot(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Vi(i),i}var Fs={type:"object",properties:{version:{const:1},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},kind:{enum:["cast","spend","hit","cancel","end"]},cast:{type:"string",maxLength:500,pattern:"\\S"},skill:{type:"string",maxLength:500,pattern:"\\S"},actor:{type:"string",maxLength:500,pattern:"\\S"},target:{type:"string",maxLength:500,pattern:"\\S"},token:{type:"string",maxLength:500,pattern:"\\S"},value:{type:"number",minimum:0,maximum:1e9}},required:["ms","kind","cast","skill","actor","target","token","value"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","skills","events"],additionalProperties:!1};function qd(e,{flag:t,point:i,file:n}){let r=jd(e.skills),a=new Map,o=new Map,c=[];e.events.length||t("NO_EVENTS","input","Provide recorded casts");let l=-1,s=0;for(let[u,d]of e.events.entries()){let m=JSON.stringify([d.actor,d.cast]),g=JSON.stringify([d.actor,d.skill]),f=r.get(d.skill);ot(f,"Unknown skill "+d.skill),d.ms<l&&t("UNSORTED",u,d.ms),l=d.ms;let _=a.get(m);if(d.kind==="cast"){if(_){t("DUPLICATE_CAST",u,d.cast);continue}d.ms<(o.get(g)||0)&&t("COOLDOWN",u,o.get(g)-d.ms),o.set(g,d.ms+f.cooldownMs),_={cast:d.cast,actor:d.actor,skill:d.skill,start:d.ms,spent:0,seen:new Set,counts:new Map,damage:0,closed:!1},a.set(m,_)}else if(_)if(d.skill!==_.skill){t("SKILL_CHANGED",u,d.cast);continue}else if(_.closed){t("AFTER_CLOSE",u,d.kind);continue}else if(d.kind==="spend")_.spent+=d.value,_.spent>f.mana+1e-6&&t("OVERSPEND",u,_.spent);else if(d.kind==="hit"){let M=JSON.stringify([d.target,d.token]);_.seen.has(M)&&t("DUPLICATE_HIT",u,d.target+" / "+d.token),_.seen.add(M);let S=1+(_.counts.get(d.target)||0);_.counts.set(d.target,S),S>f.hits&&t("HIT_LIMIT",u,S),_.damage+=d.value,s+=d.value}else _.closed=d.kind;else{t("ORPHAN",u,d.cast);continue}c.push({index:u,ms:d.ms,kind:d.kind,cast:d.cast,elapsed:d.ms-_.start}),i(d.ms+" ms \xB7 "+d.kind,d.ms,d.skill+" / "+d.cast)}let h=[];for(let u of a.values())u.closed||t("UNCLOSED",u.cast,u.skill),u.closed!=="cancel"&&Math.abs(u.spent-r.get(u.skill).mana)>1e-6&&t("COST",u.cast,u.spent),h.push({actor:u.actor,cast:u.cast,skill:u.skill,spent:u.spent,damage:u.damage,closed:u.closed});return n("casts.json",h),{metrics:{casts:a.size,damage:s,events:e.events.length},rows:c}}function Yd(e,t){function i(a){return ot(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let r={version:1,skills:i(e),events:[]};return Vi(r),r}var Xd={schema:Fs,run:Vi,compile:Gd,revise:Wd,fromForge:Yd};typeof pn<"u"&&(pn.exports=Xd)});var Vs=se((Qf,gn)=>{"use strict";function Ce(e,t){if(!e)throw Error(t)}var Zd=e=>new Set(e).size===e.length;function fn(e,t,i="$"){let n=(r,a)=>Ce(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))fn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>fn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var ji=e=>Math.round(e*1e6)/1e6,Jd=(e,t)=>Ce(Zd(e.map(i=>i[t])),"Duplicate "+t),$d=e=>(Jd(e,"id"),new Map(e.map(t=>[t.id,t])));function yn(e){fn(e,Hs);let t=[],i=[],n={},c=em(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:ji(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Kd(e){let{artifacts:t,...i}=yn(e);return{"engine/input.json":e,"review.json":i,...t}}function Qd(e,t){Ce(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Ce(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Ce(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Ce(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return yn(i),i}var Hs={type:"object",properties:{version:{const:1},durationMs:{type:"integer",minimum:1,maximum:6e5},hp:{type:"number",minimum:1,maximum:1e9},enemyHp:{type:"number",minimum:1,maximum:1e9},definitions:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},kind:{enum:["dot","boost","resist","reflect","immune","stun","silence"]},power:{type:"number",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},tickMs:{type:"integer",minimum:0,maximum:1e9},cap:{type:"integer",minimum:1,maximum:1e4},policy:{enum:["ignore","stack","refresh"]}},required:["id","kind","power","durationMs","tickMs","cap","policy"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},action:{enum:["apply","cleanse","attack","heal"]},status:{type:"string",maxLength:500},target:{enum:["A","B"]},amount:{type:"number",minimum:0,maximum:1e9}},required:["ms","action","status","target","amount"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","durationMs","hp","enemyHp","definitions","events"],additionalProperties:!1};function em(e,{flag:t,point:i,file:n}){let r=$d(e.definitions),a={A:e.hp,B:e.enemyHp},o={A:new Map,B:new Map},c=[...e.events].sort((S,y)=>S.ms-y.ms);for(let S of c)Ce(S.ms<e.durationMs,"Event outside duration"),["attack","heal"].includes(S.action)||Ce(r.has(S.status),"Unknown status "+S.status);for(let S of r.values())S.kind==="dot"&&Ce(S.tickMs>=1,"DOT interval required");let l=(S,y)=>[...o[S].values()].filter(v=>v.kind===y),s=(S,y)=>l(S,y).reduce((v,E)=>v+E.power*E.stacks,0),h=S=>S==="A"?"B":"A",u=0,d=0,m=0,g=0,f=[],_=0;function M(S,y,v,E=!1){if(a[S]<=0)return;l(S,"immune").length&&(y=0),y=Math.max(0,ji(y*(1-Math.min(100,s(S,"resist"))/100))),g+=Math.min(a[S],y),a[S]=ji(Math.max(0,a[S]-y)),f.push({ms:u,target:S,kind:v,amount:y,hp:a[S]}),i(u+" ms \xB7 "+S,y,v+" / HP "+a[S]);let p=s(S,"reflect");if(y>0&&p>0){if(E){t("REFLECT_GUARD",u,"Reciprocal reflection suppressed");return}M(h(S),y*p/100,"reflection",!0)}}for(;u<e.durationMs;){Ce(++m<=3e4,"Simulation step limit");for(let y of Object.values(o))for(let[v,E]of y)u>=E.end&&y.delete(v);for(;d<c.length&&c[d].ms===u;){let y=c[d++],v=o[y.target],E=r.get(y.status),p=v.get(y.status);if(y.action==="heal")a[y.target]>0&&(a[y.target]=Math.min(y.target==="A"?e.hp:e.enemyHp,a[y.target]+y.amount));else if(y.action==="attack"){let x=h(y.target);a[x]<=0||l(x,"stun").length||l(x,"silence").length?t("BLOCKED_ATTACK",u,x):M(y.target,y.amount*(1+s(x,"boost")/100),"attack")}else if(y.action==="cleanse")v.delete(y.status);else if(["stun","silence","dot"].includes(E.kind)&&l(y.target,"immune").length)t("STATUS_BLOCKED",u,E.id);else if(!(p&&E.policy==="ignore")){let x=p&&E.policy==="stack"?Math.min(E.cap,p.stacks+1):1;v.set(E.id,{...E,stacks:x,end:u+E.durationMs,next:p?.next??(E.kind==="dot"?u+E.tickMs:1/0)})}}let S=c[d]?.ms??e.durationMs;for(let y of["A","B"])for(let v of o[y].values())Ce(++_<=2e6,"Reduce status workload"),v.next===u&&(M(y,v.power*v.stacks,v.id),v.next+=v.tickMs),S=Math.min(S,v.next,v.end);Ce(S>u,"Invalid event interval"),u=S}return n("damage-log.json",f),{metrics:{hpA:a.A,hpB:a.B,damage:ji(g)},hp:a}}var tm={schema:Hs,run:yn,compile:Kd,revise:Qd};typeof gn<"u"&&(gn.exports=tm)});var Ws=se((e0,_n)=>{"use strict";function vt(e,t){if(!e)throw Error(t)}var im=e=>new Set(e).size===e.length;function vn(e,t,i="$"){let n=(r,a)=>vt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))vn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>vn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var rm=e=>Math.round(e*1e6)/1e6,js=(e,t)=>vt(im(e.map(i=>i[t])),"Duplicate "+t),nm=e=>(js(e,"id"),new Map(e.map(t=>[t.id,t])));function Gi(e){vn(e,Gs);let t=[],i=[],n={},c=om(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:rm(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function am(e){let{artifacts:t,...i}=Gi(e);return{"engine/input.json":e,"review.json":i,...t}}function sm(e,t){vt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;vt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];vt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(vt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Gi(i),i}var Gs={type:"object",properties:{version:{const:1},range:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},observed:{type:"array",items:{type:"object",properties:{caseId:{type:"string",maxLength:500,pattern:"\\S"},actual:{type:"boolean"}},required:["caseId","actual"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","range","skills","observed"],additionalProperties:!1};function om(e,{flag:t,point:i,file:n}){nm(e.skills),js(e.observed,"caseId");let r=new Map(e.observed.map(l=>[l.caseId,l.actual])),a=[],o=0,c=0;for(let l of e.skills){let s={skill:l.id,mana:l.mana,alive:!0,silenced:!1,elapsedMs:l.cooldownMs,distance:e.range},h=(u,d,m)=>{let g=l.id+"."+u,f=r.get(g);r.delete(g),f===void 0?c++:f!==m?t("FAILED",g,{expected:m,actual:f}):o++,a.push({caseId:g,input:{...s,...d},expected:m,actual:f??null}),i(g,f===void 0?0:f===m?1:-1,f===void 0?"PENDING":f===m?"PASS":"FAIL")};h("ready",{},!0),h("dead",{alive:!1},!1),h("silenced",{silenced:!0},!1),l.mana>0&&h("mana_low",{mana:Math.max(0,l.mana-1)},!1),l.cooldownMs>0&&h("cooldown",{elapsedMs:l.cooldownMs-1},!1),h("out_of_range",{distance:e.range+1},!1)}for(let l of r.keys())t("UNKNOWN_CASE",l,"Unused observation");return c&&t("PENDING","observed",c),n("cases.json",a),n("runner.cjs",`// node runner.cjs ./adapter.cjs > observations.json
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
})().catch(e=>{console.error(e);process.exitCode=2})`),{metrics:{cases:a.length,passed:o,pending:c}}}function lm(e,t){function i(a){return vt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let r={version:1,range:400,skills:i(e),observed:[]};return Gi(r),r}var cm={schema:Gs,run:Gi,compile:am,revise:sm,fromForge:lm};typeof _n<"u"&&(_n.exports=cm)});var Ys=se((t0,Mn)=>{"use strict";function Qe(e,t){if(!e)throw Error(t)}var hm=e=>new Set(e).size===e.length;function xn(e,t,i="$"){let n=(r,a)=>Qe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))xn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>xn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var um=e=>Math.round(e*1e6)/1e6,dm=(e,t)=>Qe(hm(e.map(i=>i[t])),"Duplicate "+t),mm=e=>(dm(e,"id"),new Map(e.map(t=>[t.id,t])));function Wi(e){xn(e,qs);let t=[],i=[],n={},c=gm(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:um(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function pm(e){let{artifacts:t,...i}=Wi(e);return{"engine/input.json":e,"review.json":i,...t}}function fm(e,t){Qe(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Qe(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Qe(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Qe(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Wi(i),i}var qs={type:"object",properties:{version:{const:1},maxWidth:{type:"integer",minimum:1,maximum:5e3},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},translations:{type:"array",items:{type:"object",properties:{skill:{type:"string",maxLength:500,pattern:"\\S"},locale:{enum:["ko","en","ja","zh"]},label:{type:"string",maxLength:500,pattern:"\\S"},template:{type:"string",maxLength:500,pattern:"\\S"},displayed:{type:"string",maxLength:500}},required:["skill","locale","label","template","displayed"],additionalProperties:!1},minItems:0,maxItems:3e3}},required:["version","maxWidth","skills","translations"],additionalProperties:!1};function gm(e,{flag:t,point:i,file:n}){let r=mm(e.skills),a=[],o=new Set;for(let s of e.translations){let h=r.get(s.skill),u=s.skill+"."+s.locale;Qe(h,"Unknown skill "+s.skill),Qe(!o.has(u),"Duplicate translation "+u),o.add(u);let d={name:s.label,damage:h.damage,mana:h.mana,hits:h.hits,seconds:h.cooldownMs/1e3},m=s.template.replace(/\{([^{}]*)\}/g,(f,_)=>Object.hasOwn(d,_)?d[_]:f);/[{}]/.test(m)&&t("TOKEN",u,m);for(let f of Object.keys(d))s.template.includes("{"+f+"}")||t("OMITTED",u,f);let g=[...m].reduce((f,_)=>f+(/\p{Mark}/u.test(_)?0:_.codePointAt(0)>255?2:1),0);g>e.maxWidth&&t("WIDTH",u,g),s.displayed&&m!==s.displayed&&t("MISMATCH",u,{expected:m,actual:s.displayed}),a.push({skill:h.id,locale:s.locale,text:m,width:g}),i(u,g,m)}for(let s of r.keys())for(let h of["ko","en","ja","zh"])o.has(s+"."+h)||t("MISSING",s,h);let c={ko:"{name} \uD53C\uD574 {damage} \xD7 {hits}\uD68C \xB7 \uB9C8\uB098 {mana} \xB7 {seconds}\uCD08",en:"{name} {damage} \xD7 {hits} hits \xB7 {mana} MP \xB7 {seconds}s",ja:"{name} {damage} \xD7 {hits}\u56DE \xB7 MP {mana} \xB7 {seconds}\u79D2",zh:"{name} \u4F24\u5BB3 {damage} \xD7 {hits}\u6B21 \xB7 \u6CD5\u529B {mana} \xB7 {seconds}\u79D2"},l=[];for(let s of e.skills)for(let h of Object.keys(c))o.has(s.id+"."+h)||l.push({skill:s.id,locale:h,label:s.name,template:c[h],displayed:""});return n("strings.json",a),n("all-locales.json",{...e,translations:[...e.translations,...l]}),{metrics:{skills:r.size,strings:a.length,longest:Math.max(...a.map(s=>s.width))}}}function ym(e,t){function i(a){return Qe(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let r={version:1,maxWidth:65,skills:i(e),translations:[]};return Wi(r),r}var vm={schema:qs,run:Wi,compile:pm,revise:fm,fromForge:ym};typeof Mn<"u"&&(Mn.exports=vm)});var Zs=se((i0,bn)=>{"use strict";function zt(e,t){if(!e)throw Error(t)}function Sn(e,t,i="$"){let n=(r,a)=>zt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Sn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Sn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var _m=e=>Math.round(e*1e6)/1e6;function qi(e){Sn(e,Xs);let t=[],i=[],n={},c=Sm(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:_m(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function xm(e){let{artifacts:t,...i}=qi(e);return{"engine/input.json":e,"review.json":i,...t}}function Mm(e,t){zt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;zt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];zt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(zt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return qi(i),i}var Xs={type:"object",properties:{version:{const:1},fps:{type:"number",minimum:1,maximum:1e3},durationMs:{type:"integer",minimum:1,maximum:6e5},toleranceMs:{type:"number",minimum:0,maximum:1e9},cues:{type:"array",items:{type:"object",properties:{group:{type:"string",maxLength:500,pattern:"\\S"},track:{enum:["animation","hit","audio","vfx"]},ms:{type:"integer",minimum:0,maximum:1e9},offsetMs:{type:"integer",minimum:-6e5,maximum:6e5}},required:["group","track","ms","offsetMs"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","fps","durationMs","toleranceMs","cues"],additionalProperties:!1};function Sm(e,{flag:t,point:i,file:n}){let r=new Map,a=[];for(let o of e.cues)r.has(o.group)||r.set(o.group,[]),r.get(o.group).push(o);for(let[o,c]of r){let l=c.filter(s=>s.track==="hit");l.length!==1&&t("HIT_COUNT",o,l.length);for(let s of["animation","vfx","audio"])c.some(h=>h.track===s)||t("MISSING",o,s);for(let s of c){let h=Math.round(s.ms*e.fps/1e3),u=l.length===1?l[0].ms+s.offsetMs:null,d=u===null?null:s.ms-u;(s.ms>=e.durationMs||u!==null&&(u<0||u>=e.durationMs))&&t("OUTSIDE",o,s.track),s.track==="hit"&&s.offsetMs!==0&&t("HIT_OFFSET",o,s.offsetMs),d!==null&&Math.abs(d)>e.toleranceMs&&t("DRIFT",o+"."+s.track,d),a.push({...s,frame:h,driftMs:d,suggestedMs:u})}}a.sort((o,c)=>o.ms-c.ms);for(let o of a)i(o.group+" \xB7 "+o.track,o.ms,"F"+o.frame+" / \u0394 "+(o.driftMs??"?")+" ms");return n("timeline.json",a),n("aligned.json",{...e,cues:a.map(({suggestedMs:o,driftMs:c,frame:l,...s})=>({...s,ms:s.track==="hit"||o===null||o<0||o>=e.durationMs?s.ms:o}))}),{metrics:{groups:r.size,cues:a.length,maxDrift:Math.max(...a.map(o=>Math.abs(o.driftMs??0)))}}}function bm(e,t){function i(a){return zt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let n=i(e),r={version:1,fps:60,durationMs:Math.max(...e.skills.map(a=>a.endMs)),toleranceMs:35,cues:e.skills.flatMap(a=>Array.from({length:a.hits},(o,c)=>({group:a.id+"_"+c,track:"hit",ms:a.delayMs+c*a.intervalMs,offsetMs:0})))};return qi(r),r}var wm={schema:Xs,run:qi,compile:xm,revise:Mm,fromForge:bm};typeof bn<"u"&&(bn.exports=wm)});var $s=se((r0,An)=>{"use strict";function Pe(e,t){if(!e)throw Error(t)}var Am=e=>new Set(e).size===e.length;function wn(e,t,i="$"){let n=(r,a)=>Pe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))wn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>wn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Ft=e=>Math.round(e*1e6)/1e6,Em=(e,t)=>Pe(Am(e.map(i=>i[t])),"Duplicate "+t),Tm=e=>(Em(e,"id"),new Map(e.map(t=>[t.id,t])));function Yi(e){wn(e,Js);let t=[],i=[],n={},c=Cm(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Ft(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Im(e){let{artifacts:t,...i}=Yi(e);return{"engine/input.json":e,"review.json":i,...t}}function Nm(e,t){Pe(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Pe(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Pe(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Pe(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Yi(i),i}var Js={type:"object",properties:{version:{const:1},manaPerSec:{type:"number",minimum:0,maximum:1e9},maxSize:{type:"integer",minimum:2,maximum:3},limit:{type:"integer",minimum:1,maximum:500},warningPct:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4},uptimePct:{type:"number",minimum:0,maximum:100}},required:["id","name","damage","mana","cooldownMs","hits","uptimePct"],additionalProperties:!1},minItems:1,maxItems:500},effects:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:500,pattern:"\\S"},to:{type:"string",maxLength:500,pattern:"\\S"},bonusPct:{type:"number",minimum:-100,maximum:1e3}},required:["from","to","bonusPct"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","manaPerSec","maxSize","limit","warningPct","skills","effects"],additionalProperties:!1};function Cm(e,{flag:t,point:i,file:n}){let r=Tm(e.skills),a=new Map;for(let m of e.effects){Pe(r.has(m.from)&&r.has(m.to)&&m.from!==m.to,"Unknown or self effect");let g=JSON.stringify([m.from,m.to]);Pe(!a.has(g),"Duplicate edge"),a.set(g,m.bonusPct)}let o=e.skills.length;Pe(e.maxSize===2||o<=120,"Triples support at most 120 skills. Use pairs for up to 500."),Pe(o>=2,"Two skills required");let c=e.skills.map(m=>{Pe(m.cooldownMs>0,"Positive cooldown required");let g=m.uptimePct*10/m.cooldownMs;return{...m,base:g*m.damage*m.hits,cost:g*m.mana}}),l=0,s=0,h=[],u=[];function d(m){l++;let g=m.reduce((y,v)=>y+v.cost,0),f=g?Math.min(1,e.manaPerSec/g):1,_=0,M=0;for(let y of m){let v=0;for(let E of m)E!==y&&(v+=(a.get(JSON.stringify([E.id,y.id]))||0)*E.uptimePct/100);_+=y.base*f,M+=y.base*f*Math.max(0,1+v/100)}let S=_?(M/_-1)*100:0;S>e.warningPct+1e-8&&s++,S>0&&(u.length<e.limit||S>u.at(-1).gainPct)&&(u.push({members:m.map(y=>y.id),gainPct:Ft(S),dps:Ft(M)}),u.sort((y,v)=>v.gainPct-y.gainPct),u.length>e.limit&&u.pop()),(h.length<e.limit||M>h.at(-1).dps)&&(h.push({members:m.map(y=>y.id),dps:M,base:_,gainPct:Ft(S),manaScale:Ft(f)}),h.sort((y,v)=>v.dps-y.dps),h.length>e.limit&&h.pop())}for(let m=0;m<o;m++)for(let g=m+1;g<o;g++)if(d([c[m],c[g]]),e.maxSize===3)for(let f=g+1;f<o;f++)d([c[m],c[g],c[f]]);for(let m of h)i(m.members.join(" + "),m.dps,m.gainPct+"% \xB7 MP \xD7"+m.manaScale);return s&&t("AMPLIFIED","all",s),n("ranking.json",h),n("amplifiers.json",u),{metrics:{tested:l,alerts:s,bestDps:Ft(h[0].dps)},top:h}}function Pm(e,t){function i(a){return Pe(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let n=i(e),r={version:1,manaPerSec:20,maxSize:n.length<=120?3:2,limit:12,warningPct:30,skills:n.map(a=>({...a,uptimePct:100})),effects:[]};return Yi(r),r}var Lm={schema:Js,run:Yi,compile:Im,revise:Nm,fromForge:Pm};typeof An<"u"&&(An.exports=Lm)});var Qs=se((n0,In)=>{"use strict";function He(e,t){if(!e)throw Error(t)}function En(e,t,i="$"){let n=(r,a)=>He(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))En(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>En(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Tn=e=>Math.round(e*1e6)/1e6;function Nn(e){En(e,Ks);let t=[],i=[],n={},c=km(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Tn(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Rm(e){let{artifacts:t,...i}=Nn(e);return{"engine/input.json":e,"review.json":i,...t}}function Dm(e,t){He(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;He(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];He(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(He(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Nn(i),i}var Ks={type:"object",properties:{version:{const:1},width:{type:"integer",minimum:1,maximum:80},height:{type:"integer",minimum:1,maximum:80},startX:{type:"integer",minimum:0,maximum:1e9},startY:{type:"integer",minimum:0,maximum:1e9},stepMs:{type:"integer",minimum:1,maximum:1e4},speed:{type:"number",minimum:0,maximum:1e4},steps:{type:"integer",minimum:1,maximum:300},radius:{type:"number",minimum:0,maximum:1e9},hazards:{type:"array",items:{type:"object",properties:{shape:{enum:["circle","cone","beam","projectile","homing"]},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},size:{type:"number",minimum:0,maximum:1e9},angle:{type:"number",minimum:-360,maximum:360},spread:{type:"number",minimum:0,maximum:360},warningMs:{type:"integer",minimum:0,maximum:1e9},startMs:{type:"integer",minimum:0,maximum:1e9},endMs:{type:"integer",minimum:0,maximum:1e9}},required:["shape","x","y","size","angle","spread","warningMs","startMs","endMs"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","width","height","startX","startY","stepMs","speed","steps","radius","hazards"],additionalProperties:!1};function km(e,{flag:t,point:i,file:n}){let{width:r,height:a,startX:o,startY:c,stepMs:l,speed:s,radius:h}=e;He(o<r&&c<a,"Start outside arena"),He(e.steps*r*a*e.hazards.length<=6e6,"Reduce grid, attacks or steps");for(let v of e.hazards)He(v.warningMs<=v.startMs&&v.startMs<v.endMs,"Invalid warning or attack time"),(v.startMs%l||v.endMs%l)&&t("SUBSTEP",v.shape,"Align activity to grid or lower stepMs"),v.endMs>e.steps*l+l&&t("TRUNCATED",v.shape,v.endMs);function u(v,E,p){return e.hazards.some(x=>{if(x.shape==="homing"||p<x.startMs||p>=x.endMs)return!1;let b=x.angle*Math.PI/180,A=v-x.x,w=E-x.y,T=A*Math.cos(b)+w*Math.sin(b),P=Math.abs(w*Math.cos(b)-A*Math.sin(b));if(x.shape==="circle")return Math.hypot(A,w)<=x.size+h;if(x.shape==="beam")return T>=-h&&T<=x.size+h&&P<=x.spread/2+h;if(x.shape==="cone"){let B=Math.atan2(P,T),D=Math.hypot(A,w);return D<=x.size+h&&(D<=h||B<=x.spread*Math.PI/360+Math.asin(h/D))}return Math.hypot(v-(x.x+Math.cos(b)*x.spread*(p-x.startMs)/1e3),E-(x.y+Math.sin(b)*x.spread*(p-x.startMs)/1e3))<=x.size+h})}let d=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],m=e.hazards.filter(v=>v.shape==="homing");He(m.length<=4,"At most four homing orbs");let g=0;Math.abs(s*l-1e3)>1e-6&&t("GRID_SPEED","cells/step",s*l/1e3);let f=new Map([[c*r+o,null]]),_=[],M=0,S=null;for(let v=0;v<=e.steps;v++){let E=new Map,p=v*l,x=[];for(let A=0;A<r*a;A++)u(A%r,Math.floor(A/r),p)&&x.push(A);let b=new Set(x);for(let[A,w]of f)for(let[T,P]of v&&Math.floor(v*s*l/1e3)>Math.floor((v-1)*s*l/1e3)?d:[[0,0]]){let B=w?w.y*r+w.x:A;He(++g<=1e6,"Homing search limit: reduce horizon or grid");let D=B%r+T,R=Math.floor(B/r)+P,X=R*r+D;if(D<0||D>=r||R<0||R>=a||b.has(X))continue;let j=m.map((F,k)=>{if(p<F.startMs||p>=F.endMs)return null;let L=w?.orbs[k]||{x:F.x,y:F.y},O=Math.hypot(D-L.x,R-L.y),U=O?Math.min(1,F.spread*Math.min(l,p-F.startMs)/1e3/O):0;return{x:Tn(L.x+U*(D-L.x)),y:Tn(L.y+U*(R-L.y))}});if(j.some((F,k)=>F&&Math.hypot(F.x-D,F.y-R)<=m[k].size+h))continue;let W=m.length?X+":"+JSON.stringify(j):X;E.has(W)||E.set(W,{x:D,y:R,ms:p,parent:w,orbs:j})}!E.size&&S===null&&(S=p,t("NO_ROUTE",p,"No reachable safe cell")),M=Math.max(M,b.size),_.push({ms:p,danger:x,reachable:new Set([...E.values()].map(A=>A.y*r+A.x)).size}),i(p+" ms",E.size,b.size+" danger"),f=E}let y=[];for(let v=f.values().next().value;v;v=v.parent)y.unshift({x:v.x,y:v.y,ms:v.ms,orbs:v.orbs});return n("route.json",y),{metrics:{route:y.length,blockedMs:S??"\u2014",peakCells:M},route:y,frames:_}}var Om={schema:Ks,run:Nn,compile:Rm,revise:Dm};typeof In<"u"&&(In.exports=Om)});var to=se((a0,Pn)=>{"use strict";function Bt(e,t){if(!e)throw Error(t)}function Cn(e,t,i="$"){let n=(r,a)=>Bt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Cn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Cn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Xi=e=>Math.round(e*1e6)/1e6;function Ln(e){Cn(e,eo);let t=[],i=[],n={},c=Fm(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Xi(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Um(e){let{artifacts:t,...i}=Ln(e);return{"engine/input.json":e,"review.json":i,...t}}function zm(e,t){Bt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Bt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Bt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Bt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Ln(i),i}var eo={type:"object",properties:{version:{const:1},targetFps:{type:"number",minimum:1,maximum:1e3},particleLimit:{type:"number",minimum:0,maximum:1e9},drawLimit:{type:"number",minimum:0,maximum:1e9},frames:{type:"array",items:{type:"object",properties:{frame:{type:"integer",minimum:0,maximum:1e9},ms:{type:"number",minimum:1e-5,maximum:1e9},cpuMs:{type:"number",minimum:0,maximum:1e9},gpuMs:{type:"number",minimum:0,maximum:1e9},particles:{type:"integer",minimum:0,maximum:1e9},draws:{type:"integer",minimum:0,maximum:1e9},active:{type:"string",maxLength:500}},required:["frame","ms","cpuMs","gpuMs","particles","draws","active"],additionalProperties:!1},minItems:1,maxItems:1e5}},required:["version","targetFps","particleLimit","drawLimit","frames"],additionalProperties:!1};function Fm(e,{flag:t,point:i,file:n}){let r=1e3/e.targetFps,a=e.frames.map(f=>f.ms).sort((f,_)=>f-_),o=f=>a[Math.ceil(f*a.length)-1],c=0,l=0,s=0,h=0,u=-1,d=new Map,m=[];for(let f of e.frames){Bt(f.frame>u,"Frame indices must strictly increase"),f.frame!==u+1&&(l=0),u=f.frame,h+=f.ms;let _=f.ms>r;_&&c++,l=_?l+1:0,s=Math.max(l,s);let M=[];_&&M.push("FRAME"),f.draws>e.drawLimit&&M.push("DRAWS"),f.particles>e.particleLimit&&M.push("PARTICLES"),M.length&&m.push({frame:f.frame,reasons:M,ms:f.ms,cpuMs:f.cpuMs,gpuMs:f.gpuMs});for(let S of new Set(f.active.split(",").map(y=>y.trim()).filter(Boolean))){let y=d.get(S)||{id:S,frames:0,slow:0,total:0};y.frames++,y.total+=f.ms,_&&y.slow++,d.set(S,y)}i("#"+f.frame,f.ms,f.active+" \xB7 "+(M.join(" / ")||"OK"))}m.length&&t("OVER_BUDGET","frames",m.length);let g=[...d.values()].map(f=>({id:f.id,frames:f.frames,meanMs:Xi(f.total/f.frames),slowPct:Xi(f.slow*100/f.frames)}));return n("overruns.json",m),n("by-effect.json",g),{metrics:{avgFPS:Xi(1e3*a.length/h),p95ms:o(.95),slow:c},p99ms:o(.99),budgetMs:r,longest:s,summary:g}}var Bm={schema:eo,run:Ln,compile:Um,revise:zm};typeof Pn<"u"&&(Pn.exports=Bm)});var ro=se((s0,kn)=>{"use strict";function ye(e,t){if(!e)throw Error(t)}var Hm=e=>new Set(e).size===e.length;function Rn(e,t,i="$"){let n=(r,a)=>ye(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Rn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Rn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Dn=e=>Math.round(e*1e6)/1e6,Vm=(e,t)=>ye(Hm(e.map(i=>i[t])),"Duplicate "+t);function On(e){Rn(e,io);let t=[],i=[],n={},c=qm(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Dn(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function jm(e){let{artifacts:t,...i}=On(e);return{"engine/input.json":e,"review.json":i,...t}}function Gm(e,t){ye(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;ye(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];ye(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(ye(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return On(i),i}var io={type:"object",properties:{version:{const:1},expression:{type:"string",maxLength:500,pattern:"\\S"},axis:{type:"string",maxLength:500,pattern:"\\S"},start:{type:"number",minimum:-1e9,maximum:1e9},end:{type:"number",minimum:-1e9,maximum:1e9},step:{type:"number",minimum:1e-7,maximum:1e9},expected:{enum:["increasing","decreasing","any"]},maxJump:{type:"number",minimum:0,maximum:1e9},variables:{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},value:{type:"number",minimum:-1e9,maximum:1e9}},required:["name","value"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","expression","axis","start","end","step","expected","maxJump","variables"],additionalProperties:!1};function Wm(e){let t=e.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z_]\w*|\S/g)||[];ye(t.length&&t.length<=200,"Use 1..200 tokens");let i=0,n={"+":[1,(s,h)=>s+h],"-":[1,(s,h)=>s-h],"*":[2,(s,h)=>s*h],"/":[2,(s,h)=>s/h],"%":[2,(s,h)=>s%h],"^":[4,(s,h)=>s**h]},r={min:[2,Math.min],max:[2,Math.max],abs:[1,Math.abs],floor:[1,Math.floor],ceil:[1,Math.ceil],sqrt:[1,Math.sqrt],round:[1,Math.round],clamp:[3,(s,h,u)=>Math.min(u,Math.max(h,s))]},a=s=>(ye(Number.isFinite(s),"Non-finite result"),s);function o(s){ye(t[i++]===s,"Expected "+s+" at token "+i)}function c(s=0){let h=t[i++],u;if(h==="(")u=c(),o(")");else if(h==="-"||h==="+"){let d=c(3);u=m=>h==="-"?-d(m):d(m)}else if(Number.isFinite(Number(h)))u=()=>Number(h);else if(h&&/^[A-Za-z_]\w*$/.test(h))if(t[i]==="("){ye(Object.hasOwn(r,h),"Unknown function "+h),i++;let[d,m]=r[h],g=[c()];for(;t[i]===",";)i++,g.push(c());o(")"),ye(g.length===d,"Arity of "+h),u=f=>a(m(...g.map(_=>_(f))))}else u=d=>a(d.get(h));else throw Error("Unexpected token "+String(h));for(;Object.hasOwn(n,t[i])&&n[t[i]][0]>=s;){let d=t[i++],[m,g]=n[d],f=u,_=c(m+(d==="^"?0:1));u=M=>a(g(f(M),_(M)))}return u}let l=c();return ye(i===t.length,"Unexpected trailing token"),l}function qm(e,{flag:t,point:i,file:n}){Vm(e.variables,"name");let r=new Map(e.variables.map(d=>[d.name,d.value]));ye(r.has(e.axis)&&e.start<=e.end,"Invalid sweep axis or bounds"),ye(e.variables.every(d=>/^[A-Za-z_]\w*$/.test(d.name)),"Invalid variable name");let a=Wm(e.expression),o=Math.floor((e.end-e.start)/e.step+1e-10)+1;ye(o<=10001,"Max 10001 samples");let c=null,l=null,s=null,h=null;try{h=a(r)}catch{t("INVALID_BASE",e.axis,r.get(e.axis))}let u=[];for(let d=0;d<o;d++){let m=e.start+d*e.step;r.set(e.axis,m);let g;try{g=a(r),ye(Math.abs(g)<=1e15,"Magnitude exceeds 1e15")}catch(_){t("DOMAIN",m,_.message),u.push({x:m,y:null}),c=null;continue}g<0&&t("NEGATIVE",m,g);let f=c===null?0:g-c;(e.expected==="increasing"&&f<0||e.expected==="decreasing"&&f>0)&&t("REVERSAL",m,f),Math.abs(f)>e.maxJump&&t("JUMP",m,f),l=l===null?g:Math.min(l,g),s=s===null?g:Math.max(s,g),u.push({x:m,y:g,delta:f}),i(e.axis+" "+Dn(m),g,"\u0394 "+Dn(f)),c=g}return n("sweep.json",u),{metrics:{current:h??"\u2014",min:l??"\u2014",max:s??"\u2014"}}}var Ym={schema:io,run:On,compile:jm,revise:Gm};typeof kn<"u"&&(kn.exports=Ym)});var no=se((o0,zn)=>{"use strict";function lt(e,t){if(!e)throw Error(t)}var Xm=e=>new Set(e).size===e.length;function Zi(e,t,i="$"){let n=(r,a)=>lt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Zi(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Zi(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Un=e=>Math.round(e*1e6)/1e6,Zm=(e,t)=>lt(Xm(e.map(i=>i[t])),"Duplicate "+t),Jm=e=>(Zm(e,"id"),new Map(e.map(t=>[t.id,t])));function Ji(e){Zi(e,Fn);let t=[],i=[],n={},c=Qm(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Un(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function $m(e){let{artifacts:t,...i}=Ji(e);return{"engine/input.json":e,"review.json":i,...t}}function Km(e,t){lt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;lt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];lt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(lt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Ji(i),i}var Fn={type:"object",properties:{version:{const:1},source:{enum:["unity","godot","unreal"]},target:{enum:["unity","godot","unreal"]},pixelsPerMeter:{type:"number",minimum:.001,maximum:1e7},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},z:{type:"number",minimum:-1e12,maximum:1e12},radius:{type:"number",minimum:0,maximum:1e9},cooldown:{type:"number",minimum:0,maximum:1e12},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","x","y","z","radius","cooldown","damage","mana","hits"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","source","target","pixelsPerMeter","skills"],additionalProperties:!1};function Qm(e,{flag:t,point:i,file:n}){Jm(e.skills);let r={unity:1,godot:e.pixelsPerMeter,unreal:100};function a(s,h,u){let d=r[h],m=r[u];lt(h==="unreal"?s.y===0:s.z===0,s.id+": non-planar coordinates");let g=s.x/d,f=h==="unreal"?s.z/d:h==="godot"?-s.y/d:s.y/d,_=h==="godot"?s.cooldown/1e3:s.cooldown;return{...s,x:g*m,y:u==="unreal"?0:(u==="godot"?-f:f)*m,z:u==="unreal"?f*m:0,radius:s.radius*m/d,cooldown:u==="godot"?_*1e3:_}}let o=0,c=e.skills.map(s=>{let h=a(s,e.source,e.target),u=a(h,e.target,e.source),d=Math.max(...["x","y","z","radius","cooldown"].map(m=>Math.abs(s[m]-u[m])));return o=Math.max(d,o),d>1e-7&&t("PRECISION",s.id,d),i(s.name,h.radius,"("+[h.x,h.y,h.z].map(Un).join(", ")+")"),h});e.source===e.target&&t("NO_CHANGE",e.source,"Same source and target");let l={...e,source:e.target,target:e.source,skills:c};return Zi(l,Fn),n("converted.json",l),n("mapping.json",{from:e.source,to:e.target,pixelsPerMeter:e.pixelsPerMeter,roundTripMaxError:o,fields:["x","y","z","radius","cooldown"]}),{metrics:{rows:c.length,distanceScale:Un(r[e.target]/r[e.source]),maxError:o},converted:l}}function ep(e,t){function i(a){return lt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let n=i(e),r={version:1,source:"unity",target:"godot",pixelsPerMeter:100,skills:e.skills.map(({id:a,name:o,x:c,y:l,radius:s,cooldownMs:h,damage:u,mana:d,hits:m})=>({id:a,name:o,x:c,y:l,z:0,radius:s,cooldown:h/1e3,damage:u,mana:d,hits:m}))};return Ji(r),r}var tp={schema:Fn,run:Ji,compile:$m,revise:Km,fromForge:ep};typeof zn<"u"&&(zn.exports=tp)});var so=se((l0,Bn)=>{"use strict";function ve(e,t){if(!e)throw Error(t)}var ip=e=>new Set(e).size===e.length;function $i(e,t,i="$"){let n=(r,a)=>ve(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))$i(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>$i(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Ht=e=>Math.round(e*1e6)/1e6,rp=(e,t)=>ve(ip(e.map(i=>i[t])),"Duplicate "+t),ao=e=>(rp(e,"id"),new Map(e.map(t=>[t.id,t])));function Hn(e){$i(e,Vn);let t=[],i=[],n={},c=sp(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:Ht(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function np(e){let{artifacts:t,...i}=Hn(e);return{"engine/input.json":e,"review.json":i,...t}}function ap(e,t){ve(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;ve(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];ve(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(ve(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Hn(i),i}var Vn={type:"object",properties:{version:{const:1},voiceLimit:{type:"integer",minimum:1,maximum:500},ceilingDb:{type:"number",minimum:-80,maximum:0},cues:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},ms:{type:"integer",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},gainDb:{type:"number",minimum:-100,maximum:30},peakDb:{type:"number",minimum:-100,maximum:12},pan:{type:"number",minimum:-1,maximum:1}},required:["id","ms","durationMs","gainDb","peakDb","pan"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","voiceLimit","ceilingDb","cues"],additionalProperties:!1};function sp(e,{flag:t,point:i,file:n}){ao(e.cues),ve(e.cues.every(m=>!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i.test(m.id)),"Reserved device name");let r=[];for(let m of e.cues){let g=10**((m.peakDb+m.gainDb)/20),f=g*Math.min(1,1-m.pan),_=g*Math.min(1,1+m.pan);r.push({ms:m.ms,L:f,R:_,id:m.id,sign:1},{ms:m.ms+m.durationMs,L:-f,R:-_,id:m.id,sign:-1})}r.sort((m,g)=>m.ms-g.ms||m.sign-g.sign);let a=0,o=0,c=0,l=0,s=0,h=new Set,u=[];for(let m=0;m<r.length;m++){let g=r[m];g.sign===1?h.add(g.id):h.delete(g.id),a+=g.L,o+=g.R;let f=r[m+1]?.ms;if(!f||g.ms===f)continue;let _=Math.max(0,a,o),M=_>1e-10?Ht(20*Math.log10(_)):null;c=Math.max(c,_),l=Math.max(l,h.size),h.size>e.voiceLimit&&t("VOICES",g.ms,h.size),M!==null&&M>e.ceilingDb&&(t("HEADROOM",g.ms,M),s+=f-g.ms),u.push({ms:g.ms,end:f,active:[...h],peakBoundDb:M}),i(g.ms+" ms",_,(M??"\u2212\u221E")+" dB \xB7 "+[...h].join(", "))}let d=Ht(20*Math.log10(c));return n("segments.json",u),{metrics:{voices:l,peakDb:d,overMs:s},suggestedTrimDb:Math.min(0,Ht(e.ceilingDb-d))}}function op(e){let t=new DataView(e),i=s=>t.getUint16(s,!0),n=s=>t.getUint32(s,!0),r=s=>String.fromCharCode(...new Uint8Array(e,s,4));ve(r(0)==="RIFF"&&r(8)==="WAVE","Expected RIFF/WAVE");let a,o,c,l;for(let s=12;s+8<=t.byteLength;){let h=n(s+4);ve(s+8+h<=t.byteLength,"Truncated WAV"),r(s)==="fmt "&&(ve(h>=16&&i(s+8)===1&&i(s+22)===16,"Use signed PCM16 WAV"),o=i(s+10),a=n(s+12)),r(s)==="data"&&(c=s+8,l=h),s+=8+h+h%2}return ve(a>=8e3&&a<=192e3&&(o===1||o===2)&&l&&l%(2*o)===0,"Invalid sample format"),{rate:a,count:l/(o*2),read:(s,h)=>t.getInt16(c+2*(s*o+Math.min(h,o-1)),!0)/32768}}function lp(e,t){$i(e,Vn),ao(e.cues);let i=e.cues.map(d=>(ve(t.has(d.id),"Missing "+d.id+".wav"),op(t.get(d.id)))),n=i[0].rate;ve(i.every(d=>d.rate===n),"Sample rates must match");let r=Math.ceil(Math.max(...e.cues.map(d=>d.ms+d.durationMs))*n/1e3);ve(r<=12e6,"Mix exceeds 12M sample frames");let a=new Float32Array(r),o=new Float32Array(r),c=0;for(let[d,m]of e.cues.entries()){let g=Math.round(m.ms*n/1e3),f=i[d],_=Math.min(f.count,Math.round(m.durationMs*n/1e3));c+=_,ve(c<=5e7,"Too many overlapping samples");let M=10**(m.gainDb/20);for(let S=0;S<_;S++)a[g+S]+=M*f.read(S,0)*Math.min(1,1-m.pan),o[g+S]+=M*f.read(S,1)*Math.min(1,1+m.pan)}let l=0,s=0,h=0,u=0;for(let d=0;d<r;d++){let m=Math.max(Math.abs(a[d]),Math.abs(o[d]));m>l&&(l=m,s=d),m>10**(e.ceilingDb/20)&&h++,m>=1&&u++}return{status:h?"review":"valid",rate:n,sampleFrames:r,peak:l,peakDb:l?Ht(20*Math.log10(l)):null,peakMs:Ht(1e3*s/n),over:h,clipped:u}}var cp={schema:Vn,run:Hn,compile:np,revise:ap,mix:lp};typeof Bn<"u"&&(Bn.exports=cp)});var ho=se((c0,Gn)=>{"use strict";function _t(e,t){if(!e)throw Error(t)}var hp=e=>new Set(e).size===e.length;function jn(e,t,i="$"){let n=(r,a)=>_t(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))jn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>jn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var lo=e=>Math.round(e*1e6)/1e6,up=(e,t)=>_t(hp(e.map(i=>i[t])),"Duplicate "+t),oo=e=>(up(e,"id"),new Map(e.map(t=>[t.id,t])));function Ki(e){jn(e,co);let t=[],i=[],n={},c=pp(e,{flag:(l,s,h)=>t.push({code:l,item:s,detail:h}),point:(l,s,h)=>i.push({label:String(l),value:lo(s),note:String(h)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function dp(e){let{artifacts:t,...i}=Ki(e);return{"engine/input.json":e,"review.json":i,...t}}function mp(e,t){_t(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;_t(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];_t(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(_t(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return Ki(i),i}var co={type:"object",properties:{version:{const:1},tolerancePct:{type:"number",minimum:0,maximum:1e9},before:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500},after:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","tolerancePct","before","after"],additionalProperties:!1};function pp(e,{flag:t,point:i,file:n}){let r=oo(e.before),a=oo(e.after),o=[],c=u=>u.cooldownMs?1e3*u.hits*u.damage/u.cooldownMs:null,l=0,s=0,h=0;for(let u of new Set([...r.keys(),...a.keys()])){let d=r.get(u),m=a.get(u);if(!d||!m){d?(s++,t("REMOVED",u,d.name)):l++,o.push({id:u,kind:d?"removed":"added",value:d||m}),i(u,0,d?"REMOVED":"ADDED");continue}let g=[];for(let M of["name","damage","hits","cooldownMs","mana","nominalDps"]){let S=M==="nominalDps"?c(d):d[M],y=M==="nominalDps"?c(m):m[M];if(S===y)continue;let v=typeof S=="number"&&typeof y=="number"&&S!==0?lo((y/S-1)*100):null;if(g.push({k:M,before:S,after:y,pct:v}),M!=="name"&&(v===null||Math.abs(v)>e.tolerancePct)){let E=M==="mana"||M==="cooldownMs"?y>S:y<S;t(v===null?"BASELINE_CHANGE":E?"REGRESSION":"INCREASE",u+"."+M,{before:S,after:y,pct:v})}}g.length&&(h++,o.push({id:u,kind:"changed",diff:g}));let f=c(d),_=c(m);i(u,f&&_!==null?(_/f-1)*100:0,g.map(M=>M.k).join(", ")||"=")}return n("changes.json",o),{metrics:{added:l,removed:s,changed:h},changes:o}}function fp(e,t){function i(a){return _t(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u})=>({id:o,name:c,damage:l,mana:s,cooldownMs:h,hits:u}))}let r={version:1,tolerancePct:10,before:i(e),after:i(t)};return Ki(r),r}var gp={schema:co,run:Ki,compile:dp,revise:mp,fromForge:fp};typeof Gn<"u"&&(Gn.exports=gp)});var Mp=se((h0,fo)=>{var uo=Wn();qn();var ct={SkillFlare3D:xs(),SkillJudge:Ms(),SkillBalanceLab:Ss(),SkillForgeAI:Es(),SkillCombo:Ns(),SkillEvolution:Rs(),SkillReadability:zs(),SkillTrace:Bs(),SkillStatusLab:Vs(),SkillTest:Ws(),SkillTooltipAI:Ys(),SkillTimeline:Zs(),SkillSynergy:$s(),SkillBossLab:Qs(),SkillPerformance:to(),SkillFormula:ro(),SkillMigration:no(),SkillAudio:so(),SkillRegression:ho()},yp=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),mo=uo.map(e=>e.p);function Qi(e,t){if(!mo.includes(e))throw Error("Unknown tool "+e);if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected an input object");if(e==="SkillFlare3D")return{status:"recipe",...ct[e].validate(t)};if(e==="SkillFlare"){if(!t.id&&!t.layers)throw Error("Missing effect");return{status:"recipe",recipe:globalThis.Flare.recipe(t)}}if(e==="SkillJudge")return ct[e].judge(t);if(e==="SkillBalanceLab"){let i=ct[e].analyze(t),n=i.scenarios.reduce((r,a)=>r+a.rows.filter(o=>o.flags.length).length,0);return{status:n?"review":"valid",flags:n,...i}}return ct[e].run(t)}function po(e){if(e?.version!==1||typeof e.name!="string"||!e.name.trim()||!e.inputs||Array.isArray(e.inputs)||typeof e.inputs!="object")throw Error("Expected SkillStudio project v1");for(let[t,i]of Object.entries(e.inputs))try{Qi(t,i)}catch(n){throw Error(t+" \xB7 "+n.message)}return e}function vp(e){po(e);let t=Object.entries(e.inputs).map(([i,n])=>{let r=Qi(i,n);return{tool:i,status:r.status,count:r.flags??r.issues?.length??r.warnings?.length??(r.loop?1:0),metrics:r.metrics||null}});return{name:e.name,rows:t,review:t.filter(i=>["review","failed","loop","inconclusive","needs_image"].includes(i.status)).length,unassigned:mo.filter(i=>!yp(e.inputs,i))}}function _p(e,t,i){let n=ct.SkillForgeAI.compile(e),r=t||e.skills[0].id;if(!e.skills.some(c=>c.id===r))throw Error("Unknown skill ID");let a={SkillForgeAI:e,SkillFlare:n["flare/"+r+".json"],SkillJudge:n["judge/"+r+".json"],SkillBalanceLab:n["balance/lab.json"],SkillCombo:n["combo/links.json"],SkillEvolution:n["evolution/tree.json"]},o=[];for(let[c,l]of Object.entries(ct))if(l.fromForge)try{if(c==="SkillRegression"){if(!i)continue;a[c]=l.fromForge(i,e)}else c==="SkillFlare3D"?a[c]=l.fromForge(e,r):a[c]=l.fromForge(e)}catch(s){o.push({tool:c,error:s.message})}return{inputs:a,skipped:o,assumptions:n["review.json"].assumptions}}function xp(e,t){let i=Qi(e,t);return e==="SkillReadability"||!ct[e]?.compile?{"review.json":i}:ct[e].compile(t)}fo.exports={registry:uo,validate:po,batch:vp,check:Qi,derive:_p,compile:xp}});return Mp();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
