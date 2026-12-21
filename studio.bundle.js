"use strict";var Studio=(()=>{var le=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var wn=le((Bp,il)=>{il.exports=[{p:"SkillFlare",title:"SkillFlare",ko:"2D \uC774\uD399\uD2B8 \uC81C\uC791",group:0},{p:"SkillJudge",title:"SkillJudge",ko:"\uD53C\uACA9 \uD310\uC815 \uAC80\uC99D",group:1},{p:"SkillBalanceLab",title:"SkillBalance Lab",ko:"\uC804\uD22C \uBC38\uB7F0\uC2A4",group:2},{p:"SkillForgeAI",title:"SkillForge AI",ko:"\uC2A4\uD0AC \uC124\uACC4",group:0},{p:"SkillCombo",title:"SkillCombo",ko:"\uBB34\uD55C \uC5F0\uACC4",group:1},{p:"SkillEvolution",title:"SkillEvolution",ko:"\uC2A4\uD0AC \uC9C4\uD654",group:0},{p:"SkillReadability",title:"SkillReadability",ko:"\uD654\uBA74 \uAC00\uB9BC",group:3},{p:"SkillTrace",title:"SkillTrace",ko:"\uC804\uD22C \uB85C\uADF8 \uCD94\uC801",group:1},{p:"SkillStatusLab",title:"SkillStatus Lab",ko:"\uC0C1\uD0DC\uC774\uC0C1 \uC2E4\uD5D8\uC2E4",group:1},{p:"SkillTest",title:"SkillTest",ko:"\uC2A4\uD0AC \uD14C\uC2A4\uD2B8 \uC0DD\uC131\uAE30",group:1},{p:"SkillTooltipAI",title:"SkillTooltip AI",ko:"\uC2A4\uD0AC \uC124\uBA85 \uAC80\uC218",group:0},{p:"SkillTimeline",title:"SkillTimeline",ko:"\uC2A4\uD0AC \uD0C0\uC784\uB77C\uC778",group:0},{p:"SkillSynergy",title:"SkillSynergy",ko:"\uC2DC\uB108\uC9C0 \uD0D0\uC0C9",group:2},{p:"SkillBossLab",title:"SkillBoss Lab",ko:"\uBCF4\uC2A4 \uD68C\uD53C \uACBD\uB85C",group:1},{p:"SkillPerformance",title:"SkillPerformance",ko:"\uC774\uD399\uD2B8 \uC131\uB2A5 \uBD84\uC11D",group:3},{p:"SkillFormula",title:"SkillFormula",ko:"\uD53C\uD574 \uACF5\uC2DD \uAC80\uC99D",group:2},{p:"SkillMigration",title:"SkillMigration",ko:"\uC5D4\uC9C4 \uB370\uC774\uD130 \uBCC0\uD658",group:3},{p:"SkillAudio",title:"SkillAudio",ko:"\uD6A8\uACFC\uC74C \uBBF9\uC2A4 \uAC80\uC0AC",group:3},{p:"SkillRegression",title:"SkillRegression",ko:"\uBCC0\uACBD \uC804\uD6C4 \uD68C\uADC0 \uAC80\uC0AC",group:3},{p:"SkillFlare3D",title:"SkillFlare 3D",ko:"3D \uC774\uD399\uD2B8 \uC81C\uC791",group:0}]});var An=le(()=>{(function(e){let t=[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate","#54daff"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash","#ac82ff"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst","#ff752e"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike","#859eff"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom","#43efaf"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex","#d65eff"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis","#ffc856"],["comet","\uD61C\uC131 \uB099\uD558","Meteor","#ff507e"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut","#36efe8"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare","#ffe4a0"]],i=[["\uC77C\uBC18","Common","#a9b6cf"],["\uACE0\uAE09","Fine","#52eabc"],["\uD76C\uADC0","Rare","#60bdff"],["\uC601\uC6C5","Epic","#c094ff"],["\uC804\uC124","Legendary","#ffb853"],["\uC2E0\uD654","Mythic","#ff799d"]],a=[["fire","\uD654\uC5FC","Fire","#ff7735"],["ice","\uC5BC\uC74C","Ice","#51ddff"],["bolt","\uBC88\uAC1C","Bolt","#ffe66d"],["void","\uC554\uD751","Void","#be65ff"],["leaf","\uC790\uC5F0","Nature","#5affb3"]],r=[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam",0,1],["plasma","\uB1CC\uC5FC","Plasma",0,2],["eclipse","\uD751\uC5FC","Eclipse",0,3],["bloom","\uD64D\uB828","Ember bloom",0,4],["storm","\uBE59\uB8B0","Frost storm",1,2],["obsidian","\uD751\uBE59","Black ice",1,3],["lotus","\uC124\uB828","Snow lotus",1,4],["rift","\uACF5\uD5C8\uB8B0","Rift",2,3],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn",2,4],["venom","\uB3C5\uBB34","Venom",3,4]],n=[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]];function l(g,b,M,A,S){let D=g[b]??M;if(!Number.isInteger(D)||D<A||D>S)throw Error(b+" "+A+"\u2013"+S);return D}function o(g){let b=t.find(A=>A[0]===g.id);if(!b)throw Error("Unknown preset");let M={id:b[0],fusion:g.fusion??"none",motion:g.motion??"still",color:g.color??n.find(A=>A[0]===g.motion)?.[3]??b[3],visible:g.visible??!0,blend:g.blend??"lighter",size:g.size??90};if(!n.some(A=>A[0]===M.motion)||M.fusion!=="none"&&!r.some(A=>A[0]===M.fusion))throw Error("Unknown motion or fusion");if(typeof M.color!="string"||!/^#[0-9a-f]{6}$/i.test(M.color))throw Error("Use #rrggbb");if(typeof M.visible!="boolean"||!["lighter","source-over","screen"].includes(M.blend))throw Error("Invalid layer");if(!Number.isFinite(M.size)||M.size<20||M.size>120)throw Error("Size 20\u2013120");for(let A of[["power",78,0,100],["particles",56,0,120],["start",0,0,99],["end",100,1,100],["angle",0,-180,180],["tier",0,0,5],["opacity",100,0,100],["x",0,-128,128],["y",0,-128,128]])M[A[0]]=l(g,...A);for(let A of[["heading",0,-180,180],["reach",90,10,104],["shots",8,2,16],["spread",80,10,180],["trail",64,0,100]])M[A[0]]=l(g,...A);if(g.phase!==void 0){if(!["cast","attack","echo","finish","aura","state"].includes(g.phase))throw Error("Invalid phase");M.phase=g.phase}if(g.keys!==void 0){if(!Array.isArray(g.keys)||g.keys.length>48)throw Error("Up to 48 keys");if(M.keys=g.keys.map(A=>{let S=A.ease??"linear";if(!["linear","smooth","hold"].includes(S))throw Error("Invalid easing");return{at:l(A,"at",-1,0,1e3),x:l(A,"x",0,-128,128),y:l(A,"y",0,-128,128),scale:l(A,"scale",100,1,300),turn:l(A,"turn",0,-1080,1080),alpha:l(A,"alpha",100,0,100),ease:S}}).sort((A,S)=>A.at-S.at),M.keys.some((A,S)=>S&&A.at===M.keys[S-1].at))throw Error("Duplicate key time")}if(M.start>=M.end)throw Error("Start must precede end");return M}function u(g={}){if(!g||typeof g!="object"||Array.isArray(g))throw Error("Expected recipe");let b=l(g,"frames",24,8,48),M=l(g,"fps",20,6,48),A;if(g.layers!==void 0){if(!Array.isArray(g.layers)||!g.layers.length||g.layers.length>8)throw Error("1\u20138 layers");A=g.layers.map(o)}else{let D=o({id:"nova",...g});A=[D],g.overlay&&A.push(o({...D,id:g.overlay,color:g.tint,start:g.delay??30,size:Math.max(20,D.size*.83),particles:Math.floor(D.particles*.5)}))}let S={frames:b,fps:M,layers:A};if(g.kind!==void 0){if(!["normal","ultimate"].includes(g.kind))throw Error("Invalid kind");S.kind=g.kind}return S}let s=Math.PI*2;function c(g,b){let M=Math.min(b-1,Math.ceil(g.start*b/100));return[M,Math.max(M,Math.ceil(g.end*b/100)-1)]}let h=new WeakMap;function d(g,b){let M={at:b,x:0,y:0,turn:0,scale:100,alpha:100,ease:"linear"};if(!g?.length)return M;let A=g.findIndex(N=>N.at>=b);if(A<=0||g[A].at===b)return{...g[Math.max(0,A<0?g.length-1:A)],at:b};let S=g[A-1],D=g[A],B=(b-S.at)/(D.at-S.at),F=S.ease==="hold"?0:S.ease==="smooth"?B*B*(3-2*B):B;for(let N of["x","y","scale","turn","alpha"])M[N]=S[N]+F*(D[N]-S[N]);return M.ease=S.ease,M}function m(g,b,M,A){g.translate((b.x+M.x)*A/256,(b.y+M.y)*A/256),(M.turn||M.scale!==100)&&(g.translate(A/2,A/2),g.rotate(M.turn*s/360),g.scale(M.scale/100,M.scale/100),g.translate(-A/2,-A/2))}function f(g,b,M,A){for(let S of b.layers){let[D,B]=c(S,b.frames),F=Math.floor(M*b.frames+1e-8);if(!S.visible||!S.opacity||F<D||F>B)continue;let N=v(S.motion)?B===D?.5:(F-D)/(B-D):(M-S.start/100)/(S.end/100-S.start/100),U=d(S.keys,Math.round(1e3*(F-D)/Math.max(1,B-D))),j=S.opacity*U.alpha/100;if(!j)continue;if(j===100&&S.blend==="lighter"){g.save(),m(g,S,U,A),x(g,S,Math.max(0,N),A),g.restore();continue}let V=h.get(g);(!V||V.width!==A)&&(V=typeof document>"u"?new g.canvas.constructor(A,A):document.createElement("canvas"),V.width=V.height=A,h.set(g,V));let W=V.getContext("2d",{willReadFrequently:!!g.getContextAttributes?.().willReadFrequently});W.clearRect(0,0,A,A),W.save(),m(W,S,U,A),x(W,S,Math.max(0,N),A),W.restore(),g.save(),g.globalCompositeOperation=S.blend,g.globalAlpha=j/100,g.drawImage(V,0,0),g.restore()}}let p=new Set(n.slice(10).map(g=>g[0])),v=g=>p.has(g)||!!e.Flare?.extras?.has(g),y=new WeakMap;function _(g,b,M,A){let S=b.color,D=b.size/90,B=b.reach,F=b.motion,N=L=>Math.max(0,Math.min(1,L));function U(L,k,P,O=1,J=!1){g.globalAlpha=N(O),g.strokeStyle=g.fillStyle=P,g.lineWidth=k,g.beginPath();for(let[X,$]of L)g.lineTo(X,$);J?g.fill():g.stroke()}function j(L,k,P,O=1,J=S){let X=g.createRadialGradient(L,k,0,L,k,P);X.addColorStop(0,"#ffffff"),X.addColorStop(.18,J),X.addColorStop(1,J+"00"),g.globalAlpha=N(O*b.power/85),g.fillStyle=X,g.fillRect(L-P,k-P,2*P,2*P)}function V(L,k,P,O=1){g.globalAlpha=N(O),g.drawImage(A,L-P,k-P,P*2,P*2)}function W(L,k,P,O,J,X,$=S){g.beginPath(),g.ellipse(L,k,P,P*O,0,0,s),g.globalAlpha=N(X),g.lineWidth=J,g.strokeStyle=$,g.stroke()}function z(L,k,P,O){let J=1-P*.57;W(L,k,O*Math.sqrt(P),.25,2,J),W(L,k,O*Math.sqrt(P)*.8,.24,1,J,"white"),j(L,k,O*.85,1.7*J),V(L,k-5,O*(.3+.42*Math.sin(P*Math.PI)),J);for(let X=0;X<b.particles;X++){let $=Math.sin(X*42)*(.45+.55*Math.cos(X*74)),G=.45+.8*Math.abs(Math.sin(X*53)),E=L+O*$*P,I=k-O*(G*P*2.1-1.58*P*P);U([[E,I],[E-7*$,I+6*(G-1.5*P)]],1+X%3*.45,X%4?S:"white",J)}}if(e.Flare.extras?.has(F)){e.Flare.extraFX({c:g,p:b,t:M,M:F,S:D,R:B,col:S,orb:V,halo:j,ring:W,line:U,tau:s});return}if(F==="meteor"||F==="rain"){let L=F==="rain"?b.shots:1;for(let k=0;k<L;k++){let P=L===1?M:(M-.52*k/(L-1))/.48;if(P<0||P>1)continue;let O=L===1?0:((k*.618+.5)%1-.5)*159,J=L===1?B*.72:25+45*Math.sin(k*24),X=(L===1?29:13)*D;if(P>=.64){z(O,J,(P-.64)/.36,X*2.85);continue}let $=P/.64,G=.35*$+.65*$*$,E=O+(1-G)*B*(L===1?.52:.32),I=-B+(J+B)*G;g.save(),g.translate(E,I),g.rotate(L===1?.294:.23);let H=b.trail*1.9;if(H){let R=g.createLinearGradient(0,0,0,-H);R.addColorStop(0,"#fff7ce"),R.addColorStop(.22,S),R.addColorStop(1,S+"00");for(let Y=0;Y<15;Y++){let K=H*(.55+.43*Math.sin(Y*12+M*32)),ne=(Y-7)*X*.08;U([[ne-X*.16,1],[ne*1.7,-K*.45],[ne*1.5+Math.sin(Y*9+M*46)*X*.32,-K],[ne+X*.19,0]],1,R,.6,!0)}for(let Y=0;Y<b.particles/2;Y++){let K=(M*2.7+Y*.618)%1,ne=X*Math.sin(Y*42)*(1+K);U([[ne,-K*H],[ne,-K*H-7]],1.1,Y%3?S:"white",1-K)}}j(0,0,X*1.48,.76),V(0,0,X*1.2),g.restore()}}else if(F==="beam"){let L=N((M-.14)*4),k=-B+2*B*L,P=(.18+.82*Math.sin(M*Math.PI))*D;V(-B,0,22*D),j(-B,0,42);for(let[O,J]of[[48,.1],[25,.25],[13,.57],[5,1]])U([[-B,0],[k,0]],O*P,O===5?"white":S,J);for(let O=0;O<3;O++)U(Array.from({length:51},(J,X)=>[-B+(k+B)*X/50,P*13*Math.sin(X*.33+O*2.09-M*23)]),1.4,S,.9);for(let O=0;O<b.particles;O++){let J=(O*.618+M*3)%1,X=-B+(k+B)*J,$=Math.sin(O*73)*22*P;U([[X,$],[Math.min(k,X+12),$]],1,S,.8)}j(k,0,42*D),V(k,0,20*D)}else if(F==="chain"){let L=P=>[-B+2*B*P/b.shots,Math.sin(P*2.17)*45],k=M*b.shots*1.32;V(...L(0),19*D);for(let P=0;P<Math.min(b.shots,k);P++){let[O,J]=L(P),[X,$]=L(P+1),G=N(k-P),E=N(1.3-(k-P)/5),I=Array.from({length:17},(H,R)=>{let Y=R/16*G,K=Math.sin(R*113+P*30+Math.floor(M*32)*16)*10*Math.sin(Math.PI*Y);return[O+(X-O)*Y+K,J+($-J)*Y+K*.67]});U(I,7*D,S,E*.36),U(I,2*D,"white",E),j(...I[16],22*D,E),V(...I[16],(9+10*E)*D,Math.max(.42,E))}}else if(F==="implosion"){for(let L=0;L<b.shots;L++){g.save(),g.rotate(s*(L/b.shots+M*1.3));let k=B*(1-M),P=Array.from({length:21},(O,J)=>[(k+J)*Math.cos(-J*.07),(k+J)*Math.sin(-J*.07)]);U(P,2,S,.65),V(k,0,13*D,.9),g.restore()}V(0,0,(12+37*M*M)*D),j(0,0,45*M+3,.82)}else if(F==="wave"){let L=B*(1-(1-M)**2);V(0,0,(17+18*(1-M))*D,1-.65*M);for(let k=0;k<5;k++)W(0,0,Math.max(.1,L-k*3),1,k===1?3:1,1-k*.16,k===1?"white":S);for(let k=0;k<b.particles;k++){let P=k*2.399,O=L*(1+.1*Math.sin(k*67+M*8)),J=4+12*Math.sin(k*21)**2;U([[O*Math.cos(P),O*Math.sin(P)],[(O-J)*Math.cos(P),(O-J)*Math.sin(P)]],1.5,S,.92)}for(let k=0;k<b.shots;k++){let P=s*k/b.shots+M*.51;j(L*Math.cos(P),L*Math.sin(P),12*D)}}else for(let L=0;L<b.shots;L++){let k=(M-.65*L/(b.shots-1))/.35;if(k<0||k>1)continue;let P=-B+2*B*L/(b.shots-1),O=42+Math.sin(L*54)*6,J=Math.min(22,1.4*B/b.shots),X=(.13+.87*Math.sin(Math.PI*k)**.65)*(86+27*Math.cos(L*40))*D;U([[P-J,O],[P-7,O-X*.5],[P+X*.21,O-X],[P+J,O]],1,S,.73,!0),U([[P,O],[P+X*.21,O-X],[P+J*.65,O-X*.4]],1,"#ffffff",.71,!0),V(P,O,18*D),j(P,O,22)}}function C(g,b,M,A){let S=b.motion==="forward",D=b.motion==="fan",B=S?1:b.shots,F=b.heading*s/360,N=Math.min(1,Math.max(0,(M-.08)/.83)),U=N*(1.2-.2*N),j=S?-b.reach:D?-b.reach*.65:0,V=U*b.reach*(S?2:D?1.65:1),W=(S?28:D?16:17)*b.size/90*(.65+.35*Math.min(1,M/.1)),z=Math.max(48,Math.ceil(A*W/128)),L=y.get(g);(!L||L.width!==z)&&(L=typeof document>"u"?new g.canvas.constructor(z,z):document.createElement("canvas"),L.width=L.height=z,y.set(g,L));let k=L.getContext("2d",{willReadFrequently:!!g.getContextAttributes?.().willReadFrequently});k.clearRect(0,0,z,z),x(k,{...b,motion:"still",size:94},M,z),g.save(),g.translate(A/2,A/2),g.scale(A/256,A/256),g.rotate(F),g.translate(j,0),g.globalCompositeOperation="lighter";function P(O,J,X){g.globalAlpha=X,g.strokeStyle=b.color,g.lineWidth=1.3,g.beginPath(),g.arc(O,0,J,0,s),g.stroke()}if(!S&&!D&&b.motion!=="radial"){_(g,b,M,L),g.restore();return}M<.48&&P(0,4+52*M,1-M/.48);for(let O=0;O<B;O++){let J=S?0:D?(O/(B-1)-.5)*b.spread*s/360:O*s/B;g.save(),g.rotate(J),g.translate(V,0);let X=Math.min(V,b.trail*(S?1.25:.78))*(1-.65*Math.max(0,(M-.91)/.09));if(X>0){let $=g.createLinearGradient(-X,0,0,0);$.addColorStop(0,b.color+"00"),$.addColorStop(.7,b.color+"ac"),$.addColorStop(1,"white"),g.fillStyle=$;for(let G of[.48,.18,.05]){g.globalAlpha=G>.3?.42:.86;let E=W*G;g.beginPath(),g.moveTo(-X,0),g.quadraticCurveTo(-X*.25,-E*.4,0,-E),g.lineTo(0,E),g.quadraticCurveTo(-X*.25,E*.4,-X,0),g.fill()}for(let G=0;G<Math.ceil(b.particles/6);G++){let E=(G*.618+M*1.7)%1,I=Math.sin(G*52+O*17)*W*(.2+E*.6);g.globalAlpha=1-E,g.fillStyle=G%3?b.color:"#ffffff",g.fillRect(-X*E,I,W*.15,.9)}}M>.86&&P(0,W*(.2+(M-.86)*6),.92),g.globalAlpha=S?1:Math.min(1,1/B+U*2.4),g.drawImage(L,-W,-W,2*W,2*W),g.restore()}g.restore()}function x(g,b,M,A){if(v(b.motion))return C(g,b,M,A);let S=M*s,D=.5-.5*Math.cos(S),B=b.power/100,F=b.color,N=F.match(/\w\w/g).map(E=>parseInt(E,16)),U="rgb("+N.map(E=>Math.round(177+E*.3)).join(",")+")",j=777;function V(){return j=j*16807%2147483647,j/2147483647}switch(g.save(),g.translate(A/2,A/2),g.scale(A*b.size/51200,A*b.size/51200),b.motion){case"sweep":g.translate(270*M-135,30*Math.sin(S));break;case"fall":g.translate(0,280*M*M-140);break;case"rise":g.translate(25*Math.sin(S*2),130-260*M);break;case"orbit":g.translate(80*Math.cos(S),80*Math.sin(S));break;case"dash":g.translate(140*Math.tanh(7*(M-.5)),60-120*M),g.rotate(-.35);break;case"spiral":g.translate(110*(1-M)*Math.cos(2*S),110*(1-M)*Math.sin(2*S)),g.rotate(S);break;case"pulse":g.scale(.56+.54*D,.56+.54*D);break;case"spin":g.rotate(-S);break;case"arc":g.translate(260*M-130,75-180*Math.sin(M*Math.PI));break}g.rotate(b.angle*s/360),g.globalCompositeOperation="lighter";function W(E,I,H,R=.5,Y=F){let K=g.createRadialGradient(E,I,0,E,I,H);K.addColorStop(0,Y),K.addColorStop(.35,Y+"66"),K.addColorStop(1,Y+"00"),g.globalAlpha=Math.min(1,R*B),g.fillStyle=K,g.fillRect(E-H,I-H,2*H,2*H)}function z(E,I=2,H=1,R=F,Y=!1){g.beginPath();for(let[K,ne]of E)g.lineTo(K,ne);g.globalAlpha=Math.min(1,Math.max(0,H)),g.lineWidth=I,g.strokeStyle=g.fillStyle=R,Y?g.fill():g.stroke()}function L(E,I){return[E*Math.cos(I),E*Math.sin(I)]}function k(E,I,H,R,Y,K=F,ne=88){z(Array.from({length:ne+1},(re,Ne)=>L(E,I+H*Ne/ne)),R,Y,K)}function P(E,I,H,R=1,Y=.26){z([[E,I-H],[E+H*Y,I],[E,I+H],[E-H*Y,I]],1,R,U,!0)}function O(E,I,H,R=1){W(E,I,Math.min(H*2,215),R),P(E,I,H,R,.13),z([[E-H*.84,I],[E,I-1.8],[E+H*.84,I],[E,I+1.8]],1,R,U,!0)}function J(E,I,H){k(E,I,s,1.6,.9),k(E-5,I,s,1,.52);for(let R=0;R<H;R++){g.save(),g.rotate(I+R*s/H),z([[-5,-E+11],[0,-E+19],[5,-E+11],[0,-E+8],[-5,-E+11]],1.6,.85),z([[0,-E+12],[0,-E+24]],1,.8,U);for(let Y=1;Y<5;Y++){let K=Y*s/H/5-s/4;z([L(E-10,K),L(E-(Y%2?14:18),K)],1.4,.65)}g.restore()}}let X=r.findIndex(E=>E[0]===b.fusion);if(X>=0){let E=r[X];for(let I=0;I<2;I++){let H=E[I+3],R=a[H][3],Y=5+H;for(let K=0;K<Y;K++){g.save();let ne=s*K/Y+(I?1:-1)*S+X*.29;g.rotate(ne);let re=144+32*Math.cos(S*2+s*K/Y)+I*28;switch(W(re,0,42,.64,R),H){case 0:z([[re-12,10],[re-28,-34],[re-19,-27],[re-30,-76],[re+8,-32],[re+11,4],[re,18]],1,.82,R,!0),z([[re-2,9],[re-10,-35],[re+6,-9]],1,.93,"#ffe797",!0);break;case 1:z([[re-22,0],[re,-12],[re+45,0],[re,12],[re-22,0]],2,.93,R),z([[re-21,0],[re+43,0],[re,-11]],1,.62,R,!0);break;case 2:{let Ne=Array.from({length:15},(ri,xt)=>L(re+11*Math.sin(xt*19+5*S+K),xt*.048));z(Ne,5,.42,R),z(Ne,1.5,1,R);break}case 3:for(let Ne=0;Ne<4;Ne++)k(re+Ne*3,-.56,.48,3,.7-Ne*.13,R);O(re,0,13);break;case 4:z([[re-28,0],[re-6,-19],[re+25,-16],[re+49,0],[re+15,11],[re-6,14]],1,.69,R,!0),z([[re-28,0],[re+41,-1]],1.7,.9,U);break}g.restore()}}}if(b.tier){let E="#ffb641";for(let I=0;I<6;I++){let H=S+I*s/6,R=165+13*Math.sin(2*S+I*s/3);W(...L(R,H),40,.58),O(...L(R,H),9+6*D),k(R,H-.48,.44,2,.68)}if(b.tier>=2)for(let I=0;I<18;I++){g.save(),g.rotate(I*s/18-S/3);let H=190+7*Math.cos(S+2*I);z([[H-13,0],[H,5],[H+16,0],[H,-5],[H-13,0]],1.8,.95),z([[H-6,0],[H+11,0]],2,.87,U),g.restore()}if(b.tier>=3)for(let I=0;I<3;I++){let H=I*s/3-S;for(let R=0;R<25;R++){let Y=R/25,K=215-66*Y*Y,ne=H-Y*1.66;k(K,ne,.077,5*(1-Y),1-Y*.93,R<5?U:F,4),R%3===0&&W(...L(K,ne),22,.46*(1-Y))}O(...L(215,H),24)}if(b.tier>=4)for(let I=0;I<8;I++){g.save(),g.rotate(I*s/8+S/8);let H=224+10*D;z([[181,0],[211,10],[H+14,0],[211,-10],[181,0]],2,.96,E),z([[195,0],[211,6],[H+8,0],[211,-6]],1,.87,E,!0),W(211,0,32,.68,E),P(211,0,9),k(210,.08,.61,1.6,.85,E),g.restore()}if(b.tier===5){for(let I=0;I<12;I++){let H=I*s/12+S/6,R=[];for(let Y=0;Y<17;Y++){let K=138+Y*6+Math.sin(19*I+9*Y+S*4)*8;R.push(L(K,H+Y*.019+.03*Math.sin(I*4+Y*7+S*6)))}z(R,5,.32,"#ff4499"),z(R,1.5,.99,U),W(...R[16],32,.95,"#ff348d"),O(...R[16],8+10*D)}k(126+M*124,0,s,3,Math.sin(M*Math.PI)*.72,"#ff8fc5")}}function $(E){g.save(),g.rotate(E);let I=[[],[],[]],H=[];for(let R=0;R<=88;R++){let Y=R/88,K=Y*3.95-3.1+.7*D,ne=Math.sin(Y*Math.PI)**1.5,re=(ri,xt)=>[197*Math.cos(xt)*ri,121*Math.sin(xt)*ri+52],Ne=re(1,K);R%3==0&&W(...Ne,58,.24*ne),H.push(Ne),[.44,.21,.067].forEach((ri,xt)=>I[xt].push(re(1-ri*ne,K)))}I.forEach((R,Y)=>z([...H,...R.reverse()],1,[.23,.8,1][Y],Y===2?U:F,!0)),g.restore()}let G=b.id;if(W(0,0,230,.24+.24*D),G==="nova"||G==="shield"){let E=148+10*D;J(E+16,S/6,12),k(E-14,0,s,2,.95),k(E-20,0,s,1,.55);for(let I=0;I<2;I++)k(E-17,S/3+I*Math.PI,s,2,.68,F,3);for(let I=0;I<6;I++){if(g.save(),g.rotate(I*s/6+S/3),W(E,0,52,.74),O(E+16,0,11+D*9),k(E+23,.05,.95,3,.65),z([[E-18,0],[E+12,-9],[E+43,0],[E+12,9],[E-18,0]],2,.95),G==="nova"){let H=114+6*D;z([[18,0],[72,-12],[H,0],[72,12]],1,.55,F,!0),z([[8,0],[H,0]],3,1,U);for(let R of[1,-1])z([[37,0],[69,31*R],[62,12*R],[94,20*R],[80,7*R]],2,.95)}g.restore()}if(G==="shield"){let I=[[0,-92],[75,-55],[61,23],[42,58],[0,98],[-42,58],[-61,23],[-75,-55],[0,-92]];z(I,1,.22,F,!0),z(I,6,1),z(I,2,1,U),P(0,0,69,.85,.45)}W(0,0,105,1),O(0,0,42+D*18)}else if(G==="slash"||G==="blade")$(-.65),G==="blade"&&$(.65),O(97,-90,34*D);else if(G==="bolt"){for(let E=-2;E<=2;E++){let I=[[0,-203]];for(let H=1;H<15;H++)I.push([E*H*4+Math.sin(H*27+Math.floor(M*12)+E)*32,-203+H*24]);for(let H of I)W(...H,E?30:72,.45);z(I,E?2:12,.85),z(I,E?1:4,.9,U)}O(0,134,64),W(0,134,97)}else if(G==="heal"){for(let E=0;E<8;E++)g.save(),g.rotate(E*s/8+S/8),k(144,0,.55,4,.8),P(0,110,39,.55,.45),g.restore();for(let E=0;E<2;E++)g.rotate(s/4),z([[-69,0],[69,0]],39,.87),z([[-69,0],[69,0]],25,.87,U);W(0,0,160,.9)}else if(G==="void"){for(let E=0;E<8;E++){let I=[];for(let H=0;H<82;H++){let R=H/82,Y=L(51+R*R*146,S+E*s/8+R*3);I.push(Y),H%5===0&&W(...Y,43,.33)}z(I,2,.83),z(I.slice(0,35),5,.9)}k(50,0,s,4,1,U)}else if(G==="comet"){g.save(),g.rotate(.76),g.translate(0,105*D-42);for(let E=0;E<28;E++){let I=V()*97-48;z([[I-9,0],[I,-90-V()*110],[I+9,0]],1,.4,F,!0)}for(let E=0;E<6;E++)W(0,-E*12,88,.68);k(55,0,s,6,1),O(0,0,60),g.restore()}else{for(let E=0;E<32;E++){g.save(),g.rotate(E*s/32+S/8);let I=(E%4?50+V()*70:184)*(.7+.3*D);z([[0,-I],[-14,-25],[14,-25]],1,.7,F,!0),P(0,-I*.49,I*.49,.7,.05),W(0,-I*.6,49,.43),g.restore()}if(k(63+116*M,0,s,5,1-M),O(0,0,G==="star"?209:83),G==="fire")for(let E=0;E<44;E++){let I=L(V()*149,V()*s);W(I[0],I[1]-40*D,20+V()*36,.72,"#ff490a")}}for(let E=0;E<b.particles;E++){let I=(V()+M)%1,H=V()*s,R=2+V()*7,Y=Math.sin(I*Math.PI),[K,ne]=L(64+I*167,H+.22*I);G==="heal"&&(ne=191-382*I),W(K,ne,R*3,.76*Y),E%6===0?O(K,ne,R*1.7,Y):P(K,ne,R,Y,.43)}g.restore()}function w(g,b,M){let A=u(g);if(!Number.isInteger(b)||!A.layers[b])throw Error("Layer index out of range");return A.layers[b]=o({...A.layers[b],...M}),A}e.Flare={all:t,recipe:u,draw:f,tiers:i,track:o,range:c,enhance:w,elements:a,fusions:r,motions:n,isShot:v,sample:d}})(globalThis)});var so=le((qp,no)=>{var ha=Object.defineProperty,rl=Object.getOwnPropertyDescriptor,al=Object.getOwnPropertyNames,nl=Object.prototype.hasOwnProperty,sl=(e,t)=>{for(var i in t)ha(e,i,{get:t[i],enumerable:!0})},ol=(e,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of al(t))!nl.call(e,r)&&r!==i&&ha(e,r,{get:()=>t[r],enumerable:!(a=rl(t,r))||a.enumerable});return e},ll=e=>ol(ha({},"__esModule",{value:!0}),e),gs={};sl(gs,{additions:()=>Ks,bake:()=>mm,byCode:()=>Cm,cast:()=>bm,checkCast:()=>nr,clamp:()=>gt,compose:()=>ao,elements:()=>Qi,entries:()=>mi,events:()=>Ld,family:()=>Ci,forms:()=>Ki,fromForge:()=>Od,genres:()=>fm,glb:()=>dm,layer:()=>Te,library:()=>pi,limits:()=>ua,motions:()=>Xt,moves:()=>_a,names:()=>Rd,position:()=>Re,preset:()=>_i,presets:()=>ba,ranges:()=>ca,routes:()=>eo,sample:()=>Hd,schools:()=>Js,search:()=>pm,shapes:()=>to,signatures:()=>rr,themes:()=>ar,timing:()=>xa,validate:()=>$t});no.exports=ll(gs);var ul=1,cl=3,vs=0,hl=1,ea=2,dl=1,ml=2,fl=100,pl=204,gl=205,En=0,Dn=1,Tn=2,ta=3,Bn=4,In=5,kn=6,Nn=7,ys=0,vl=1,yl=2,Cs=1,_s=2,xs=3,bs=4,Ms=5,Ss=6,ws=7,As=300,Cl=302,ia=1e3,ui=1001,ra=1002,_l=1003,xl=1004,bl=1005,Es=1006,Ml=1007,Ds=1008,Sl=1009,wl=1015,Ts=1023,fi=2300,Zi=2301,Er=2302,Pn=2303,Ln=2400,Rn=2401,On=2402,Al=2500,El=0,da="",Oe="srgb",Un="srgb-linear",zn="linear",Dr="srgb",Tr=7680,Dl=519,Tl=35044,bi=2e3,Fn=2001;function Bl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Il(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Hn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var Vn={},Ji=null;function Bs(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function me(...e){e=Bs(e);let t="THREE."+e.shift();if(Ji)Ji("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function ue(...e){e=Bs(e);let t="THREE."+e.shift();if(Ji)Ji("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Br(...e){let t=e.join(" ");t in Vn||(Vn[t]=!0,me(...e))}var Np={[En]:En,[Tn]:kn,[Bn]:Bn,[ta]:In,[Dn]:Dn,[kn]:Tn,[Nn]:Nn,[In]:ta},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,n=a.length;r<n;r++)a[r].call(this,e);e.target=null}}},ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jn=1234567,ma=Math.PI/180,Is=180/Math.PI;function Et(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ve[e&255]+ve[e>>8&255]+ve[e>>16&255]+ve[e>>24&255]+"-"+ve[t&255]+ve[t>>8&255]+"-"+ve[t>>16&15|64]+ve[t>>24&255]+"-"+ve[i&63|128]+ve[i>>8&255]+"-"+ve[i>>16&255]+ve[i>>24&255]+ve[a&255]+ve[a>>8&255]+ve[a>>16&255]+ve[a>>24&255]).toLowerCase()}function ie(e,t,i){return Math.max(t,Math.min(i,e))}function fa(e,t){return(e%t+t)%t}function kl(e,t,i,a,r){return a+(e-t)*(r-a)/(i-t)}function Nl(e,t,i){return e!==t?(i-e)/(t-e):0}function hi(e,t,i){return(1-i)*e+i*t}function Pl(e,t,i,a){return hi(e,t,1-Math.exp(-i*a))}function Ll(e,t=1){return t-Math.abs(fa(e,t*2)-t)}function Rl(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Ol(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Ul(e,t){return e+Math.floor(Math.random()*(t-e+1))}function zl(e,t){return e+Math.random()*(t-e)}function Fl(e){return e*(.5-Math.random())}function Hl(e){e!==void 0&&(jn=e);let t=jn+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vl(e){return e*ma}function jl(e){return e*Is}function Gl(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Wl(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ql(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Xl(e,t,i,a,r){let n=Math.cos,l=Math.sin,o=n(i/2),u=l(i/2),s=n((t+a)/2),c=l((t+a)/2),h=n((t-a)/2),d=l((t-a)/2),m=n((a-t)/2),f=l((a-t)/2);switch(r){case"XYX":e.set(o*c,u*h,u*d,o*s);break;case"YZY":e.set(u*d,o*c,u*h,o*s);break;case"ZXZ":e.set(u*h,u*d,o*c,o*s);break;case"XZX":e.set(o*c,u*f,u*m,o*s);break;case"YXY":e.set(u*m,o*c,u*f,o*s);break;case"ZYZ":e.set(u*f,u*m,o*c,o*s);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pa(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ks(e,t){if(t.constructor===Float32Array)return e;let i=pa(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Ns(e,t){if(t.constructor===Float32Array)return e;let i=pa(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var aa={DEG2RAD:ma,RAD2DEG:Is,generateUUID:Et,clamp:ie,euclideanModulo:fa,mapLinear:kl,inverseLerp:Nl,lerp:hi,damp:Pl,pingpong:Ll,smoothstep:Rl,smootherstep:Ol,randInt:Ul,randFloat:zl,randFloatSpread:Fl,seededRandom:Hl,degToRad:Vl,radToDeg:jl,isPowerOfTwo:Gl,ceilPowerOfTwo:Wl,floorPowerOfTwo:ql,setQuaternionFromProperEuler:Xl,normalize:Ns,denormalize:ks},fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,n=this.y-e.y;return this.x=r*i-n*a+e.x,this.y=r*a+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,n,l){let o=i[a+0],u=i[a+1],s=i[a+2],c=i[a+3],h=r[n+0],d=r[n+1],m=r[n+2],f=r[n+3];if(c!==f||o!==h||u!==d||s!==m){let p=o*h+u*d+s*m+c*f;p<0&&(h=-h,d=-d,m=-m,f=-f,p=-p);let v=1-l;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);v=Math.sin(v*y)/_,l=Math.sin(l*y)/_,o=o*v+h*l,u=u*v+d*l,s=s*v+m*l,c=c*v+f*l}else{o=o*v+h*l,u=u*v+d*l,s=s*v+m*l,c=c*v+f*l;let y=1/Math.sqrt(o*o+u*u+s*s+c*c);o*=y,u*=y,s*=y,c*=y}}e[t]=o,e[t+1]=u,e[t+2]=s,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,a,r,n){let l=i[a],o=i[a+1],u=i[a+2],s=i[a+3],c=r[n],h=r[n+1],d=r[n+2],m=r[n+3];return e[t]=l*m+s*c+o*d-u*h,e[t+1]=o*m+s*h+u*c-l*d,e[t+2]=u*m+s*d+l*h-o*c,e[t+3]=s*m-l*c-o*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,n=e._order,l=Math.cos,o=Math.sin,u=l(i/2),s=l(a/2),c=l(r/2),h=o(i/2),d=o(a/2),m=o(r/2);switch(n){case"XYZ":this._x=h*s*c+u*d*m,this._y=u*d*c-h*s*m,this._z=u*s*m+h*d*c,this._w=u*s*c-h*d*m;break;case"YXZ":this._x=h*s*c+u*d*m,this._y=u*d*c-h*s*m,this._z=u*s*m-h*d*c,this._w=u*s*c+h*d*m;break;case"ZXY":this._x=h*s*c-u*d*m,this._y=u*d*c+h*s*m,this._z=u*s*m+h*d*c,this._w=u*s*c-h*d*m;break;case"ZYX":this._x=h*s*c-u*d*m,this._y=u*d*c+h*s*m,this._z=u*s*m-h*d*c,this._w=u*s*c+h*d*m;break;case"YZX":this._x=h*s*c+u*d*m,this._y=u*d*c+h*s*m,this._z=u*s*m-h*d*c,this._w=u*s*c-h*d*m;break;case"XZY":this._x=h*s*c-u*d*m,this._y=u*d*c-h*s*m,this._z=u*s*m+h*d*c,this._w=u*s*c+h*d*m;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],n=t[1],l=t[5],o=t[9],u=t[2],s=t[6],c=t[10],h=i+l+c;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(s-o)*d,this._y=(r-u)*d,this._z=(n-a)*d}else if(i>l&&i>c){let d=2*Math.sqrt(1+i-l-c);this._w=(s-o)/d,this._x=.25*d,this._y=(a+n)/d,this._z=(r+u)/d}else if(l>c){let d=2*Math.sqrt(1+l-i-c);this._w=(r-u)/d,this._x=(a+n)/d,this._y=.25*d,this._z=(o+s)/d}else{let d=2*Math.sqrt(1+c-i-l);this._w=(n-a)/d,this._x=(r+u)/d,this._y=(o+s)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ie(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,n=e._w,l=t._x,o=t._y,u=t._z,s=t._w;return this._x=i*s+n*l+a*u-r*o,this._y=a*s+n*o+r*l-i*u,this._z=r*s+n*u+i*o-a*l,this._w=n*s-i*l-a*o-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,n=e._w,l=this.dot(e);l<0&&(i=-i,a=-a,r=-r,n=-n,l=-l);let o=1-t;if(l<.9995){let u=Math.acos(l),s=Math.sin(u);o=Math.sin(o*u)/s,t=Math.sin(t*u)/s,this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+r*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+r*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,n=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*n,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*n,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,n=e.y,l=e.z,o=e.w,u=2*(n*a-l*i),s=2*(l*t-r*a),c=2*(r*i-n*t);return this.x=t+o*u+n*c-l*s,this.y=i+o*s+l*u-r*c,this.z=a+o*c+r*s-n*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,n=t.x,l=t.y,o=t.z;return this.x=a*o-r*l,this.y=r*n-i*o,this.z=i*l-a*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ir.copy(this).projectOnVector(e),this.sub(Ir)}reflect(e){return this.sub(Ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ir=new T,Gn=new $e,Q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,r,n,l,o,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,n,l,o,u)}set(e,t,i,a,r,n,l,o,u){let s=this.elements;return s[0]=e,s[1]=a,s[2]=l,s[3]=t,s[4]=r,s[5]=o,s[6]=i,s[7]=n,s[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,n=i[0],l=i[3],o=i[6],u=i[1],s=i[4],c=i[7],h=i[2],d=i[5],m=i[8],f=a[0],p=a[3],v=a[6],y=a[1],_=a[4],C=a[7],x=a[2],w=a[5],g=a[8];return r[0]=n*f+l*y+o*x,r[3]=n*p+l*_+o*w,r[6]=n*v+l*C+o*g,r[1]=u*f+s*y+c*x,r[4]=u*p+s*_+c*w,r[7]=u*v+s*C+c*g,r[2]=h*f+d*y+m*x,r[5]=h*p+d*_+m*w,r[8]=h*v+d*C+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],n=e[4],l=e[5],o=e[6],u=e[7],s=e[8];return t*n*s-t*l*u-i*r*s+i*l*o+a*r*u-a*n*o}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],n=e[4],l=e[5],o=e[6],u=e[7],s=e[8],c=s*n-l*u,h=l*o-s*r,d=u*r-n*o,m=t*c+i*h+a*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/m;return e[0]=c*f,e[1]=(a*u-s*i)*f,e[2]=(l*i-a*n)*f,e[3]=h*f,e[4]=(s*t-a*o)*f,e[5]=(a*r-l*t)*f,e[6]=d*f,e[7]=(i*o-u*t)*f,e[8]=(n*t-i*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,n,l){let o=Math.cos(r),u=Math.sin(r);return this.set(i*o,i*u,-i*(o*n+u*l)+n+e,-a*u,a*o,-a*(-u*n+o*l)+l+t,0,0,1),this}scale(e,t){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kr.makeScale(e,t)),this}rotate(e){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kr.makeRotation(-e)),this}translate(e,t){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kr=new Q,Wn=new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qn=new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yl(){let e={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(r,n,l){return this.enabled===!1||n===l||!n||!l||(this.spaces[n].transfer===Dr&&(r.r=st(r.r),r.g=st(r.g),r.b=st(r.b)),this.spaces[n].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Dr&&(r.r=qt(r.r),r.g=qt(r.g),r.b=qt(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===da?zn:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[Un]:{primaries:t,whitePoint:a,transfer:zn,toXYZ:Wn,fromXYZ:qn,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:a,transfer:Dr,toXYZ:Wn,fromXYZ:qn,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),e}var Ve=Yl();function st(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function qt(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var It,Ps=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{It===void 0&&(It=Hn("canvas")),It.width=e.width,It.height=e.height;let a=It.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=It}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let n=0;n<r.length;n++)r[n]=st(r[n]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(st(t[i]/255)*255):t[i]=st(t[i]);return{data:t,width:e.width,height:e.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zl=0,na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let n=0,l=a.length;n<l;n++)a[n].isDataTexture?r.push(Nr(a[n].image)):r.push(Nr(a[n]))}else r=Nr(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nr(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ps.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var Jl=0,Pr=new T,er=class Xi extends gi{constructor(t=Xi.DEFAULT_IMAGE,i=Xi.DEFAULT_MAPPING,a=ui,r=ui,n=Es,l=Ds,o=Ts,u=Sl,s=Xi.DEFAULT_ANISOTROPY,c=da){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Et(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=n,this.minFilter=l,this.anisotropy=s,this.format=o,this.internalFormat=null,this.type=u,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pr).x}get height(){return this.source.getSize(Pr).y}get depth(){return this.source.getSize(Pr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let a=t[i];if(a===void 0){me(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){me(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&a&&r.isVector2&&a.isVector2||r&&a&&r.isVector3&&a.isVector3||r&&a&&r.isMatrix3&&a.isMatrix3?r.copy(a):this[i]=a}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==As)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null;er.DEFAULT_MAPPING=As;er.DEFAULT_ANISOTROPY=1;var ga=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*a+n[12]*r,this.y=n[1]*t+n[5]*i+n[9]*a+n[13]*r,this.z=n[2]*t+n[6]*i+n[10]*a+n[14]*r,this.w=n[3]*t+n[7]*i+n[11]*a+n[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,n=e.elements,l=n[0],o=n[4],u=n[8],s=n[1],c=n[5],h=n[9],d=n[2],m=n[6],f=n[10];if(Math.abs(o-s)<.01&&Math.abs(u-d)<.01&&Math.abs(h-m)<.01){if(Math.abs(o+s)<.1&&Math.abs(u+d)<.1&&Math.abs(h+m)<.1&&Math.abs(l+c+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(c+1)/2,_=(f+1)/2,C=(o+s)/4,x=(u+d)/4,w=(h+m)/4;return v>y&&v>_?v<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(v),a=C/i,r=x/i):y>_?y<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),i=C/a,r=w/a):_<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(_),i=x/r,a=w/r),this.set(i,a,r,t),this}let p=Math.sqrt((m-h)*(m-h)+(u-d)*(u-d)+(s-o)*(s-o));return Math.abs(p)<.001&&(p=1),this.x=(m-h)/p,this.y=(u-d)/p,this.z=(s-o)/p,this.w=Math.acos((l+c+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this.w=ie(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this.w=ie(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Je=class Ls{static{this.prototype.isMatrix4=!0}constructor(t,i,a,r,n,l,o,u,s,c,h,d,m,f,p,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,r,n,l,o,u,s,c,h,d,m,f,p,v)}set(t,i,a,r,n,l,o,u,s,c,h,d,m,f,p,v){let y=this.elements;return y[0]=t,y[4]=i,y[8]=a,y[12]=r,y[1]=n,y[5]=l,y[9]=o,y[13]=u,y[2]=s,y[6]=c,y[10]=h,y[14]=d,y[3]=m,y[7]=f,y[11]=p,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ls().fromArray(this.elements)}copy(t){let i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){let i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,a=t.elements,r=1/kt.setFromMatrixColumn(t,0).length(),n=1/kt.setFromMatrixColumn(t,1).length(),l=1/kt.setFromMatrixColumn(t,2).length();return i[0]=a[0]*r,i[1]=a[1]*r,i[2]=a[2]*r,i[3]=0,i[4]=a[4]*n,i[5]=a[5]*n,i[6]=a[6]*n,i[7]=0,i[8]=a[8]*l,i[9]=a[9]*l,i[10]=a[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,a=t.x,r=t.y,n=t.z,l=Math.cos(a),o=Math.sin(a),u=Math.cos(r),s=Math.sin(r),c=Math.cos(n),h=Math.sin(n);if(t.order==="XYZ"){let d=l*c,m=l*h,f=o*c,p=o*h;i[0]=u*c,i[4]=-u*h,i[8]=s,i[1]=m+f*s,i[5]=d-p*s,i[9]=-o*u,i[2]=p-d*s,i[6]=f+m*s,i[10]=l*u}else if(t.order==="YXZ"){let d=u*c,m=u*h,f=s*c,p=s*h;i[0]=d+p*o,i[4]=f*o-m,i[8]=l*s,i[1]=l*h,i[5]=l*c,i[9]=-o,i[2]=m*o-f,i[6]=p+d*o,i[10]=l*u}else if(t.order==="ZXY"){let d=u*c,m=u*h,f=s*c,p=s*h;i[0]=d-p*o,i[4]=-l*h,i[8]=f+m*o,i[1]=m+f*o,i[5]=l*c,i[9]=p-d*o,i[2]=-l*s,i[6]=o,i[10]=l*u}else if(t.order==="ZYX"){let d=l*c,m=l*h,f=o*c,p=o*h;i[0]=u*c,i[4]=f*s-m,i[8]=d*s+p,i[1]=u*h,i[5]=p*s+d,i[9]=m*s-f,i[2]=-s,i[6]=o*u,i[10]=l*u}else if(t.order==="YZX"){let d=l*u,m=l*s,f=o*u,p=o*s;i[0]=u*c,i[4]=p-d*h,i[8]=f*h+m,i[1]=h,i[5]=l*c,i[9]=-o*c,i[2]=-s*c,i[6]=m*h+f,i[10]=d-p*h}else if(t.order==="XZY"){let d=l*u,m=l*s,f=o*u,p=o*s;i[0]=u*c,i[4]=-h,i[8]=s*c,i[1]=d*h+p,i[5]=l*c,i[9]=m*h-f,i[2]=f*h-m,i[6]=o*c,i[10]=p*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose($l,t,Kl)}lookAt(t,i,a){let r=this.elements;return Ae.subVectors(t,i),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),ht.crossVectors(a,Ae),ht.lengthSq()===0&&(Math.abs(a.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),ht.crossVectors(a,Ae)),ht.normalize(),Mi.crossVectors(Ae,ht),r[0]=ht.x,r[4]=Mi.x,r[8]=Ae.x,r[1]=ht.y,r[5]=Mi.y,r[9]=Ae.y,r[2]=ht.z,r[6]=Mi.z,r[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let a=t.elements,r=i.elements,n=this.elements,l=a[0],o=a[4],u=a[8],s=a[12],c=a[1],h=a[5],d=a[9],m=a[13],f=a[2],p=a[6],v=a[10],y=a[14],_=a[3],C=a[7],x=a[11],w=a[15],g=r[0],b=r[4],M=r[8],A=r[12],S=r[1],D=r[5],B=r[9],F=r[13],N=r[2],U=r[6],j=r[10],V=r[14],W=r[3],z=r[7],L=r[11],k=r[15];return n[0]=l*g+o*S+u*N+s*W,n[4]=l*b+o*D+u*U+s*z,n[8]=l*M+o*B+u*j+s*L,n[12]=l*A+o*F+u*V+s*k,n[1]=c*g+h*S+d*N+m*W,n[5]=c*b+h*D+d*U+m*z,n[9]=c*M+h*B+d*j+m*L,n[13]=c*A+h*F+d*V+m*k,n[2]=f*g+p*S+v*N+y*W,n[6]=f*b+p*D+v*U+y*z,n[10]=f*M+p*B+v*j+y*L,n[14]=f*A+p*F+v*V+y*k,n[3]=_*g+C*S+x*N+w*W,n[7]=_*b+C*D+x*U+w*z,n[11]=_*M+C*B+x*j+w*L,n[15]=_*A+C*F+x*V+w*k,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],a=t[4],r=t[8],n=t[12],l=t[1],o=t[5],u=t[9],s=t[13],c=t[2],h=t[6],d=t[10],m=t[14],f=t[3],p=t[7],v=t[11],y=t[15],_=u*m-s*d,C=o*m-s*h,x=o*d-u*h,w=l*m-s*c,g=l*d-u*c,b=l*h-o*c;return i*(p*_-v*C+y*x)-a*(f*_-v*w+y*g)+r*(f*C-p*w+y*b)-n*(f*x-p*g+v*b)}determinantAffine(){let t=this.elements,i=t[0],a=t[4],r=t[8],n=t[1],l=t[5],o=t[9],u=t[2],s=t[6],c=t[10];return i*(l*c-o*s)-a*(n*c-o*u)+r*(n*s-l*u)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=a),this}invert(){let t=this.elements,i=t[0],a=t[1],r=t[2],n=t[3],l=t[4],o=t[5],u=t[6],s=t[7],c=t[8],h=t[9],d=t[10],m=t[11],f=t[12],p=t[13],v=t[14],y=t[15],_=i*o-a*l,C=i*u-r*l,x=i*s-n*l,w=a*u-r*o,g=a*s-n*o,b=r*s-n*u,M=c*p-h*f,A=c*v-d*f,S=c*y-m*f,D=h*v-d*p,B=h*y-m*p,F=d*y-m*v,N=_*F-C*B+x*D+w*S-g*A+b*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(o*F-u*B+s*D)*U,t[1]=(r*B-a*F-n*D)*U,t[2]=(p*b-v*g+y*w)*U,t[3]=(d*g-h*b-m*w)*U,t[4]=(u*S-l*F-s*A)*U,t[5]=(i*F-r*S+n*A)*U,t[6]=(v*x-f*b-y*C)*U,t[7]=(c*b-d*x+m*C)*U,t[8]=(l*B-o*S+s*M)*U,t[9]=(a*S-i*B-n*M)*U,t[10]=(f*g-p*x+y*_)*U,t[11]=(h*x-c*g-m*_)*U,t[12]=(o*A-l*D-u*M)*U,t[13]=(i*D-a*A+r*M)*U,t[14]=(p*C-f*w-v*_)*U,t[15]=(c*w-h*C+d*_)*U,this}scale(t){let i=this.elements,a=t.x,r=t.y,n=t.z;return i[0]*=a,i[4]*=r,i[8]*=n,i[1]*=a,i[5]*=r,i[9]*=n,i[2]*=a,i[6]*=r,i[10]*=n,i[3]*=a,i[7]*=r,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,r))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let a=Math.cos(i),r=Math.sin(i),n=1-a,l=t.x,o=t.y,u=t.z,s=n*l,c=n*o;return this.set(s*l+a,s*o-r*u,s*u+r*o,0,s*o+r*u,c*o+a,c*u-r*l,0,s*u-r*o,c*u+r*l,n*u*u+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,r,n,l){return this.set(1,a,n,0,t,1,l,0,i,r,1,0,0,0,0,1),this}compose(t,i,a){let r=this.elements,n=i._x,l=i._y,o=i._z,u=i._w,s=n+n,c=l+l,h=o+o,d=n*s,m=n*c,f=n*h,p=l*c,v=l*h,y=o*h,_=u*s,C=u*c,x=u*h,w=a.x,g=a.y,b=a.z;return r[0]=(1-(p+y))*w,r[1]=(m+x)*w,r[2]=(f-C)*w,r[3]=0,r[4]=(m-x)*g,r[5]=(1-(d+y))*g,r[6]=(v+_)*g,r[7]=0,r[8]=(f+C)*b,r[9]=(v-_)*b,r[10]=(1-(d+p))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,a){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let n=this.determinantAffine();if(n===0)return a.set(1,1,1),i.identity(),this;let l=kt.set(r[0],r[1],r[2]).length(),o=kt.set(r[4],r[5],r[6]).length(),u=kt.set(r[8],r[9],r[10]).length();n<0&&(l=-l),je.copy(this);let s=1/l,c=1/o,h=1/u;return je.elements[0]*=s,je.elements[1]*=s,je.elements[2]*=s,je.elements[4]*=c,je.elements[5]*=c,je.elements[6]*=c,je.elements[8]*=h,je.elements[9]*=h,je.elements[10]*=h,i.setFromRotationMatrix(je),a.x=l,a.y=o,a.z=u,this}makePerspective(t,i,a,r,n,l,o=bi,u=!1){let s=this.elements,c=2*n/(i-t),h=2*n/(a-r),d=(i+t)/(i-t),m=(a+r)/(a-r),f,p;if(u)f=n/(l-n),p=l*n/(l-n);else if(o===bi)f=-(l+n)/(l-n),p=-2*l*n/(l-n);else if(o===Fn)f=-l/(l-n),p=-l*n/(l-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return s[0]=c,s[4]=0,s[8]=d,s[12]=0,s[1]=0,s[5]=h,s[9]=m,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(t,i,a,r,n,l,o=bi,u=!1){let s=this.elements,c=2/(i-t),h=2/(a-r),d=-(i+t)/(i-t),m=-(a+r)/(a-r),f,p;if(u)f=1/(l-n),p=l/(l-n);else if(o===bi)f=-2/(l-n),p=-(l+n)/(l-n);else if(o===Fn)f=-1/(l-n),p=-n/(l-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return s[0]=c,s[4]=0,s[8]=0,s[12]=d,s[1]=0,s[5]=h,s[9]=0,s[13]=m,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(t){let i=this.elements,a=t.elements;for(let r=0;r<16;r++)if(i[r]!==a[r])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){let a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}},kt=new T,je=new Je,$l=new T(0,0,0),Kl=new T(1,1,1),ht=new T,Mi=new T,Ae=new T,Xn=new Je,Yn=new $e,ot=class Rs{constructor(t=0,i=0,a=0,r=Rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,r=this._order){return this._x=t,this._y=i,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){let r=t.elements,n=r[0],l=r[4],o=r[8],u=r[1],s=r[5],c=r[9],h=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-l,n)):(this._x=Math.atan2(d,s),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(u,s)):(this._y=Math.atan2(-h,n),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-l,s)):(this._y=0,this._z=Math.atan2(u,n));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(u,n)):(this._x=0,this._z=Math.atan2(-l,s));break;case"YZX":this._z=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,s),this._y=Math.atan2(-h,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,s),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return Xn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xn,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Yn.setFromEuler(this),this.setFromQuaternion(Yn,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ot.DEFAULT_ORDER="XYZ";var Ql=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eu=0,Zn=new T,Nt=new $e,Qe=new Je,Si=new T,ai=new T,tu=new T,iu=new $e,Jn=new T(1,0,0),$n=new T(0,1,0),Kn=new T(0,0,1),Qn={type:"added"},ru={type:"removed"},Pt={type:"childadded",child:null},Lr={type:"childremoved",child:null},Dt=class Yi extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Et(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yi.DEFAULT_UP.clone();let t=new T,i=new ot,a=new $e,r=new T(1,1,1);function n(){a.setFromEuler(i,!1)}function l(){i.setFromQuaternion(a,void 0,!1)}i._onChange(n),a._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Q}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Yi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Nt.setFromAxisAngle(t,i),this.quaternion.multiply(Nt),this}rotateOnWorldAxis(t,i){return Nt.setFromAxisAngle(t,i),this.quaternion.premultiply(Nt),this}rotateX(t){return this.rotateOnAxis(Jn,t)}rotateY(t){return this.rotateOnAxis($n,t)}rotateZ(t){return this.rotateOnAxis(Kn,t)}translateOnAxis(t,i){return Zn.copy(t).applyQuaternion(this.quaternion),this.position.add(Zn.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Jn,t)}translateY(t){return this.translateOnAxis($n,t)}translateZ(t){return this.translateOnAxis(Kn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qe.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?Si.copy(t):Si.set(t,i,a);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qe.lookAt(ai,Si,this.up):Qe.lookAt(Si,ai,this.up),this.quaternion.setFromRotationMatrix(Qe),r&&(Qe.extractRotation(r.matrixWorld),Nt.setFromRotationMatrix(Qe),this.quaternion.premultiply(Nt.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qn),Pt.child=t,this.dispatchEvent(Pt),Pt.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ru),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qn),Pt.child=t,this.dispatchEvent(Pt),Pt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,r=this.children.length;a<r;a++){let n=this.children[a].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);let r=this.children;for(let n=0,l=r.length;n<l;n++)r[n].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,t,tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,a=t.y,r=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*a-n[8]*r,n[13]+=a-n[1]*i-n[5]*a-n[9]*r,n[14]+=r-n[2]*i-n[6]*a-n[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i,a=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),i===!0){let n=this.children;for(let l=0,o=n.length;l<o;l++)n[l].updateWorldMatrix(!1,!0,a)}}toJSON(t){let i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let s=0,c=u.length;s<c;s++){let h=u[s];n(t.shapes,h)}else n(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,s=this.material.length;u<s;u++)o.push(n(t.materials,this.material[u]));r.material=o}else r.material=n(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];r.animations.push(n(t.animations,u))}}if(i){let o=l(t.geometries),u=l(t.materials),s=l(t.textures),c=l(t.images),h=l(t.shapes),d=l(t.skeletons),m=l(t.animations),f=l(t.nodes);o.length>0&&(a.geometries=o),u.length>0&&(a.materials=u),s.length>0&&(a.textures=s),c.length>0&&(a.images=c),h.length>0&&(a.shapes=h),d.length>0&&(a.skeletons=d),m.length>0&&(a.animations=m),f.length>0&&(a.nodes=f)}return a.object=r,a;function l(o){let u=[];for(let s in o){let c=o[s];delete c.metadata,u.push(c)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){let r=t.children[a];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new T(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var au=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Os={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dt={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Rr(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Ve.workingColorSpace){if(e=fa(e,1),t=ie(t,0,1),i=ie(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,n=2*i-r;this.r=Rr(n,r,e+1/3),this.g=Rr(n,r,e),this.b=Rr(n,r,e-1/3)}return Ve.colorSpaceToWorking(this,a),this}setStyle(e,t=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,n=a[1],l=a[2];switch(n){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:me("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],n=r.length;if(n===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(r,16),t);me("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oe){let i=Os[e.toLowerCase()];return i!==void 0?this.setHex(i,t):me("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=st(e.r),this.g=st(e.g),this.b=st(e.b),this}copyLinearToSRGB(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oe){return Ve.workingToColorSpace(ye.copy(this),e),Math.round(ie(ye.r*255,0,255))*65536+Math.round(ie(ye.g*255,0,255))*256+Math.round(ie(ye.b*255,0,255))}getHexString(e=Oe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(ye.copy(this),t);let i=ye.r,a=ye.g,r=ye.b,n=Math.max(i,a,r),l=Math.min(i,a,r),o,u,s=(l+n)/2;if(l===n)o=0,u=0;else{let c=n-l;switch(u=s<=.5?c/(n+l):c/(2-n-l),n){case i:o=(a-r)/c+(a<r?6:0);break;case a:o=(r-i)/c+2;break;case r:o=(i-a)/c+4;break}o/=6}return e.h=o,e.s=u,e.l=s,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(ye.copy(this),t),e.r=ye.r,e.g=ye.g,e.b=ye.b,e}getStyle(e=Oe){Ve.workingToColorSpace(ye.copy(this),e);let t=ye.r,i=ye.g,a=ye.b;return e!==Oe?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(dt),this.setHSL(dt.h+e,dt.s+t,dt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(dt),e.getHSL(wi);let i=hi(dt.h,wi.h,t),a=hi(dt.s,wi.s,t),r=hi(dt.l,wi.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ye=new oe;oe.NAMES=Os;var es=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ot,this.environmentIntensity=1,this.environmentRotation=new ot,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ge=new T,et=new T,Or=new T,tt=new T,Lt=new T,Rt=new T,ts=new T,Ur=new T,zr=new T,Fr=new T,Hr=new ga,Vr=new ga,jr=new ga,jt=class Gt{constructor(t=new T,i=new T,a=new T){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,r){r.subVectors(a,i),Ge.subVectors(t,i),r.cross(Ge);let n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(t,i,a,r,n){Ge.subVectors(r,i),et.subVectors(a,i),Or.subVectors(t,i);let l=Ge.dot(Ge),o=Ge.dot(et),u=Ge.dot(Or),s=et.dot(et),c=et.dot(Or),h=l*s-o*o;if(h===0)return n.set(0,0,0),null;let d=1/h,m=(s*u-o*c)*d,f=(l*c-o*u)*d;return n.set(1-m-f,f,m)}static containsPoint(t,i,a,r){return this.getBarycoord(t,i,a,r,tt)===null?!1:tt.x>=0&&tt.y>=0&&tt.x+tt.y<=1}static getInterpolation(t,i,a,r,n,l,o,u){return this.getBarycoord(t,i,a,r,tt)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(n,tt.x),u.addScaledVector(l,tt.y),u.addScaledVector(o,tt.z),u)}static getInterpolatedAttribute(t,i,a,r,n,l){return Hr.setScalar(0),Vr.setScalar(0),jr.setScalar(0),Hr.fromBufferAttribute(t,i),Vr.fromBufferAttribute(t,a),jr.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Hr,n.x),l.addScaledVector(Vr,n.y),l.addScaledVector(jr,n.z),l}static isFrontFacing(t,i,a,r){return Ge.subVectors(a,i),et.subVectors(t,i),Ge.cross(et).dot(r)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,r){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,a,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ge.subVectors(this.c,this.b),et.subVectors(this.a,this.b),Ge.cross(et).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gt.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Gt.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,r,n){return Gt.getInterpolation(t,this.a,this.b,this.c,i,a,r,n)}containsPoint(t){return Gt.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gt.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let a=this.a,r=this.b,n=this.c,l,o;Lt.subVectors(r,a),Rt.subVectors(n,a),Ur.subVectors(t,a);let u=Lt.dot(Ur),s=Rt.dot(Ur);if(u<=0&&s<=0)return i.copy(a);zr.subVectors(t,r);let c=Lt.dot(zr),h=Rt.dot(zr);if(c>=0&&h<=c)return i.copy(r);let d=u*h-c*s;if(d<=0&&u>=0&&c<=0&&u-c>0)return l=u/(u-c),i.copy(a).addScaledVector(Lt,l);Fr.subVectors(t,n);let m=Lt.dot(Fr),f=Rt.dot(Fr);if(f>=0&&m<=f)return i.copy(n);let p=m*s-u*f;if(p<=0&&s>=0&&f<=0)return o=s/(s-f),i.copy(a).addScaledVector(Rt,o);let v=c*f-m*h;if(v<=0&&h-c>=0&&m-f>=0)return ts.subVectors(n,r),o=(h-c)/(h-c+(m-f)),i.copy(r).addScaledVector(ts,o);let y=1/(v+p+d);return l=p*y,o=d*y,i.copy(a).addScaledVector(Lt,l).addScaledVector(Rt,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(We.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(We.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=We.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,l=r.count;n<l;n++)e.isMesh===!0?e.getVertexPosition(n,We):We.fromBufferAttribute(r,n),We.applyMatrix4(e.matrixWorld),this.expandByPoint(We);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ai.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ai.copy(i.boundingBox)),Ai.applyMatrix4(e.matrixWorld),this.union(Ai)}let a=e.children;for(let r=0,n=a.length;r<n;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,We),We.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ni),Ei.subVectors(this.max,ni),Ot.subVectors(e.a,ni),Ut.subVectors(e.b,ni),zt.subVectors(e.c,ni),mt.subVectors(Ut,Ot),ft.subVectors(zt,Ut),bt.subVectors(Ot,zt);let t=[0,-mt.z,mt.y,0,-ft.z,ft.y,0,-bt.z,bt.y,mt.z,0,-mt.x,ft.z,0,-ft.x,bt.z,0,-bt.x,-mt.y,mt.x,0,-ft.y,ft.x,0,-bt.y,bt.x,0];return!Gr(t,Ot,Ut,zt,Ei)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Ot,Ut,zt,Ei))?!1:(Di.crossVectors(mt,ft),t=[Di.x,Di.y,Di.z],Gr(t,Ot,Ut,zt,Ei))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,We).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(We).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(it[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),it[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),it[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),it[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),it[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),it[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),it[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),it[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(it),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},it=[new T,new T,new T,new T,new T,new T,new T,new T],We=new T,Ai=new vi,Ot=new T,Ut=new T,zt=new T,mt=new T,ft=new T,bt=new T,ni=new T,Ei=new T,Di=new T,Mt=new T;function Gr(e,t,i,a,r){for(let n=0,l=e.length-3;n<=l;n+=3){Mt.fromArray(e,n);let o=r.x*Math.abs(Mt.x)+r.y*Math.abs(Mt.y)+r.z*Math.abs(Mt.z),u=t.dot(Mt),s=i.dot(Mt),c=a.dot(Mt);if(Math.max(-Math.max(u,s,c),Math.min(u,s,c))>o)return!1}return!0}var de=new T,Ti=new fe,nu=0,Ie=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this.updateRanges=[],this.gpuType=wl,this.version=0,this._normalizationScale=e!==void 0?pa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix3(e),this.setXY(t,Ti.x,Ti.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)de.fromBufferAttribute(this,t),de.applyMatrix3(e),this.setXYZ(t,de.x,de.y,de.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)de.fromBufferAttribute(this,t),de.applyMatrix4(e),this.setXYZ(t,de.x,de.y,de.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)de.fromBufferAttribute(this,t),de.applyNormalMatrix(e),this.setXYZ(t,de.x,de.y,de.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)de.fromBufferAttribute(this,t),de.transformDirection(e),this.setXYZ(t,de.x,de.y,de.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ks(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ns(e,this.array)}},su=class extends Ie{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ou=class extends Ie{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ke=class extends Ie{constructor(e,t,i){super(new Float32Array(e),t,i)}},lu=new vi,si=new T,Wr=new T,Us=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lu.setFromPoints(e).getCenter(i);let a=0;for(let r=0,n=e.length;r<n;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;si.subVectors(e,this.center);let t=si.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(si,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(si.copy(e.center).add(Wr)),this.expandByPoint(si.copy(e.center).sub(Wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uu=0,Pe=new Je,qr=new Dt,Ft=new T,Ee=new vi,oi=new vi,pe=new T,Yt=class zs extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Et(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bl(t)?ou:su)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let n=new Q().getNormalMatrix(t);a.applyNormalMatrix(n),a.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,i,a){return Pe.makeTranslation(t,i,a),this.applyMatrix4(Pe),this}scale(t,i,a){return Pe.makeScale(t,i,a),this.applyMatrix4(Pe),this}lookAt(t){return qr.lookAt(t),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ft).negate(),this.translate(Ft.x,Ft.y,Ft.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let a=[];for(let r=0,n=t.length;r<n;r++){let l=t[r];a.push(l.x,l.y,l.z||0)}this.setAttribute("position",new ke(a,3))}else{let a=Math.min(t.length,i.count);for(let r=0;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,r=i.length;a<r;a++){let n=i[a];Ee.setFromBufferAttribute(n),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ee.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ee.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ee.min),this.boundingBox.expandByPoint(Ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let a=this.boundingSphere.center;if(Ee.setFromBufferAttribute(t),i)for(let n=0,l=i.length;n<l;n++){let o=i[n];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ee.min,oi.min),Ee.expandByPoint(pe),pe.addVectors(Ee.max,oi.max),Ee.expandByPoint(pe)):(Ee.expandByPoint(oi.min),Ee.expandByPoint(oi.max))}Ee.getCenter(a);let r=0;for(let n=0,l=t.count;n<l;n++)pe.fromBufferAttribute(t,n),r=Math.max(r,a.distanceToSquared(pe));if(i)for(let n=0,l=i.length;n<l;n++){let o=i[n],u=this.morphTargetsRelative;for(let s=0,c=o.count;s<c;s++)pe.fromBufferAttribute(o,s),u&&(Ft.fromBufferAttribute(t,s),pe.add(Ft)),r=Math.max(r,a.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=i.position,r=i.normal,n=i.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==a.count)&&(l=new Ie(new Float32Array(4*a.count),4),this.setAttribute("tangent",l));let o=[],u=[],s=new Uint8Array(a.count);for(let A=0;A<a.count;A++)o[A]=new T,u[A]=new T;let c=new T,h=new T,d=new T,m=new fe,f=new fe,p=new fe,v=new T,y=new T;function _(A,S,D){s[A]=s[S]=s[D]=1,c.fromBufferAttribute(a,A),h.fromBufferAttribute(a,S),d.fromBufferAttribute(a,D),m.fromBufferAttribute(n,A),f.fromBufferAttribute(n,S),p.fromBufferAttribute(n,D),h.sub(c),d.sub(c),f.sub(m),p.sub(m);let B=1/(f.x*p.y-p.x*f.y);isFinite(B)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(B),y.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(B),o[A].add(v),o[S].add(v),o[D].add(v),u[A].add(y),u[S].add(y),u[D].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let A=0,S=C.length;A<S;++A){let D=C[A],B=D.start,F=D.count;for(let N=B,U=B+F;N<U;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new T,w=new T,g=new T,b=new T;function M(A){g.fromBufferAttribute(r,A),b.copy(g);let S=o[A];x.copy(S),x.sub(g.multiplyScalar(g.dot(S))).normalize(),w.crossVectors(b,S);let D=w.dot(u[A])<0?-1:1;l.setXYZW(A,x.x,x.y,x.z,D)}for(let A=0,S=a.count;A<S;++A)s[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==i.count)a=new Ie(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let d=0,m=a.count;d<m;d++)a.setXYZ(d,0,0,0);let r=new T,n=new T,l=new T,o=new T,u=new T,s=new T,c=new T,h=new T;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);r.fromBufferAttribute(i,f),n.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.subVectors(l,n),h.subVectors(r,n),c.cross(h),o.fromBufferAttribute(a,f),u.fromBufferAttribute(a,p),s.fromBufferAttribute(a,v),o.add(c),u.add(c),s.add(c),a.setXYZ(f,o.x,o.y,o.z),a.setXYZ(p,u.x,u.y,u.z),a.setXYZ(v,s.x,s.y,s.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),l.fromBufferAttribute(i,d+2),c.subVectors(l,n),h.subVectors(r,n),c.cross(h),a.setXYZ(d+0,c.x,c.y,c.z),a.setXYZ(d+1,c.x,c.y,c.z),a.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)pe.fromBufferAttribute(t,i),pe.normalize(),t.setXYZ(i,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,u){let s=o.array,c=o.itemSize,h=o.normalized,d=new s.constructor(u.length*c),m=0,f=0;for(let p=0,v=u.length;p<v;p++){o.isInterleavedBufferAttribute?m=u[p]*o.data.stride+o.offset:m=u[p]*c;for(let y=0;y<c;y++)d[f++]=s[m++]}return new Ie(d,c,h)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new zs,a=this.index.array,r=this.attributes;for(let o in r){let u=r[o],s=t(u,a);i.setAttribute(o,s)}let n=this.morphAttributes;for(let o in n){let u=[],s=n[o];for(let c=0,h=s.length;c<h;c++){let d=s[c],m=t(d,a);u.push(m)}i.morphAttributes[o]=u}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let o=0,u=l.length;o<u;o++){let s=l[o];i.addGroup(s.start,s.count,s.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let s in u)u[s]!==void 0&&(t[s]=u[s]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let a=this.attributes;for(let u in a){let s=a[u];t.data.attributes[u]=s.toJSON(t.data)}let r={},n=!1;for(let u in this.morphAttributes){let s=this.morphAttributes[u],c=[];for(let h=0,d=s.length;h<d;h++){let m=s[h];c.push(m.toJSON(t.data))}c.length>0&&(r[u]=c,n=!0)}n&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let r=t.attributes;for(let s in r){let c=r[s];this.setAttribute(s,c.clone(i))}let n=t.morphAttributes;for(let s in n){let c=[],h=n[s];for(let d=0,m=h.length;d<m;d++)c.push(h[d].clone(i));this.morphAttributes[s]=c}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let s=0,c=l.length;s<c;s++){let h=l[s];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=new T,cu=new T,hu=new Q,du=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Xr.subVectors(i,t).cross(cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(Xr),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(a,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hu.getNormalMatrix(e),a=this.coplanarPoint(Xr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mu=0,Fs=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Et(),this.name="",this.type="Material",this.blending=dl,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=gl,this.blendEquation=fl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){me(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){me(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let n=[];for(let l in r){let o=r[l];delete o.metadata,n.push(o)}return n}if(t){let r=a(e.textures),n=a(e.images);r.length>0&&(i.textures=r),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new du().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rt=new T,Yr=new T,Bi=new T,Ii=new T,fu=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rt.copy(this.origin).addScaledVector(this.direction,t),rt.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){Yr.copy(e).add(t).multiplyScalar(.5),Bi.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(Yr);let r=e.distanceTo(t)*.5,n=-this.direction.dot(Bi),l=Ii.dot(this.direction),o=-Ii.dot(Bi),u=Ii.lengthSq(),s=Math.abs(1-n*n),c,h,d,m;if(s>0)if(c=n*o-l,h=n*l-o,m=r*s,c>=0)if(h>=-m)if(h<=m){let f=1/s;c*=f,h*=f,d=c*(c+n*h+2*l)+h*(n*c+h+2*o)+u}else h=r,c=Math.max(0,-(n*h+l)),d=-c*c+h*(h+2*o)+u;else h=-r,c=Math.max(0,-(n*h+l)),d=-c*c+h*(h+2*o)+u;else h<=-m?(c=Math.max(0,-(-n*r+l)),h=c>0?-r:Math.min(Math.max(-r,-o),r),d=-c*c+h*(h+2*o)+u):h<=m?(c=0,h=Math.min(Math.max(-r,-o),r),d=h*(h+2*o)+u):(c=Math.max(0,-(n*r+l)),h=c>0?r:Math.min(Math.max(-r,-o),r),d=-c*c+h*(h+2*o)+u);else h=n>0?-r:r,c=Math.max(0,-(n*h+l)),d=-c*c+h*(h+2*o)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),a&&a.copy(Yr).addScaledVector(Bi,h),d}intersectSphere(e,t){if(e.radius<0)return null;rt.subVectors(e.center,this.origin);let i=rt.dot(this.direction),a=rt.dot(rt)-i*i,r=e.radius*e.radius;if(a>r)return null;let n=Math.sqrt(r-a),l=i-n,o=i+n;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,n,l,o,u=1/this.direction.x,s=1/this.direction.y,c=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,a=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,a=(e.min.x-h.x)*u),s>=0?(r=(e.min.y-h.y)*s,n=(e.max.y-h.y)*s):(r=(e.max.y-h.y)*s,n=(e.min.y-h.y)*s),i>n||r>a||((r>i||isNaN(i))&&(i=r),(n<a||isNaN(a))&&(a=n),c>=0?(l=(e.min.z-h.z)*c,o=(e.max.z-h.z)*c):(l=(e.max.z-h.z)*c,o=(e.min.z-h.z)*c),i>o||l>a)||((l>i||i!==i)&&(i=l),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,rt)!==null}intersectTriangle(e,t,i,a,r){let n=this.origin,l=this.direction,o=l.x,u=l.y,s=l.z,c=e.x-n.x,h=e.y-n.y,d=e.z-n.z,m=t.x-n.x,f=t.y-n.y,p=t.z-n.z,v=i.x-n.x,y=i.y-n.y,_=i.z-n.z,C=Math.abs(o),x=Math.abs(u),w=Math.abs(s),g,b,M,A,S,D,B,F,N,U,j,V;if(C>=x&&C>=w?(M=o,D=c,N=m,V=v,o>=0?(g=u,b=s,A=h,S=d,B=f,F=p,U=y,j=_):(g=s,b=u,A=d,S=h,B=p,F=f,U=_,j=y)):x>=w?(M=u,D=h,N=f,V=y,u>=0?(g=s,b=o,A=d,S=c,B=p,F=m,U=_,j=v):(g=o,b=s,A=c,S=d,B=m,F=p,U=v,j=_)):(M=s,D=d,N=p,V=_,s>=0?(g=o,b=u,A=c,S=h,B=m,F=f,U=v,j=y):(g=u,b=o,A=h,S=c,B=f,F=m,U=y,j=v)),M===0)return null;let W=g/M,z=b/M,L=1/M,k=A-W*D,P=S-z*D,O=B-W*N,J=F-z*N,X=U-W*V,$=j-z*V,G=X*J-$*O,E=k*$-P*X,I=O*P-J*k;if(a){if(G<0||E<0||I<0)return null}else if((G<0||E<0||I<0)&&(G>0||E>0||I>0))return null;let H=G+E+I;if(H===0)return null;let R=L*(G*D+E*N+I*V);return(H>0?R<0:R>0)?null:this.at(R/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends Fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ot,this.combine=ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new Je,St=new fu,ki=new Us,rs=new T,Ni=new T,Pi=new T,Li=new T,Zr=new T,Ri=new T,as=new T,Oi=new T,pu=class extends Dt{constructor(e=new Yt,t=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let l=this.morphTargetInfluences;if(r&&l){Ri.set(0,0,0);for(let o=0,u=r.length;o<u;o++){let s=l[o],c=r[o];s!==0&&(Zr.fromBufferAttribute(c,e),n?Ri.addScaledVector(Zr,s):Ri.addScaledVector(Zr.sub(t),s))}t.add(Ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ki.copy(i.boundingSphere),ki.applyMatrix4(r),St.copy(e.ray).recast(e.near),!(ki.containsPoint(St.origin)===!1&&(St.intersectSphere(ki,rs)===null||St.origin.distanceToSquared(rs)>(e.far-e.near)**2))&&(is.copy(r).invert(),St.copy(e.ray).applyMatrix4(is),!(i.boundingBox!==null&&St.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,St)))}_computeIntersections(e,t,i){let a,r=this.geometry,n=this.material,l=r.index,o=r.attributes.position,u=r.attributes.uv,s=r.attributes.uv1,c=r.attributes.normal,h=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(n))for(let m=0,f=h.length;m<f;m++){let p=h[m],v=n[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let C=y,x=_;C<x;C+=3){let w=l.getX(C),g=l.getX(C+1),b=l.getX(C+2);a=Ui(this,v,e,i,u,s,c,w,g,b),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),f=Math.min(l.count,d.start+d.count);for(let p=m,v=f;p<v;p+=3){let y=l.getX(p),_=l.getX(p+1),C=l.getX(p+2);a=Ui(this,n,e,i,u,s,c,y,_,C),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,f=h.length;m<f;m++){let p=h[m],v=n[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let C=y,x=_;C<x;C+=3){let w=C,g=C+1,b=C+2;a=Ui(this,v,e,i,u,s,c,w,g,b),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),f=Math.min(o.count,d.start+d.count);for(let p=m,v=f;p<v;p+=3){let y=p,_=p+1,C=p+2;a=Ui(this,n,e,i,u,s,c,y,_,C),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}};function gu(e,t,i,a,r,n,l,o){let u;if(t.side===hl?u=a.intersectTriangle(l,n,r,!0,o):u=a.intersectTriangle(r,n,l,t.side===vs,o),u===null)return null;Oi.copy(o),Oi.applyMatrix4(e.matrixWorld);let s=i.ray.origin.distanceTo(Oi);return s<i.near||s>i.far?null:{distance:s,point:Oi.clone(),object:e}}function Ui(e,t,i,a,r,n,l,o,u,s){e.getVertexPosition(o,Ni),e.getVertexPosition(u,Pi),e.getVertexPosition(s,Li);let c=gu(e,t,i,a,Ni,Pi,Li,as);if(c){let h=new T;jt.getBarycoord(as,Ni,Pi,Li,h),r&&(c.uv=jt.getInterpolatedAttribute(r,o,u,s,h,new fe)),n&&(c.uv1=jt.getInterpolatedAttribute(n,o,u,s,h,new fe)),l&&(c.normal=jt.getInterpolatedAttribute(l,o,u,s,h,new T),c.normal.dot(a.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:u,c:s,normal:new T,materialIndex:0};jt.getNormal(Ni,Pi,Li,d.normal),c.face=d,c.barycoord=h}return c}var zi=class extends er{constructor(e=[],t,i,a,r,n,l,o,u,s,c,h){super(null,n,l,o,u,s,a,r,c,h),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},vu=class Vs extends Yt{constructor(t=1,i=1,a=1,r=1,n=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:r,heightSegments:n,depthSegments:l};let o=this;r=Math.floor(r),n=Math.floor(n),l=Math.floor(l);let u=[],s=[],c=[],h=[],d=0,m=0;f("z","y","x",-1,-1,a,i,t,l,n,0),f("z","y","x",1,-1,a,i,-t,l,n,1),f("x","z","y",1,1,t,a,i,r,l,2),f("x","z","y",1,-1,t,a,-i,r,l,3),f("x","y","z",1,-1,t,i,a,r,n,4),f("x","y","z",-1,-1,t,i,-a,r,n,5),this.setIndex(u),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2));function f(p,v,y,_,C,x,w,g,b,M,A){let S=x/b,D=w/M,B=x/2,F=w/2,N=g/2,U=b+1,j=M+1,V=0,W=0,z=new T;for(let L=0;L<j;L++){let k=L*D-F;for(let P=0;P<U;P++){let O=P*S-B;z[p]=O*_,z[v]=k*C,z[y]=N,s.push(z.x,z.y,z.z),z[p]=0,z[v]=0,z[y]=g>0?1:-1,c.push(z.x,z.y,z.z),h.push(P/b),h.push(1-L/M),V+=1}}for(let L=0;L<M;L++)for(let k=0;k<b;k++){let P=d+k+U*L,O=d+k+U*(L+1),J=d+(k+1)+U*(L+1),X=d+(k+1)+U*L;u.push(P,O,X),u.push(O,J,X),W+=6}o.addGroup(m,W,A),m+=W,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},js=class Gs extends Yt{constructor(t=[],i=[],a=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:a,detail:r};let n=[],l=[];o(r),s(a),c(),this.setAttribute("position",new ke(n,3)),this.setAttribute("normal",new ke(n.slice(),3)),this.setAttribute("uv",new ke(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let C=new T,x=new T,w=new T;for(let g=0;g<i.length;g+=3)m(i[g+0],C),m(i[g+1],x),m(i[g+2],w),u(C,x,w,_)}function u(_,C,x,w){let g=w+1,b=[];for(let M=0;M<=g;M++){b[M]=[];let A=_.clone().lerp(x,M/g),S=C.clone().lerp(x,M/g),D=g-M;for(let B=0;B<=D;B++)B===0&&M===g?b[M][B]=A:b[M][B]=A.clone().lerp(S,B/D)}for(let M=0;M<g;M++)for(let A=0;A<2*(g-M)-1;A++){let S=Math.floor(A/2);A%2===0?(d(b[M][S+1]),d(b[M+1][S]),d(b[M][S])):(d(b[M][S+1]),d(b[M+1][S+1]),d(b[M+1][S]))}}function s(_){let C=new T;for(let x=0;x<n.length;x+=3)C.x=n[x+0],C.y=n[x+1],C.z=n[x+2],C.normalize().multiplyScalar(_),n[x+0]=C.x,n[x+1]=C.y,n[x+2]=C.z}function c(){let _=new T;for(let C=0;C<n.length;C+=3){_.x=n[C+0],_.y=n[C+1],_.z=n[C+2];let x=v(_)/2/Math.PI+.5,w=y(_)/Math.PI+.5;l.push(x,1-w)}f(),h()}function h(){for(let _=0;_<l.length;_+=6){let C=l[_+0],x=l[_+2],w=l[_+4],g=Math.max(C,x,w),b=Math.min(C,x,w);g>.9&&b<.1&&(C<.2&&(l[_+0]+=1),x<.2&&(l[_+2]+=1),w<.2&&(l[_+4]+=1))}}function d(_){n.push(_.x,_.y,_.z)}function m(_,C){let x=_*3;C.x=t[x+0],C.y=t[x+1],C.z=t[x+2]}function f(){let _=new T,C=new T,x=new T,w=new T,g=new fe,b=new fe,M=new fe;for(let A=0,S=0;A<n.length;A+=9,S+=6){_.set(n[A+0],n[A+1],n[A+2]),C.set(n[A+3],n[A+4],n[A+5]),x.set(n[A+6],n[A+7],n[A+8]),g.set(l[S+0],l[S+1]),b.set(l[S+2],l[S+3]),M.set(l[S+4],l[S+5]),w.copy(_).add(C).add(x).divideScalar(3);let D=v(w);p(g,S+0,_,D),p(b,S+2,C,D),p(M,S+4,x,D)}}function p(_,C,x,w){w<0&&_.x===1&&(l[C]=_.x-1),x.x===0&&x.z===0&&(l[C]=w/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function y(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.vertices,t.indices,t.radius,t.detail)}},Fi=new T,Hi=new T,Jr=new T,Vi=new jt,yu=class extends Yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(ma*t),r=e.getIndex(),n=e.getAttribute("position"),l=r?r.count:n.count,o=[0,0,0],u=["a","b","c"],s=new Array(3),c=new Map,h=[];for(let d=0;d<l;d+=3){r?(o[0]=r.getX(d),o[1]=r.getX(d+1),o[2]=r.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:m,b:f,c:p}=Vi;if(m.fromBufferAttribute(n,o[0]),f.fromBufferAttribute(n,o[1]),p.fromBufferAttribute(n,o[2]),Vi.getNormal(Jr),s[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,s[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,s[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(s[0]===s[1]||s[1]===s[2]||s[2]===s[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=s[v],C=s[y],x=Vi[u[v]],w=Vi[u[y]],g=`${_}_${C}`,b=`${C}_${_}`,M=c.get(b);M?(Jr.dot(M.normal)<=a&&(h.push(x.x,x.y,x.z),h.push(w.x,w.y,w.z)),c.set(b,null)):c.has(g)||c.set(g,{index0:o[v],index1:o[y],normal:Jr.clone()})}}for(let d of c.values())if(d){let{index0:m,index1:f}=d;Fi.fromBufferAttribute(n,m),Hi.fromBufferAttribute(n,f),h.push(Fi.x,Fi.y,Fi.z),h.push(Hi.x,Hi.y,Hi.z)}this.setAttribute("position",new ke(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ws=class qs extends js{constructor(t=1,i=0){let a=(1+Math.sqrt(5))/2,r=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new qs(t.radius,t.detail)}},Cu=class Xs extends js{constructor(t=1,i=0){let a=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(a,r,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Xs(t.radius,t.detail)}};function _u(e){let t={};for(let i in e){t[i]={};for(let a in e[i]){let r=e[i][a];if(ns(r))r.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=r.clone();else if(Array.isArray(r))if(ns(r[0])){let n=[];for(let l=0,o=r.length;l<o;l++)n[l]=r[l].clone();t[i][a]=n}else t[i][a]=r.slice();else t[i][a]=r}}return t}function Se(e){let t={};for(let i=0;i<e.length;i++){let a=_u(e[i]);for(let r in a)t[r]=a[r]}return t}function ns(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}var xu=class extends Fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function vt(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ci(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function bu(e){function t(r,n){return e[r]-e[n]}let i=e.length,a=new Array(i);for(let r=0;r!==i;++r)a[r]=r;return a.sort(t),a}function ss(e,t,i){let a=e.length,r=new e.constructor(a);for(let n=0,l=0;l!==a;++n){let o=i[n]*t;for(let u=0;u!==t;++u)r[l++]=e[o+u]}return r}function Mu(e,t,i,a){let r=1,n=e[0];for(;n!==void 0&&n[a]===void 0;)n=e[r++];if(n===void 0)return;let l=n[a];if(l!==void 0)if(Array.isArray(l))do l=n[a],l!==void 0&&(t.push(n.time),i.push(...l)),n=e[r++];while(n!==void 0);else if(l.toArray!==void 0)do l=n[a],l!==void 0&&(t.push(n.time),l.toArray(i,i.length)),n=e[r++];while(n!==void 0);else do l=n[a],l!==void 0&&(t.push(n.time),i.push(l)),n=e[r++];while(n!==void 0)}var yi=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];i:{e:{let n;t:{r:if(!(e<a)){for(let l=i+2;;){if(a===void 0){if(e<r)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=a,a=t[++i],e<a)break e}n=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(a=r,r=t[--i-1],e>=r)break e}n=i,i=0;break t}break i}for(;i<n;){let l=i+n>>>1;e<t[l]?n=l:i=l+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let n=0;n!==a;++n)t[n]=i[r+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Su=class extends yi{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ln,endingEnd:Ln}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,n=e+1,l=a[r],o=a[n];if(l===void 0)switch(this.getSettings_().endingStart){case Rn:r=e,l=2*t-i;break;case On:r=a.length-2,l=t+a[r]-a[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Rn:n=e,o=2*i-t;break;case On:n=1,o=i+a[1]-a[0];break;default:n=e-1,o=t}let u=(i-t)*.5,s=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(o-i),this._offsetPrev=r*s,this._offsetNext=n*s}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,l=this.valueSize,o=e*l,u=o-l,s=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(a-t),f=m*m,p=f*m,v=-h*p+2*h*f-h*m,y=(1+h)*p+(-1.5-2*h)*f+(-.5+h)*m+1,_=(-1-d)*p+(1.5+d)*f+.5*m,C=d*p-d*f;for(let x=0;x!==l;++x)r[x]=v*n[s+x]+y*n[u+x]+_*n[o+x]+C*n[c+x];return r}},wu=class extends yi{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,l=this.valueSize,o=e*l,u=o-l,s=(i-t)/(a-t),c=1-s;for(let h=0;h!==l;++h)r[h]=n[u+h]*c+n[o+h]*s;return r}},Au=class extends yi{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Eu=class extends yi{interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,l=this.valueSize,o=e*l,u=o-l,s=this.inTangents,c=this.outTangents;if(!s||!c){let m=(i-t)/(a-t),f=1-m;for(let p=0;p!==l;++p)r[p]=n[u+p]*f+n[o+p]*m;return r}let h=l*2,d=e-1;for(let m=0;m!==l;++m){let f=n[u+m],p=n[o+m],v=d*h+m*2,y=c[v],_=c[v+1],C=e*h+m*2,x=s[C],w=s[C+1],g=Tu(i,t,y,x,a);r[m]=Ys(g,f,_,w,p)}return r}};function Ys(e,t,i,a,r){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*a+e*e*e*r}function Du(e,t,i,a,r){let n=1-e;return 3*n*n*(i-t)+6*n*e*(a-i)+3*e*e*(r-a)}function Tu(e,t,i,a,r){let n=(e-t)/(r-t);for(let l=0;l<8;l++){let o=Ys(n,t,i,a,r)-e;if(Math.abs(o)<1e-10)break;let u=Du(n,t,i,a,r);if(Math.abs(u)<1e-10)break;n=Math.max(0,Math.min(1,n-o/u))}return n}var Xe=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vt(t,this.TimeBufferType),this.values=vt(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vt(e.times,Array),values:vt(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),ci(e.settings)&&(i.settings={inTangents:vt(e.settings.inTangents,Array),outTangents:vt(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fi:t=this.InterpolantFactoryMethodDiscrete;break;case Zi:t=this.InterpolantFactoryMethodLinear;break;case Er:t=this.InterpolantFactoryMethodSmooth;break;case Pn:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fi;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return Er;case this.InterpolantFactoryMethodBezier:return Pn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;ci(this.settings)&&(os(this.settings.inTangents,e),os(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;ci(this.settings)&&(ls(this.settings.inTangents,e),ls(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,n=a-1;for(;r!==a&&i[r]<e;)++r;for(;n!==-1&&i[n]>t;)--n;if(++n,r!==0||n!==a){r>=n&&(n=Math.max(n,1),r=n-1);let l=this.getValueSize();this.times=i.slice(r,n),this.values=this.values.slice(r*l,n*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){ue("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(n!==null&&n>o){ue("KeyframeTrack: Out of order keys.",this,l,o,n),e=!1;break}n=o}if(a!==void 0&&Il(a))for(let l=0,o=a.length;l!==o;++l){let u=a[l];if(isNaN(u)){ue("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Er,r=e.length-1,n=1;for(let l=1;l<r;++l){let o=!1,u=e[l],s=e[l+1];if(u!==s&&(l!==1||u!==e[0]))if(a)o=!0;else{let c=l*i,h=c-i,d=c+i;for(let m=0;m!==i;++m){let f=t[c+m];if(f!==t[h+m]||f!==t[d+m]){o=!0;break}}}if(o){if(l!==n){e[n]=e[l];let c=l*i,h=n*i;for(let d=0;d!==i;++d)t[h+d]=t[c+d]}++n}}if(r>0){e[n]=e[r];for(let l=r*i,o=n*i,u=0;u!==i;++u)t[o+u]=t[l+u];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,ci(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function os(e,t){for(let i=0,a=e.length;i!==a;i+=2)e[i]+=t}function ls(e,t){for(let i=0,a=e.length;i!==a;i+=2)e[i]*=t}Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Zi;var Zt=class extends Xe{constructor(e,t,i){super(e,t,i)}};Zt.prototype.ValueTypeName="bool";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=fi;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Xe{constructor(e,t,i,a){super(e,t,i,a)}};Zs.prototype.ValueTypeName="color";var va=class extends Xe{constructor(e,t,i,a){super(e,t,i,a)}};va.prototype.ValueTypeName="number";var Bu=class extends yi{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,l=this.valueSize,o=(i-t)/(a-t),u=e*l;for(let s=u+l;u!==s;u+=4)$e.slerpFlat(r,0,n,u-l,n,u,o);return r}},tr=class extends Xe{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends Xe{constructor(e,t,i){super(e,t,i)}};Jt.prototype.ValueTypeName="string";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=fi;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Xe{constructor(e,t,i,a){super(e,t,i,a)}};$i.prototype.ValueTypeName="vector";var Iu=class{constructor(e="",t=-1,i=[],a=Al){this.name=e,this.tracks=i,this.duration=t,this.blendMode=a,this.uuid=Et(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,a=1/(e.fps||1);for(let n=0,l=i.length;n!==l;++n)t.push(Nu(i[n]).scale(a));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,n=i.length;r!==n;++r)t.push(Xe.toJSON(i[r]));return a}static CreateFromMorphTargetSequence(e,t,i,a){let r=t.length,n=[];for(let l=0;l<r;l++){let o=[],u=[];o.push((l+r-1)%r,l,(l+1)%r),u.push(0,1,0);let s=bu(o);o=ss(o,1,s),u=ss(u,1,s),!a&&o[0]===0&&(o.push(r),u.push(u[0])),n.push(new va(".morphTargetInfluences["+t[l].name+"]",o,u).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let a=e;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===t)return i[a];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let a={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let u=e[l],s=u.name.match(r);if(s&&s.length>1){let c=s[1],h=a[c];h||(a[c]=h=[]),h.push(u)}}let n=[];for(let l in a)n.push(this.CreateFromMorphTargetSequence(l,a[l],t,i));return n}resetDuration(){let e=this.tracks,t=0;for(let i=0,a=e.length;i!==a;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ku(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return va;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return Zs;case"quaternion":return tr;case"bool":case"boolean":return Zt;case"string":return Jt}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Nu(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ku(e.type);if(e.times===void 0){let a=[],r=[];Mu(e.keys,a,r,"value"),e.times=a,e.values=r}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),ci(e.settings)&&(i.settings={inTangents:vt(e.settings.inTangents,Float32Array),outTangents:vt(e.settings.outTangents,Float32Array)}),i}var Pu=class{constructor(e,t,i){let a=this,r=!1,n=0,l=0,o,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(s){l++,r===!1&&a.onStart!==void 0&&a.onStart(s,n,l),r=!0},this.itemEnd=function(s){n++,a.onProgress!==void 0&&a.onProgress(s,n,l),n===l&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(s){a.onError!==void 0&&a.onError(s)},this.resolveURL=function(s){return s=s.normalize("NFC"),o?o(s):s},this.setURLModifier=function(s){return o=s,this},this.addHandler=function(s,c){return u.push(s,c),this},this.removeHandler=function(s){let c=u.indexOf(s);return c!==-1&&u.splice(c,2),this},this.getHandler=function(s){for(let c=0,h=u.length;c<h;c+=2){let d=u[c],m=u[c+1];if(d.global&&(d.lastIndex=0),d.test(s))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new Pu,Ru=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya="\\[\\]\\.:\\/",Ou=new RegExp("["+ya+"]","g"),Ca="[^"+ya+"]",Uu="[^"+ya.replace("\\.","")+"]",zu=/((?:WC+[\/:])*)/.source.replace("WC",Ca),Fu=/(WCOD+)?/.source.replace("WCOD",Uu),Hu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ca),Vu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ca),ju=new RegExp("^"+zu+Fu+Hu+Vu+"$"),Gu=["material","materials","bones","map"],Wu=class{constructor(e,t,i){let a=i||se.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},se=class Wt{constructor(t,i,a){this.path=i,this.parsedPath=a||Wt.parseTrackName(i),this.node=Wt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,a){return t&&t.isAnimationObjectGroup?new Wt.Composite(t,i,a):new Wt(t,i,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ou,"")}static parseTrackName(t){let i=ju.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=a.nodeName&&a.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let n=a.nodeName.substring(r+1);Gu.indexOf(n)!==-1&&(a.nodeName=a.nodeName.substring(0,r),a.objectName=n)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(i);if(a!==void 0)return a}if(t.children){let a=function(n){for(let l=0;l<n.length;l++){let o=n[l];if(o.name===i||o.uuid===i)return o;let u=a(o.children);if(u)return u}return null},r=a(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)t[i++]=a[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,a=i.objectName,r=i.propertyName,n=i.propertyIndex;if(t||(t=Wt.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let s=i.objectIndex;switch(a){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===s){s=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(s!==void 0){if(t[s]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[s]}}let l=t[r];if(l===void 0){let s=i.nodeName;ue("PropertyBinding: Trying to update property for track: "+s+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(n!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=n}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Wu;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pp=new Float32Array(1),Lp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,Yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ec=`#ifdef USE_BATCHING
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
#endif`,tc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ic=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nc=`#ifdef USE_IRIDESCENCE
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
#endif`,sc=`#ifdef USE_BUMPMAP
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
#endif`,oc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pc=`#define PI 3.141592653589793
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
} // validated`,gc=`vec3 transformedNormal = objectNormal;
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
#endif`,vc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_c=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xc="gl_FragColor = linearToOutputTexel( gl_FragColor );",bc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mc=`#ifdef USE_ENVMAP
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
#endif`,Sc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wc=`#ifdef USE_ENVMAP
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
#endif`,Ac=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ec=`#ifdef USE_ENVMAP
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
#endif`,Dc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ic=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kc=`#ifdef USE_GRADIENTMAP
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
}`,Nc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Oc=`#ifdef USE_ENVMAP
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
#endif`,Uc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vc=`PhysicalMaterial material;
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
#endif`,jc=`uniform sampler2D dfgLUT;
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
}`,Gc=`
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
#endif`,Wc=`#if defined( RE_IndirectDiffuse )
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
#endif`,qc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$c=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,th=`#if defined( USE_POINTS_UV )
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
#endif`,ih=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ah=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nh=`#if defined( USE_MORPHCOLORS )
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
#endif`,sh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oh=`#ifdef USE_MORPHTARGETS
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
#endif`,lh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ch=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fh=`#ifdef USE_NORMALMAP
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
#endif`,ph=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ch=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_h=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ah=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Th=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bh=`float getShadowMask() {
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
}`,Ih=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kh=`#ifdef USE_SKINNING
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
#endif`,Nh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ph=`#ifdef USE_SKINNING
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
#endif`,Lh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zh=`#ifdef USE_TRANSMISSION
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
#endif`,Fh=`#ifdef USE_TRANSMISSION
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
#endif`,Hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qh=`uniform sampler2D t2D;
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
}`,Xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yh=`uniform float backgroundBlurriness;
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
}`,Zh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$h=`#include <common>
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
}`,Kh=`#if DEPTH_PACKING == 3200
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
}`,Qh=`#define DISTANCE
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
}`,ed=`#define DISTANCE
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
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,id=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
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
}`,ad=`uniform vec3 diffuse;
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
}`,nd=`#include <common>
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
}`,sd=`uniform vec3 diffuse;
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
}`,od=`#define LAMBERT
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
}`,ld=`#define LAMBERT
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
}`,ud=`#define MATCAP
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
}`,cd=`#define MATCAP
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
}`,hd=`#define NORMAL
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
}`,dd=`#define NORMAL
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
}`,md=`#define PHONG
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
}`,fd=`#define PHONG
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
}`,pd=`#define STANDARD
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
}`,gd=`#define STANDARD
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
}`,vd=`#define TOON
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
}`,yd=`#define TOON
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
}`,Cd=`uniform float size;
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
}`,_d=`uniform vec3 diffuse;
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
}`,xd=`#include <common>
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
}`,bd=`uniform vec3 color;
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
}`,Md=`uniform float rotation;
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
}`,Sd=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:qu,alphahash_pars_fragment:Xu,alphamap_fragment:Yu,alphamap_pars_fragment:Zu,alphatest_fragment:Ju,alphatest_pars_fragment:$u,aomap_fragment:Ku,aomap_pars_fragment:Qu,batching_pars_vertex:ec,batching_vertex:tc,begin_vertex:ic,beginnormal_vertex:rc,bsdfs:ac,iridescence_fragment:nc,bumpmap_pars_fragment:sc,clipping_planes_fragment:oc,clipping_planes_pars_fragment:lc,clipping_planes_pars_vertex:uc,clipping_planes_vertex:cc,color_fragment:hc,color_pars_fragment:dc,color_pars_vertex:mc,color_vertex:fc,common:pc,defaultnormal_vertex:gc,displacementmap_pars_vertex:vc,displacementmap_vertex:yc,emissivemap_fragment:Cc,emissivemap_pars_fragment:_c,colorspace_fragment:xc,colorspace_pars_fragment:bc,envmap_fragment:Mc,envmap_common_pars_fragment:Sc,envmap_pars_fragment:wc,envmap_pars_vertex:Ac,envmap_physical_pars_fragment:Oc,envmap_vertex:Ec,fog_vertex:Dc,fog_pars_vertex:Tc,fog_fragment:Bc,fog_pars_fragment:Ic,gradientmap_pars_fragment:kc,lightmap_pars_fragment:Nc,lights_lambert_fragment:Pc,lights_lambert_pars_fragment:Lc,lights_pars_begin:Rc,lights_toon_fragment:Uc,lights_toon_pars_fragment:zc,lights_phong_fragment:Fc,lights_phong_pars_fragment:Hc,lights_physical_fragment:Vc,lights_physical_pars_fragment:jc,lights_fragment_begin:Gc,lights_fragment_maps:Wc,lights_fragment_end:qc,lightprobes_pars_fragment:Xc,logdepthbuf_fragment:Yc,logdepthbuf_pars_fragment:Zc,logdepthbuf_pars_vertex:Jc,logdepthbuf_vertex:$c,map_fragment:Kc,map_pars_fragment:Qc,map_particle_fragment:eh,map_particle_pars_fragment:th,metalnessmap_fragment:ih,metalnessmap_pars_fragment:rh,morphinstance_vertex:ah,morphcolor_vertex:nh,morphnormal_vertex:sh,morphtarget_pars_vertex:oh,morphtarget_vertex:lh,normal_fragment_begin:uh,normal_fragment_maps:ch,normal_pars_fragment:hh,normal_pars_vertex:dh,normal_vertex:mh,normalmap_pars_fragment:fh,clearcoat_normal_fragment_begin:ph,clearcoat_normal_fragment_maps:gh,clearcoat_pars_fragment:vh,iridescence_pars_fragment:yh,opaque_fragment:Ch,packing:_h,premultiplied_alpha_fragment:xh,project_vertex:bh,dithering_fragment:Mh,dithering_pars_fragment:Sh,roughnessmap_fragment:wh,roughnessmap_pars_fragment:Ah,shadowmap_pars_fragment:Eh,shadowmap_pars_vertex:Dh,shadowmap_vertex:Th,shadowmask_pars_fragment:Bh,skinbase_vertex:Ih,skinning_pars_vertex:kh,skinning_vertex:Nh,skinnormal_vertex:Ph,specularmap_fragment:Lh,specularmap_pars_fragment:Rh,tonemapping_fragment:Oh,tonemapping_pars_fragment:Uh,transmission_fragment:zh,transmission_pars_fragment:Fh,uv_pars_fragment:Hh,uv_pars_vertex:Vh,uv_vertex:jh,worldpos_vertex:Gh,background_vert:Wh,background_frag:qh,backgroundCube_vert:Xh,backgroundCube_frag:Yh,cube_vert:Zh,cube_frag:Jh,depth_vert:$h,depth_frag:Kh,distance_vert:Qh,distance_frag:ed,equirect_vert:td,equirect_frag:id,linedashed_vert:rd,linedashed_frag:ad,meshbasic_vert:nd,meshbasic_frag:sd,meshlambert_vert:od,meshlambert_frag:ld,meshmatcap_vert:ud,meshmatcap_frag:cd,meshnormal_vert:hd,meshnormal_frag:dd,meshphong_vert:md,meshphong_frag:fd,meshphysical_vert:pd,meshphysical_frag:gd,meshtoon_vert:vd,meshtoon_frag:yd,points_vert:Cd,points_frag:_d,shadow_vert:xd,shadow_frag:bd,sprite_vert:Md,sprite_frag:Sd},q={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q}},envmap:{envMap:{value:null},envMapRotation:{value:new Q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0},uvTransform:{value:new Q}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}}},us={basic:{uniforms:Se([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Se([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Se([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Se([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Se([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new oe(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Se([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Se([q.points,q.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Se([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Se([q.common,q.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Se([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Se([q.sprite,q.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Se([q.common,q.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Se([q.lights,q.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};us.physical={uniforms:Se([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var wd=new Q;wd.set(-1,0,0,0,1,0,0,0,1);var Rp={[Cs]:"LINEAR_TONE_MAPPING",[_s]:"REINHARD_TONE_MAPPING",[xs]:"CINEON_TONE_MAPPING",[bs]:"ACES_FILMIC_TONE_MAPPING",[Ss]:"AGX_TONE_MAPPING",[ws]:"NEUTRAL_TONE_MAPPING",[Ms]:"CUSTOM_TONE_MAPPING"},Op=new Float32Array(16),Up=new Float32Array(9),zp=new Float32Array(4),Fp={[Cs]:"Linear",[_s]:"Reinhard",[xs]:"Cineon",[bs]:"ACESFilmic",[Ss]:"AgX",[ws]:"Neutral",[Ms]:"Custom"},Hp={[ul]:"SHADOWMAP_TYPE_PCF",[cl]:"SHADOWMAP_TYPE_VSM"},Vp={[Cl]:"ENVMAP_MODE_REFRACTION"},jp={[ys]:"ENVMAP_BLENDING_MULTIPLY",[vl]:"ENVMAP_BLENDING_MIX",[yl]:"ENVMAP_BLENDING_ADD"},Ad=new Q;Ad.set(-1,0,0,0,1,0,0,0,1);var Gp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ed=[["auto","\uC790\uB3D9","Auto"],["ice","\uBE59\uC815","Glacial"],["slate","\uD604\uBB34\uC554","Basalt"],["steel","\uB2E8\uC870 \uAE08\uC18D","Forged steel"],["brass","\uD669\uB3D9","Brass"],["coal","\uC6A9\uC554\uC11D","Cinder"],["silk","\uBE44\uB2E8","Silk"],["mist","\uC548\uAC1C","Mist"],["light","\uBC1C\uAD11","Light"]];function Dd(e,t){if(e.finish&&e.finish!=="auto")return e.finish;let i=e.type,a=t.cast?.theme;return["lightning","beam","embers"].includes(i)?"light":["nova","seal","helix","slash"].includes(i)?"mist":["sword","hook","chime","cross"].includes(i)?a==="sun"?"brass":"steel":["moth","petal","card"].includes(i)?"silk":["glacier","shards"].includes(i)||a==="frost"?"ice":i==="basalt"?"slate":a==="ember"||a==="blood"?"coal":a==="sun"?"brass":"ice"}function Td(e,t,i){if(t.look==="classic")return new Hs({color:e.color,vertexColors:!0,side:ea,transparent:!0,depthWrite:!1,blending:ml,toneMapped:!1});let[a,r,n,l,o,u]={ice:[11324895,.41,.23,.113,.94,.012],steel:[9475733,.85,.91,.265,1,0],brass:[12222527,.87,.88,.32,1,0],slate:[5065545,.97,.09,.82,1,0],coal:[1444875,.985,.19,.75,1,.24],silk:[12687220,.33,.17,.48,.97,0],mist:[7567742,.45,.22,.45,.31,.11],light:[16770762,.14,.11,.32,.86,.72]}[i],s=new oe(e.color).lerp(new oe(a),r),c=new xu({vertexColors:!0,color:s,metalness:n,roughness:e.roughness??l,side:ea,opacity:o,transparent:o<.9,depthWrite:o>=.9,emissive:new oe(e.color),emissiveIntensity:u*(e.glow??1)+Math.max(0,(e.glow??1)-1)*.09});return c.transparent||(c.opacity=1),c.userData.finish=i,c}function Bd(e,t,i){let a=t>>>0,r=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,n=[],l=[];function o(h,d,m,f,p=f,v=f){n.push(...h,...d,...m);for(let y of[f,p,v]){let _=Math.max(.04,Math.min(1,y));l.push(...i==="ice"?[_**1.75,_**1.12,_**.68]:[_,_*.98,_*.94])}}function u(h,d,m,f,p,v=p){o(h,d,f,p,p,v),o(d,m,f,p,v,v)}let s=e==="sword";if(e==="basalt"){let h=new Ws(1,3),d=h.attributes.position;for(let m=0;m<d.count;m++){let f=d.getX(m),p=d.getY(m),v=d.getZ(m),y=.5+.25*Math.sin(4*f+7*p+t)*Math.cos(v*13)+.17*Math.cos(7*f+11*v+t)+.08*Math.sin(17*p-19*v),_=.8+.27*y;n.push(f*_,p*_,v*_);let C=.28+.52*y+.15*p;l.push(C,C*.97,C*.9)}h.dispose()}else if(s){let h=[[-.47,.055,.046],[-.38,.142,.076],[-.26,.106,.048],[.58,.066,.034],[.87,.001,.001]].map(([d,m,f])=>[[-m,d,0],[-.57*m,d,f*.81],[0,d,f],[.57*m,d,f*.81],[m,d,0],[.57*m,d,-f*.81],[0,d,-f],[-.57*m,d,-f*.81]]);for(let d=0;d<4;d++)for(let m=0;m<8;m++){let f=(m+1)%8;u(h[d][m],h[d+1][m],h[d+1][f],h[d][f],[.98,.42,.6,.94][m%4])}for(let[d,m,f,p]of[[0,-.58,.035,.19],[0,-.415,.28,.026],[0,-.755,.062,.039],[-.26,-.4,.022,.05],[.26,-.4,.022,.05]]){let v=new vu(f*2,p*2,.075).toNonIndexed().translate(d,m,0),y=v.attributes.position.array;for(let _=0;_<y.length;_+=9)o(y.slice(_,_+3),y.slice(_+3,_+6),y.slice(_+6,_+9),m===-.58?.16:.69);v.dispose()}}else{let h=e==="basalt"||i==="slate"||i==="coal",d=h?13:6,m=r()*6.28,f=Array.from({length:d},(y,_)=>[m+6.283185*_/d+r()*.16,.76+.24*r(),r()-.5]),p=h?[[-.95,.42],[-.55,.95],[.12,1],[.74,.82],[1,.37]]:[[-1,.19],[-.78,.68],[-.26,.96],[.43,.91],[.63,.77],[.95,.15],[1,.014]],v=p.map(([y,_],C)=>f.map(([x,w,g])=>{let b=w*_*(h?.76+.35*r():.92+.08*r()),M=y+(C>0&&C<p.length-1?g*(h?.58:.27):0);return[Math.cos(x)*b+.23*y,M,Math.sin(x)*b+.09*y]}));for(let y=0;y<v.length-1;y++)for(let _=0;_<d;_++){let C=(_+1)%d,x=v[y][_],w=v[y][C],g=v[y+1][C],b=v[y+1][_],M=h?.35+r()*.6:.13+.45*y/p.length+.25*r();if(u(x,b,g,w,M,Math.min(1,M+.22*r())),!h&&y>=1&&y<=4){let A=(S,D)=>x.map((B,F)=>((1-D)*((1-S)*B+S*w[F])+D*((1-S)*b[F]+S*g[F]))*(F===1?1:1.008));for(let S=0;S<4;S++){let D=r()*.88,B=r()*.7;o(A(D,B),A(D+.023,B),A(D+.11,B+.18+r()*.1),.91)}}}for(let y=0;y<d;y++)for(let _ of[0,v.length-1])o(v[_][y],v[_][(y+1)%d],[_?.23:-.23,_?1:-1,_?.09:-.09],.82)}let c=new Yt;return c.setAttribute("position",new ke(n,3)),c.setAttribute("color",new ke(l,3)),c}var Js=[["bladecraft","\uAC80\uC220","Bladecraft"],["archery","\uD22C\uC0AC\uCCB4","Ballistics"],["terrain","\uC9C0\uD615","Terrain"],["aerial","\uACF5\uC911 \uACF5\uACA9","Aerial"],["familiars","\uC18C\uD658","Familiars"],["support","\uC218\uD638\uC640 \uD68C\uBCF5","Restoration"],["riftcraft","\uACF5\uAC04 \uC65C\uACE1","Spatial"],["wild","\uC790\uC5F0","Wild"],["raid","\uBCF4\uC2A4 \uD328\uD134","Raid"]],$s=[[["shears","\uC30D\uC6D4 \uAC00\uC704","Moon Shears",2,"moon","sword",1.7,"\uB450 \uAC80\uC774 \uB192\uC774\uB97C \uBC14\uAFD4 \uC5C7\uAC08\uB9B0 \uB4A4 \uB2E4\uC2DC \uBC8C\uC5B4\uC9D1\uB2C8\uB2E4.","Cross and reopen"],["harpoon","\uC0AC\uC2AC \uAC08\uACE0\uB9AC","Tether Hook",3,"blood","hook",2.1,"\uC138 \uAC08\uACE0\uB9AC\uAC00 \uB0A0\uC544\uAC00 \uC7A0\uC2DC \uBA48\uCD98 \uB4A4 \uBE60\uB974\uAC8C \uB3CC\uC544\uC635\uB2C8\uB2E4.","Cast, hold and retract"],["vaultedge","\uB4A4\uC9D1\uD78C \uAC80\uC0B0","Vaulting Edge",7,"sun","sword",2.4,"\uB4A4\uCABD\uC5D0\uC11C \uCE7C\uB0A0\uC774 \uC19F\uC544 \uBA38\uB9AC \uC704\uB97C \uB118\uC5B4 \uAF42\uD799\uB2C8\uB2E4.","Overhead blade vault"],["riposte","\uAC70\uC6B8 \uBC18\uACA9","Mirror Riposte",4,"frost","sword",2,"\uC591\uCABD\uC5D0\uC11C \uCE7C\uC744 \uBAA8\uC544 \uB9C9\uACE0 \uC55E\uC73C\uB85C \uCC0C\uB985\uB2C8\uB2E4.","Brace then thrust"],["razorline","\uD1B1\uB2C8 \uD589\uC9C4","Serrated March",9,"ember","hook",2.7,"\uC9C0\uBA74\uC744 \uC2A4\uCE58\uB294 \uD1B1\uB0A0\uC774 \uC88C\uC6B0\uB85C \uBC88\uAC08\uC544 \uD291\uB2C8\uB2E4.","Alternating saw skips"],["scabbard","\uC5F4\uB450 \uCE7C\uC9D1","Twelve Scabbards",12,"void","sword",3.1,"\uACF5\uC911\uC5D0 \uCE7C\uC744 \uC6D0\uD615\uC73C\uB85C \uC815\uB82C\uD558\uACE0 \uD55C \uC810\uC73C\uB85C \uCC0C\uB985\uB2C8\uB2E4.","Crown of plunging steel"]],[["skipshot","\uC218\uBA74 \uB3C4\uD0C4","Stone Skipper",5,"tide","basalt",2.3,"\uBB3C\uC218\uC81C\uBE44\uCC98\uB7FC \uB124 \uBC88 \uD280\uBA70 \uC810\uCC28 \uB0AE\uC544\uC9D1\uB2C8\uB2E4.","Four diminishing skips"],["corkscrew","\uC1A1\uACF3 \uBE44\uD589","Awl Flight",5,"thunder","comet",2.2,"\uBE44\uD589 \uC911 \uB098\uC120 \uD3ED\uC774 \uC810\uC810 \uC881\uC544\uC9D1\uB2C8\uB2E4.","Tapering corkscrew"],["hourarrow","\uBAA8\uB798\uC2DC\uACC4 \uD654\uC0B4","Hourglass Volley",10,"sun","sword",2.4,"\uB450 \uBD80\uCC44\uAF34\uC774 \uC911\uAC04\uC5D0\uC11C \uAD50\uCC28\uD55C \uB4A4 \uBC18\uB300\uD3B8\uC73C\uB85C \uD37C\uC9D1\uB2C8\uB2E4.","Hourglass crossing"],["bankshot","\uC9C1\uAC01 \uBC18\uC0AC","Corner Bank",6,"forest","comet",1.9,"\uC591\uC606\uC758 \uAC00\uC0C1 \uBCBD\uC5D0\uC11C \uAEBE\uC5EC \uBAA9\uD45C\uC120\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4.","Bank off side planes"],["salvo","\uC228\uC740 \uC77C\uC81C\uC0AC\uACA9","Delayed Salvo",8,"moon","chime",2.9,"\uC5B4\uAE68 \uC606\uC5D0 \uB5A0\uC624\uB978 \uBC1C\uC0AC\uCCB4\uAC00 \uD558\uB098\uC529 \uAC00\uC18D\uD569\uB2C8\uB2E4.","Float then accelerate"],["seekerpods","\uCD94\uC801 \uC528\uBC29","Seeker Pods",11,"venom","bud",2.8,"\uBAA8\uCCB4\uAC00 \uB0A0\uC544\uAC00\uBA70 \uC791\uC740 \uC528\uB97C \uD758\uB9AC\uACE0 \uC528\uAC00 \uC885\uC810\uC73C\uB85C \uBAA8\uC785\uB2C8\uB2E4.","Release and reconverge"]],[["fault","\uC9C0\uAC01 \uBD09\uD569\uC120","Fault Stitch",18,"ember","basalt",3.1,"\uAC08\uB77C\uC9C4 \uB450 \uC904\uC758 \uBC14\uC704\uAC00 \uC911\uC559\uC120\uC744 \uD5A5\uD574 \uC19F\uC2B5\uB2C8\uB2E4.","Two ridges closing"],["icegate","\uBE59\uD558\uC758 \uD131","Glacial Jaws",14,"frost","glacier",3.2,"\uBAA9\uD45C \uC591\uCABD\uC758 \uBE59\uC8FC\uAC00 \uC704\uB85C \uAE30\uC6B8\uBA70 \uB2EB\uD799\uB2C8\uB2E4.","Ice jaws close"],["geysers","\uC628\uCC9C \uBD84\uCD9C","Spring Vents",9,"tide","helix",3,"\uACA9\uC790 \uC704\uC5D0\uC11C \uBB3C\uAE30\uB465\uC774 \uB300\uAC01\uC120 \uC21C\uC11C\uB85C \uD130\uC9D1\uB2C8\uB2E4.","Diagonal geyser wave"],["steps","\uD751\uC694 \uACC4\uB2E8","Obsidian Stair",12,"void","basalt",3.3,"\uC804\uBC29\uC73C\uB85C \uACC4\uB2E8\uC774 \uCC28\uB840\uCC28\uB840 \uC0C1\uC2B9\uD569\uB2C8\uB2E4.","Ascending stairway"],["quarry","\uBD80\uC720 \uCC44\uC11D\uC7A5","Sky Quarry",10,"sun","basalt",3,"\uB545\uC5D0\uC11C \uB3CC\uC744 \uBF51\uC544 \uB744\uC6B4 \uB4A4 \uBAA9\uD45C\uB85C \uB358\uC9D1\uB2C8\uB2E4.","Lift and hurl rubble"],["calyx","\uC11D\uD654 \uAF43\uBC1B\uCE68","Stone Calyx",16,"forest","glacier",2.9,"\uC774\uC911 \uACE0\uB9AC\uC758 \uC554\uC8FC\uAC00 \uBC14\uAE65\uCABD\uC73C\uB85C \uD53C\uC5B4\uB0A9\uB2C8\uB2E4.","Two tiers of rising spires"]],[["hailwheel","\uC6B0\uBC15 \uC218\uB808\uBC14\uD034","Hail Wheel",18,"frost","glacier",3.4,"\uC6B0\uBC15\uC774 \uC6D0\uC744 \uB530\uB77C \uCC28\uB840\uB85C \uB099\uD558\uD569\uB2C8\uB2E4.","Clockwise hailfall"],["anvil","\uD558\uB298 \uB300\uC7A5\uAC04","Sky Forge",6,"ember","basalt",2.9,"\uC138 \uC30D\uC758 \uBC14\uC704\uAC00 \uCDA9\uB3CC\uD55C \uB4A4 \uC9C0\uBA74\uC73C\uB85C \uB0B4\uB824\uCE69\uB2C8\uB2E4.","Paired aerial collisions"],["combrain","\uBE57\uC0B4 \uD3ED\uC6B0","Slant Rain",18,"tide","comet",2.7,"\uAE30\uC6B8\uC5B4\uC9C4 \uC138 \uC904\uC758 \uBE44\uAC00 \uB4A4\uC5D0\uC11C \uC55E\uC73C\uB85C \uD6D1\uC2B5\uB2C8\uB2E4.","Three rain curtains"],["sunfall","\uC11D\uC591\uC758 \uD30C\uD3B8","Sunset Fragments",13,"sun","star",3.1,"\uD0DC\uC591\uD575\uC774 \uC815\uC810\uC5D0\uC11C \uAC08\uB77C\uC838 \uBCC4\uC744 \uC3DF\uC2B5\uB2C8\uB2E4.","Apex star shower"],["boltgrid","\uCC9C\uB465 \uACA9\uC790","Thunder Tiles",16,"thunder","lightning",3.5,"4\xD74 \uACA9\uC790\uC5D0 \uBC88\uAC1C\uAC00 \uBC14\uB451\uD310 \uC21C\uC11C\uB85C \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4.","Alternating storm tiles"],["phalanx","\uBE44\uC775 \uCC3D\uC9C4","Winged Lances",12,"moon","sword",2.5,"V\uC790 \uCC3D\uC9C4\uC774 \uD65C\uACF5\uD55C \uB4A4 \uC77C\uC81C\uD788 \uAE09\uAC15\uD558\uD569\uB2C8\uB2E4.","V formation dive"]],[["swallows","\uC81C\uBE44 \uADC0\uD658","Swallow Flight",7,"tide","moth",3.4,"\uC0C8 \uB5BC\uAC00 \uB450 \uBB34\uB9AC\uB85C \uAC08\uB77C\uC838 \uD06C\uAC8C \uB3CC\uC544\uC635\uB2C8\uB2E4.","Forking return flock"],["lanterns","\uBC18\uB527\uBD88 \uC21C\uCC30","Lantern Patrol",12,"forest","bud",3.7,"\uBC18\uB527\uBD88\uC774 \uC11C\uB85C \uB2E4\uB978 \uB192\uC774\uB85C \uB5A0\uC62C\uB77C \uC21C\uCC30\uD569\uB2C8\uB2E4.","Firefly patrol"],["beehive","\uBC8C\uC9D1 \uC9C0\uD718\uC790","Hive Conductor",13,"venom","moth",3.8,"\uC120\uB450\uB97C \uB530\uB77C \uC791\uC740 \uB0A0\uAC1C\uB4E4\uC774 \uC5F0\uC18D\uC73C\uB85C \uCD9C\uACA9\uD569\uB2C8\uB2E4.","Queen launches scouts"],["wisparch","\uB4F1\uBD88 \uB2E4\uB9AC","Lantern Arch",11,"sun","chime",3.5,"\uB4F1\uBD88\uC774 \uBB3C\uACB0\uCE58\uBA70 \uACF5\uC911\uC5D0 \uC544\uCE58\uD615 \uB2E4\uB9AC\uB97C \uB9CC\uB4ED\uB2C8\uB2E4.","Floating lantern bridge"],["shoal","\uC720\uB9AC \uBB3C\uACE0\uAE30 \uB5BC","Glass Shoal",15,"frost","shards",3.2,"\uBB3C\uACE0\uAE30 \uB5BC\uAC00 \uAD7D\uC774\uCE58\uB294 \uB300\uD615\uC73C\uB85C \uD5E4\uC5C4\uCE69\uB2C8\uB2E4.","Undulating school"],["seraph","\uC0C8\uBCBD\uC758 \uB0A0\uAC1C","Aurora Wings",14,"moon","petal",3.3,"\uC5B4\uAE68 \uB4A4\uC5D0 \uB450 \uB0A0\uAC1C\uAC00 \uD3BC\uCCD0\uC84C\uB2E4\uAC00 \uC811\uD799\uB2C8\uB2E4.","Paired unfolding wings"]],[["triage","\uC138 \uAC08\uB798 \uCE58\uC720","Triage Stream",12,"forest","cross",3,"\uC138 \uC9C0\uC810\uC73C\uB85C \uCE58\uC720\uC758 \uD45C\uC2DD\uC774 \uB124 \uCC28\uB840 \uB0A0\uC544\uAC11\uB2C8\uB2E4.","Three allies, four pulses"],["reliquary","\uC720\uB9AC \uC131\uC18C","Glass Sanctuary",6,"frost","card",3.6,"\uC721\uAC01\uD615 \uBC29\uD328\uBCBD\uC774 \uC62C\uB77C\uC640 \uC548\uCABD\uC73C\uB85C \uBAA8\uC785\uB2C8\uB2E4.","Six closing panels"],["rebound","\uBC18\uC0AC \uC218\uD638\uC9C4","Rebound Ward",10,"sun","star",2.6,"\uBC16\uC5D0\uC11C \uB0A0\uC544\uC628 \uBCC4\uC774 \uACB0\uACC4\uC5D0 \uB2FF\uC544 \uB418\uD295\uAE41\uB2C8\uB2E4.","Reflect incoming stars"],["renewal","\uB2E4\uC2DC \uD53C\uB294 \uC228","Breath of Renewal",9,"forest","petal",3.2,"\uBC14\uB2E5 \uAF43\uC78E\uC774 \uC19F\uC544\uC62C\uB77C \uBA38\uB9AC \uC704\uC5D0\uC11C \uD569\uCCD0\uC9D1\uB2C8\uB2E4.","Petals gather overhead"],["bellward","\uC815\uD654\uC758 \uC131\uC885","Cleansing Bells",5,"moon","chime",3.4,"\uB2E4\uC12F \uC885\uC774 \uC2DC\uC804\uC790 \uCABD\uC73C\uB85C \uD754\uB4E4\uB9AC\uBA70 \uB0B4\uB824\uC635\uB2C8\uB2E4.","Inward bell pendulums"],["lifeweave","\uC0DD\uBA85 \uC2E4\uD0C0\uB798","Lifeweave",8,"blood","cross",2.9,"\uB450 \uC904\uC758 \uD68C\uBCF5 \uD45C\uC2DD\uC774 \uC11C\uB85C \uAC10\uAE30\uBA70 \uB3CC\uC544\uC635\uB2C8\uB2E4.","Braided inward healing"]],[["lemniscate","\uBB34\uD55C \uB9E4\uB4ED","Infinity Knot",8,"void","star",3.5,"\uBCC4\uC774 \uC138\uB85C\uB85C \uB4A4\uD2C0\uB9B0 \uD314\uC790 \uADA4\uB3C4\uB97C \uBC18\uBCF5\uD569\uB2C8\uB2E4.","Twisted figure eight"],["eclipse","\uC77C\uC2DD\uC758 \uBB38","Eclipse Gate",12,"moon","card",3.4,"\uC138\uB85C \uACE0\uB9AC\uAC00 \uD68C\uC804\uD558\uBA70 \uC548\uCABD\uC73C\uB85C \uB2EB\uD799\uB2C8\uB2E4.","Vertical iris closing"],["slingshot","\uC911\uB825 \uC0C8\uCD1D","Gravity Sling",5,"void","basalt",2.8,"\uC911\uAC04 \uC9C0\uC810\uC744 \uD06C\uAC8C \uB3CC\uC544 \uAC00\uC18D\uD558\uBA70 \uD295\uACA8 \uB098\uAC11\uB2C8\uB2E4.","Orbital slingshot"],["rewind","\uC2DC\uAC04 \uC5ED\uB958","Reverse Current",7,"tide","bud",3,"\uAC10\uC18D \uD6C4 \uADA4\uC801\uC744 \uAC70\uC2AC\uB7EC \uC2DC\uC791\uC810\uC73C\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4.","Trace a path backwards"],["prism","\uCC28\uC6D0 \uBD84\uAD11","Prism Refraction",9,"thunder","shards",2.7,"\uD55C \uC810\uC5D0\uC11C \uAD74\uC808\uB41C \uBE5B\uC774 \uC218\uC9C1 \uBD80\uCC44\uAF34\uB85C \uAC08\uB77C\uC9D1\uB2C8\uB2E4.","Vertical refracted fan"],["mobius","\uB4A4\uC9D1\uD78C \uADA4\uB3C4","Inverted Orbit",16,"blood","hook",3.7,"\uC548\uCABD\uACFC \uBC14\uAE65\uCABD\uC744 \uB9DE\uBC14\uAFB8\uBA70 \uBE44\uD2C0\uB9B0 \uACE0\uB9AC\uB97C \uB3D5\uB2C8\uB2E4.","Half-twist orbit"]],[["thicket","\uAC00\uC2DC \uC6B8\uD0C0\uB9AC","Thorn Thicket",16,"venom","hook",3.1,"\uAC00\uC2DC \uB369\uAD74\uC774 \uC88C\uC6B0\uB85C \uC11C\uB85C \uC5BD\uD600 \uBCBD\uC744 \uB9CC\uB4ED\uB2C8\uB2E4.","Interwoven hedge"],["dandelion","\uBBFC\uB4E4\uB808 \uD45C\uB958","Dandelion Drift",17,"forest","petal",4,"\uD55C \uC1A1\uC774\uC5D0\uC11C \uC528\uC557\uC774 \uD769\uC5B4\uC838 \uBC14\uB78C\uC744 \uD0C0\uACE0 \uAC11\uB2C8\uB2E4.","Windborne seed release"],["tidepool","\uB2EC\uBB3C \uC6C5\uB369\uC774","Moonpool",12,"tide","bud",3.2,"\uBB3C\uC774 \uC548\uCABD\uC73C\uB85C \uBE60\uC84C\uB2E4\uAC00 \uC911\uC559\uC5D0\uC11C \uCE58\uC19F\uC2B5\uB2C8\uB2E4.","Drain then surge"],["leafstorm","\uB099\uC5FD \uC18C\uB098\uAE30","Autumn Spiral",20,"sun","petal",3.7,"\uB098\uBB47\uC78E\uC774 \uD754\uB4E4\uB9AC\uBA70 \uBE44\uC2A4\uB4EC\uD788 \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4.","Fluttering leaf fall"],["wildfire","\uC0B0\uBD88 \uC804\uC120","Fireline",13,"ember","bud",3,"\uBD88\uC528\uAC00 \uAD7D\uC774\uCE58\uB294 \uD6A1\uB300\uB97C \uC774\uB8E8\uC5B4 \uC804\uC9C4\uD569\uB2C8\uB2E4.","Advancing brush fire"],["rootstar","\uBFCC\uB9AC \uBCC4\uC790\uB9AC","Root Constellation",10,"forest","helix",3.5,"\uBCC4 \uBAA8\uC591\uC758 \uB2E4\uC12F \uAC08\uB798 \uBFCC\uB9AC\uAC00 \uB450 \uCC28\uB840 \uBED7\uC5B4\uAC11\uB2C8\uB2E4.","Five roots, two waves"]],[["safeclock","\uBE48 \uC2DC\uACC4\uD310","Broken Clock",11,"thunder","comet",3.5,"\uD55C \uCE78\uC744 \uBE44\uC6B4 \uC5F4\uD55C \uBC29\uD5A5\uC5D0\uC11C \uACF5\uACA9\uC774 \uC881\uD600\uC9D1\uB2C8\uB2E4.","Twelve sectors, one safe gap"],["spiralcage","\uB098\uC120 \uAC10\uC625","Helix Prison",16,"blood","sword",3.6,"\uBAA9\uD45C\uB97C \uD3EC\uC704\uD55C \uAC80\uC774 \uD68C\uC804\uD558\uBA70 \uC548\uCABD\uC73C\uB85C \uC881\uD600\uC9D1\uB2C8\uB2E4.","Shrinking blade prison"],["checker","\uAD50\uCC28 \uD3ED\uC1C4","Checkered Ruin",16,"ember","basalt",3.9,"\uB450 \uBC88\uC758 \uAD50\uCC28 \uD30C\uB3D9\uC774 \uACA9\uC790 \uBC14\uB2E5\uC744 \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4.","Two alternating floor waves"],["fallcrown","\uCD94\uB77D \uC655\uAD00","Falling Crown",13,"sun","sword",3.9,"\uACF5\uC911 \uC655\uAD00\uC5D0\uC11C \uC5F4\uB450 \uC790\uB8E8 \uAC80\uC774 \uC6D0\uD615\uC73C\uB85C \uB099\uD558\uD569\uB2C8\uB2E4.","Descending sword crown"],["scissors","\uC2EC\uD310\uC758 \uD611\uACE1","Judgment Canyon",14,"frost","glacier",4,"\uB450 \uC904\uC758 \uC5BC\uC74C\uBCBD\uC774 \uC55E\uC5D0\uC11C\uBD80\uD130 \uB9DE\uBB3C\uB9AC\uBA70 \uC870\uC785\uB2C8\uB2E4.","Zipping ice walls"],["eventide","\uD669\uD63C \uD3ED\uC2EC","Dusk Collapse",19,"void","star",4.2,"\uC911\uC559\uC5D0\uC11C \uC5F4\uC5EC\uB35F \uBCC4\uC774 \uC19F\uC544 \uD37C\uC9C4 \uB4A4 \uC678\uACFD\uC73C\uB85C \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4.","Eighteen star detonation"]]],Ks=$s.flat(),Ci=e=>Js[$s.findIndex(t=>t.some(i=>i[0]===e))],ir=e=>["seekerpods","sunfall","beehive","prism","dandelion","fallcrown","eventide"].includes(e),Wp="vaultedge skipshot quarry geysers steps fault icegate calyx hailwheel anvil combrain sunfall boltgrid phalanx wisparch renewal bellward tidepool leafstorm checker fallcrown scissors eventide".split(" "),Ht=Math.PI*2,{sin:ae,cos:ce,abs:ji}=Math,pt=e=>Math.max(0,Math.min(1,e));function sa(e,t){let{mode:i,shots:a}=e,r=t/(a-1);if(ir(i)){if(i==="beehive"||i==="dandelion"||i==="seekerpods"){let o=.22+.29*(t-1)/(a-2);return t?[o,o+.31]:[.08,.7]}return t?[.42,.79]:[.08,.42]}let n=0,l=.64;return["fault","icegate","steps","scissors","razorline","salvo","hailwheel","thicket","lanterns"].includes(i)&&(n=.35*r,l=.34),["checker","boltgrid"].includes(i)&&(n=(t+Math.floor(t/4))%2*.34,l=.32),["combrain","anvil","triage","rootstar"].includes(i)&&(n=Math.floor(t/(i==="combrain"?6:i==="anvil"?2:i==="triage"?3:5))*.12,l=.34),i==="geysers"&&(n=(t%3+Math.floor(t/3))*.085,l=.33),[.1+n,.1+n+l]}function Id(e,t,i){let{mode:a,range:r,radius:n,shots:l,altitude:o}=e,u=t/(l-1),s=u*2-1,c=Ht*t/l,h=t%2?1:-1,d=Math.floor(t/2),m=ae(i*Math.PI),f=i*Ht,p=0,v=1.12,y=-r*i,_=(x,w,g=0)=>{p=x*ae(w),y=g-x*ce(w)};if(ir(a)){let x=w=>a==="sunfall"||a==="fallcrown"?[0,1.12+(o-1.12)*w,-r*w]:a==="beehive"?[n*.48*ae(w*Ht),1.5+ae(w*Math.PI),-r*.45*w]:a==="dandelion"?[0,.12+1.6*w,0]:[0,1.12,-r*w*(a==="prism"?.5:1)];if(!t)[p,v,y]=x(i);else{let[w,g]=sa(e,0),b=x((sa(e,t)[0]-w)/(g-w)),M=Ht*(t-1)/(l-1);p=b[0],v=b[1],y=b[2],a==="prism"&&(p+=n*i*ce(M),v+=n*.51*i*ae(M),y-=r*i/2),(a==="fallcrown"||a==="sunfall")&&(p+=n*ae(M)*(a==="fallcrown"?m*1.4+i:i),y+=n*ce(M)*i,v=o*(1-i*i)),a==="eventide"&&(p+=n*1.7*i*ae(M+f*.24),y+=n*1.7*i*ce(M+f*.24),v=1.12*(1-i)+o*m),a==="beehive"&&(p=p*(1-i)+n*ae(M)*m,y+=(-r-y)*i,v+=.55*ae(M)*m-i*.65),a==="dandelion"&&(p+=n*(ae(M)*i+.19*ae(2*f+M)*m),y-=r*i,v+=m*(1+ce(M))-.35*i),a==="seekerpods"&&(p+=n*m*ae(M),y+=(-r-y)*i,v+=m*(.32+.68*ce(M)))}}else switch(a){case"shears":p=h*n*ce(f),v+=h*.52*ae(f),y=-r*.4*m;break;case"harpoon":{let x=pt(i/.4)-pt((i-.61)/.39)**2;y=-r*x,p=n*s*x;break}case"vaultedge":p=n*s,v=1-i+o*m,y=r*(.2-1.2*i);break;case"riposte":p=n*h*(1-.9*pt(i*2)),y=-r*(.1*i+.9*pt((i-.53)/.47)),v+=.42*(d-.5);break;case"razorline":p=n*h*m,y=-r*(t+i)/l,v=.17+.74*m;break;case"scabbard":_(n*(1-pt((i-.4)/.6)),c+.63*i,-r*i*i),v=1.3+1.4*m;break;case"skipshot":p=n*s*i,v=.16+.49*o*ji(ae(f*2))*(1-i);break;case"corkscrew":p=n*(1-i)*ae(c+3*f),v+=n*.48*(1-i)*ce(c+3*f);break;case"hourarrow":p=n*s*(1-2*i),v+=.55*h*m;break;case"bankshot":p=h*n*(1-ji(2*i-1))*(.58+d*.23),v+=.3*s;break;case"salvo":p=s*n*(1-i),v+=.65*m,y=-r*i**3;break;case"fault":p=h*n*(1-.85*i),v=o*.28*m,y=-r*(d+1)/9;break;case"icegate":p=h*n*(1-.67*i),v=o*.42*i,y=-r+n*(d-3)/3;break;case"geysers":p=n*(t%3-1),y=-r+n*(Math.floor(t/3)-1),v=.43*o*m;break;case"steps":p=h*n*.22,y=-r*(t+1)/l,v=o*.6*u*i;break;case"quarry":_(n*(1-i),c,-r*i*i),v=.15+o*m;break;case"calyx":_(n*(h>0?1:.58)*i,c,-r),v=o*(.37+h*.14)*m;break;case"hailwheel":_(n,c,-r),v=o*(1-i*i);break;case"anvil":p=h*n*(1-pt(2*i)),y=-r+n*(d-1),v=o*(1-pt((i-.45)/.55)**2);break;case"combrain":p=n*(t%6/2.5-1)+1-i,y=-r+n*(Math.floor(t/6)-1),v=o*(1-i);break;case"boltgrid":case"checker":p=n*(t%4-1.5)*.65,y=-r+n*(Math.floor(t/4)-1.5)*.65,v=a==="boltgrid"?o*(1-i)**2:.34*o*m;break;case"phalanx":p=n*h*(d+1)/6,y=-r*i+n*d/6,v=o*(1-i**4);break;case"swallows":p=h*n*m*(1+.4*d),y=-r*m,v+=.52*ae(2*f+c)*m;break;case"lanterns":_(n*(.5+.44*u),c+f*(1+.2*h),-r*.5*i),v=.25+(1+u)*m;break;case"wisparch":p=n*s*i,y=-r*i,v=.4+o*(1-s*s)*i;break;case"shoal":p=n*(.67*ae(f+.65*u)+s*.4),v+=.47*ae(2*f+c),y+=n*u;break;case"seraph":p=n*h*(1+d/6)*m,y=-.42*ce(c)-.25,v+=m*(d-2)*.43;break;case"triage":p=(t%3-1)*n*i,v+=m*(.62+d*.32),y=-r*i*(t%3===1?1:.72);break;case"reliquary":_(n*(1-.52*i*i),c),v=.12+1.51*pt(i*3);break;case"rebound":_(n*(.42+ji(2*i-1)),c),v+=.54*ae(c)*m;break;case"renewal":_(n*(1-i),c+f*.42),v=.1+o*.63*i;break;case"bellward":_(n*(.68+.29*ce(f*2)),c),v=o*(1-i)+.43;break;case"lifeweave":y=-r*(1-i),p=n*(1-i)*ce(c+f*1.5),v+=.64*ae(c+f*1.5);break;case"lemniscate":p=n*ae(f+c),y=-r*.5+n*.62*ae(2*(f+c)),v+=.6*ce(f+c);break;case"eclipse":p=n*(1-i)*ae(c+f),v+=n*(1-i)*ce(c+f),y=-r;break;case"slingshot":p=n*m*ae(f*1.4+c),y=-r*i+n*.48*m*ce(f*1.4+c),v+=m;break;case"rewind":p=n*s*ae(Math.PI*m),y=-r*m,v+=.46*m;break;case"mobius":_(n*(1+.32*h*ce((f+c)*.5)),c+f,-r*.5),v+=.73*h*ae((f+c)*.5);break;case"thicket":p=n*s+.35*h*ae(f),y=-r+.33*ce(f),v=2.4*i;break;case"tidepool":_(n*(1-i)**2,c+f*.38,-r),v=.12+o*i**4;break;case"leafstorm":p=n*s+.43*ae(f*2+c),y=-r*i+.72*ce(c),v=o*(1-i)+.23*ae(c+3*f)*m;break;case"wildfire":p=n*s,y+=.7*m*ce(c*2),v=.23+.39*ji(ae(f*2+c));break;case"rootstar":_(n*i,Ht*(t%5)/5+.21*ae(f)+.45*Math.floor(t/5),-r),v=.12*i;break;case"safeclock":_(n*(1.7-1.4*i),Ht*(t+1)/12,-r),v=.6;break;case"spiralcage":_(n*(1.65-1.45*i),c+f,-r),v+=.69*ce(3*c+f);break;case"scissors":p=h*n*(1-.9*i),y=-r*(d+1)/7,v=o*.35*m;break;default:throw Error("Unknown trajectory "+a)}let C=e.heading*Math.PI/180;return[p*ce(C)-y*ae(C),v,y*ce(C)+p*ae(C)]}var rr=[["loom","\uAC08\uB300\uB0A0 \uC9C1\uC870","Reed Loom",4,"forest","hook",2.8,"\uC804\uC9C4\uD558\uBA70 \uAC08\uACE0\uB9AC \uB0A0\uC774 \uAD50\uCC28\uD569\uB2C8\uB2E4.","moving channel","sweep"],["driftglass","\uC720\uBE59 \uB4F1\uB300","Driftglass Beacon",17,"frost","comet",3,"\uC774\uB3D9\uD558\uB294 \uB4F1\uB300\uAC00 \uD30C\uD3B8\uC744 \uBFCC\uB9AC\uACE0 \uC885\uC810\uC5D0\uC11C \uAC1C\uD654\uD569\uB2C8\uB2E4.","moving emitter","fragment"],["cinderbeds","\uC7BF\uBE5B \uC528\uC557\uBC2D","Ashseed Garden",7,"blood","bud",2.8,"\uD734\uBA74 \uC528\uC557\uC774 \uCC28\uB840\uB85C \uD130\uC9C0\uBA70 \uB2E4\uC74C \uC528\uC557\uC744 \uAE68\uC6C1\uB2C8\uB2E4.","chain dormant seeds","detonate"],["chimes","\uD669\uB3D9 \uBCC4\uC885","Brass Chimes",5,"sun","chime",3,"\uC885 \uBAA8\uC591 \uCD94\uB4E4\uC774 \uB098\uC120\uC744 \uADF8\uB9AC\uBA70 \uBA40\uC5B4\uC9D1\uB2C8\uB2E4.","expanding spiral","resonate"],["spindle","\uB9E5\uB3D9 \uBB3C\uB808","Pulse Spindle",9,"moon","star",3.2,"\uC804\uC9C4\uD558\uB294 \uD68C\uC804\uCD95\uC5D0\uC11C \uB9AC\uB4EC\uC5D0 \uB9DE\uCDB0 \uBCC4\uC744 \uBC1C\uC0AC\uD569\uB2C8\uB2E4.","periodic trigger","trigger"],["seedbow","\uAC08\uB9BC\uAF43 \uD65C","Forkbloom",13,"venom","hook",2.4,"\uBAA9\uD45C\uC810\uC5D0\uC11C \uAF43\uBD09\uC624\uB9AC\uAC00 \uAC08\uB77C\uC838 \uB0AB\uB0A0\uC774 \uD37C\uC9D1\uB2C8\uB2E4.","impact split","split"],["kiln","\uAC78\uC5B4\uAC00\uB294 \uAC00\uB9C8","Walking Kiln",12,"ember","bud",3.6,"\uAC78\uC74C\uC744 \uB530\uB77C \uBD88\uC528\uC758 \uC6D0\uC774 \uC774\uB3D9\uD569\uB2C8\uB2E4.","moving aura","burn"],["relay","\uB3C4\uC120 \uBC14\uB298","Relay Needle",5,"thunder","comet",2.3,"\uCCAB \uBC14\uB298\uC774 \uB2FF\uC73C\uBA74 \uC804\uB958\uAC00 \uC8FC\uBCC0 \uD45C\uC2DD\uC744 \uC774\uC5B4 \uAC11\uB2C8\uB2E4.","hit relay","jump"],["ram","\uD30C\uB3C4\uC1C4\uAE30","Tide Ram",1,"tide","hook",1.6,"\uD30C\uB3C4 \uC410\uAE30\uAC00 \uB3CC\uC9C4\uD574 \uB05D\uC5D0\uC11C \uBB3C\uACB0\uC744 \uC77C\uC73C\uD0B5\uB2C8\uB2E4.","rush and stagger","stagger"],["sleet","\uC720\uB9AC\uBE44 \uC815\uC6D0","Glassrain Court",20,"frost","chime",3.6,"\uBC14\uB2E5 \uBB38\uC591 \uC548\uC5D0 \uC720\uB9AC \uC885\uC774 \uC5C7\uAC08\uB824 \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4.","slow field","chill"],["sunpod","\uD574\uC528 \uC810\uD654","Sunpod Ignition",1,"ember","bud",2.5,"\uC751\uCD95\uD55C \uBD88\uC528\uAC00 \uD0C4\uB3C4\uB97C \uB530\uB77C\uAC00\uBA70 \uD3ED\uBC1C\uD569\uB2C8\uB2E4.","charged projectile","burst"],["haven","\uACB9\uC78E \uD53C\uB09C\uCC98","Folded Haven",8,"sun","hook",3.4,"\uACB9\uC78E\uC774 \uCC28\uB840\uB85C \uB2EB\uD600 \uC2DC\uC804\uC790\uB97C \uAC10\uC309\uB2C8\uB2E4.","temporary protection","guard"],["ink","\uBA39\uBE5B \uB9E4\uB4ED","Ink Knot",3,"void","bud",2.1,"\uC5B4\uB460\uC758 \uC138 \uAC00\uB2E5\uC774 \uD55C \uC9C0\uC810\uC73C\uB85C \uC218\uB834\uD569\uB2C8\uB2E4.","converge","bind"],["moths","\uB2EC\uC2E4 \uC815\uCC30\uB300","Moonthread Scouts",7,"moon","comet",3.6,"\uB0A0\uAC1C \uB2EC\uB9B0 \uB4F1\uBD88\uC774 \uB5A0\uC62C\uB77C \uC791\uC740 \uBCC4\uC744 \uC5F0\uC18D \uBC1C\uC0AC\uD569\uB2C8\uB2E4.","summon and volley","assist"]];rr.push(...Ks);var Ue=e=>rr.find(t=>t[0]===e),Me=2*Math.PI,{sin:ge,cos:At}=Math,oa=e=>ir(e)||["driftglass","spindle","seedbow","relay","moths"].includes(e);function la(e,t){if(Ci(e.mode))return sa(e,t);let i=e.shots,a=e.mode,r=t/Math.max(1,i-1);if(a==="driftglass"){let n=t<=Math.floor(i*.65)?.15+.48*(t-1)/Math.max(1,Math.floor(i*.65)):.64;return t?[n,n+.19]:[.1,.64]}if(a==="spindle"||a==="moths"){let n=.22+.45*(t-1)/Math.max(1,i-2);return t?[n,n+.18]:[.08,.86]}if(a==="seedbow")return t?[.46,.81]:[.1,.46];if(a==="relay")return t?[.35+.46*(t-1)/(i-1),.35+.46*t/(i-1)]:[.1,.35];if(a==="cinderbeds"){let n=.08+.7*t/i;return[n,n+.7/i]}if(a==="sleet"){let n=.1+.49*r;return[n,n+.23]}return a==="ram"?[.19,.57]:a==="sunpod"?[.32,.7]:[.1,.82]}function kd(e,t){let i=Math.max(0,Math.min(1,(t-.1)/.72)),a=e.mode==="ram"?Math.min(1,Math.max(0,(t-.19)/.38))**.65:["loom","kiln","spindle"].includes(e.mode)?i:0,r=e.heading*Math.PI/180;return[e.range*a*ge(r),0,-e.range*a*At(r)]}function Nd(e,t,i){if(Ci(e.mode))return Id(e,t,i);let{mode:a,range:r,shots:n,radius:l,altitude:o}=e,u=Me*t/n,s=Me*(t-1)/Math.max(1,n-1),c=ge(Math.PI*i),h=0,d=1.12,m=-r*i,f=(v,y,_=0)=>{h=v*ge(y),m=_-v*At(y)};if(a==="loom"&&(f(l*(.7+.3*c),u+Me*i*2.5,-r*i),d+=.47*ge(u+Me*i*2)),a==="driftglass"&&t){let v=(la(e,t)[0]-.1)/.54;f(l*1.6*i,t*2.4,-r*v),d+=.52*c*ge(t*3.1)}if(a==="cinderbeds"&&(h=l*ge(t*2.4),m=-r*(t+1)/n,d=.18+.38*i),a==="chimes"&&(f(l*(.15+1.65*i),u+Me*1.85*i),d+=.34*ge(u+i*Me)),a==="spindle"||a==="moths"){let v=y=>a==="moths"?[1.2*At(Me*y),1.3+1.1*ge(y*Math.PI),.9*ge(Me*y)]:[0,1.12,-r*Math.max(0,Math.min(1,(y*.78-.02)/.72))];if(!t)[h,d,m]=v(i);else{let[y,_,C]=v((la(e,t)[0]-.08)/.78);h=y+(a==="moths"?l*ge(t*2.4)-y:l*1.5*ge(s))*i,m=C+(a==="moths"?-r-C:-l*1.5*At(s))*i,d=_*(1-i)+i+.44*c}}if(a==="seedbow"&&t&&(f(l*1.65*i,s,-r),d+=.56*c),a==="kiln"&&(f(l*(1+.07*ge(i*Me*4)),u+Me*i,-r*i),d=.35+.23*ge(3*u+Me*3*i)),a==="relay"){let v=C=>C<0?[0,0]:C===0?[0,-r]:[l*ge(C*2.4),-r+l*At(C*2.4)],y=v(t-1),_=v(t);h=y[0]+(_[0]-y[0])*i,m=y[1]+(_[1]-y[1])*i}a==="ram"&&(m=-r*i**.65),a==="sleet"&&(f(l*Math.sqrt(t/n),t*2.39996,-r),h+=.5*(1-i),d=o*(1-i*i)),a==="sunpod"&&(d=1.12*(1-i)+4*o*i*(1-i)),a==="haven"&&(f(l*(1-.44*c),u+Me*.27*i),d+=.54*c),a==="ink"&&(f(l*c,u+Me*i,-r*i),d+=.52*c*ge(u+Me*i));let p=e.heading*Math.PI/180;return[h*At(p)-m*ge(p),d,m*At(p)+h*ge(p)]}function Pd(e,t){let i=e.mode;return{parentShot:t&&oa(i)?i==="relay"?t:1:t&&i==="cinderbeds"?t:null,intent:Ue(i)[7],phase:oa(i)&&!t?"source":Ue(i)[8]}}var _a=[...rr.map(e=>e.slice(0,4)),["bolt","\uC804\uBC29 \uBC1C\uC0AC","Straight bolt",1],["fan","\uBD80\uCC44\uAF34 \uC77C\uC81C \uC0AC\uACA9","Fan volley",7],["burst","\uC5F0\uC18D \uC0AC\uACA9","Rapid volley",6],["rain","\uD654\uC0B4\uBE44","Arrow rain",14],["meteor","\uC6B4\uC11D \uB099\uD558","Meteor fall",1],["storm","\uB099\uB8B0 \uC9C0\uB300","Storm field",9],["nova","\uC2DC\uC804\uC790 \uC911\uC2EC \uD655\uC0B0","Radial burst",16],["spiral","\uD68C\uC624\uB9AC \uD655\uC0B0","Spiral burst",12],["ring","\uCDA9\uACA9\uD30C \uACE0\uB9AC","Shock ring",1],["arc","\uD3EC\uBB3C\uC120 \uD3ED\uD0C4","Lobbed bombs",3],["return","\uADC0\uD658 \uCE7C\uB0A0","Returning blades",5],["seek","\uC720\uB3C4\uD0C4 \uC218\uB834","Converging bolts",6],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning",5],["twin","\uC774\uC911 \uB098\uC120","Double helix",2],["beam","\uC9D1\uC911 \uAD11\uC120","Focused beam",1],["sweep","\uBD80\uCC44\uAF34 \uAD11\uC120","Sweeping rays",3],["wall","\uC804\uBC29 \uC7A5\uBCBD","Rising wall",9],["spikes","\uC9C0\uBA74 \uAC00\uC2DC \uC5F0\uC1C4","Spike line",10],["orbit","\uACF5\uC804 \uCE7C\uB0A0","Orbiting blades",8],["pull","\uC911\uB825 \uD761\uC785","Gravity well",14],["heal","\uD68C\uBCF5\uC758 \uC0D8","Healing spring",10],["ward","\uBCF4\uD638 \uACB0\uACC4","Protective ward",1],["dash","\uB3CC\uC9C4 \uC794\uC0C1","Dash echoes",5],["leap","\uB3C4\uC57D \uAC15\uD0C0","Leaping smash",1],["slash","\uC804\uBC29 \uAC80\uACA9","Crescent cut",3],["whirl","\uD68C\uC804 \uBCA0\uAE30","Whirlwind",4],["wave","\uD30C\uB3C4 \uC804\uC9C4","Rolling wave",9],["mine","\uC9C0\uB8B0 \uC5F0\uC1C4","Mine field",7],["vortex","\uC0C1\uC2B9 \uD1A0\uB124\uC774\uB3C4","Rising cyclone",12],["drain","\uC0DD\uBA85\uB825 \uD761\uC218","Siphon",8],["satellite","\uC704\uC131 \uD3EC\uACA9","Satellite fire",6],["crossfire","\uC2ED\uC790 \uD3EC\uC704 \uC0AC\uACA9","Crossfire",4]],ar=[["ember","\uBD88\uAF43","Ember","#ff491e","#ffcf60"],["frost","\uC11C\uB9AC","Frost","#48bfff","#cefaff"],["thunder","\uB1CC\uC804","Thunder","#8552ff","#65faff"],["forest","\uC0DD\uBA85","Verdant","#26ed86","#fff18a"],["void","\uACF5\uD5C8","Void","#8753ff","#fd62db"],["sun","\uC131\uAD11","Sun","#ffa828","#fffaca"],["blood","\uD608\uAE30","Blood","#ed1839","#ff9165"],["venom","\uB9F9\uB3C5","Venom","#9bff35","#15c690"],["tide","\uD574\uC77C","Tide","#125aff","#52ffff"],["moon","\uC6D4\uAD11","Moon","#c480ff","#b2ecff"]],ua={shots:[1,24],range:[1,20],altitude:[1,15],angle:[0,360],heading:[-180,180],delay:[0,.32],radius:[.2,6]};function nr(e){if(!e||!_a.some(([t])=>t===e.mode)||!ar.some(([t])=>t===e.theme)||!Number.isInteger(e.shots))throw Error("Invalid cast mode, theme or shots");if(Ue(e.mode)&&e.shots!==Ue(e.mode)[3])throw Error("This choreography requires "+Ue(e.mode)[3]+" tracks");if(e.mode==="chain"&&e.shots>12)throw Error("Chain supports 1\u201312 links");for(let[t,[i,a]]of Object.entries(ua))if(!Number.isFinite(e[t])||e[t]<i||e[t]>a)throw Error(t+" must be "+i+"\u2013"+a);if(Object.keys(e).some(t=>!["mode","theme",...Object.keys(ua)].includes(t)))throw Error("Unknown cast option")}var De=2*Math.PI,Gi=Math.PI/180,gt=e=>Math.max(0,Math.min(1,e));function xa(e,t){if(Ue(e.mode))return la(e,t);let i=e.shots===1?0:t/(e.shots-1);if(e.mode==="chain")return[.14+.56*t/e.shots,.14+.56*(t+1)/e.shots];let a=.14+e.delay*i;return[a,a+.56-(e.shots>1?e.delay*.65:0)]}function Re(e,t,i){if(Ue(e.mode))return Nd(e,t,i);let{mode:a,range:r,altitude:n,shots:l,radius:o}=e,u=l===1?0:t/(l-1)-.5,s=De*t/l,c=u*e.angle*Gi,h=Math.sin(Math.PI*i),d=i*i,m=Math.sin,f=Math.cos,p=0,v=1.1,y=-r*i,_=(w,g,b=0)=>{p=w*m(g),y=-w*f(g)+b},C=w=>{let g=w*2.39996;_(o*Math.sqrt(w/l),g,-r)};switch(a){case"bolt":case"beam":p=2*u*o*i;break;case"burst":p=u*.45*h,v+=.3*m(t*2)*h;break;case"fan":_(r*i,c);break;case"rain":case"storm":case"meteor":C(t),v=n*(1-d),a==="meteor"&&(p-=r*.42*(1-i));break;case"nova":_(r*i,s);break;case"spiral":_(r*i,s+De*i),v+=h;break;case"ring":y=0,v=.1;break;case"arc":p=o*2*u*i,v=1.1*(1-i)+4*n*i*(1-i);break;case"return":_(r*h,c),p+=m(De*i)*o*.54;break;case"seek":p=2*o*u*h*2,v+=h*(.6+n*(.5+u)*.48);break;case"chain":{let w=M=>M===0?[0,0]:[M===l?0:(M%2?1:-1)*o,-r*M/l],g=w(t),b=w(t+1);p=g[0]+(b[0]-g[0])*i,y=g[1]+(b[1]-g[1])*i;break}case"twin":p=o*h*m(s+2*De*i),v+=o*.5*h*f(s+2*De*i);break;case"sweep":_(r,(i-.5+u*.4)*e.angle*Gi);break;case"wall":p=o*2*u,y=-r,v=n*i*.55;break;case"spikes":y=-r*(t+1)/l,v=n*.5*h;break;case"orbit":_(o,s+De*i),v+=.35*m(s+De*i);break;case"pull":_(r*(1-i),s+i*3,-r);break;case"heal":_(o*(1-.7*i),s+i*2),v=n*i;break;case"ward":y=0,v=1.2;break;case"dash":y=-r*(1-(1-i)**3),v=.75;break;case"leap":v=1-i+4*n*i*(1-i);break;case"slash":_(o,(i-.5)*e.angle*Gi),v+=u+.54*f(Math.PI*i);break;case"whirl":_(o,s+De*i*2),v+=.55*m(s+De*i*2);break;case"wave":p=2*o*u,v=.3+1.6*Math.abs(m(De*i+u*2));break;case"mine":C(t),v=.15+.3*h;break;case"vortex":_(o*(.25+i),s+De*i*2,-r),v=i*n;break;case"drain":y=-r*(1-i),p=o*h*m(s+De*i),v+=h*f(s+De*i);break;case"satellite":p=f(s)*o*(1-i),v+=n*(1-i),y+=m(s)*o*(1-i);break;case"crossfire":_(o*2*(1-i),s,-r);break}let x=e.heading*Gi;return[p*f(x)-y*m(x),v,y*f(x)+p*m(x)]}function Ld(e){if(!e.cast)throw Error("Requires a staged cast");let t=e.cast;return nr(t),Array.from({length:t.shots},(i,a)=>{let[r,n]=xa(t,a);return{shot:a+1,...Ue(t.mode)?Pd(t,a):{},launchSeconds:r*e.duration,endSeconds:n*e.duration,from:Re(t,a,0),to:Re(t,a,1),samples:Array.from({length:33},(l,o)=>Re(t,a,o/32))}})}var Qs={forms:[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis"],["comet","\uD61C\uC131 \uB099\uD558","Meteor"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare"]],motions:[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]],elements:[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam"],["plasma","\uB1CC\uC5FC","Plasma"],["eclipse","\uD751\uC5FC","Eclipse"],["bloom","\uD64D\uB828","Ember bloom"],["storm","\uBE59\uB8B0","Frost storm"],["obsidian","\uD751\uBE59","Black ice"],["lotus","\uC124\uB828","Snow lotus"],["rift","\uACF5\uD5C8\uB8B0","Rift"],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn"],["venom","\uB3C5\uBB34","Venom"]],genres:[["summon","\uC18C\uD658 RPG","Summoner RPG"],["arena","MOBA","MOBA"],["martial","\uBB34\uD611","Wuxia"],["fighter","\uB300\uC804 \uACA9\uD22C","Fighting"],["defense","\uD0C0\uC6CC \uB514\uD39C\uC2A4","Tower defense"],["tactics","\uC804\uC220 \uC804\uB7B5","Tactics"],["scifi","SF \uC288\uD130","Sci-fi shooter"],["bullet","\uD0C4\uB9C9 \uC288\uD305","Bullet hell"],["rogue","\uB85C\uADF8\uB77C\uC774\uD06C","Roguelike"],["cards","\uB371\uBE4C\uB529","Deck builder"],["puzzle","\uD37C\uC990","Puzzle"],["rhythm","\uB9AC\uB4EC","Rhythm"],["racing","\uB808\uC774\uC2F1","Racing"],["sports","\uC2A4\uD3EC\uCE20","Sports"],["platform","\uD50C\uB7AB\uD3EC\uBA38","Platformer"],["survival","\uC0DD\uC874 \xB7 \uC81C\uC791","Survival crafting"],["cozy","\uB18D\uC7A5 \xB7 \uC0DD\uD65C","Farming sim"],["horror","\uACF5\uD3EC \xB7 \uC7A0\uC785","Stealth horror"],["nature","\uC6D0\uC18C \uB9C8\uBC95","Elemental magic"],["raid","\uD611\uB3D9 \uB808\uC774\uB4DC","Co-op raid"]],entries:[{genre:"summon",ko:"\uC815\uB839 \uC18C\uD658",en:"Wisp circle",motion:"wisp",color:"#b48aff",finish:"nova",number:0},{genre:"summon",ko:"\uC218\uD638 \uACE8\uB818",en:"Stone sentinel",motion:"sentinel",color:"#b48aff",finish:"shield",number:1},{genre:"summon",ko:"\uD658\uC601 \uB098\uBE44\uB5BC",en:"Phantom flock",motion:"flock",color:"#b48aff",finish:"vortex",number:2},{genre:"summon",ko:"\uC131\uBB3C \uAC15\uB9BC",en:"Sacred relic",motion:"relic",color:"#b48aff",finish:"heal",number:3},{genre:"summon",ko:"\uC6A9\uC758 \uC2B9\uCC9C",en:"Sky serpent",motion:"wyrm",color:"#b48aff",finish:"spiral",number:4},{genre:"arena",ko:"\uAC08\uACE0\uB9AC \uACAC\uC778",en:"Grapple",motion:"hook",color:"#50e2cb",finish:"return",number:5},{genre:"arena",ko:"\uC9C1\uC120 \uC18D\uBC15",en:"Lane snare",motion:"lane",color:"#50e2cb",finish:"slow",number:6},{genre:"arena",ko:"\uAC70\uC810 \uC7A5\uC545",en:"Capture zone",motion:"dome",color:"#50e2cb",finish:"wave",number:7},{genre:"arena",ko:"\uACF5\uAC04 \uAD50\uD658",en:"Position swap",motion:"switchgate",color:"#50e2cb",finish:"cross",number:8},{genre:"arena",ko:"\uC0DD\uBA85 \uC5F0\uACB0",en:"Life tether",motion:"tether",color:"#50e2cb",finish:"heal",number:9},{genre:"martial",ko:"\uC5B4\uAC80\uC9C4",en:"Sword array",motion:"swords",color:"#ffc25e",finish:"radial",number:10},{genre:"martial",ko:"\uC5F0\uD654\uC7A5",en:"Lotus palm",motion:"lotuspalm",color:"#ffc25e",finish:"wave",number:11},{genre:"martial",ko:"\uC77C\uC12C",en:"Flash cut",motion:"pierce",color:"#ffc25e",finish:"dash",number:12},{genre:"martial",ko:"\uAE30\uACF5\uD0C4",en:"Chi shot",motion:"qi",color:"#ffc25e",finish:"forward",number:13},{genre:"martial",ko:"\uBD09\uC778 \uBD80\uC801",en:"Sealing talisman",motion:"seal",color:"#ffc25e",finish:"curse",number:14},{genre:"fighter",ko:"\uC2B9\uB8E1\uACA9",en:"Rising uppercut",motion:"uppercut",color:"#ff755d",finish:"rise",number:15},{genre:"fighter",ko:"\uBC18\uACA9",en:"Counter",motion:"counter",color:"#ff755d",finish:"shield",number:16},{genre:"fighter",ko:"\uC5F0\uC18D \uAD8C\uACA9",en:"Fist barrage",motion:"barrage",color:"#ff755d",finish:"salvo",number:17},{genre:"fighter",ko:"\uB0B4\uB824\uCC0D\uAE30",en:"Axe kick",motion:"heel",color:"#ff755d",finish:"spikes",number:18},{genre:"fighter",ko:"\uBB34\uAE30 \uCDA9\uB3CC",en:"Weapon clash",motion:"clash",color:"#ff755d",finish:"cross",number:19},{genre:"defense",ko:"\uC790\uB3D9 \uD3EC\uD0D1",en:"Auto turret",motion:"turret",color:"#ffbb53",finish:"salvo",number:20},{genre:"defense",ko:"\uAC10\uC751 \uC9C0\uB8B0",en:"Proximity mine",motion:"mine",color:"#ffbb53",finish:"wave",number:21},{genre:"defense",ko:"\uC804\uACA9 \uCCA0\uB9DD",en:"Shock fence",motion:"fence",color:"#ffbb53",finish:"shock",number:22},{genre:"defense",ko:"\uD1B1\uB2C8 \uB36B",en:"Jaw trap",motion:"trap",color:"#ffbb53",finish:"stun",number:23},{genre:"defense",ko:"\uC99D\uD3ED \uC7A5\uCE58",en:"Amplifier",motion:"beacon",color:"#ffbb53",finish:"guard",number:24},{genre:"tactics",ko:"\uACA9\uC790 \uD3ED\uACA9",en:"Tile strike",motion:"gridstrike",color:"#6aacff",finish:"meteor",number:25},{genre:"tactics",ko:"\uC9D1\uACB0 \uAE43\uBC1C",en:"Rally flag",motion:"rally",color:"#6aacff",finish:"powerup",number:26},{genre:"tactics",ko:"\uBC29\uBCBD \uC804\uAC1C",en:"Barricade",motion:"bastion",color:"#6aacff",finish:"shield",number:27},{genre:"tactics",ko:"\uC591\uC775 \uD3EC\uC704",en:"Pincer",motion:"flank",color:"#6aacff",finish:"cross",number:28},{genre:"tactics",ko:"\uBCF4\uAE09 \uB099\uD558",en:"Supply drop",motion:"supply",color:"#6aacff",finish:"heal",number:29},{genre:"scifi",ko:"\uC804\uC790\uAE30\uD3EC",en:"Railgun",motion:"railgun",color:"#52f6ff",finish:"beam",number:30},{genre:"scifi",ko:"\uB4DC\uB860 \uD3B8\uB300",en:"Drone squadron",motion:"drone",color:"#52f6ff",finish:"parallel",number:31},{genre:"scifi",ko:"\uC57D\uC810 \uD0D0\uC0C9",en:"Target scanner",motion:"scan",color:"#52f6ff",finish:"bolt",number:32},{genre:"scifi",ko:"\uC6DC\uD640 \uB3C4\uC57D",en:"Wormhole",motion:"wormhole",color:"#52f6ff",finish:"dash",number:33},{genre:"scifi",ko:"\uADA4\uB3C4 \uD3EC\uACA9",en:"Orbital lance",motion:"orbitallance",color:"#52f6ff",finish:"meteor",number:34},{genre:"bullet",ko:"\uC7A5\uBBF8 \uD0C4\uB9C9",en:"Rose barrage",motion:"rosette",color:"#fa79f1",finish:"radial",number:35},{genre:"bullet",ko:"\uACA9\uC790 \uD0C4\uB9C9",en:"Lattice rain",motion:"lattice",color:"#fa79f1",finish:"parallel",number:36},{genre:"bullet",ko:"\uD64D\uCC44 \uAC1C\uD3D0",en:"Iris gate",motion:"iris",color:"#fa79f1",finish:"vortex",number:37},{genre:"bullet",ko:"\uD30C\uB3C4 \uD0C4\uB9C9",en:"Woven bullets",motion:"weave",color:"#fa79f1",finish:"helix",number:38},{genre:"bullet",ko:"\uC2DC\uACC4\uCD94 \uD0C4\uB9C9",en:"Clock sweep",motion:"clock",color:"#fa79f1",finish:"spin",number:39},{genre:"rogue",ko:"\uC6B4\uBA85\uC758 \uC8FC\uC0AC\uC704",en:"Fate dice",motion:"dice",color:"#b7e774",finish:"star",number:40},{genre:"rogue",ko:"\uC704\uC131 \uCE7C\uB0A0",en:"Saw satellites",motion:"satellite",color:"#b7e774",finish:"orbit",number:41},{genre:"rogue",ko:"\uBCF4\uBB3C \uBD84\uCD9C",en:"Loot shower",motion:"treasure",color:"#b7e774",finish:"rain",number:42},{genre:"rogue",ko:"\uC720\uBB3C \uC7AC\uC870\uD569",en:"Relic reroll",motion:"reroll",color:"#b7e774",finish:"spin",number:43},{genre:"rogue",ko:"\uC601\uD63C \uC218\uD655",en:"Soul harvest",motion:"reap",color:"#b7e774",finish:"implosion",number:44},{genre:"cards",ko:"\uCE74\uB4DC \uBF51\uAE30",en:"Card draw",motion:"drawcard",color:"#fbb171",finish:"rise",number:45},{genre:"cards",ko:"\uD328 \uD3BC\uCE58\uAE30",en:"Fan hand",motion:"fanhand",color:"#fbb171",finish:"fan",number:46},{genre:"cards",ko:"\uCE74\uB4DC \uC18C\uAC01",en:"Exhaust",motion:"burncard",color:"#fbb171",finish:"burn",number:47},{genre:"cards",ko:"\uCE74\uB4DC \uC735\uD569",en:"Card merge",motion:"combine",color:"#fbb171",finish:"wave",number:48},{genre:"cards",ko:"\uD328 \uAD50\uCCB4",en:"Discard",motion:"discard",color:"#fbb171",finish:"vortex",number:49},{genre:"puzzle",ko:"3\uAC1C \uC5F0\uACB0",en:"Match three",motion:"match",color:"#81dbff",finish:"star",number:50},{genre:"puzzle",ko:"\uAC00\uB85C\uC904 \uC81C\uAC70",en:"Row clear",motion:"rowclear",color:"#81dbff",finish:"beam",number:51},{genre:"puzzle",ko:"\uBE14\uB85D \uB099\uD558",en:"Gravity drop",motion:"gravity",color:"#81dbff",finish:"fall",number:52},{genre:"puzzle",ko:"\uBE14\uB85D \uAD50\uD658",en:"Tile swap",motion:"swap",color:"#81dbff",finish:"cross",number:53},{genre:"puzzle",ko:"\uC5F0\uC1C4 \uC18C\uAC70",en:"Cascade",motion:"cascade",color:"#81dbff",finish:"chain",number:54},{genre:"rhythm",ko:"\uBE44\uD2B8 \uD310\uC815",en:"Beat pulse",motion:"beat",color:"#ff87c6",finish:"wave",number:55},{genre:"rhythm",ko:"\uC74C\uB7C9 \uC99D\uD3ED",en:"Equalizer",motion:"equalizer",color:"#ff87c6",finish:"spikes",number:56},{genre:"rhythm",ko:"\uD654\uC74C",en:"Chord",motion:"chord",color:"#ff87c6",finish:"parallel",number:57},{genre:"rhythm",ko:"\uB871 \uB178\uD2B8",en:"Hold note",motion:"holdnote",color:"#ff87c6",finish:"beam",number:58},{genre:"rhythm",ko:"\uBC15\uC790 \uAC00\uC18D",en:"Tempo shift",motion:"tempo",color:"#ff87c6",finish:"haste",number:59},{genre:"racing",ko:"\uB2C8\uD2B8\uB85C \uBD84\uC0AC",en:"Nitro jets",motion:"nitro",color:"#ff7352",finish:"dash",number:60},{genre:"racing",ko:"\uB4DC\uB9AC\uD504\uD2B8",en:"Drift",motion:"drift",color:"#ff7352",finish:"arc",number:61},{genre:"racing",ko:"\uC2AC\uB9BD\uC2A4\uD2B8\uB9BC",en:"Slipstream",motion:"slipstream",color:"#ff7352",finish:"forward",number:62},{genre:"racing",ko:"\uC624\uC77C \uD2B8\uB7A9",en:"Oil slick",motion:"oil",color:"#ff7352",finish:"slow",number:63},{genre:"racing",ko:"\uAC00\uC18D \uBC1C\uD310",en:"Boost pad",motion:"boostpad",color:"#ff7352",finish:"haste",number:64},{genre:"sports",ko:"\uAC10\uC544\uCC28\uAE30",en:"Curve shot",motion:"curveball",color:"#61ffc6",finish:"arc",number:65},{genre:"sports",ko:"\uAC15\uD0C0",en:"Power smash",motion:"slam",color:"#61ffc6",finish:"wave",number:66},{genre:"sports",ko:"\uC288\uD37C \uC138\uC774\uBE0C",en:"Goal save",motion:"saveball",color:"#61ffc6",finish:"shield",number:67},{genre:"sports",ko:"\uC0BC\uAC01 \uD328\uC2A4",en:"Triangle pass",motion:"pass",color:"#61ffc6",finish:"chain",number:68},{genre:"sports",ko:"\uD3EC\uBB3C\uC120 \uC29B",en:"Hoop shot",motion:"freethrow",color:"#61ffc6",finish:"lob",number:69},{genre:"platform",ko:"\uC774\uB2E8 \uC810\uD504",en:"Double jump",motion:"jump",color:"#65ccff",finish:"rise",number:70},{genre:"platform",ko:"\uBCBD\uCC28\uAE30",en:"Wall kick",motion:"wallkick",color:"#65ccff",finish:"bounce",number:71},{genre:"platform",ko:"\uC640\uC774\uC5B4 \uC774\uB3D9",en:"Zipline",motion:"zip",color:"#65ccff",finish:"dash",number:72},{genre:"platform",ko:"\uAE09\uAC15\uD558 \uCC29\uC9C0",en:"Ground pound",motion:"stomp",color:"#65ccff",finish:"spikes",number:73},{genre:"platform",ko:"\uC21C\uAC04 \uC774\uB3D9",en:"Blink",motion:"blink",color:"#65ccff",finish:"star",number:74},{genre:"survival",ko:"\uBAA8\uB2E5\uBD88",en:"Campfire",motion:"camp",color:"#eec983",finish:"burn",number:75},{genre:"survival",ko:"\uC790\uC6D0 \uCC44\uC9D1",en:"Gather",motion:"harvest",color:"#eec983",finish:"implosion",number:76},{genre:"survival",ko:"\uB2E8\uC870",en:"Forge",motion:"forge",color:"#eec983",finish:"wave",number:77},{genre:"survival",ko:"\uAD6C\uC870\uBB3C \uAC74\uC124",en:"Construction",motion:"build",color:"#eec983",finish:"guard",number:78},{genre:"survival",ko:"\uBAA8\uB798 \uD3ED\uD48D",en:"Sandstorm",motion:"weather",color:"#eec983",finish:"vortex",number:79},{genre:"cozy",ko:"\uC0C8\uC2F9 \uC131\uC7A5",en:"Sprout",motion:"sprout",color:"#88e694",finish:"heal",number:80},{genre:"cozy",ko:"\uBB3C\uC8FC\uAE30",en:"Watering",motion:"water",color:"#88e694",finish:"rain",number:81},{genre:"cozy",ko:"\uC5F4\uB9E4 \uC218\uD655",en:"Fruit harvest",motion:"orchard",color:"#88e694",finish:"rise",number:82},{genre:"cozy",ko:"\uB09A\uC2EF\uB300 \uC785\uC9C8",en:"Fishing bite",motion:"fish",color:"#88e694",finish:"wave",number:83},{genre:"cozy",ko:"\uAF43\uAC00\uB8E8 \uC218\uBD84",en:"Pollination",motion:"pollinate",color:"#88e694",finish:"fan",number:84},{genre:"horror",ko:"\uAC10\uC2DC \uC2DC\uC57C",en:"Vision cone",motion:"vision",color:"#d492fc",finish:"stun",number:85},{genre:"horror",ko:"\uBC1C\uC790\uAD6D \uCD94\uC801",en:"Footprints",motion:"footprint",color:"#d492fc",finish:"slow",number:86},{genre:"horror",ko:"\uC2EC\uC5F0\uC758 \uB208",en:"Watcher",motion:"eye",color:"#d492fc",finish:"curse",number:87},{genre:"horror",ko:"\uADF8\uB9BC\uC790 \uC740\uC2E0",en:"Shadow cloak",motion:"mist",color:"#d492fc",finish:"implosion",number:88},{genre:"horror",ko:"\uACBD\uBCF4 \uBC1C\uC0DD",en:"Alarm",motion:"alarm",color:"#d492fc",finish:"shock",number:89},{genre:"nature",ko:"\uD654\uC0B0 \uD3ED\uBC1C",en:"Eruption",motion:"volcano",color:"#72ebbb",finish:"rain",number:90},{genre:"nature",ko:"\uD574\uC77C",en:"Tidal wave",motion:"tsunami",color:"#72ebbb",finish:"wave",number:91},{genre:"nature",ko:"\uD68C\uC624\uB9AC",en:"Cyclone",motion:"tornado",color:"#72ebbb",finish:"vortex",number:92},{genre:"nature",ko:"\uBE59\uBCBD",en:"Ice wall",motion:"glacier",color:"#72ebbb",finish:"freeze",number:93},{genre:"nature",ko:"\uAC00\uC2DC \uB369\uAD74",en:"Grasping roots",motion:"roots",color:"#72ebbb",finish:"slow",number:94},{genre:"raid",ko:"\uB3C4\uB11B \uC7A5\uD310",en:"Donut zone",motion:"donut",color:"#ff9178",finish:"wave",number:95},{genre:"raid",ko:"\uBD80\uCC44\uAF34 \uC7A5\uD310",en:"Sector zone",motion:"sector",color:"#ff9178",finish:"fan",number:96},{genre:"raid",ko:"\uD53C\uD574 \uBD84\uB2F4",en:"Stack marker",motion:"stack",color:"#ff9178",finish:"guard",number:97},{genre:"raid",ko:"\uC0B0\uAC1C \uC720\uB3C4",en:"Spread markers",motion:"spreadout",color:"#ff9178",finish:"radial",number:98},{genre:"raid",ko:"\uC548\uC804 \uAD6C\uC5ED",en:"Safe tile",motion:"safespot",color:"#ff9178",finish:"shield",number:99}]},eo=[...Qs.motions,["return","\uC655\uBCF5","Return"],["swap","\uC21C\uAC04 \uC774\uB3D9","Blink"],["swing","\uACE1\uC120","Curve"]],to=["glacier","basalt","hook","bud","chime","moth","sword","card","star","petal","cross","seal","nova","shards","helix","slash","orbit","beam","lightning","aegis","core","comet","embers"],Rd=["\uBE59\uC8FC","\uC554\uD3B8","\uAC08\uACE0\uB9AC","\uC528\uBC29","\uD48D\uACBD","\uB2EC\uB098\uBC29","\uAC80","\uCE74\uB4DC","\uBCC4","\uAF43\uC78E","\uC2ED\uC790\uAC00","\uAC01\uC778","\uCDA9\uACA9\uD30C","\uACB0\uC815 \uD30C\uD3B8","\uB098\uC120","\uCC38\uACA9","\uADA4\uB3C4","\uAD11\uC120","\uBC88\uAC1C","\uBCF4\uD638\uB9C9","\uC911\uC2EC\uD575","\uD61C\uC131","\uBD88\uD2F0"],Le="#35e8ff",qe="#ffb534",wt="#9974ff",Vt="#57ffb0",li="#ff582d",Wi="#ff5099",at="#eafaff";function Te(e,t={}){return{type:e,color:Le,count:{glacier:13,basalt:18,hook:3,bud:1,chime:4,moth:1,sword:6,card:5,star:3,petal:10,cross:4,seal:1,nova:3,shards:18,helix:3,slash:2,orbit:12,beam:3,lightning:4,aegis:1,core:1,comet:4,embers:56}[e],size:1,height:0,tilt:0,yaw:0,spin:.5,start:0,end:1,enabled:!0,...t}}var Z=(e,t,i,a)=>Te(e,{color:t,size:i,...a}),ba=[["Astral Bloom","\uC131\uC6B4 \uAC1C\uD654",[Z("seal",Le,1,{spin:.18}),Z("helix",wt,1.05),Z("orbit",Le,1,{tilt:23}),Z("shards",Le,.95,{count:15}),Z("core",at,.8,{height:1.35}),Z("embers",wt,1.05)]],["Emberfall","\uD654\uC5FC \uB099\uD558",[Z("seal",li,1.05),Z("comet",qe,1,{count:6}),Z("nova",li,1.18,{start:.18}),Z("embers",qe,1.35),Z("core",qe,1.3,{start:.25})]],["Moon Sever","\uC6D4\uAD11 \uCC38\uACA9",[Z("slash",Le,1.25,{tilt:26}),Z("slash",at,1.12,{tilt:-35,count:1,spin:-.7}),Z("embers",Le,.85),Z("nova",wt,.95)]],["Thorn Citadel","\uAC00\uC2DC \uC131\uCC44",[Z("seal",Vt,.94),Z("shards",Vt,1.15,{count:24}),Z("shards",qe,.58,{count:8}),Z("helix",Vt,.72),Z("embers",at,.84)]],["Storm Gate","\uD3ED\uD48D \uAD00\uBB38",[Z("seal",wt,1),Z("lightning",Le,1.15,{count:6}),Z("core",at,.75,{height:.75}),Z("nova",Le,1),Z("embers",wt,1)]],["Solar Lance","\uD0DC\uC591\uC758 \uCC3D",[Z("beam",qe,1.1,{tilt:54}),Z("seal",qe,.64,{tilt:54,height:1.1}),Z("orbit",li,.72,{tilt:54}),Z("embers",at,.7)]],["Verdant Ward","\uC2E0\uB85D \uC218\uD638",[Z("aegis",Vt,1),Z("seal",Vt,.95),Z("orbit",qe,1.04,{tilt:35}),Z("embers",Vt,1)]],["Violet Rift","\uBCF4\uB78F\uBE5B \uADE0\uC5F4",[Z("seal",wt,.94,{tilt:79,height:1.75}),Z("helix",Wi,1,{tilt:70}),Z("core",wt,1.6,{height:1.4}),Z("embers",Wi,1.2)]],["Dawn Spiral","\uC5EC\uBA85 \uB098\uC120",[Z("helix",qe,1.25,{count:4}),Z("helix",Wi,.78,{spin:-1}),Z("core",at,.7,{height:2.4}),Z("nova",Wi,1.1)]],["Frost Crown","\uC11C\uB9AC \uC655\uAD00",[Z("seal",at,.85),Z("shards",Le,1.15,{count:10}),Z("aegis",Le,.72),Z("embers",at,1.2)]],["Binary Stars","\uC30D\uC131 \uADA4\uB3C4",[Z("orbit",qe,1.05,{tilt:48}),Z("orbit",Le,1.05,{tilt:-48,spin:-.5}),Z("core",at,1.4,{height:1.5}),Z("embers",Le,.95)]],["Wildfire","\uB4E4\uBD88",[Z("nova",li,1.25,{count:4}),Z("slash",qe,.9,{count:3}),Z("shards",li,.92),Z("embers",qe,1.35,{count:80})]]];ba.push(["Icefall","\uBE59\uD558 \uADE0\uC5F4",[Z("glacier","#5da6ba",1.2,{count:10,spin:0}),Z("glacier","#acd3d5",.72,{count:16,spin:0,start:.08,yaw:17}),Z("basalt","#574d43",1.1,{count:30,spin:0}),Z("glacier","#c7e4f0",.39,{count:23,spin:0,start:.14}),Z("embers","#cbebf4",1.1,{count:78,finish:"ice",spin:.1})]],["Caldera","\uD654\uC0B0\uC554 \uBD84\uCD9C",[Z("basalt","#8f6750",1,{count:30,spin:0}),Z("glacier","#ff5613",.97,{count:11,spin:0,finish:"coal"}),Z("basalt","#ff5822",.6,{count:24,finish:"coal",spin:0}),Z("embers","#ff7722",1.2,{count:110,glow:1.7})]],["Iron Oath","\uAC15\uCCA0 \uC11C\uC57D",[Z("sword","#7d96a9",1.35,{count:7,spin:.23}),Z("sword","#c99659",.74,{count:5,finish:"brass",spin:-.22}),Z("basalt","#594638",.76,{count:23,spin:0}),Z("embers","#d9c5ab",.86,{count:39,finish:"brass"})]]);function _i(e=0){let[t,,i]=ba[e];return{version:1,name:t,duration:2.4,fps:24,seed:73+e,bloom:1.05,layers:structuredClone(i)}}function he(e,t){if(!e)throw Error("Invalid "+t)}function cs(e,t){he(e&&typeof e=="object"&&Object.keys(e).every(i=>t.includes(i)),"fields")}var ca={size:[.05,4],count:[1,128],height:[-6,6],tilt:[-180,180],yaw:[-180,180],spin:[-4,4],start:[0,.99],end:[.01,1]};function $t(e){cs(e,["version","name","duration","fps","seed","bloom","cast","look","sun","exposure","vapor","layers"]),he(e.look===void 0||["classic","studio"].includes(e.look),"look");for(let[i,a,r]of[["vapor",0,1],["sun",-180,180],["exposure",.2,2.5]])he(e[i]===void 0||Number.isFinite(e[i])&&e[i]>=a&&e[i]<=r,i);e.cast!==void 0&&nr(e.cast),he(e.version===1&&typeof e.name=="string"&&e.name.trim().length>0&&e.name.length<=80,"v1 name"),he(Number.isFinite(e.duration)&&e.duration>=.25&&e.duration<=10,"duration 0.25\u201310"),he(Number.isInteger(e.fps)&&e.fps>=6&&e.fps<=60,"fps 6\u201360"),he(Number.isInteger(e.seed)&&e.seed>=0&&e.seed<2147483648,"seed"),he(Number.isFinite(e.bloom)&&e.bloom>=0&&e.bloom<=3,"bloom"),he(Array.isArray(e.layers)&&e.layers.length>=1&&e.layers.length<=16,"layers 1\u201316");let t=0;for(let[i,a]of e.layers.entries()){cs(a,["type","color","enabled",...Object.keys(ca),"path","travel","role","finish","roughness","glow"]),he(a.finish===void 0||Ed.some(r=>r[0]===a.finish),"finish");for(let[r,n]of[["roughness",1],["glow",3]])he(a[r]===void 0||Number.isFinite(a[r])&&a[r]>=0&&a[r]<=n,r);a.role!==void 0&&he(e.cast&&["source","head","sparks","trail1","trail2","trail3","impact","mark","flash","link"].includes(a.role),"cast role"),he(a.path===void 0||eo.some(r=>r[0]===a.path),"motion"),he(a.travel===void 0||Number.isFinite(a.travel)&&a.travel>=0&&a.travel<=4,"travel"),he(to.includes(a.type)&&typeof a.enabled=="boolean","layer "+i+" type"),he(typeof a.color=="string"&&/^#[0-9a-f]{6}$/i.test(a.color),"layer "+i+" color");for(let[r,[n,l]]of Object.entries(ca))he(Number.isFinite(a[r])&&a[r]>=n&&a[r]<=l,"layer "+i+" "+r);he(a.start<a.end&&Number.isInteger(a.count),"layer "+i+" time or count"),he(a.count<=(["embers","shards"].includes(a.type)?128:["seal","aegis","core"].includes(a.type)?4:32),"layer "+i+" count"),a.enabled&&(t+=a.count)}return he(t>=1&&t<=400,"enabled instances 1\u2013400"),{name:e.name,layers:e.layers.length,nodes:t,frames:Math.ceil(e.duration*e.fps),duration:e.duration}}function Od(e,t){let i=e?.skills?.find(r=>r.id===t);he(i,"skill ID");let a=_i({slash:2,blade:2,nova:0,fire:1,bolt:4,heal:6,shield:6,comet:1,star:10,void:7}[i.effect]??0);return a.name=i.name,a.layers[0].color=i.color,a.duration=Math.max(.25,Math.min(10,i.endMs/1e3)),$t(a),a}var qi=new T(0,1,0);function Ud(e,t,i,a,r){let n=a;a%=i.shots;let[l,o]=xa(i,a),u=t.role,s=u.startsWith("trail")?Number(u.at(-1))*.072:0,c=gt((r-l)/(o-l)-s),h=gt((r-o)/.2),d=Re(i,a,1),m=Re(i,a,c),f=Math.min(1,c*10,(1-c)*18),p=1,v=1,y=new $e;if(u==="source")["loom","spindle","kiln","ram","haven"].includes(i.mode)?(m=kd(i,r),m[1]=t.type==="aegis"?1.17:t.type==="slash"?.92:.065,f=Math.min(1,r*8,(1-r)*7)):i.mode==="sleet"&&(m=Re(i,0,1),m[1]=.05,f=Math.min(1,r*9,(1-r)*6)),t.type==="moth"&&(p=1+.23*Math.sin(54*r));else if(u==="sparks"){let C=Math.floor(n/i.shots),x=C*2.39996,w=(1.2+.38*Math.sin(C))*Math.sqrt(h),g=new T(Math.sin(x),.22+.33*(C%4),Math.cos(x));m=d.map((b,M)=>b+g.getComponent(M)*w),m[1]-=.6*h*h,f=Math.sin(Math.PI*h)**.55,p=.05,v=.32,y.setFromUnitVectors(qi,g.normalize())}else if(s&&t.type==="beam"){let C=gt((r-l)/(o-l)-s+.072),x=new T(...Re(i,a,C)).sub(new T(...m));p=.9,v=x.length()/(3.8*t.size),f=Math.min(1,C*20,(1-c)*12),x.lengthSq()>1e-10&&y.setFromUnitVectors(qi,x.normalize())}else if(u==="mark")m=d,m[1]=.045,f=.65*Math.min(1,r*12,gt((o-r)*20));else if(u==="impact"||u==="flash")m=d,f=u==="impact"?Math.sqrt(h)*Math.min(1,(1-h)*5):Math.max(0,Math.sin(h*Math.PI))**.55,i.mode==="ring"&&u==="impact"&&(f*=i.range/2);else if(u==="link"){let C=["storm","boltgrid"].includes(i.mode)||i.mode==="chain"||i.mode==="relay"?Re(i,a,0):[0,1.1,0],x=new T(...["storm","boltgrid"].includes(i.mode)?d:m).sub(new T(...C));v=x.length()/(t.type==="lightning"?3.2:3.8),p=1+.17*Math.sin(r*85+a),m=C,v>0&&y.setFromUnitVectors(qi,x.normalize())}else if(u==="head"&&i.mode==="ring")f=c*i.range/2*Math.min(1,(1-c)*15);else if(t.type==="comet"||t.type==="sword"){let C=new T(...Re(i,a,gt(c+.003))).sub(new T(...Re(i,a,gt(c-.003))));C.lengthSq()>1e-12&&y.setFromUnitVectors(qi,C.normalize()),t.type==="comet"&&(p=.25,v=i.mode==="meteor"?.46:.52)}u==="head"&&i.mode==="ward"&&(f*=i.radius/1.7),u==="head"&&a===0&&["driftglass","moths","spindle"].includes(i.mode)&&(f=0),u==="head"&&(t.type==="moth"&&(p=1+.41*Math.cos(49*r+a)),t.type==="glacier"&&(p=.52,v=1.49),t.type==="card"&&(p=1.22,v=1.6),t.type==="lightning"&&(p=1,v=.61));let _=gt((r-t.start)/(t.end-t.start));f*=Math.min(1,_*30,(1-_)*30),e.position.set(...m),e.position.y+=t.height,e.quaternion.copy(y).multiply(new $e().setFromEuler(new ot(t.tilt*Math.PI/180,t.yaw*Math.PI/180+t.spin*6.283185*_,0))),e.scale.set(p,v,p).multiplyScalar(t.size).max(new T(.001,.001,.001)).multiplyScalar(Math.max(1e-6,f))}var we=2*Math.PI,hs=Math.PI/180,Ze=(...e)=>new T(...e);function zd(e,t){let i=[],a=[],r=(c,h)=>{i.push(...c),a.push(h,h,h)},n=(c,h,d,m,f=1,p=f)=>{r(c,f),r(h,f),r(d,p),r(c,f),r(d,p),r(m,p)},l=(c,h,d=0)=>[c*Math.cos(h),d,c*Math.sin(h)];function o(c,h,d=0,m=we,f=0){let p=Math.ceil(120*m/we);for(let v=0;v<p;v++){let y=d+m*v/p,_=d+m*(v+1)/p;n(l(c,y,f),l(c+h,y,f),l(c+h,_,f),l(c,_,f))}}function u(c,h,d){let m=Ze(...h).sub(Ze(...c)).normalize(),f=Math.abs(m.y)<.95?Ze(0,1,0):Ze(1,0,0),p=m.clone().cross(f).normalize().multiplyScalar(d),v=m.clone().cross(p);for(let y of[p,v])n(Ze(...c).add(y).toArray(),Ze(...c).sub(y).toArray(),Ze(...h).sub(y).toArray(),Ze(...h).add(y).toArray())}if(e==="hook"){for(let c=0;c<36;c++){let h=(f,p)=>{let v=3.9*f,y=.84-.32*f-p*.27*Math.sin(Math.PI*f);return[y*Math.cos(v),y*Math.sin(v),.24*f]},d=c/36,m=(c+1)/36;n(h(d,0),h(d,1),h(m,1),h(m,0),.23+d*.7,.23+m*.7)}u([.84,0,0],[.33,-.68,0],.034)}else if(e==="bud"||e==="chime"){let c=e==="bud";for(let h=0;h<6;h++){let d=we*h/6,m=c?.47:.39,f=l(m,d,0),p=l(m,d+we/6,0),v=l(c?.12:.56,d+.25,-.46),y=l(c?.12:.56,d+.25+we/6,-.46);u(f,p,.021),u(f,[0,.69,0],.024),u(f,v,.017),u(v,y,.018),n(f,p,y,v,.28,.07)}u([0,.68,0],[0,-.72,0],.061)}else if(e==="moth"){for(let c of[-1,1])for(let h of[-1,1]){let d=[0,0,0],m=[.49*c,.31*h,.18],f=[1.06*c,h*.74,-.09],p=[c*.78,h*.07,-.24];n(d,m,f,p,.09,.65),u(d,f,.018),u(f,p,.034),u(p,d,.014)}u([0,-.32,0],[0,.35,0],.09)}else if(e==="petal"){let c=(h,d)=>[.14+1.85*h,.62*h*h+.25*Math.sin(h*Math.PI),d*.34*Math.sin(h*Math.PI)];for(let h=0;h<24;h++){let d=h/24,m=(h+1)/24;n(c(d,1),c(d,-1),c(m,-1),c(m,1),.18+.7*d,.18+.7*m)}}else if(["sword","card","star","cross"].includes(e)){let c=(h,d,m,f,p)=>u([h,d,0],[m,f,0],p);if(e==="sword"){c(0,-.7,0,.7,.042),c(-.25,-.41,.25,-.41,.035);for(let h of[-1,1])c(h*.09,-.36,h*.09,.56,.015),c(h*.09,.56,0,.78,.015)}else if(e==="cross")c(0,-.35,0,.35,.063),c(-.25,.06,.25,.06,.063);else{if(e==="card")for(let d of[-1,1])c(-.32,.49*d,.32,.49*d,.021),c(.32*d,-.49,.32*d,.49,.021);let h=d=>{let m=d*Math.PI/5,f=(d%2?.32:1)*(e==="card"?.21:.59);return[Math.sin(m)*f,Math.cos(m)*f,0]};for(let d=0;d<10;d++)u(h(d),h(d+1),.021)}}else if(e==="seal"){for(let[c,h]of[[1.05,.018],[1.12,.012],[1.52,.036],[1.9,.018],[2,.042]])o(c,h);for(let c=0;c<72;c++){let h=we*c/72;if(o(c%3?1.79:1.63,c%3?.08:.23,h,.016),c%6===0){let d=h+Math.PI/12;for(let m of[-1,1])u(l(1.57,d),l(1.73,d+m*.07),.014),u(l(1.73,d+m*.07),l(1.88,d),.014);u(l(1.46,h),l(1.46,h+Math.PI*2/3),.011),o(.84,.035,h,.27)}}}else if(e==="nova"){o(1.94,.06),o(1.8,.012);for(let c=0;c<12;c++)o(2.08,.022,c*we/12,.25)}else if(e==="aegis"){let c=new yu(new Ws(1.7,1),1).getAttribute("position");for(let h=0;h<c.count;h+=2)u(Ze().fromBufferAttribute(c,h).toArray(),Ze().fromBufferAttribute(c,h+1).toArray(),.007)}else if(e==="lightning"){let c=[0,0,0];for(let h=1;h<=15;h++){let d=[h===15?0:(t()-.5)*.35,h*3.2/15,h===15?0:(t()-.5)*.35];u(c,d,.024),h%4===2&&u(d,[d[0]+.26,d[1]+.4,d[2]+.31],.009),c=d}}else if(e==="helix"||e==="slash"){let c=function(d){let m=d*(h?4.9:7.2),f=h?Math.sin(d*Math.PI)*.14:3.2*d,p=h?1.95:1.45-.84*d+.24*Math.sin(5*d),v=.002+(h?.33:.17)*Math.sin(d*Math.PI)**.8;return[l(p,m,f),l(p-v,m,f+(h?.04:v))]},h=e==="slash";for(let d=0;d<96;d++){let[m,f]=c(d/96),[p,v]=c((d+1)/96);n(m,f,v,p,.1+.9*d/96,.1+.9*(d+1)/96)}}else if(e==="beam")for(let c=0;c<8;c++){let h=we*c/8,d=h+we/8;n(l(.044,h),l(.044,d),l(.018,d,3.8),l(.018,h,3.8),1,.55)}let s=new Yt;return s.setAttribute("position",new ke(i,3)),s.setAttribute("color",new ke(a,3)),s}function Fd(){let e=new Cu(1,0),t=e.attributes.position,i=[];for(let a=0;a<t.count;a++){let r=t.getY(a)>0?1:.12+.55*Math.abs(t.getX(a));i.push(r,r,r)}return e.deleteAttribute("uv"),e.setAttribute("color",new ke(i,3)),e}function Ma(e){let t=$t(e),i=new au;i.name="SkillEffect";let a=[],r=new Map;for(let[o,u]of e.layers.entries()){if(!u.enabled)continue;let s=e.seed+o*10007>>>0,c=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,h=u.type,d=new $e().setFromEuler(new ot(u.tilt*hs,u.yaw*hs,0,"YXZ")),m=Dd(u,e),f=Td(u,e,m);for(let p=0;p<u.count;p++){let v=function(A){if(u.role){Ud(C,u,e.cast,p,A),e.look!=="classic"&&u.role==="head"&&h==="comet"&&C.scale.multiplyScalar(1.24);return}let S=Math.max(0,Math.min(1,(A-u.start)/(u.end-u.start))),D=Math.min(1,S*8,(1-S)*6),B=Math.sin(Math.PI*S),F=u.spin*we*S,N=w+F,U=1.4,j=0,V=0,W=0,z=0,L=-N,k=0,P=1,O=1,J=1,X=(R,Y=N)=>{j=R*Math.cos(Y),W=R*Math.sin(Y)};if(h==="glacier"||h==="basalt"){let R=h==="basalt",Y=Math.min(1,Math.max(0,(S-.11*g)*3.6))*(1-Math.max(0,(S-.77)/.23)**2),K=R?.48+g*1.65:.23+1.1*g;X(K,N);let ne=R?.07+.24*M:(.36+1.22*(1-g))*(.67+.45*b);P=(R?.09+.31*b:.16+.25*M)*(.56+.44*Y),J=P*(.61+.39*b),O=ne*(.04+.96*Y),V=O*(R?.2:.69)-.09+(R?Math.sin(Math.min(1,S*2.6)*Math.PI)*M*.55:0),k=R?b*1.6:-.18-.64*g,z=R?M*.98:(b-.5)*.43,L=-N}else h==="petal"?(k=.5*Math.sin(we*S+w*.5),V=.34+.28*B):["sword","card","star","cross"].includes(h)&&(X(1.3*B),V=.93+.5*Math.sin(w+3*S),L=-N+Math.PI/2,k=h==="sword"?-.65*B:h==="star"?F:0);if(h==="seal"&&(P=O=J=(1-.4*(1-B))*(1-.18*x),V=.01+p*.025),h==="nova"){let R=(S+x)%1;P=O=J=(.06+Math.pow(R,.6))*Math.min(1,R*20,(1-R)*10),V=.07+.24*R}else if(h==="helix")z=.085,O=.48+.6*B,P=J=.82+.17*B;else if(h==="slash")V=1.32+.45*Math.sin(N),k=.42*Math.cos(w),z=.4*Math.sin(w),P=J=.8+.2*B,L=-N-2.7*S;else if(h==="shards")X((1.05+.28*g)*(.6+.4*B),w+F*.22),V=.35+.4*B+M*.35,k=-.22-.32*b,L=-w-F*.22,P=J=.074+.09*M,O=(.28+.72*g)*(.15+.9*B);else if(h==="orbit")X(1.64,N),V=1.4+.38*Math.sin(3*N),P=O=.06+.05*g,J=.19+.13*M,z=.4*Math.cos(3*N);else if(h==="beam")X(p?.18:0),P=J=p?.52:2+.5*Math.sin(13*S),O=.3+.7*B;else if(h==="lightning")X(.78+g*.8,w+F*.04),k=-.15,O=.7+.34*b,P=J=.65+.35*Math.sin(52*S+w);else if(h==="core")V=.26+x*.5,z=F,k=F*.4,P=O=J=.19+.2*B+.055*Math.sin(we*S*3);else if(h==="aegis")V=1.35,z=F*.4,P=O=J=.76+.23*B;else if(h==="comet"){let R=(S+x)%1;X(.5+1.1*g,w),V=3.7*(1-R),k=.32,P=J=.16*Math.sin(R*Math.PI),O=.76*Math.sin(R*Math.PI)}else if(h==="embers"){let R=(S+M)%1;X((.24+g*1.7)*(.4+R*.76),w+F*.26),V=3.35*R*(.45+.55*b),P=J=.025*Math.sin(Math.PI*R),O=P*(1+b*4),k=-.33}let $=u.path,G=u.travel??1,E=A,I=Math.sin(Math.PI*E),H=we*E;if($==="sweep"&&(j+=G*(6*E-3)),$==="fall"&&(V+=4*G*(1-E)),$==="rise"&&(V+=4*G*E),$==="orbit"&&(j+=2*G*Math.cos(H),W+=2*G*Math.sin(H)),$==="dash"&&(j+=G*(6*Math.min(1,E*E*2)-3)),$==="spiral"&&(j+=2*G*(1-E)*Math.cos(H*2),W+=2*G*(1-E)*Math.sin(H*2),V+=G*3*E),$==="pulse"){let R=1+.2*G*Math.sin(3*H);P*=R,O*=R,J*=R}$==="spin"&&(L+=H*G),$==="arc"&&(j+=G*(6*E-3),V+=3*I*G),$==="forward"&&(W+=G*(3-6*E)),$==="fan"&&(j+=G*6*(x-.5)*E,W-=G*4*E),$==="radial"&&(j+=3*G*E*Math.cos(w),W+=3*G*E*Math.sin(w)),$==="meteor"&&(j+=4*G*(E-1),V+=5*G*(1-E*E)),$==="rain"&&(j+=G*(b-.5)*5,V+=G*5*(1-E),W+=G*(M-.5)*5),$==="beam"&&(z+=Math.PI/2,O*=1+2*I*G),$==="chain"&&(j+=G*(6*E-3),W+=G*Math.sin(3*H)),$==="implosion"&&(j+=4*G*(1-E)*Math.cos(w),W+=4*G*(1-E)*Math.sin(w)),$==="wave"&&(V+=G*Math.sin(H*2+w),j+=G*(4*E-2)),$==="spikes"&&(O*=1+3*G*Math.max(0,Math.sin(2*H+w)),j+=4*G*(x-.5)),$==="return"&&(W-=4*G*I),$==="swap"&&(j+=2*G*Math.tanh((E-.5)*18),V+=G*I),$==="swing"&&(j+=3*G*(2*E-1),W+=3*G*I),C.position.set(j*u.size,V*u.size,W*u.size).applyQuaternion(d),C.position.y+=u.height,C.quaternion.setFromEuler(new ot(z,L,k,"YXZ")).premultiply(d),C.scale.set(P,O,J).multiplyScalar(u.size*Math.max(1e-6,D))},y=["glacier","basalt"].includes(h)||e.look!=="classic"&&["shards","core","comet","orbit","sword"].includes(h),_=y?h+m+o+"_"+p%8:h==="lightning"?h+"_"+o+"_"+p:h;r.has(_)||r.set(_,y?Bd(h,e.seed+o*83+p*7919,m):["core","shards","comet","orbit","embers"].includes(h)?Fd():zd(h,c));let C=new pu(r.get(_),f);if(!C.geometry.attributes.normal){C.geometry.computeVertexNormals();let A=C.geometry.attributes.normal;for(let S=0;S<A.count;S++)A.getX(S)===0&&A.getY(S)===0&&A.getZ(S)===0&&A.setXYZ(S,0,1,0)}C.castShadow=C.receiveShadow=e.look!=="classic"&&!f.transparent,C.name="L"+o+"_"+h+"_"+p,i.add(C);let x=p/u.count,w=we*x,g=c(),b=c(),M=c();a.push({mesh:C,animate:v})}}let n=o=>{for(let u of a)u.animate(o);i.updateMatrixWorld(!0)},l=()=>{for(let o of r.values())o.dispose();for(let o of new Set(a.map(u=>u.mesh.material)))o.dispose()};return n(.45),{root:i,nodes:a,pose:n,dispose:l,stats:t}}function Hd(e,t){if(!Number.isFinite(t)||t<0||t>e.duration)throw Error("Time in seconds must be within clip");let i=Ma(e);i.pose(t/e.duration);let a=i.nodes.map(({mesh:r})=>({name:r.name,xyz:r.position.toArray(),rotation:r.quaternion.toArray(),scale:r.scale.toArray()}));return i.dispose(),a}var ds={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},di=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Kd(e)}),this.register(function(e){return new Qd(e)}),this.register(function(e){return new rm(e)}),this.register(function(e){return new am(e)}),this.register(function(e){return new nm(e)}),this.register(function(e){return new sm(e)}),this.register(function(e){return new em(e)}),this.register(function(e){return new tm(e)}),this.register(function(e){return new im(e)}),this.register(function(e){return new om(e)}),this.register(function(e){return new lm(e)}),this.register(function(e){return new um(e)}),this.register(function(e){return new cm(e)}),this.register(function(e){return new hm(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,a){let r=new $d,n=[];for(let l=0,o=this.pluginCallbacks.length;l<o;l++)n.push(this.pluginCallbacks[l](r));r.setPlugins(n),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,a).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(a,r){i.parse(e,a,r,t)})}},ee={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},$r="KHR_mesh_quantization",Be={};Be[_l]=ee.NEAREST;Be[xl]=ee.NEAREST_MIPMAP_NEAREST;Be[bl]=ee.NEAREST_MIPMAP_LINEAR;Be[Es]=ee.LINEAR;Be[Ml]=ee.LINEAR_MIPMAP_NEAREST;Be[Ds]=ee.LINEAR_MIPMAP_LINEAR;Be[ui]=ee.CLAMP_TO_EDGE;Be[ia]=ee.REPEAT;Be[ra]=ee.MIRRORED_REPEAT;var ms={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Vd=new oe,fs=12,jd=1179937895,Gd=2,ps=8,Wd=1313821514,qd=5130562;function nt(e,t){return e.length===t.length&&e.every(function(i,a){return i===t[a]})}function Xd(e){return new TextEncoder().encode(e).buffer}function Yd(e){return nt(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Zd(e,t,i){let a={min:new Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=t;r<t+i;r++)for(let n=0;n<e.itemSize;n++){let l;e.itemSize>4?l=e.array[r*e.itemSize+n]:(n===0?l=e.getX(r):n===1?l=e.getY(r):n===2?l=e.getZ(r):n===3&&(l=e.getW(r)),e.normalized===!0&&(l=aa.normalize(l,e.array))),a.min[n]=Math.min(a.min[n],l),a.max[n]=Math.max(a.max[n],l)}return a}function io(e){return Math.ceil(e/4)*4}function Kr(e,t=0){let i=io(e.byteLength);if(i!==e.byteLength){let a=new Uint8Array(i);if(a.set(new Uint8Array(e)),t!==0)for(let r=e.byteLength;r<i;r++)a[r]=t;return a.buffer}return e}function Qr(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Jd(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let i;return t==="image/jpeg"?i=.92:t==="image/webp"&&(i=.8),e.convertToBlob({type:t,quality:i})}else return new Promise(i=>e.toBlob(i,t))}var $d=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let a=this,r=a.buffers,n=a.json;i=a.options;let l=a.extensionsUsed,o=a.extensionsRequired,u=new Blob(r,{type:"application/octet-stream"}),s=Object.keys(l),c=Object.keys(o);if(s.length>0&&(n.extensionsUsed=s),c.length>0&&(n.extensionsRequired=c),n.buffers&&n.buffers.length>0&&(n.buffers[0].byteLength=u.size),i.copyright&&(n.asset.copyright=i.copyright),i.binary===!0){let h=new FileReader;h.readAsArrayBuffer(u),h.onloadend=function(){let d=Kr(h.result),m=new DataView(new ArrayBuffer(ps));m.setUint32(0,d.byteLength,!0),m.setUint32(4,qd,!0);let f=Kr(Xd(JSON.stringify(n)),32),p=new DataView(new ArrayBuffer(ps));p.setUint32(0,f.byteLength,!0),p.setUint32(4,Wd,!0);let v=new ArrayBuffer(fs),y=new DataView(v);y.setUint32(0,jd,!0),y.setUint32(4,Gd,!0);let _=fs+p.byteLength+f.byteLength+m.byteLength+d.byteLength;y.setUint32(8,_,!0);let C=new Blob([v,p,f,m,d],{type:"application/octet-stream"}),x=new FileReader;x.readAsArrayBuffer(C),x.onloadend=function(){t(x.result)}}}else if(n.buffers&&n.buffers.length>0){let h=new FileReader;h.readAsDataURL(u),h.onloadend=function(){let d=h.result;n.buffers[0].uri=d,t(n)}}else t(n)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,a=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let n in r.gltfExtensions)t.extensions[n]=r.gltfExtensions[n],a[n]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new T;for(let i=0,a=e.count;i<a;i++)if(Math.abs(t.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),a=new T;for(let r=0,n=i.count;r<n;r++)a.fromBufferAttribute(i,r),a.x===0&&a.y===0&&a.z===0?a.setX(1):a.normalize(),i.setXYZ(r,a.x,a.y,a.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,a={};(t.offset.x!==0||t.offset.y!==0)&&(a.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(a.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(a.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=a,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(h){return h.colorSpace===Oe?function(d){return d<.04045?d*.0773993808:Math.pow(d*.9478672986+.0521327014,2.4)}:function(d){return d}}e instanceof zi&&(e=await this.decompressTextureAsync(e)),t instanceof zi&&(t=await this.decompressTextureAsync(t));let a=e?e.image:null,r=t?t.image:null,n=Math.max(a?a.width:0,r?r.width:0),l=Math.max(a?a.height:0,r?r.height:0),o=Qr();o.width=n,o.height=l;let u=o.getContext("2d",{willReadFrequently:!0});u.fillStyle="#00ffff",u.fillRect(0,0,n,l);let s=u.getImageData(0,0,n,l);if(a){u.drawImage(a,0,0,n,l);let h=i(e),d=u.getImageData(0,0,n,l).data;for(let m=2;m<d.length;m+=4)s.data[m]=h(d[m]/256)*256}if(r){u.drawImage(r,0,0,n,l);let h=i(t),d=u.getImageData(0,0,n,l).data;for(let m=1;m<d.length;m+=4)s.data[m]=h(d[m]/256)*256}u.putImageData(s,0,0);let c=(e||t).clone();return c.source=new na(o),c.colorSpace=da,c.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),c}async buildNormalMapTextureAsync(e,t,i){e instanceof zi&&(e=await this.decompressTextureAsync(e));let a=e.image,r=Qr();r.width=a.width,r.height=a.height;let n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(a,0,0,r.width,r.height);let l=n.getImageData(0,0,r.width,r.height),o=l.data;for(let s=0;s<o.length;s+=4)t&&(o[s+0]=255-o[s+0]),i&&(o[s+1]=255-o[s+1]);n.putImageData(l,0,0);let u=e.clone();return u.source=new na(r),u}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,a,r){let n=this.json;n.bufferViews||(n.bufferViews=[]);let l;switch(t){case ee.BYTE:case ee.UNSIGNED_BYTE:l=1;break;case ee.SHORT:case ee.UNSIGNED_SHORT:l=2;break;default:l=4}let o=e.itemSize*l;r===ee.ARRAY_BUFFER&&(o=Math.ceil(o/4)*4);let u=io(a*o),s=new DataView(new ArrayBuffer(u)),c=0;for(let d=i;d<i+a;d++){for(let m=0;m<e.itemSize;m++){let f;e.itemSize>4?f=e.array[d*e.itemSize+m]:(m===0?f=e.getX(d):m===1?f=e.getY(d):m===2?f=e.getZ(d):m===3&&(f=e.getW(d)),e.normalized===!0&&(f=aa.normalize(f,e.array))),t===ee.FLOAT?s.setFloat32(c,f,!0):t===ee.INT?s.setInt32(c,f,!0):t===ee.UNSIGNED_INT?s.setUint32(c,f,!0):t===ee.SHORT?s.setInt16(c,f,!0):t===ee.UNSIGNED_SHORT?s.setUint16(c,f,!0):t===ee.BYTE?s.setInt8(c,f):t===ee.UNSIGNED_BYTE&&s.setUint8(c,f),c+=l}c%o!==0&&(c+=o-c%o)}let h={buffer:this.processBuffer(s.buffer),byteOffset:this.byteOffset,byteLength:u};return r!==void 0&&(h.target=r),r===ee.ARRAY_BUFFER&&(h.byteStride=o),this.byteOffset+=u,n.bufferViews.push(h),{id:n.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(a){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let n=Kr(r.result),l={buffer:t.processBuffer(n),byteOffset:t.byteOffset,byteLength:n.byteLength};t.byteOffset+=n.byteLength,a(i.bufferViews.push(l)-1)}})}processAccessor(e,t,i,a){let r=this.json,n={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},l;if(e.array.constructor===Float32Array)l=ee.FLOAT;else if(e.array.constructor===Int32Array)l=ee.INT;else if(e.array.constructor===Uint32Array)l=ee.UNSIGNED_INT;else if(e.array.constructor===Int16Array)l=ee.SHORT;else if(e.array.constructor===Uint16Array)l=ee.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)l=ee.BYTE;else if(e.array.constructor===Uint8Array)l=ee.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(a===void 0||a===1/0)&&(a=e.count),a===0)return null;let o=Zd(e,i,a),u;t!==void 0&&(u=e===t.index?ee.ELEMENT_ARRAY_BUFFER:ee.ARRAY_BUFFER);let s=this.processBufferView(e,l,i,a,u),c={bufferView:s.id,byteOffset:s.byteOffset,componentType:l,count:a,max:o.max,min:o.min,type:n[e.itemSize]};return e.normalized===!0&&(c.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(c)-1}processImage(e,t,i,a="image/png"){if(e!==null){let r=this,n=r.cache,l=r.json,o=r.options,u=r.pending;n.images.has(e)||n.images.set(e,{});let s=n.images.get(e),c=a+":flipY/"+i.toString();if(s[c]!==void 0)return s[c];l.images||(l.images=[]);let h={mimeType:a},d=Qr();d.width=Math.min(e.width,o.maxTextureSize),d.height=Math.min(e.height,o.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==Ts&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>o.maxTextureSize||e.height>o.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let v=0;v<p.length;v+=4)p[v+0]=e.data[v+0],p[v+1]=e.data[v+1],p[v+2]=e.data[v+2],p[v+3]=e.data[v+3];m.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");o.binary===!0?u.push(Jd(d,a).then(p=>r.processBufferViewImage(p)).then(p=>{h.bufferView=p})):h.uri=Ps.getDataURL(d,a);let f=l.images.push(h)-1;return s[c]=f,f}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:Be[e.magFilter],minFilter:Be[e.minFilter],wrapS:Be[e.wrapS],wrapT:Be[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let t=this.options,i=this.cache,a=this.json;if(i.textures.has(e))return i.textures.get(e);a.textures||(a.textures=[]),e instanceof zi&&(e=await this.decompressTextureAsync(e,t.maxTextureSize));let r=e.userData.mimeType,n=this.processImage(e.image,e.format,e.flipY,r),l={sampler:this.processSampler(e)};r==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:n},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=n,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let o=a.textures.push(l)-1;return i.textures.set(e,o),o}async processMaterialAsync(e,t){let i=this.cache,a=this.json,r=t!==void 0&&t.hasAttribute("tangent"),n=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(n))return i.materials.get(n);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;a.materials||(a.materials=[]);let l={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let o=e.color.toArray().concat([e.opacity]);if(nt(o,[1,1,1,1])||(l.pbrMetallicRoughness.baseColorFactor=o),e.isMeshStandardMaterial?(l.pbrMetallicRoughness.metallicFactor=e.metalness,l.pbrMetallicRoughness.roughnessFactor=e.roughness):(l.pbrMetallicRoughness.metallicFactor=0,l.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let s=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(s),texCoord:s.channel};this.applyTextureTransform(c,s),l.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let s={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(s,e.map),l.pbrMetallicRoughness.baseColorTexture=s}if(e.emissive){let s=e.emissive;if(Math.max(s.r,s.g,s.b)>0&&(l.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),l.emissiveTexture=c}}if(e.normalMap){let s=e.normalScale,c=s.x<0,h=r?s.y<0:s.y>0,d=e.normalMap;if(c||h){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let f=i.normalMaps.get(e.normalMap),p=`${c}:${h}`;f[p]===void 0&&(f[p]=await this.buildNormalMapTextureAsync(e.normalMap,c,h)),d=f[p]}let m={index:await this.processTextureAsync(d),texCoord:e.normalMap.channel};Math.abs(s.x)!==1&&(m.scale=Math.abs(s.x)),this.applyTextureTransform(m,e.normalMap),l.normalTexture=m}if(e.aoMap){let s={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(s.strength=e.aoMapIntensity),this.applyTextureTransform(s,e.aoMap),l.occlusionTexture=s}e.transparent?l.alphaMode="BLEND":e.alphaTest>0&&(l.alphaMode="MASK",l.alphaCutoff=e.alphaTest),e.side===ea&&(l.doubleSided=!0),e.name!==""&&(l.name=e.name),this.serializeUserData(e,l),await this._invokeAllAsync(async function(s){s.writeMaterialAsync&&await s.writeMaterialAsync(e,l)});let u=a.materials.push(l)-1;return i.materials.set(n,u),u}async processMeshAsync(e){let t=this.cache,i=this.json,a=[e.geometry.uuid];if(Array.isArray(e.material))for(let C=0,x=e.material.length;C<x;C++)a.push(e.material[C].uuid);else a.push(e.material.uuid);let r=a.join(":");if(t.meshes.has(r))return t.meshes.get(r);let n=e.geometry,l;e.isLineSegments?l=ee.LINES:e.isLineLoop?l=ee.LINE_LOOP:e.isLine?l=ee.LINE_STRIP:e.isPoints?l=ee.POINTS:l=e.material.wireframe?ee.LINES:ee.TRIANGLES;let o={},u={},s=[],c=[],h={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=n.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),n.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let C in n.attributes){if(C.slice(0,5)==="morph")continue;let x=n.attributes[C];if(C=h[C]||C.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(C)&&!C.startsWith("_")&&(C="_"+C),t.attributes.has(this.getUID(x))){u[C]=t.attributes.get(this.getUID(x));continue}m=null;let w=x.array;C==="JOINTS_0"&&!(w instanceof Uint16Array)&&!(w instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=di.Utils.toTypedBufferAttribute(x,Uint16Array)):(w instanceof Uint32Array||w instanceof Int32Array)&&!C.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${C}" converted to type FLOAT.`),m=di.Utils.toTypedBufferAttribute(x,Float32Array));let g=this.processAccessor(m||x,n);g!==null&&(C.startsWith("_")||this.detectMeshQuantization(C,x),u[C]=g,t.attributes.set(this.getUID(x),g))}if(d!==void 0&&n.setAttribute("normal",d),Object.keys(u).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let C=[],x=[],w={};if(e.morphTargetDictionary!==void 0)for(let g in e.morphTargetDictionary)w[e.morphTargetDictionary[g]]=g;for(let g=0;g<e.morphTargetInfluences.length;++g){let b={},M=!1;for(let A in n.morphAttributes){if(A!=="position"&&A!=="normal"){M||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),M=!0);continue}let S=n.morphAttributes[A][g],D=A.toUpperCase(),B=n.attributes[A];if(t.attributes.has(this.getUID(S,!0))){b[D]=t.attributes.get(this.getUID(S,!0));continue}let F=S.clone();if(!n.morphTargetsRelative)for(let N=0,U=S.count;N<U;N++)for(let j=0;j<S.itemSize;j++)j===0&&F.setX(N,S.getX(N)-B.getX(N)),j===1&&F.setY(N,S.getY(N)-B.getY(N)),j===2&&F.setZ(N,S.getZ(N)-B.getZ(N)),j===3&&F.setW(N,S.getW(N)-B.getW(N));b[D]=this.processAccessor(F,n),t.attributes.set(this.getUID(B,!0),b[D])}c.push(b),C.push(e.morphTargetInfluences[g]),e.morphTargetDictionary!==void 0&&x.push(w[g])}o.weights=C,x.length>0&&(o.extras={},o.extras.targetNames=x)}let f=Array.isArray(e.material);if(f&&n.groups.length===0)return null;let p=!1;if(f&&n.index===null){let C=[];for(let x=0,w=n.attributes.position.count;x<w;x++)C[x]=x;n.setIndex(C),p=!0}let v=f?e.material:[e.material],y=f?n.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let C=0,x=y.length;C<x;C++){let w={mode:l,attributes:u};if(this.serializeUserData(n,w),c.length>0&&(w.targets=c),n.index!==null){let b=this.getUID(n.index);(y[C].start!==void 0||y[C].count!==void 0)&&(b+=":"+y[C].start+":"+y[C].count),t.attributes.has(b)?w.indices=t.attributes.get(b):(w.indices=this.processAccessor(n.index,n,y[C].start,y[C].count),t.attributes.set(b,w.indices)),w.indices===null&&delete w.indices}let g=await this.processMaterialAsync(v[y[C].materialIndex],n);g!==null&&(w.material=g),s.push(w)}p===!0&&n.setIndex(null),o.primitives=s,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(C){C.writeMesh&&C.writeMesh(e,o)});let _=i.meshes.push(o)-1;return t.meshes.set(r,_),_}detectMeshQuantization(e,t){if(this.extensionsUsed[$r])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let a=e.split("_",1)[0];ds[a]&&ds[a].includes(i)&&(this.extensionsUsed[$r]=!0,this.extensionsRequired[$r]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,a={type:i?"orthographic":"perspective"};return i?a.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:a.perspective={aspectRatio:e.aspect,yfov:aa.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(a.name=e.type),t.cameras.push(a)-1}processAnimation(e,t){let i=this.json,a=this.nodeMap;i.animations||(i.animations=[]),e=di.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,n=[],l=[];for(let u=0;u<r.length;++u){let s=r[u],c=se.parseTrackName(s.name),h=se.findNode(t,c.nodeName),d=ms[c.propertyName];if(c.objectName==="bones"&&(h.isSkinnedMesh===!0?h=h.skeleton.getBoneByName(c.objectIndex):h=void 0),!h||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',s.name);continue}let m=1,f=s.values.length/s.times.length;d===ms.morphTargetInfluences&&(f/=h.morphTargetInfluences.length);let p;s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",f/=3):s.getInterpolation()===fi?p="STEP":p="LINEAR",l.push({input:this.processAccessor(new Ie(s.times,m)),output:this.processAccessor(new Ie(s.values,f)),interpolation:p}),n.push({sampler:l.length-1,target:{node:a.get(h),path:d}})}let o={name:e.name||"clip_"+i.animations.length,samplers:l,channels:n};return this.serializeUserData(e,o),i.animations.push(o),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,a=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let n=e.skeleton.bones[0];if(n===void 0)return null;let l=[],o=new Float32Array(r.bones.length*16),u=new Je;for(let s=0;s<r.bones.length;++s)l.push(i.get(r.bones[s])),u.copy(r.boneInverses[s]),u.multiply(e.bindMatrix).toArray(o,s*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ie(o,16)),joints:l,skeleton:i.get(n)}),a.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,a=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let l=e.quaternion.toArray(),o=e.position.toArray(),u=e.scale.toArray();nt(l,[0,0,0,1])||(r.rotation=l),nt(o,[0,0,0])||(r.translation=o),nt(u,[1,1,1])||(r.scale=u)}else e.matrixAutoUpdate&&e.updateMatrix(),Yd(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let l=await this.processMeshAsync(e);l!==null&&(r.mesh=l)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let n=t.nodes.push(r)-1;if(a.set(e,n),e.children.length>0){let l=[];for(let o=0,u=e.children.length;o<u;o++){let s=e.children[o];if(s.visible||i.onlyVisible===!1){let c=await this.processNodeAsync(s);c!==null&&l.push(c)}}l.length>0&&(r.children=l)}return await this._invokeAllAsync(function(l){l.writeNode&&l.writeNode(e,r)}),n}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,a=this.nodeMap,r=e.pivot,n={},l=e.quaternion.toArray(),o=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],u=e.scale.toArray();nt(l,[0,0,0,1])||(n.rotation=l),nt(o,[0,0,0])||(n.translation=o),nt(u,[1,1,1])||(n.scale=u),n.extras={pivot:r.toArray()},e.name!==""&&(n.name=String(e.name)),this.serializeUserData(e,n);let s=t.nodes.push(n)-1;a.set(e,s);let c={},h=[-r.x,-r.y,-r.z];if(nt(h,[0,0,0])||(c.translation=h),e.isMesh||e.isLine||e.isPoints){let m=await this.processMeshAsync(e);m!==null&&(c.mesh=m)}else e.isCamera&&(c.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let d=[t.nodes.push(c)-1];if(e.children.length>0){let m=[];for(let f=0,p=e.children.length;f<p;f++){let v=e.children[f];if(v.visible||i.onlyVisible===!1){let y=await this.processNodeAsync(v);y!==null&&m.push(y)}}m.length>0&&(c.children=m)}return n.children=d,await this._invokeAllAsync(function(m){m.writeNode&&m.writeNode(e,n)}),s}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let a={};e.name!==""&&(a.name=e.name),t.scenes.push(a);let r=[];for(let n=0,l=e.children.length;n<l;n++){let o=e.children[n];if(o.visible||i.onlyVisible===!1){let u=await this.processNodeAsync(o);u!==null&&r.push(u)}}r.length>0&&(a.nodes=r),this.serializeUserData(e,a)}async processObjectsAsync(e){let t=new es;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(a){a.beforeParse&&a.beforeParse(e)});let i=[];for(let a=0;a<e.length;a++)e[a]instanceof es?await this.processSceneAsync(e[a]):i.push(e[a]);i.length>0&&await this.processObjectsAsync(i);for(let a=0;a<this.skins.length;++a)this.processSkin(this.skins[a]);if(e.length===1)for(let a=0;a<t.animations.length;++a)this.processAnimation(t.animations[a],e[0]);else for(let a=0;a<e.length;a++){let r=t.animations[a]||[];for(let n=0;n<r.length;++n)this.processAnimation(r[n],e[a])}await this._invokeAllAsync(function(a){a.afterParse&&a.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Kd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,a=i.json,r=i.extensionsUsed,n={};e.name&&(n.name=e.name),n.color=e.color.toArray(),n.intensity=e.intensity,e.isDirectionalLight?n.type="directional":e.isPointLight?(n.type="point",e.distance>0&&(n.range=e.distance)):e.isSpotLight&&(n.type="spot",e.distance>0&&(n.range=e.distance),n.spot={},n.spot.innerConeAngle=(1-e.penumbra)*e.angle,n.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(a.extensions=a.extensions||{},a.extensions[this.name]={lights:[]},r[this.name]=!0);let l=a.extensions[this.name].lights;l.push(n),t.extensions=t.extensions||{},t.extensions[this.name]={light:l.length-1}}},Qd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},em=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let n={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(n,e.clearcoatMap),r.clearcoatTexture=n}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let n={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(n,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=n}if(e.clearcoatNormalMap){let n={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(n.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(n,e.clearcoatNormalMap),r.clearcoatNormalTexture=n}t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},tm=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,a={};a.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=a,i[this.name]=!0}},im=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let n={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(n,e.iridescenceMap),r.iridescenceTexture=n}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let n={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(n,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=n}t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},rm=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let n={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(n,e.transmissionMap),r.transmissionTexture=n}t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},am=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,a=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let n={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(n,e.thicknessMap),r.thicknessTexture=n}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},nm=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,a={};a.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=a,i[this.name]=!0}},sm=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Vd)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.specularIntensityMap){let n={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(n,e.specularIntensityMap),r.specularTexture=n}if(e.specularColorMap){let n={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(n,e.specularColorMap),r.specularColorTexture=n}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},om=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let n={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(n,e.sheenRoughnessMap),r.sheenRoughnessTexture=n}if(e.sheenColorMap){let n={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(n,e.sheenColorMap),r.sheenColorTexture=n}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},lm=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.anisotropyMap){let n={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(n,e.anisotropyMap),r.anisotropyTexture=n}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},um=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,a={};a.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=a,i[this.name]=!0}},cm=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,a=i.extensionsUsed,r={};if(e.bumpMap){let n={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(n,e.bumpMap),r.bumpTexture=n}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,a[this.name]=!0}},hm=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,a=e,r=new Float32Array(a.count*3),n=new Float32Array(a.count*4),l=new Float32Array(a.count*3),o=new Je,u=new T,s=new $e,c=new T;for(let d=0;d<a.count;d++)a.getMatrixAt(d,o),o.decompose(u,s,c),u.toArray(r,d*3),s.toArray(n,d*4),c.toArray(l,d*3);let h={TRANSLATION:i.processAccessor(new Ie(r,3)),ROTATION:i.processAccessor(new Ie(n,4)),SCALE:i.processAccessor(new Ie(l,3))};a.instanceColor&&(h._COLOR_0=i.processAccessor(a.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:h},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};di.Utils={insertKeyframe:function(e,t){let i=e.getValueSize(),a=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),n=e.createInterpolant(new e.ValueBufferType(i)),l;if(e.times.length===0){a[0]=t;for(let o=0;o<i;o++)r[o]=0;l=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<.001)return 0;a[0]=t,a.set(e.times,1),r.set(n.evaluate(t),0),r.set(e.values,i),l=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<.001)return e.times.length-1;a[a.length-1]=t,a.set(e.times,0),r.set(e.values,0),r.set(n.evaluate(t),e.values.length),l=a.length-1}else for(let o=0;o<e.times.length;o++){if(Math.abs(e.times[o]-t)<.001)return o;if(e.times[o]<t&&e.times[o+1]>t){a.set(e.times.slice(0,o+1),0),a[o+1]=t,a.set(e.times.slice(o+1),o+2),r.set(e.values.slice(0,(o+1)*i),0),r.set(n.evaluate(t),(o+1)*i),r.set(e.values.slice((o+1)*i),(o+2)*i),l=o+1;break}}return e.times=a,e.values=r,l},mergeMorphTargetTracks:function(e,t){let i=[],a={},r=e.tracks;for(let n=0;n<r.length;++n){let l=r[n],o=se.parseTrackName(l.name),u=se.findNode(t,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){i.push(l);continue}if(l.createInterpolant!==l.InterpolantFactoryMethodDiscrete&&l.createInterpolant!==l.InterpolantFactoryMethodLinear){if(l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),l=l.clone(),l.setInterpolation(Zi)}let s=u.morphTargetInfluences.length,c=u.morphTargetDictionary[o.propertyIndex];if(c===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let h;if(a[u.uuid]===void 0){h=l.clone();let m=new h.ValueBufferType(s*h.times.length);for(let f=0;f<h.times.length;f++)m[f*s+c]=h.values[f];h.name=(o.nodeName||"")+".morphTargetInfluences",h.values=m,a[u.uuid]=h,i.push(h);continue}let d=l.createInterpolant(new l.ValueBufferType(1));h=a[u.uuid];for(let m=0;m<h.times.length;m++)h.values[m*s+c]=d.evaluate(h.times[m]);for(let m=0;m<l.times.length;m++){let f=this.insertKeyframe(h,l.times[m]);h.values[f*s+c]=l.values[m]}}return e.tracks=i,e},toTypedBufferAttribute:function(e,t){let i=new Ie(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return i.array.set(e.array),i;for(let a=0,r=e.count;a<r;a++)for(let n=0;n<e.itemSize;n++)i.setComponent(a,n,e.getComponent(a,n));return i}};async function dm(e){let t=Ma(e);try{let i=Math.max(8,t.stats.frames),a=[],r=[];for(let{mesh:l,animate:o}of t.nodes){let u=[],s=[],c=[],h=null;for(let d=0;d<=i;d++)a.length<=i&&a.push(e.duration*d/i),o(d/i),h&&h.dot(l.quaternion)<0&&l.quaternion.set(...l.quaternion.toArray().map(m=>-m)),h=l.quaternion.clone(),u.push(...l.position.toArray()),s.push(...l.quaternion.toArray()),c.push(...l.scale.toArray());r.push(new $i(l.name+".position",a,u),new tr(l.name+".quaternion",a,s),new $i(l.name+".scale",a,c))}t.pose(.45);let n=new Iu("Cast",e.duration,r);return await new di().parseAsync(t.root,{binary:!0,trs:!0,animations:[n]})}finally{t.dispose()}}function mm(e){let t=Ma(e);try{let i=t.stats.frames,a=t.nodes.map(({mesh:r,animate:n})=>{let l=r.geometry.getAttribute("position").array,o=[];for(let u=0;u<=i;u++)n(u/i),o.push(...r.position.toArray(),...r.quaternion.toArray(),...r.scale.toArray());return{name:r.name,finish:r.material.userData.finish||"light",...r.material.isMeshStandardMaterial?{lit:!r.material.transparent,metallic:r.material.metalness,smoothness:1-r.material.roughness,emission:r.material.emissive.clone().multiplyScalar(r.material.emissiveIntensity).toArray()}:{},color:"#"+r.material.color.getHexString(),vertices:Array.from(l),intensity:Array.from(r.geometry.getAttribute("color").array),keys:o}});return{version:1,name:e.name,duration:e.duration,frames:i,nodes:a}}finally{t.dispose()}}var{forms:Ki,elements:Qi,motions:Xt,genres:fm,entries:mi}=Qs,pi=[];function ro(e,t,i,a=""){let r="SF"+String(pi.length+1).padStart(4,"0"),n=Ki[e],l=Qi[t];pi.push({code:r,form:n[0],element:l[0],motion:i[0],genre:a,ko:(a?i[1]:l[1])+" \xB7 "+n[1]+(a?"":" \xB7 "+i[1]),en:(a?i[2]:l[2])+" \xB7 "+n[2]+(a?"":" \xB7 "+i[2])})}for(let e of[Xt.slice(0,10),Xt.slice(10,13),Xt.slice(13)])for(let t=0;t<10;t++)for(let i=0;i<10;i++)for(let a of e)ro(t,i,a);for(let[e,t]of mi.entries())for(let i=0;i<10;i++)ro(i,(e+i)%10,[t.motion,t.ko,t.en],t.genre);function pm(e=""){let t=e.toLowerCase().trim().split(/\s+/);return pi.filter(i=>{let a=Object.values(i).join(" ").toLowerCase();return t.every(r=>a.includes(r))})}var gm=["76eafa ffa06f helix","ff462a b782ff lightning","a772ff ff515a slash","ff5983 ffbe5c petal","55dfff e5faff shards","896fff 56afff aegis","9afaff f1a3ff petal","b345ff 71fcff beam","c2ff50 ffea84 sword","61ffa5 c456ff embers"],vm=[["nova","shards"],["slash","sword"],["core","embers"],["lightning","nova"],["petal","cross"],["helix","orbit"],["aegis","seal"],["comet","shards"],["sword","slash"],["star","orbit"]],ym="star aegis petal seal helix sword beam aegis seal lightning sword petal sword helix seal beam aegis sword slash nova core seal beam sword star nova sword aegis slash comet beam orbit seal helix lightning petal sword petal helix slash core sword star orbit slash card card card card card core beam shards core nova nova beam star beam orbit beam slash helix seal nova core comet aegis star core petal sword lightning nova orbit seal sword beam core comet petal beam star helix petal slash seal core helix beam shards nova helix shards sword nova slash seal star seal".split(" ");function ao({form:e,element:t,motion:i,seed:a=73}){let r=(y,_)=>y.findIndex(C=>C[0]===_),n=r(Ki,e),l=r(Qi,t),o=mi.findIndex(y=>y.motion===i),u=r(Xt,i);if(n<0||l<0||o<0&&u<0)throw Error("Unknown form, element or motion");let[s,c,h]=gm[l].split(" "),[d,m]=vm[n],f=o<0?i:_m[o],p=_i();p.seed=a,p.duration=o<0?2.4:2.8,p.name=[Qi[l][2],Ki[n][2],o<0?Xt[u][2]:mi[o].en].join(" / ");let v=(y,_,C,x,w,g={})=>Te(y,{color:"#"+_,size:C,start:x,end:w,...g});return p.layers=[v("seal",c,.58,0,.34,{spin:-.26}),v(d,s,.88,.1,.94,{path:f,travel:1}),v(m,c,.83,.18,1,{path:f,travel:1,spin:-.6}),v(h,c,.68,.25,.94,{path:f,travel:1,spin:1+l*.12}),v("nova",s,1,.68,1,{count:2,path:f,travel:1}),v("embers",c,.83,.22,1,{count:24,path:f,travel:1})],o>=0&&p.layers.push(v(ym[o],mi[o].color.slice(1),1.12,.06,.96,{path:f,travel:1,yaw:o%5*30,spin:(o%5-2)*.42})),$t(p),p}function Cm(e){let t=pi[Number(e.slice(2))-1];if(!t||t.code!==e)throw Error("Unknown SF code");let i=ao({...t,seed:73+Number(e.slice(2))});return i.name=t.code+" "+t.en,i}var _m=`orbit rise fan fall spiral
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
pulse fan implosion radial orbit`.trim().split(/\s+/);function xm(e){let t=e.mode,[,,i,,,a,r]=Ue(t),[,,,n,l]=ar.find(d=>d[0]===e.theme),o=_i();o.name=i,o.cast=e,o.duration=r,o.fps=36,o.bloom=.74;let u=(...d)=>d.includes(t),s=(d,m,f,p,v={})=>Te(m,{role:d,count:e.shots,color:f,size:p,spin:0,...v}),c=(d,m,f,p)=>s("source",d,m,f,{count:1,...p});o.layers=[Te("seal",{color:n,size:.49,end:.36}),Te("embers",{count:22,color:l,size:.48,end:.42}),s("head",a,l,u("ram","sunpod")?1.2:u("sleet","kiln","spindle","moths")?.41:.75,{spin:a==="comet"?0:1})];let h=Ci(t)?.[0];if(h){let d=o.layers[2];d.size={helix:.32,basalt:.45,glacier:.68,shards:.22,petal:.37,moth:.47,lightning:.53,card:1.26}[a]??(e.shots>10?.55:.82),["terrain","aerial","raid"].includes(h)&&o.layers.push(s("mark","nova",n,.23)),["terrain","raid"].includes(h)&&(d.finish=e.theme==="ember"?"coal":e.theme==="frost"?"ice":a==="basalt"?"slate":"steel",o.layers.push(s("impact","embers",l,.16))),["bladecraft","archery"].includes(h)&&(d.finish=a==="sword"||a==="hook"?"steel":"auto"),["support","familiars","wild"].includes(h)&&o.layers.push(Te("petal",{color:n,size:.58,count:9,spin:.23,end:.52})),u("reliquary","rebound","renewal","bellward")&&o.layers.push(Te("aegis",{color:n,size:.62,finish:"mist",spin:.33})),u("harpoon","boltgrid")&&o.layers.push(s("link","beam",n,.48)),ir(t)&&o.layers.push(c(t==="beehive"?"moth":t==="fallcrown"?"seal":"bud",n,t==="fallcrown"?1:1.23,{spin:.63})),o.vapor=["terrain","raid"].includes(h)?.37:.14,o.seed=1e3+[...t].reduce((m,f)=>m*31%1e6+f.charCodeAt(0),1)}if(u("driftglass","seedbow","sunpod","ink")&&o.layers.push(c("bud",n,.82,{spin:1.5}),c("aegis",l,.32,{spin:-.72})),t==="moths"&&o.layers.push(c("moth",n,1.4),c("bud",l,.36,{spin:1})),u("loom","spindle","kiln","ram","haven")&&o.layers.push(c("nova",n,e.radius*.5,{spin:.35}),c(u("loom","spindle","ram")?"slash":"helix",l,e.radius*.46,{spin:u("loom","spindle")?3:.86})),t==="haven"&&o.layers.push(c("aegis",n,e.radius*.53,{spin:.42})),u("sleet","cinderbeds")&&o.layers.push(s("mark","nova",n,t==="sleet"?.18:.44)),t==="sleet"&&o.layers.push(c("seal",l,e.radius/2,{spin:.23})),t==="relay"&&o.layers.push(s("link","lightning",n,1)),!["terrain","support"].includes(h)&&!u("cinderbeds","haven","kiln","relay"))for(let d=1;d<=3;d++)o.layers.push(s("trail"+d,"beam",d===1?l:n,(4-d)*.65));return t==="sunpod"&&o.layers.push(Te("helix",{size:.6,end:.35,color:l})),t==="kiln"&&o.layers.push(c("seal",l,e.radius*.42,{spin:-.3})),o.layers.push(s("impact","nova",n,u("sunpod","ram")?1.38:t==="cinderbeds"?.79:.28),s("flash","star",l,u("ram","sunpod")?1.4:.52,{spin:1})),oa(t)&&o.layers.push(s("impact","nova",l,1.06,{count:1})),e.shots<=8&&o.layers.push(s("sparks","embers",n,1,{count:e.shots*12})),$t(o),o}function bm(e={}){let t=e.mode??"bolt",i=_a.find(f=>f[0]===t);if(!i)throw Error("Unknown cast mode");let a=(...f)=>f.includes(t),r={mode:t,theme:a("heal","drain")?"forest":a("storm","chain","beam","twin")?"thunder":a("rain","wall","spikes")?"frost":a("ward","ring")?"sun":a("return","orbit","slash","whirl")?"moon":a("pull","satellite","vortex")?"void":"ember",shots:i[3],range:a("nova","spiral","ring","pull")?4:7,altitude:5,radius:2,heading:0,angle:t==="slash"?145:80,delay:a("burst","rain","storm","spikes","mine","dash")?.31:a("slash","satellite","arc")?.15:0,...Ue(t)?{theme:Ue(t)[4],range:["loom","kiln","spindle"].includes(t)?4:7,altitude:t==="sunpod"?2.3:5,radius:t==="sleet"?3:2}:{},...Ci(t)?{range:t==="shears"?4:5,radius:t==="seraph"?1.5:2.1,altitude:3.6}:{},...e};if(nr(r),Ue(t))return xm(r);let[,,n,l,o]=ar.find(f=>f[0]===r.theme),u=_i();u.cast=r,u.name=n+" / "+i[2],u.duration=2.2,u.fps=30,u.bloom=.85;let s=(f,p,v,y,_={})=>Te(f,{color:p,size:v,count:r.shots,role:y,spin:0,..._}),c=a("return","orbit","slash","whirl","wall","spikes","rain"),h=a("beam","chain","storm","sweep"),d=t==="ward"?"aegis":t==="ring"?"nova":t==="heal"?"cross":t==="mine"?"star":c?"sword":"comet";if(u.layers=[Te("seal",{color:l,start:0,end:.52,size:.59}),Te("embers",{color:o,count:20,size:.48,end:.48})],a("meteor","storm","rain","arc","leap","mine","satellite","spikes")&&u.layers.push(s("nova",l,.32,"mark")),h&&u.layers.push(s(t==="storm"||t==="chain"?"lightning":"beam",l,1.65,"link")),u.layers.push(s(d,o,a("ward","ring")?1:c?.87:t==="meteor"?1.65:.82,"head")),!a("ward","ring","mine","wall","spikes"))for(let f=1;f<=3;f++)u.layers.push(s("beam",f===1?o:l,(4-f)*.8,"trail"+f));u.layers.push(s("nova",l,r.shots===1?1:.34,"impact"),s("star",o,r.shots===1?1:.55,"flash",{spin:1}));let m={ember:"shards",frost:"sword",thunder:"lightning",forest:"petal",void:"slash",sun:"star",blood:"slash",venom:"helix",tide:"nova",moon:"orbit"};return u.layers.push(Te(m[r.theme],{color:l,start:.02,end:.46,size:.47,spin:.6})),r.shots<=6&&u.layers.push(s("embers",o,.72,"sparks",{count:r.shots*12})),$t(u),u}typeof globalThis.FileReader>"u"&&(globalThis.FileReader=class{readAsArrayBuffer(e){e.arrayBuffer().then(t=>{this.result=t,this.onloadend()})}});});var oo=le((eg,Sa)=>{"use strict";function Mm(e){let t=(p,v)=>{if(!p)throw new Error("Invalid "+v)},i=(p,v,y=0)=>t(Number.isFinite(p)&&p>=y&&p<=1e9,v);t(e?.version===1,"version (expected 1)"),t(typeof e.name=="string"&&e.name.trim().length,"name"),t(e.draft===void 0||typeof e.draft=="boolean","draft");for(let p of["tolerance","timeToleranceMs","telegraphMs","minWarningMs","visualStartMs","visualEndMs","damageStartMs","damageEndMs"])i(e[p],p);for(let p of["visual","damage",..."mirror"in e?["mirror"]:[]]){let v=e[p];for(let y of["x","y"])i(v?.[y],p+"."+y,-1e9);i(v.r,p+".r",1e-6)}for(let p of["visual","damage"])t(e[p+"EndMs"]>e[p+"StartMs"],p+" duration");t(Number.isSafeInteger(e.expectedHits)&&e.expectedHits>0,"expectedHits"),t(Array.isArray(e.hitsMs),"hitsMs"),e.hitsMs.forEach((p,v)=>i(p,"hitsMs["+v+"]"));let a=[],r=(p,v,y,_)=>a.push({code:p,actual:v,expected:y,unit:_}),n=e.visual,l=e.damage,o=e.mirror,u=Math.hypot(l.x-n.x,l.y-n.y),s=u+l.r-n.r,c=u+n.r-l.r;if(e.draft&&r("UNCONFIRMED","draft","verified inputs","state"),s>e.tolerance&&r("OUTSIDE",s,e.tolerance,"units max"),c>e.tolerance&&r("UNCOVERED",c,e.tolerance,"units max"),o){let p=Math.hypot(o.x+l.x,o.y-l.y)+Math.abs(o.r-l.r);p>e.tolerance&&r("MIRROR",p,e.tolerance,"units max")}let h=e.damageStartMs-e.visualStartMs;Math.abs(h)>e.timeToleranceMs&&r(h<0?"EARLY":"LATE",e.damageStartMs,e.visualStartMs,"ms");let d=e.damageEndMs-e.visualEndMs;Math.abs(d)>e.timeToleranceMs&&r(d>0?"LINGER":"SHORT",e.damageEndMs,e.visualEndMs,"ms");let m=e.damageStartMs-e.telegraphMs;m<e.minWarningMs&&r("WARNING",m,e.minWarningMs,"ms min"),e.hitsMs.length!==e.expectedHits&&r("COUNT",e.hitsMs.length,e.expectedHits,"hits");let f=e.hitsMs.filter(p=>p<e.damageStartMs||p>=e.damageEndMs);return f.length&&r("STRAY",f,[e.damageStartMs,e.damageEndMs],"ms [start,end)"),{name:e.name,status:a.length?"failed":"passed",mirrorChecked:!!o,issues:a}}function Sm(e){if(!Number.isSafeInteger(e?.frames)||e.frames<1||!Number.isFinite(e.fps)||e.fps<=0||!(e.id||Array.isArray(e.layers)))throw Error("Expected SkillFlare frames, fps and id/layers");let t=e.frames*1e3/e.fps,i={x:0,y:0,r:100};return{version:1,name:String(e.id||"SkillFlare"),draft:!0,visual:i,damage:{...i},telegraphMs:0,minWarningMs:0,visualStartMs:0,visualEndMs:t,damageStartMs:0,damageEndMs:t,expectedHits:1,hitsMs:[],tolerance:0,timeToleranceMs:0}}typeof Sa<"u"&&(Sa.exports={judge:Mm,fromFlare:Sm})});var lo=le((tg,Ea)=>{"use strict";function Da(e){let t=(u,s)=>{if(!u)throw Error("Invalid "+s)};function i(u,s,c){t(u&&typeof u=="object"&&!Array.isArray(u),s);for(let h of Object.keys(u))t(Object.hasOwn(c,h),s+"."+h+" (unknown)");for(let[h,d]of Object.entries(c)){let m=u[h],f=s+"."+h;if(d==="name")t(typeof m=="string"&&m.trim()===m&&m.length>0&&m.length<=80&&!/[\x00-\x1f]/.test(m),f);else if(typeof d=="number")t(Array.isArray(m)&&m.length<=d&&(h==="rotations"||m.length>0),f);else{let[p,v,y]=d;t(Number.isFinite(m)&&m>=p&&m<=v&&(!y||Number.isInteger(m)),f+" ["+p+","+v+"]")}}}i(e,"lab",{version:[1,1],rank:[1,100,!0],thresholdPct:[0,100],skills:500,scenarios:20,rotations:50});let a=[0,1e9],r=[0,6e5,!0],n=[1,1e3,!0],l=[0,100],o=new Set;for(let u of["skills","rotations","scenarios"]){let s=u==="scenarios"?new Set:o;e[u].forEach((c,h)=>{let d=u+"["+h+"]";i(c,d,u==="skills"?{name:"name",damage:a,cooldownMs:r,lockMs:[50,6e5,!0],mana:a,targets:n,hits:[1,1e3,!0],intervalMs:r,delayMs:r,critPct:l,critMult:[1,100],growthPct:[0,1e3],ampPct:[0,1e3],ampMs:r}:u==="scenarios"?{name:"name",durationMs:[1,6e5,!0],targets:n,mana:a,regen:a,reductionPct:l}:{name:"name",priority:32}),t(!s.has(c.name),d+".name (duplicate)"),s.add(c.name),u==="rotations"&&t(new Set(c.priority).size===c.priority.length&&c.priority.every(m=>e.skills.some(f=>f.name===m)),d+".priority")})}return e}function wa(e,t,i,a=!1){let r=e.map(()=>0),n=e.map(()=>0),l=[],o=0,u=0,s=t.mana,c=0,h=0,d=0,m=0,f=0,p=0,v=0,y=[];for(;o<t.durationMs;){let b=function(N){return g>=N?0:x.intervalMs===0?x.hits:Math.min(x.hits,Math.ceil((N-g)/x.intervalMs))};s=Math.min(t.mana,s+(o-u)*t.regen/1e3),u=o;let C=e.findIndex((N,U)=>r[U]<=o&&N.mana<=s+1e-9&&N.mana<=t.mana);if(C<0){let N=Math.min(t.durationMs,...e.map((U,j)=>U.mana>t.mana?1/0:Math.max(r[j],U.mana<=s?o:t.regen?o+Math.max(1,Math.ceil((U.mana-s)*1e3/t.regen-1e-9)):1/0)));h+=Math.max(0,N-Math.max(o,Math.min(...r))),o=N;continue}let x=e[C];s=Math.max(0,s-x.mana),c+=x.mana,n[C]++,r[C]=o+x.cooldownMs,y=y.filter(N=>N.until>o);let w=Math.max(0,...y.map(N=>N.pct)),g=o+x.delayMs,M=Math.min(t.targets,x.targets),A=b(t.durationMs)*M,S=x.damage*(1+(i-1)*x.growthPct/100)*(1-t.reductionPct/100),D=x.critPct/100,B=S*(1+D*(x.critMult-1)),F=1+w/100;m+=B*A,d+=B*A*F,v+=A,p+=A*D*(1-D)*(S*F*(x.critMult-1))**2,f+=B*F*M*b(Math.min(3e3,t.durationMs)),a&&l.push({ms:o,skill:x.name,manaAfter:s,bonusPct:w,hits:A,damage:B*A*F}),x.ampPct&&x.ampMs&&(y=y.filter(N=>N.index!==C),y.push({index:C,pct:x.ampPct,until:o+x.ampMs})),o+=x.lockMs}let _=t.durationMs/1e3;return{dps:d/_,damage:d,first3s:f,dpsSD:Math.sqrt(p)/_,casts:n.reduce((C,x)=>C+x,0),hits:v,manaSpent:c,damagePerMana:c?d/c:null,manaWaitMs:h,ampGainPct:m?(d/m-1)*100:0,breakdown:e.map((C,x)=>({name:C.name,casts:n[x]})),...a?{events:l}:{}}}function Aa(e,t){if(Da(e),t!==void 0&&![...e.skills,...e.rotations].some(r=>r.name===t))throw Error("Unknown trace name");let i=[...e.skills.map(r=>({name:r.name,skills:[r],type:"solo"})),...e.rotations.map(r=>({name:r.name,skills:r.priority.map(n=>e.skills.find(l=>l.name===n)),type:"rotation"}))],a=e.scenarios.map(r=>{let n=i.map(u=>({name:u.name,type:u.type,...wa(u.skills,r,e.rank,t===u.name)})),l=n.filter(u=>u.type==="solo").sort((u,s)=>u.dps-s.dps),o=(l[Math.floor((l.length-1)/2)].dps+l[Math.floor(l.length/2)].dps)/2;for(let u of n)u.deltaPct=o?(u.dps/o-1)*100:null,u.flags=[],u.casts?u.hits||u.flags.push("NO_HIT"):u.flags.push("NO_CAST"),u.type==="solo"&&l.length>=3&&o>0&&Math.abs(u.deltaPct)>e.thresholdPct+1e-9&&u.flags.push(u.deltaPct>0?"HIGH":"LOW"),u.ampGainPct>e.thresholdPct+1e-9&&u.flags.push("AMP"),u.manaWaitMs>=r.durationMs*.25&&u.flags.push("MANA");return{name:r.name,median:o,rows:n.sort((u,s)=>s.dps-u.dps)}});return{version:1,rank:e.rank,thresholdPct:e.thresholdPct,scenarios:a}}function wm(e,t){let i=Aa(e),a=Aa(t);if(e.scenarios.length!==t.scenarios.length||e.scenarios.some(r=>!t.scenarios.some(n=>Object.keys(r).every(l=>r[l]===n[l]))))throw Error("Scenario conditions differ");return a.scenarios.map(r=>{let n=i.scenarios.find(l=>l.name===r.name);return{name:r.name,rows:[...new Set([...r.rows,...n.rows].map(l=>l.name))].map(l=>{let o=n.rows.find(s=>s.name===l),u=r.rows.find(s=>s.name===l);return{name:l,before:o?.dps??null,after:u?.dps??null,changePct:o?.dps&&u?(u.dps/o.dps-1)*100:null}})}})}function Am(e){let t=["name","type","dps","damage","first3s","dpsSD","casts","hits","manaSpent","damagePerMana","manaWaitMs","ampGainPct","deltaPct","flags"],i=a=>'"'+String(a??"").replace(/^([=+@-])/,r=>typeof a=="string"?"'"+r:r).replaceAll('"','""')+'"';return[["scenario","rank",...t],...e.scenarios.flatMap(a=>a.rows.map(r=>[a.name,e.rank,...t.map(n=>r[n])]))].map(a=>a.map(i).join(",")).join(`\r
`)}typeof Ea<"u"&&(Ea.exports={validate:Da,analyze:Aa,compare:wm,csv:Am,pairs:Em});function Em(e,t,i=10){Da(e);let a=e.scenarios.find(l=>l.name===t);if(!a)throw Error("Unknown scenario");if(e.skills.length>64)throw Error("Pair search: choose up to 64 skills");let r=new Map(e.skills.map(l=>[l.name,wa([l],a,e.rank).dps])),n=[];for(let l of e.skills)for(let o of e.skills){if(l===o)continue;let u=wa([l,o],a,e.rank),s=Math.max(r.get(l.name),r.get(o.name));u.breakdown.every(c=>c.casts)&&n.push({priority:[l.name,o.name],dps:u.dps,vsBestSoloPct:s?(u.dps/s-1)*100:null,ampGainPct:u.ampGainPct})}return n.sort((l,o)=>o.dps-l.dps).slice(0,i)}});var mo=le((ig,ka)=>{"use strict";function Ce(e,t){if(!e)throw Error(t)}var sr=e=>new Set(e).size===e.length,uo={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},co={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},ut=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),Ta=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),Ba=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function Ia(e,t,i="$"){let a=(r,n)=>Ce(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Ia(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Ia(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}function Na(e){Ia(e,ho);let t=e.skills||e.nodes||[];return Ce(sr(t.map(i=>i.id)),"Duplicate ID"),Ce(sr(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Dm(e,t){Ce(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),a=Na(i);for(let r of t){Ce(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let n=a.get(r.id);Ce(n&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(n,r.field),"Unknown ID or field"),Ce(JSON.stringify(n[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),n[r.field]=r.after}return or(i),i}var lt=(e=0,t=1e6)=>ut(e,t,"number"),Tm={id:uo,name:co,effect:{enum:["nova","slash","fire","bolt","void","comet","blade","star","shield","heal"]},color:{type:"string",pattern:"^#[a-fA-F0-9]{6}$"},damage:lt(),cooldownMs:ut(),mana:lt(),hits:ut(1,1e3),intervalMs:ut(),delayMs:ut(),endMs:ut(1),lockMs:ut(50),radius:lt(.001),x:lt(-1e6),y:lt(-1e6),targets:ut(1,1e3),critPct:lt(0,100),critMult:lt(1,100),growthPct:lt(0,1e3),ampPct:lt(0,1e3),ampMs:ut()},ho=Ta({version:{const:1},skills:Ba(Ta(Tm),1),rotations:Ba(Ta({name:co,priority:Ba(uo,1,32)}),0,50)});function or(e){let t=Na(e),i=[];Ce(sr([...e.skills,...e.rotations].map(r=>r.name)),"Duplicate rotation or skill name");for(let r of e.rotations)Ce(sr(r.priority)&&r.priority.every(n=>t.has(n)),r.name+": unknown or duplicate priority ID");let a=e.skills.map(r=>{Ce(!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(r.id),r.id+": reserved filename"),Ce(Math.abs(Math.round(r.mana*1e3)/1e3-r.mana)<1e-8,"Mana supports up to 3 decimals");let n=r.delayMs+(r.hits-1)*r.intervalMs;return Ce(n<r.endMs,r.id+": last hit "+n+" ms must precede endMs"),Ce(!!r.ampPct==!!r.ampMs,r.id+": set both ampPct and ampMs or neither"),r.lockMs<r.endMs&&i.push(r.id+": action unlocks before the attack ends"),r.cooldownMs<r.lockMs&&i.push(r.id+": lock limits solo cast rate"),r.hits>1&&!r.intervalMs&&i.push(r.id+": simultaneous hits"),{id:r.id,lastHitMs:n,perTarget:r.damage*r.hits,earliestRecastMs:Math.max(r.lockMs,r.cooldownMs)}});return{status:i.length?"review":"valid",skills:a,warnings:i}}function Bm(e){let t=or(e),i={},a=Na(e),r=[["Boss",3e4,1,200,12,25],["Wave",1e4,5,150,10,0],["Endurance",9e4,1,80,4,10]].map(([n,l,o,u,s,c])=>({name:n,durationMs:l,targets:o,mana:u,regen:s,reductionPct:c}));i["balance/lab.json"]={version:1,rank:1,thresholdPct:25,scenarios:r,skills:e.skills.map(({id:n,effect:l,color:o,x:u,y:s,radius:c,endMs:h,...d})=>d),rotations:e.rotations.map(n=>({name:n.name,priority:n.priority.map(l=>a.get(l).name)}))};for(let n of e.skills){let l={x:n.x,y:n.y,r:n.radius};i["judge/"+n.id+".json"]={version:1,name:n.name,draft:!0,visual:l,damage:{...l},telegraphMs:0,minWarningMs:n.delayMs,visualStartMs:n.delayMs,visualEndMs:n.endMs,damageStartMs:n.delayMs,damageEndMs:n.endMs,expectedHits:n.hits,hitsMs:[],tolerance:0,timeToleranceMs:0},i["flare/"+n.id+".json"]={frames:24,fps:20,layers:[{id:n.effect,color:n.color,size:82,power:75,particles:48,start:0,end:100}]}}return i["evolution/tree.json"]={version:1,level:1,budget:10,owned:[],nodes:e.skills.map(({id:n,name:l})=>({id:n,name:l,level:1,cost:1,requires:[]}))},i["combo/links.json"]={version:1,mana:100,regenPerSec:0,starters:e.skills.map(n=>n.id),skills:e.skills.map(n=>({id:n.id,name:n.name,cooldownMs:n.cooldownMs,stunMs:0,cost:n.mana,gain:0})),links:[]},i["engine/catalog.json"]=e,i["review.json"]={...t,assumptions:["Judge geometry is intended only. Supply observed hits and actual collision data.","Flare recipes are 1.2 s styling previews only.","Lab encounters are examples. Combo stun/links and evolution dependencies require authoring."]},i}function Im(e){Ce(e&&typeof e=="object"&&Array.isArray(e.skills),"Provide skills[] with at least id and name"),Ce(Object.keys(e).every(a=>["skills","rotations","version"].includes(a))&&(!Object.hasOwn(e,"version")||e.version===1),"Unexpected brief field or version");let t=[],i={version:1,skills:e.skills.map(a=>{Ce(a&&a.id&&a.name,"id and name required");let n={...{effect:"nova",color:"#70dcff",damage:100,cooldownMs:1500,mana:10,hits:1,intervalMs:100,delayMs:250,radius:60,x:0,y:0,targets:1,critPct:0,critMult:2,growthPct:0,ampPct:0,ampMs:0},...a};return n.endMs=a.endMs===void 0?n.delayMs+(n.hits-1)*n.intervalMs+100:a.endMs,n.lockMs=a.lockMs===void 0?Math.max(50,n.endMs):a.lockMs,t.push({id:a.id,fields:Object.keys(n).filter(l=>!Object.hasOwn(a,l))}),n}),rotations:e.rotations===void 0?[]:e.rotations};return{catalog:i,assumed:t,report:or(i)}}var km={schema:ho,run:or,compile:Bm,revise:Dm,draft:Im};typeof ka<"u"&&(ka.exports=km)});var go=le((rg,Oa)=>{"use strict";function Ye(e,t){if(!e)throw Error(t)}var hr=e=>new Set(e).size===e.length,lr={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Nm={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},cr=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),Pa=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),La=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function Ra(e,t,i="$"){let a=(r,n)=>Ye(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Ra(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Ra(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}function fo(e){Ra(e,po);let t=e.skills||e.nodes||[];return Ye(hr(t.map(i=>i.id)),"Duplicate ID"),Ye(hr(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Pm(e,t){Ye(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),a=fo(i);for(let r of t){Ye(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let n=a.get(r.id);Ye(n&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(n,r.field),"Unknown ID or field"),Ye(JSON.stringify(n[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),n[r.field]=r.after}return Ua(i),i}var ur=cr(0,1e6,"number"),po=Pa({version:{const:1},mana:ur,regenPerSec:ur,starters:La(lr,1),skills:La(Pa({id:lr,name:Nm,cooldownMs:cr(),stunMs:cr(),cost:ur,gain:ur}),1),links:La(Pa({from:lr,to:lr,atMs:cr(1),reset:{type:"boolean"}}),0,4e3)});function Ua(e){let t=fo(e),{skills:i,links:a}=e,r=w=>{let g=Math.round(w*1e3);return Ye(Math.abs(g/1e3-w)<1e-8,"Use at most three decimal places for resources"),g},n=r(e.mana),l=r(e.regenPerSec),o=new Map(i.map((w,g)=>[w.id,g])),u=i.map(()=>[]),s=new Set,c=new Set;Ye(hr(e.starters)&&e.starters.every(w=>t.has(w)),"Invalid starter IDs"),Ye(hr(a.map(w=>[w.from,w.to,w.atMs,w.reset].join())),"Duplicate link");for(let w of i)r(w.cost),r(w.gain);a.forEach((w,g)=>{Ye(t.has(w.from)&&t.has(w.to),"Unknown link #"+g),u[o.get(w.from)].push(g)});let h=new Set,d=new Map,m=[],f=[],p=Math.min(25e3,Math.floor(15e5/i.length)),v=!1,y=null,_=0,C=[];function x(w,g,b,M,A){let S=o.get(w),D=i[S];g=Math.min(n,g-r(D.cost)+r(D.gain)),b[S]=D.cooldownMs;let B=[S,g,...b].join(),F={id:w,ms:M,via:A,mana:g/1e3};if(d.has(B)){let N=d.get(B);y={prefix:m.slice(0,N),cycle:[...m.slice(N),F],periodMs:M-m[N].ms};return}if(!h.has(B)){if(h.size>=p){v=!0;return}h.add(B),d.set(B,m.length),m.push(F),f.push({key:B,i:S,cd:b,mana:g,ms:M,next:0})}}for(let w of e.starters){if(r(t.get(w).cost)>n){s.add("starter "+w+": mana");continue}for(x(w,n,i.map(()=>0),0,null);f.length&&!y&&!v;){let g=f.at(-1);if(g.next===u[g.i].length){C.length||(C=m.slice()),f.pop(),d.delete(g.key),m.pop();continue}if(++_>2e5){v=!0;break}let b=u[g.i][g.next++],M=a[b],A=M.atMs,S=t.get(M.to);if(A>=i[g.i].stunMs){s.add("#"+b+": stun expired");continue}if(!M.reset&&g.cd[o.get(M.to)]>A){s.add("#"+b+": cooldown");continue}let D=Math.min(n,g.mana+Math.floor(A*l/1e3));if(D<r(S.cost)){s.add("#"+b+": mana");continue}c.add(b),x(M.to,D,g.cd.map(B=>Math.max(0,B-A)),g.ms+A,b)}if(y||v)break}return{status:y?"loop":v?"inconclusive":"finite",states:h.size,limit:p,loop:y,sample:y?[]:C,blockedSamples:[...s],traversed:[...c]}}function Lm(e){return{"engine/combo.json":e,"review.json":Ua(e)}}var Rm={schema:po,run:Ua,compile:Lm,revise:Pm};typeof Oa<"u"&&(Oa.exports=Rm)});var _o=le((ag,Va)=>{"use strict";function _e(e,t){if(!e)throw Error(t)}var mr=e=>new Set(e).size===e.length,za={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Om={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},dr=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),vo=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),Fa=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function Ha(e,t,i="$"){let a=(r,n)=>_e(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Ha(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Ha(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}function yo(e){Ha(e,Co);let t=e.skills||e.nodes||[];return _e(mr(t.map(i=>i.id)),"Duplicate ID"),_e(mr(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Um(e,t){_e(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),a=yo(i);for(let r of t){_e(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let n=a.get(r.id);_e(n&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(n,r.field),"Unknown ID or field"),_e(JSON.stringify(n[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),n[r.field]=r.after}return fr(i),i}var Co=vo({version:{const:1},level:dr(1,1e4),budget:dr(0,1e9),owned:Fa(za),nodes:Fa(vo({id:za,name:Om,requires:Fa(za),level:dr(1,1e4),cost:dr(0,1e6)}),1)});function fr(e){let t=yo(e),i=new Set(e.owned),a=new Map,r=[],n=new Set;_e(mr(e.owned)&&e.owned.every(u=>t.has(u)),"Invalid owned IDs");function l(u,s){if(_e(t.has(u),"Unknown requirement "+u),_e(!n.has(u),"Cycle: "+[...s,u].join(" \u2192 ")),a.has(u))return a.get(u);let c=t.get(u),h=new Set;_e(mr(c.requires),u+": duplicate requirement"),n.add(u);let d=0,m=c.level;for(let f of c.requires){let p=l(f,[...s,u]);for(let v of p.deps)h.add(v);h.add(f),d=Math.max(d,p.tier+1),m=Math.max(m,p.level)}return n.delete(u),r.push(u),a.set(u,{tier:d,level:m,deps:h}),a.get(u)}for(let u of e.nodes)l(u.id,[]);for(let u of i)_e([...a.get(u).deps].every(s=>i.has(s)),u+": owned without prerequisites"),_e(a.get(u).level<=e.level,u+": owned above player level");let o=r.map(u=>{let s=a.get(u),c=t.get(u),h=[...s.deps,u].filter(m=>!i.has(m)),d=h.reduce((m,f)=>m+t.get(f).cost,0);return{id:u,name:c.name,tier:s.tier,level:s.level,plan:h,total:d,shortfall:Math.max(0,d-e.budget),fusion:c.requires.length>1,status:i.has(u)?"owned":s.level>e.level?"level":d>e.budget?"budget":h.length===1?"ready":"reachable"}});return{status:"valid",tiers:1+Math.max(...o.map(u=>u.tier)),nodes:o}}function zm(e){_e(Array.isArray(e?.skills)&&e.skills.length,"Expected skills array"),_e(e.fusion===void 0||typeof e.fusion=="boolean","fusion must be boolean");let t=e.width??2;_e(Number.isInteger(t)&&t>=1&&t<=10,"Width 1..10");let i=e.skills.map(({id:n,name:l},o)=>{let u=Math.floor((o-1)/t),s=1,c=o?[e.skills[u].id]:[];return e.fusion===!0&&o===e.skills.length-1&&o>=3&&c.splice(0,1,e.skills[o-2].id,e.skills[o-1].id),{id:n,name:l,level:s,cost:s,requires:c}}),a={version:1,level:1,budget:1,owned:[],nodes:i},r=fr(a);for(let n of r.nodes){let l=i.find(o=>o.id===n.id);l.level=l.cost=n.tier+1}return a}function Fm(e){let t=fr(e);return{"engine/tree.json":e,"review.json":t,"tree.mmd":`flowchart TD
`+e.nodes.map(i=>"  n_"+i.id+'["'+i.name.replace(/[^\p{L}\p{N} _-]/gu," ")+`"]
`+i.requires.map(a=>"  n_"+a+" --> n_"+i.id).join(`
`)).join(`
`)}}var Hm={schema:Co,run:fr,compile:Fm,revise:Um,generate:zm};typeof Va<"u"&&(Va.exports=Hm)});var wo=le((ng,Ga)=>{"use strict";function ze(e,t){if(!e)throw Error(t)}var xo=e=>new Set(e).size===e.length,xi=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),bo=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1});function ja(e,t,i="$"){let a=(r,n)=>ze(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))ja(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>ja(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}function Mo(e){ja(e,So);let t=e.skills||e.nodes||[];return ze(xo(t.map(i=>i.id)),"Duplicate ID"),ze(xo(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Vm(e,t){ze(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),a=Mo(i);for(let r of t){ze(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let n=a.get(r.id);ze(n&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(n,r.field),"Unknown ID or field"),ze(JSON.stringify(n[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),n[r.field]=r.after}return Wa(i),i}var Kt=xi(0,100,"number"),So=bo({version:{const:1},mode:{enum:["overlay","difference"]},columns:xi(1,500),rows:xi(1,500),frames:xi(1,4096),threshold:xi(1,255),screenLimit:Kt,focusLimit:Kt,focus:bo({x:Kt,y:Kt,w:Kt,h:Kt})});function jm(){let i=new Uint8ClampedArray(921600);for(let a=0;a<360;a++)for(let r=0;r<640;r++){let n=Math.hypot(r-355,a-178),l=Math.atan2(a-178,r-355),o=Math.max(0,1-n/190),u=Math.max(0,1-Math.abs(n-100-10*Math.sin(l*7))/22),s=(a*640+r)*4;i.set([255,120+100*u,70+100*u,Math.min(255,255*(o**1.4+u+.5*o*Math.cos(12*l+n*.04)**6))],s)}return{width:640,height:360,data:i}}function Wa(e,t,i){Mo(e);let{focus:a,columns:r,rows:n,frames:l,mode:o}=e;if(ze(a.w>0&&a.h>0&&a.x+a.w<=100&&a.y+a.h<=100,"Invalid focus rectangle"),ze(l<=r*n,"Frames exceed sheet capacity"),!t)return{status:"needs_image"};ze(t.width%r===0&&t.height%n===0,"Sheet does not divide evenly");let u=t.width/r,s=t.height/n,c=o==="difference";c&&ze(i&&t.width===i.width&&t.height===i.height,"Supply a matching clean PNG");let h=Math.floor(u*a.x/100),d=Math.ceil(u*(a.x+a.w)/100),m=Math.floor(s*a.y/100),f=Math.ceil(s*(a.y+a.h)/100),p=[],v=!0,y=0,_=0;for(let w=0;w<l;w++){let g=w%r*u,b=Math.floor(w/r)*s,M=0,A=0,S=0;for(let N=0;N<s;N++)for(let U=0;U<u;U++){let j=((b+N)*t.width+g+U)*4,V=t.data,W=i?.data;if(V[j+3]<255&&(v=!1),c&&(V[j+3]!==255||W[j+3]!==255))throw Error("Difference mode requires opaque screenshot pairs");let z=c?Math.max(Math.abs(V[j]-W[j]),Math.abs(V[j+1]-W[j+1]),Math.abs(V[j+2]-W[j+2])):V[j+3];S+=z,z>=e.threshold&&(M++,U>=h&&U<d&&N>=m&&N<f&&A++)}let D=100*M/(u*s),B=100*A/((d-h)*(f-m)),F=D>e.screenLimit||B>e.focusLimit;y=F?y+1:0,_=Math.max(_,y),p.push({frame:w+1,screenPct:D,focusPct:B,meanSignal:S/(u*s),over:F})}let C=w=>p.reduce((g,b)=>g[w]>=b[w]?g:b),x=v&&!c?["Fully opaque input. Use difference mode for screenshots."]:[];return{status:_||x.length?"review":"within_limits",mode:o,width:u,height:s,warnings:x,peakScreen:C("screenPct"),peakFocus:C("focusPct"),longestRun:_,frames:p}}function Gm(e,t,i){let a=Wa(e,t,i);return ze(a.frames,"PNG required"),{"engine/visibility.json":e,"review.json":a,"frames.csv":`frame,screenPct,focusPct,meanSignal,over
`+a.frames.map(r=>Object.values(r).join(",")).join(`
`)}}var Wm={schema:So,run:Wa,compile:Gm,revise:Vm,synthetic:jm};typeof Ga<"u"&&(Ga.exports=Wm)});var Eo=le((sg,Xa)=>{"use strict";function yt(e,t){if(!e)throw Error(t)}var qm=e=>new Set(e).size===e.length;function qa(e,t,i="$"){let a=(r,n)=>yt(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))qa(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>qa(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var Xm=e=>Math.round(e*1e6)/1e6,Ym=(e,t)=>yt(qm(e.map(i=>i[t])),"Duplicate "+t),Zm=e=>(Ym(e,"id"),new Map(e.map(t=>[t.id,t])));function pr(e){qa(e,Ao);let t=[],i=[],a={},o=Km(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:Xm(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Jm(e){let{artifacts:t,...i}=pr(e);return{"engine/input.json":e,"review.json":i,...t}}function $m(e,t){yt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;yt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];yt(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(yt(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return pr(i),i}var Ao={type:"object",properties:{version:{const:1},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},kind:{enum:["cast","spend","hit","cancel","end"]},cast:{type:"string",maxLength:500,pattern:"\\S"},skill:{type:"string",maxLength:500,pattern:"\\S"},actor:{type:"string",maxLength:500,pattern:"\\S"},target:{type:"string",maxLength:500,pattern:"\\S"},token:{type:"string",maxLength:500,pattern:"\\S"},value:{type:"number",minimum:0,maximum:1e9}},required:["ms","kind","cast","skill","actor","target","token","value"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","skills","events"],additionalProperties:!1};function Km(e,{flag:t,point:i,file:a}){let r=Zm(e.skills),n=new Map,l=new Map,o=[];e.events.length||t("NO_EVENTS","input","Provide recorded casts");let u=-1,s=0;for(let[h,d]of e.events.entries()){let m=JSON.stringify([d.actor,d.cast]),f=JSON.stringify([d.actor,d.skill]),p=r.get(d.skill);yt(p,"Unknown skill "+d.skill),d.ms<u&&t("UNSORTED",h,d.ms),u=d.ms;let v=n.get(m);if(d.kind==="cast"){if(v){t("DUPLICATE_CAST",h,d.cast);continue}d.ms<(l.get(f)||0)&&t("COOLDOWN",h,l.get(f)-d.ms),l.set(f,d.ms+p.cooldownMs),v={cast:d.cast,actor:d.actor,skill:d.skill,start:d.ms,spent:0,seen:new Set,counts:new Map,damage:0,closed:!1},n.set(m,v)}else if(v)if(d.skill!==v.skill){t("SKILL_CHANGED",h,d.cast);continue}else if(v.closed){t("AFTER_CLOSE",h,d.kind);continue}else if(d.kind==="spend")v.spent+=d.value,v.spent>p.mana+1e-6&&t("OVERSPEND",h,v.spent);else if(d.kind==="hit"){let y=JSON.stringify([d.target,d.token]);v.seen.has(y)&&t("DUPLICATE_HIT",h,d.target+" / "+d.token),v.seen.add(y);let _=1+(v.counts.get(d.target)||0);v.counts.set(d.target,_),_>p.hits&&t("HIT_LIMIT",h,_),v.damage+=d.value,s+=d.value}else v.closed=d.kind;else{t("ORPHAN",h,d.cast);continue}o.push({index:h,ms:d.ms,kind:d.kind,cast:d.cast,elapsed:d.ms-v.start}),i(d.ms+" ms \xB7 "+d.kind,d.ms,d.skill+" / "+d.cast)}let c=[];for(let h of n.values())h.closed||t("UNCLOSED",h.cast,h.skill),h.closed!=="cancel"&&Math.abs(h.spent-r.get(h.skill).mana)>1e-6&&t("COST",h.cast,h.spent),c.push({actor:h.actor,cast:h.cast,skill:h.skill,spent:h.spent,damage:h.damage,closed:h.closed});return a("casts.json",c),{metrics:{casts:n.size,damage:s,events:e.events.length},rows:o}}function Qm(e,t){function i(n){return yt(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let r={version:1,skills:i(e),events:[]};return pr(r),r}var ef={schema:Ao,run:pr,compile:Jm,revise:$m,fromForge:Qm};typeof Xa<"u"&&(Xa.exports=ef)});var To=le((og,Za)=>{"use strict";function Fe(e,t){if(!e)throw Error(t)}var tf=e=>new Set(e).size===e.length;function Ya(e,t,i="$"){let a=(r,n)=>Fe(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Ya(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Ya(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var gr=e=>Math.round(e*1e6)/1e6,rf=(e,t)=>Fe(tf(e.map(i=>i[t])),"Duplicate "+t),af=e=>(rf(e,"id"),new Map(e.map(t=>[t.id,t])));function Ja(e){Ya(e,Do);let t=[],i=[],a={},o=of(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:gr(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function nf(e){let{artifacts:t,...i}=Ja(e);return{"engine/input.json":e,"review.json":i,...t}}function sf(e,t){Fe(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;Fe(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];Fe(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(Fe(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return Ja(i),i}var Do={type:"object",properties:{version:{const:1},durationMs:{type:"integer",minimum:1,maximum:6e5},hp:{type:"number",minimum:1,maximum:1e9},enemyHp:{type:"number",minimum:1,maximum:1e9},definitions:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},kind:{enum:["dot","boost","resist","reflect","immune","stun","silence"]},power:{type:"number",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},tickMs:{type:"integer",minimum:0,maximum:1e9},cap:{type:"integer",minimum:1,maximum:1e4},policy:{enum:["ignore","stack","refresh"]}},required:["id","kind","power","durationMs","tickMs","cap","policy"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},action:{enum:["apply","cleanse","attack","heal"]},status:{type:"string",maxLength:500},target:{enum:["A","B"]},amount:{type:"number",minimum:0,maximum:1e9}},required:["ms","action","status","target","amount"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","durationMs","hp","enemyHp","definitions","events"],additionalProperties:!1};function of(e,{flag:t,point:i,file:a}){let r=af(e.definitions),n={A:e.hp,B:e.enemyHp},l={A:new Map,B:new Map},o=[...e.events].sort((_,C)=>_.ms-C.ms);for(let _ of o)Fe(_.ms<e.durationMs,"Event outside duration"),["attack","heal"].includes(_.action)||Fe(r.has(_.status),"Unknown status "+_.status);for(let _ of r.values())_.kind==="dot"&&Fe(_.tickMs>=1,"DOT interval required");let u=(_,C)=>[...l[_].values()].filter(x=>x.kind===C),s=(_,C)=>u(_,C).reduce((x,w)=>x+w.power*w.stacks,0),c=_=>_==="A"?"B":"A",h=0,d=0,m=0,f=0,p=[],v=0;function y(_,C,x,w=!1){if(n[_]<=0)return;u(_,"immune").length&&(C=0),C=Math.max(0,gr(C*(1-Math.min(100,s(_,"resist"))/100))),f+=Math.min(n[_],C),n[_]=gr(Math.max(0,n[_]-C)),p.push({ms:h,target:_,kind:x,amount:C,hp:n[_]}),i(h+" ms \xB7 "+_,C,x+" / HP "+n[_]);let g=s(_,"reflect");if(C>0&&g>0){if(w){t("REFLECT_GUARD",h,"Reciprocal reflection suppressed");return}y(c(_),C*g/100,"reflection",!0)}}for(;h<e.durationMs;){Fe(++m<=3e4,"Simulation step limit");for(let C of Object.values(l))for(let[x,w]of C)h>=w.end&&C.delete(x);for(;d<o.length&&o[d].ms===h;){let C=o[d++],x=l[C.target],w=r.get(C.status),g=x.get(C.status);if(C.action==="heal")n[C.target]>0&&(n[C.target]=Math.min(C.target==="A"?e.hp:e.enemyHp,n[C.target]+C.amount));else if(C.action==="attack"){let b=c(C.target);n[b]<=0||u(b,"stun").length||u(b,"silence").length?t("BLOCKED_ATTACK",h,b):y(C.target,C.amount*(1+s(b,"boost")/100),"attack")}else if(C.action==="cleanse")x.delete(C.status);else if(["stun","silence","dot"].includes(w.kind)&&u(C.target,"immune").length)t("STATUS_BLOCKED",h,w.id);else if(!(g&&w.policy==="ignore")){let b=g&&w.policy==="stack"?Math.min(w.cap,g.stacks+1):1;x.set(w.id,{...w,stacks:b,end:h+w.durationMs,next:g?.next??(w.kind==="dot"?h+w.tickMs:1/0)})}}let _=o[d]?.ms??e.durationMs;for(let C of["A","B"])for(let x of l[C].values())Fe(++v<=2e6,"Reduce status workload"),x.next===h&&(y(C,x.power*x.stacks,x.id),x.next+=x.tickMs),_=Math.min(_,x.next,x.end);Fe(_>h,"Invalid event interval"),h=_}return a("damage-log.json",p),{metrics:{hpA:n.A,hpB:n.B,damage:gr(f)},hp:n}}var lf={schema:Do,run:Ja,compile:nf,revise:sf};typeof Za<"u"&&(Za.exports=lf)});var ko=le((lg,Ka)=>{"use strict";function Tt(e,t){if(!e)throw Error(t)}var uf=e=>new Set(e).size===e.length;function $a(e,t,i="$"){let a=(r,n)=>Tt(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))$a(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>$a(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var cf=e=>Math.round(e*1e6)/1e6,Bo=(e,t)=>Tt(uf(e.map(i=>i[t])),"Duplicate "+t),hf=e=>(Bo(e,"id"),new Map(e.map(t=>[t.id,t])));function vr(e){$a(e,Io);let t=[],i=[],a={},o=ff(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:cf(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function df(e){let{artifacts:t,...i}=vr(e);return{"engine/input.json":e,"review.json":i,...t}}function mf(e,t){Tt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;Tt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];Tt(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(Tt(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return vr(i),i}var Io={type:"object",properties:{version:{const:1},range:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},observed:{type:"array",items:{type:"object",properties:{caseId:{type:"string",maxLength:500,pattern:"\\S"},actual:{type:"boolean"}},required:["caseId","actual"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","range","skills","observed"],additionalProperties:!1};function ff(e,{flag:t,point:i,file:a}){hf(e.skills),Bo(e.observed,"caseId");let r=new Map(e.observed.map(u=>[u.caseId,u.actual])),n=[],l=0,o=0;for(let u of e.skills){let s={skill:u.id,mana:u.mana,alive:!0,silenced:!1,elapsedMs:u.cooldownMs,distance:e.range},c=(h,d,m)=>{let f=u.id+"."+h,p=r.get(f);r.delete(f),p===void 0?o++:p!==m?t("FAILED",f,{expected:m,actual:p}):l++,n.push({caseId:f,input:{...s,...d},expected:m,actual:p??null}),i(f,p===void 0?0:p===m?1:-1,p===void 0?"PENDING":p===m?"PASS":"FAIL")};c("ready",{},!0),c("dead",{alive:!1},!1),c("silenced",{silenced:!0},!1),u.mana>0&&c("mana_low",{mana:Math.max(0,u.mana-1)},!1),u.cooldownMs>0&&c("cooldown",{elapsedMs:u.cooldownMs-1},!1),c("out_of_range",{distance:e.range+1},!1)}for(let u of r.keys())t("UNKNOWN_CASE",u,"Unused observation");return o&&t("PENDING","observed",o),a("cases.json",n),a("runner.cjs",`// node runner.cjs ./adapter.cjs > observations.json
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
})().catch(e=>{console.error(e);process.exitCode=2})`),{metrics:{cases:n.length,passed:l,pending:o}}}function pf(e,t){function i(n){return Tt(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let r={version:1,range:400,skills:i(e),observed:[]};return vr(r),r}var gf={schema:Io,run:vr,compile:df,revise:mf,fromForge:pf};typeof Ka<"u"&&(Ka.exports=gf)});var Po=le((ug,en)=>{"use strict";function ct(e,t){if(!e)throw Error(t)}var vf=e=>new Set(e).size===e.length;function Qa(e,t,i="$"){let a=(r,n)=>ct(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Qa(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Qa(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var yf=e=>Math.round(e*1e6)/1e6,Cf=(e,t)=>ct(vf(e.map(i=>i[t])),"Duplicate "+t),_f=e=>(Cf(e,"id"),new Map(e.map(t=>[t.id,t])));function yr(e){Qa(e,No);let t=[],i=[],a={},o=Mf(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:yf(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function xf(e){let{artifacts:t,...i}=yr(e);return{"engine/input.json":e,"review.json":i,...t}}function bf(e,t){ct(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;ct(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];ct(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(ct(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return yr(i),i}var No={type:"object",properties:{version:{const:1},maxWidth:{type:"integer",minimum:1,maximum:5e3},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},translations:{type:"array",items:{type:"object",properties:{skill:{type:"string",maxLength:500,pattern:"\\S"},locale:{enum:["ko","en","ja","zh"]},label:{type:"string",maxLength:500,pattern:"\\S"},template:{type:"string",maxLength:500,pattern:"\\S"},displayed:{type:"string",maxLength:500}},required:["skill","locale","label","template","displayed"],additionalProperties:!1},minItems:0,maxItems:3e3}},required:["version","maxWidth","skills","translations"],additionalProperties:!1};function Mf(e,{flag:t,point:i,file:a}){let r=_f(e.skills),n=[],l=new Set;for(let s of e.translations){let c=r.get(s.skill),h=s.skill+"."+s.locale;ct(c,"Unknown skill "+s.skill),ct(!l.has(h),"Duplicate translation "+h),l.add(h);let d={name:s.label,damage:c.damage,mana:c.mana,hits:c.hits,seconds:c.cooldownMs/1e3},m=s.template.replace(/\{([^{}]*)\}/g,(p,v)=>Object.hasOwn(d,v)?d[v]:p);/[{}]/.test(m)&&t("TOKEN",h,m);for(let p of Object.keys(d))s.template.includes("{"+p+"}")||t("OMITTED",h,p);let f=[...m].reduce((p,v)=>p+(/\p{Mark}/u.test(v)?0:v.codePointAt(0)>255?2:1),0);f>e.maxWidth&&t("WIDTH",h,f),s.displayed&&m!==s.displayed&&t("MISMATCH",h,{expected:m,actual:s.displayed}),n.push({skill:c.id,locale:s.locale,text:m,width:f}),i(h,f,m)}for(let s of r.keys())for(let c of["ko","en","ja","zh"])l.has(s+"."+c)||t("MISSING",s,c);let o={ko:"{name} \uD53C\uD574 {damage} \xD7 {hits}\uD68C \xB7 \uB9C8\uB098 {mana} \xB7 {seconds}\uCD08",en:"{name} {damage} \xD7 {hits} hits \xB7 {mana} MP \xB7 {seconds}s",ja:"{name} {damage} \xD7 {hits}\u56DE \xB7 MP {mana} \xB7 {seconds}\u79D2",zh:"{name} \u4F24\u5BB3 {damage} \xD7 {hits}\u6B21 \xB7 \u6CD5\u529B {mana} \xB7 {seconds}\u79D2"},u=[];for(let s of e.skills)for(let c of Object.keys(o))l.has(s.id+"."+c)||u.push({skill:s.id,locale:c,label:s.name,template:o[c],displayed:""});return a("strings.json",n),a("all-locales.json",{...e,translations:[...e.translations,...u]}),{metrics:{skills:r.size,strings:n.length,longest:Math.max(...n.map(s=>s.width))}}}function Sf(e,t){function i(n){return ct(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let r={version:1,maxWidth:65,skills:i(e),translations:[]};return yr(r),r}var wf={schema:No,run:yr,compile:xf,revise:bf,fromForge:Sf};typeof en<"u"&&(en.exports=wf)});var Ro=le((cg,rn)=>{"use strict";function Qt(e,t){if(!e)throw Error(t)}function tn(e,t,i="$"){let a=(r,n)=>Qt(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))tn(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>tn(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var Af=e=>Math.round(e*1e6)/1e6;function Cr(e){tn(e,Lo);let t=[],i=[],a={},o=Tf(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:Af(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Ef(e){let{artifacts:t,...i}=Cr(e);return{"engine/input.json":e,"review.json":i,...t}}function Df(e,t){Qt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;Qt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];Qt(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(Qt(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return Cr(i),i}var Lo={type:"object",properties:{version:{const:1},fps:{type:"number",minimum:1,maximum:1e3},durationMs:{type:"integer",minimum:1,maximum:6e5},toleranceMs:{type:"number",minimum:0,maximum:1e9},cues:{type:"array",items:{type:"object",properties:{group:{type:"string",maxLength:500,pattern:"\\S"},track:{enum:["animation","hit","audio","vfx"]},ms:{type:"integer",minimum:0,maximum:1e9},offsetMs:{type:"integer",minimum:-6e5,maximum:6e5}},required:["group","track","ms","offsetMs"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","fps","durationMs","toleranceMs","cues"],additionalProperties:!1};function Tf(e,{flag:t,point:i,file:a}){let r=new Map,n=[];for(let l of e.cues)r.has(l.group)||r.set(l.group,[]),r.get(l.group).push(l);for(let[l,o]of r){let u=o.filter(s=>s.track==="hit");u.length!==1&&t("HIT_COUNT",l,u.length);for(let s of["animation","vfx","audio"])o.some(c=>c.track===s)||t("MISSING",l,s);for(let s of o){let c=Math.round(s.ms*e.fps/1e3),h=u.length===1?u[0].ms+s.offsetMs:null,d=h===null?null:s.ms-h;(s.ms>=e.durationMs||h!==null&&(h<0||h>=e.durationMs))&&t("OUTSIDE",l,s.track),s.track==="hit"&&s.offsetMs!==0&&t("HIT_OFFSET",l,s.offsetMs),d!==null&&Math.abs(d)>e.toleranceMs&&t("DRIFT",l+"."+s.track,d),n.push({...s,frame:c,driftMs:d,suggestedMs:h})}}n.sort((l,o)=>l.ms-o.ms);for(let l of n)i(l.group+" \xB7 "+l.track,l.ms,"F"+l.frame+" / \u0394 "+(l.driftMs??"?")+" ms");return a("timeline.json",n),a("aligned.json",{...e,cues:n.map(({suggestedMs:l,driftMs:o,frame:u,...s})=>({...s,ms:s.track==="hit"||l===null||l<0||l>=e.durationMs?s.ms:l}))}),{metrics:{groups:r.size,cues:n.length,maxDrift:Math.max(...n.map(l=>Math.abs(l.driftMs??0)))}}}function Bf(e,t){function i(n){return Qt(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let a=i(e),r={version:1,fps:60,durationMs:Math.max(...e.skills.map(n=>n.endMs)),toleranceMs:35,cues:e.skills.flatMap(n=>Array.from({length:n.hits},(l,o)=>({group:n.id+"_"+o,track:"hit",ms:n.delayMs+o*n.intervalMs,offsetMs:0})))};return Cr(r),r}var If={schema:Lo,run:Cr,compile:Ef,revise:Df,fromForge:Bf};typeof rn<"u"&&(rn.exports=If)});var Uo=le((hg,nn)=>{"use strict";function He(e,t){if(!e)throw Error(t)}var kf=e=>new Set(e).size===e.length;function an(e,t,i="$"){let a=(r,n)=>He(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))an(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>an(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var ei=e=>Math.round(e*1e6)/1e6,Nf=(e,t)=>He(kf(e.map(i=>i[t])),"Duplicate "+t),Pf=e=>(Nf(e,"id"),new Map(e.map(t=>[t.id,t])));function _r(e){an(e,Oo);let t=[],i=[],a={},o=Of(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:ei(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Lf(e){let{artifacts:t,...i}=_r(e);return{"engine/input.json":e,"review.json":i,...t}}function Rf(e,t){He(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;He(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];He(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(He(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return _r(i),i}var Oo={type:"object",properties:{version:{const:1},manaPerSec:{type:"number",minimum:0,maximum:1e9},maxSize:{type:"integer",minimum:2,maximum:3},limit:{type:"integer",minimum:1,maximum:500},warningPct:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4},uptimePct:{type:"number",minimum:0,maximum:100}},required:["id","name","damage","mana","cooldownMs","hits","uptimePct"],additionalProperties:!1},minItems:1,maxItems:500},effects:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:500,pattern:"\\S"},to:{type:"string",maxLength:500,pattern:"\\S"},bonusPct:{type:"number",minimum:-100,maximum:1e3}},required:["from","to","bonusPct"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","manaPerSec","maxSize","limit","warningPct","skills","effects"],additionalProperties:!1};function Of(e,{flag:t,point:i,file:a}){let r=Pf(e.skills),n=new Map;for(let m of e.effects){He(r.has(m.from)&&r.has(m.to)&&m.from!==m.to,"Unknown or self effect");let f=JSON.stringify([m.from,m.to]);He(!n.has(f),"Duplicate edge"),n.set(f,m.bonusPct)}let l=e.skills.length;He(e.maxSize===2||l<=120,"Triples support at most 120 skills. Use pairs for up to 500."),He(l>=2,"Two skills required");let o=e.skills.map(m=>{He(m.cooldownMs>0,"Positive cooldown required");let f=m.uptimePct*10/m.cooldownMs;return{...m,base:f*m.damage*m.hits,cost:f*m.mana}}),u=0,s=0,c=[],h=[];function d(m){u++;let f=m.reduce((C,x)=>C+x.cost,0),p=f?Math.min(1,e.manaPerSec/f):1,v=0,y=0;for(let C of m){let x=0;for(let w of m)w!==C&&(x+=(n.get(JSON.stringify([w.id,C.id]))||0)*w.uptimePct/100);v+=C.base*p,y+=C.base*p*Math.max(0,1+x/100)}let _=v?(y/v-1)*100:0;_>e.warningPct+1e-8&&s++,_>0&&(h.length<e.limit||_>h.at(-1).gainPct)&&(h.push({members:m.map(C=>C.id),gainPct:ei(_),dps:ei(y)}),h.sort((C,x)=>x.gainPct-C.gainPct),h.length>e.limit&&h.pop()),(c.length<e.limit||y>c.at(-1).dps)&&(c.push({members:m.map(C=>C.id),dps:y,base:v,gainPct:ei(_),manaScale:ei(p)}),c.sort((C,x)=>x.dps-C.dps),c.length>e.limit&&c.pop())}for(let m=0;m<l;m++)for(let f=m+1;f<l;f++)if(d([o[m],o[f]]),e.maxSize===3)for(let p=f+1;p<l;p++)d([o[m],o[f],o[p]]);for(let m of c)i(m.members.join(" + "),m.dps,m.gainPct+"% \xB7 MP \xD7"+m.manaScale);return s&&t("AMPLIFIED","all",s),a("ranking.json",c),a("amplifiers.json",h),{metrics:{tested:u,alerts:s,bestDps:ei(c[0].dps)},top:c}}function Uf(e,t){function i(n){return He(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let a=i(e),r={version:1,manaPerSec:20,maxSize:a.length<=120?3:2,limit:12,warningPct:30,skills:a.map(n=>({...n,uptimePct:100})),effects:[]};return _r(r),r}var zf={schema:Oo,run:_r,compile:Lf,revise:Rf,fromForge:Uf};typeof nn<"u"&&(nn.exports=zf)});var Fo=le((dg,ln)=>{"use strict";function Ke(e,t){if(!e)throw Error(t)}function sn(e,t,i="$"){let a=(r,n)=>Ke(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))sn(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>sn(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var on=e=>Math.round(e*1e6)/1e6;function un(e){sn(e,zo);let t=[],i=[],a={},o=Vf(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:on(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Ff(e){let{artifacts:t,...i}=un(e);return{"engine/input.json":e,"review.json":i,...t}}function Hf(e,t){Ke(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;Ke(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];Ke(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(Ke(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return un(i),i}var zo={type:"object",properties:{version:{const:1},width:{type:"integer",minimum:1,maximum:80},height:{type:"integer",minimum:1,maximum:80},startX:{type:"integer",minimum:0,maximum:1e9},startY:{type:"integer",minimum:0,maximum:1e9},stepMs:{type:"integer",minimum:1,maximum:1e4},speed:{type:"number",minimum:0,maximum:1e4},steps:{type:"integer",minimum:1,maximum:300},radius:{type:"number",minimum:0,maximum:1e9},hazards:{type:"array",items:{type:"object",properties:{shape:{enum:["circle","cone","beam","projectile","homing"]},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},size:{type:"number",minimum:0,maximum:1e9},angle:{type:"number",minimum:-360,maximum:360},spread:{type:"number",minimum:0,maximum:360},warningMs:{type:"integer",minimum:0,maximum:1e9},startMs:{type:"integer",minimum:0,maximum:1e9},endMs:{type:"integer",minimum:0,maximum:1e9}},required:["shape","x","y","size","angle","spread","warningMs","startMs","endMs"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","width","height","startX","startY","stepMs","speed","steps","radius","hazards"],additionalProperties:!1};function Vf(e,{flag:t,point:i,file:a}){let{width:r,height:n,startX:l,startY:o,stepMs:u,speed:s,radius:c}=e;Ke(l<r&&o<n,"Start outside arena"),Ke(e.steps*r*n*e.hazards.length<=6e6,"Reduce grid, attacks or steps");for(let x of e.hazards)Ke(x.warningMs<=x.startMs&&x.startMs<x.endMs,"Invalid warning or attack time"),(x.startMs%u||x.endMs%u)&&t("SUBSTEP",x.shape,"Align activity to grid or lower stepMs"),x.endMs>e.steps*u+u&&t("TRUNCATED",x.shape,x.endMs);function h(x,w,g){return e.hazards.some(b=>{if(b.shape==="homing"||g<b.startMs||g>=b.endMs)return!1;let M=b.angle*Math.PI/180,A=x-b.x,S=w-b.y,D=A*Math.cos(M)+S*Math.sin(M),B=Math.abs(S*Math.cos(M)-A*Math.sin(M));if(b.shape==="circle")return Math.hypot(A,S)<=b.size+c;if(b.shape==="beam")return D>=-c&&D<=b.size+c&&B<=b.spread/2+c;if(b.shape==="cone"){let F=Math.atan2(B,D),N=Math.hypot(A,S);return N<=b.size+c&&(N<=c||F<=b.spread*Math.PI/360+Math.asin(c/N))}return Math.hypot(x-(b.x+Math.cos(M)*b.spread*(g-b.startMs)/1e3),w-(b.y+Math.sin(M)*b.spread*(g-b.startMs)/1e3))<=b.size+c})}let d=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],m=e.hazards.filter(x=>x.shape==="homing");Ke(m.length<=4,"At most four homing orbs");let f=0;Math.abs(s*u-1e3)>1e-6&&t("GRID_SPEED","cells/step",s*u/1e3);let p=new Map([[o*r+l,null]]),v=[],y=0,_=null;for(let x=0;x<=e.steps;x++){let w=new Map,g=x*u,b=[];for(let A=0;A<r*n;A++)h(A%r,Math.floor(A/r),g)&&b.push(A);let M=new Set(b);for(let[A,S]of p)for(let[D,B]of x&&Math.floor(x*s*u/1e3)>Math.floor((x-1)*s*u/1e3)?d:[[0,0]]){let F=S?S.y*r+S.x:A;Ke(++f<=1e6,"Homing search limit: reduce horizon or grid");let N=F%r+D,U=Math.floor(F/r)+B,j=U*r+N;if(N<0||N>=r||U<0||U>=n||M.has(j))continue;let V=m.map((z,L)=>{if(g<z.startMs||g>=z.endMs)return null;let k=S?.orbs[L]||{x:z.x,y:z.y},P=Math.hypot(N-k.x,U-k.y),O=P?Math.min(1,z.spread*Math.min(u,g-z.startMs)/1e3/P):0;return{x:on(k.x+O*(N-k.x)),y:on(k.y+O*(U-k.y))}});if(V.some((z,L)=>z&&Math.hypot(z.x-N,z.y-U)<=m[L].size+c))continue;let W=m.length?j+":"+JSON.stringify(V):j;w.has(W)||w.set(W,{x:N,y:U,ms:g,parent:S,orbs:V})}!w.size&&_===null&&(_=g,t("NO_ROUTE",g,"No reachable safe cell")),y=Math.max(y,M.size),v.push({ms:g,danger:b,reachable:new Set([...w.values()].map(A=>A.y*r+A.x)).size}),i(g+" ms",w.size,M.size+" danger"),p=w}let C=[];for(let x=p.values().next().value;x;x=x.parent)C.unshift({x:x.x,y:x.y,ms:x.ms,orbs:x.orbs});return a("route.json",C),{metrics:{route:C.length,blockedMs:_??"\u2014",peakCells:y},route:C,frames:v}}var jf={schema:zo,run:un,compile:Ff,revise:Hf};typeof ln<"u"&&(ln.exports=jf)});var Vo=le((mg,hn)=>{"use strict";function ti(e,t){if(!e)throw Error(t)}function cn(e,t,i="$"){let a=(r,n)=>ti(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))cn(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>cn(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var xr=e=>Math.round(e*1e6)/1e6;function dn(e){cn(e,Ho);let t=[],i=[],a={},o=qf(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:xr(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Gf(e){let{artifacts:t,...i}=dn(e);return{"engine/input.json":e,"review.json":i,...t}}function Wf(e,t){ti(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;ti(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];ti(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(ti(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return dn(i),i}var Ho={type:"object",properties:{version:{const:1},targetFps:{type:"number",minimum:1,maximum:1e3},particleLimit:{type:"number",minimum:0,maximum:1e9},drawLimit:{type:"number",minimum:0,maximum:1e9},frames:{type:"array",items:{type:"object",properties:{frame:{type:"integer",minimum:0,maximum:1e9},ms:{type:"number",minimum:1e-5,maximum:1e9},cpuMs:{type:"number",minimum:0,maximum:1e9},gpuMs:{type:"number",minimum:0,maximum:1e9},particles:{type:"integer",minimum:0,maximum:1e9},draws:{type:"integer",minimum:0,maximum:1e9},active:{type:"string",maxLength:500}},required:["frame","ms","cpuMs","gpuMs","particles","draws","active"],additionalProperties:!1},minItems:1,maxItems:1e5}},required:["version","targetFps","particleLimit","drawLimit","frames"],additionalProperties:!1};function qf(e,{flag:t,point:i,file:a}){let r=1e3/e.targetFps,n=e.frames.map(p=>p.ms).sort((p,v)=>p-v),l=p=>n[Math.ceil(p*n.length)-1],o=0,u=0,s=0,c=0,h=-1,d=new Map,m=[];for(let p of e.frames){ti(p.frame>h,"Frame indices must strictly increase"),p.frame!==h+1&&(u=0),h=p.frame,c+=p.ms;let v=p.ms>r;v&&o++,u=v?u+1:0,s=Math.max(u,s);let y=[];v&&y.push("FRAME"),p.draws>e.drawLimit&&y.push("DRAWS"),p.particles>e.particleLimit&&y.push("PARTICLES"),y.length&&m.push({frame:p.frame,reasons:y,ms:p.ms,cpuMs:p.cpuMs,gpuMs:p.gpuMs});for(let _ of new Set(p.active.split(",").map(C=>C.trim()).filter(Boolean))){let C=d.get(_)||{id:_,frames:0,slow:0,total:0};C.frames++,C.total+=p.ms,v&&C.slow++,d.set(_,C)}i("#"+p.frame,p.ms,p.active+" \xB7 "+(y.join(" / ")||"OK"))}m.length&&t("OVER_BUDGET","frames",m.length);let f=[...d.values()].map(p=>({id:p.id,frames:p.frames,meanMs:xr(p.total/p.frames),slowPct:xr(p.slow*100/p.frames)}));return a("overruns.json",m),a("by-effect.json",f),{metrics:{avgFPS:xr(1e3*n.length/c),p95ms:l(.95),slow:o},p99ms:l(.99),budgetMs:r,longest:s,summary:f}}var Xf={schema:Ho,run:dn,compile:Gf,revise:Wf};typeof hn<"u"&&(hn.exports=Xf)});var Go=le((fg,pn)=>{"use strict";function xe(e,t){if(!e)throw Error(t)}var Yf=e=>new Set(e).size===e.length;function mn(e,t,i="$"){let a=(r,n)=>xe(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))mn(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>mn(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var fn=e=>Math.round(e*1e6)/1e6,Zf=(e,t)=>xe(Yf(e.map(i=>i[t])),"Duplicate "+t);function gn(e){mn(e,jo);let t=[],i=[],a={},o=Qf(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:fn(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Jf(e){let{artifacts:t,...i}=gn(e);return{"engine/input.json":e,"review.json":i,...t}}function $f(e,t){xe(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;xe(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];xe(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(xe(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return gn(i),i}var jo={type:"object",properties:{version:{const:1},expression:{type:"string",maxLength:500,pattern:"\\S"},axis:{type:"string",maxLength:500,pattern:"\\S"},start:{type:"number",minimum:-1e9,maximum:1e9},end:{type:"number",minimum:-1e9,maximum:1e9},step:{type:"number",minimum:1e-7,maximum:1e9},expected:{enum:["increasing","decreasing","any"]},maxJump:{type:"number",minimum:0,maximum:1e9},variables:{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},value:{type:"number",minimum:-1e9,maximum:1e9}},required:["name","value"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","expression","axis","start","end","step","expected","maxJump","variables"],additionalProperties:!1};function Kf(e){let t=e.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z_]\w*|\S/g)||[];xe(t.length&&t.length<=200,"Use 1..200 tokens");let i=0,a={"+":[1,(s,c)=>s+c],"-":[1,(s,c)=>s-c],"*":[2,(s,c)=>s*c],"/":[2,(s,c)=>s/c],"%":[2,(s,c)=>s%c],"^":[4,(s,c)=>s**c]},r={min:[2,Math.min],max:[2,Math.max],abs:[1,Math.abs],floor:[1,Math.floor],ceil:[1,Math.ceil],sqrt:[1,Math.sqrt],round:[1,Math.round],clamp:[3,(s,c,h)=>Math.min(h,Math.max(c,s))]},n=s=>(xe(Number.isFinite(s),"Non-finite result"),s);function l(s){xe(t[i++]===s,"Expected "+s+" at token "+i)}function o(s=0){let c=t[i++],h;if(c==="(")h=o(),l(")");else if(c==="-"||c==="+"){let d=o(3);h=m=>c==="-"?-d(m):d(m)}else if(Number.isFinite(Number(c)))h=()=>Number(c);else if(c&&/^[A-Za-z_]\w*$/.test(c))if(t[i]==="("){xe(Object.hasOwn(r,c),"Unknown function "+c),i++;let[d,m]=r[c],f=[o()];for(;t[i]===",";)i++,f.push(o());l(")"),xe(f.length===d,"Arity of "+c),h=p=>n(m(...f.map(v=>v(p))))}else h=d=>n(d.get(c));else throw Error("Unexpected token "+String(c));for(;Object.hasOwn(a,t[i])&&a[t[i]][0]>=s;){let d=t[i++],[m,f]=a[d],p=h,v=o(m+(d==="^"?0:1));h=y=>n(f(p(y),v(y)))}return h}let u=o();return xe(i===t.length,"Unexpected trailing token"),u}function Qf(e,{flag:t,point:i,file:a}){Zf(e.variables,"name");let r=new Map(e.variables.map(d=>[d.name,d.value]));xe(r.has(e.axis)&&e.start<=e.end,"Invalid sweep axis or bounds"),xe(e.variables.every(d=>/^[A-Za-z_]\w*$/.test(d.name)),"Invalid variable name");let n=Kf(e.expression),l=Math.floor((e.end-e.start)/e.step+1e-10)+1;xe(l<=10001,"Max 10001 samples");let o=null,u=null,s=null,c=null;try{c=n(r)}catch{t("INVALID_BASE",e.axis,r.get(e.axis))}let h=[];for(let d=0;d<l;d++){let m=e.start+d*e.step;r.set(e.axis,m);let f;try{f=n(r),xe(Math.abs(f)<=1e15,"Magnitude exceeds 1e15")}catch(v){t("DOMAIN",m,v.message),h.push({x:m,y:null}),o=null;continue}f<0&&t("NEGATIVE",m,f);let p=o===null?0:f-o;(e.expected==="increasing"&&p<0||e.expected==="decreasing"&&p>0)&&t("REVERSAL",m,p),Math.abs(p)>e.maxJump&&t("JUMP",m,p),u=u===null?f:Math.min(u,f),s=s===null?f:Math.max(s,f),h.push({x:m,y:f,delta:p}),i(e.axis+" "+fn(m),f,"\u0394 "+fn(p)),o=f}return a("sweep.json",h),{metrics:{current:c??"\u2014",min:u??"\u2014",max:s??"\u2014"}}}var ep={schema:jo,run:gn,compile:Jf,revise:$f};typeof pn<"u"&&(pn.exports=ep)});var Wo=le((pg,yn)=>{"use strict";function Ct(e,t){if(!e)throw Error(t)}var tp=e=>new Set(e).size===e.length;function br(e,t,i="$"){let a=(r,n)=>Ct(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))br(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>br(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var vn=e=>Math.round(e*1e6)/1e6,ip=(e,t)=>Ct(tp(e.map(i=>i[t])),"Duplicate "+t),rp=e=>(ip(e,"id"),new Map(e.map(t=>[t.id,t])));function Mr(e){br(e,Cn);let t=[],i=[],a={},o=sp(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:vn(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function ap(e){let{artifacts:t,...i}=Mr(e);return{"engine/input.json":e,"review.json":i,...t}}function np(e,t){Ct(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;Ct(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];Ct(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(Ct(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return Mr(i),i}var Cn={type:"object",properties:{version:{const:1},source:{enum:["unity","godot","unreal"]},target:{enum:["unity","godot","unreal"]},pixelsPerMeter:{type:"number",minimum:.001,maximum:1e7},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},z:{type:"number",minimum:-1e12,maximum:1e12},radius:{type:"number",minimum:0,maximum:1e9},cooldown:{type:"number",minimum:0,maximum:1e12},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","x","y","z","radius","cooldown","damage","mana","hits"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","source","target","pixelsPerMeter","skills"],additionalProperties:!1};function sp(e,{flag:t,point:i,file:a}){rp(e.skills);let r={unity:1,godot:e.pixelsPerMeter,unreal:100};function n(s,c,h){let d=r[c],m=r[h];Ct(c==="unreal"?s.y===0:s.z===0,s.id+": non-planar coordinates");let f=s.x/d,p=c==="unreal"?s.z/d:c==="godot"?-s.y/d:s.y/d,v=c==="godot"?s.cooldown/1e3:s.cooldown;return{...s,x:f*m,y:h==="unreal"?0:(h==="godot"?-p:p)*m,z:h==="unreal"?p*m:0,radius:s.radius*m/d,cooldown:h==="godot"?v*1e3:v}}let l=0,o=e.skills.map(s=>{let c=n(s,e.source,e.target),h=n(c,e.target,e.source),d=Math.max(...["x","y","z","radius","cooldown"].map(m=>Math.abs(s[m]-h[m])));return l=Math.max(d,l),d>1e-7&&t("PRECISION",s.id,d),i(s.name,c.radius,"("+[c.x,c.y,c.z].map(vn).join(", ")+")"),c});e.source===e.target&&t("NO_CHANGE",e.source,"Same source and target");let u={...e,source:e.target,target:e.source,skills:o};return br(u,Cn),a("converted.json",u),a("mapping.json",{from:e.source,to:e.target,pixelsPerMeter:e.pixelsPerMeter,roundTripMaxError:l,fields:["x","y","z","radius","cooldown"]}),{metrics:{rows:o.length,distanceScale:vn(r[e.target]/r[e.source]),maxError:l},converted:u}}function op(e,t){function i(n){return Ct(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let a=i(e),r={version:1,source:"unity",target:"godot",pixelsPerMeter:100,skills:e.skills.map(({id:n,name:l,x:o,y:u,radius:s,cooldownMs:c,damage:h,mana:d,hits:m})=>({id:n,name:l,x:o,y:u,z:0,radius:s,cooldown:c/1e3,damage:h,mana:d,hits:m}))};return Mr(r),r}var lp={schema:Cn,run:Mr,compile:ap,revise:np,fromForge:op};typeof yn<"u"&&(yn.exports=lp)});var Xo=le((gg,_n)=>{"use strict";function be(e,t){if(!e)throw Error(t)}var up=e=>new Set(e).size===e.length;function Sr(e,t,i="$"){let a=(r,n)=>be(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Sr(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Sr(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var ii=e=>Math.round(e*1e6)/1e6,cp=(e,t)=>be(up(e.map(i=>i[t])),"Duplicate "+t),qo=e=>(cp(e,"id"),new Map(e.map(t=>[t.id,t])));function xn(e){Sr(e,bn);let t=[],i=[],a={},o=mp(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:ii(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function hp(e){let{artifacts:t,...i}=xn(e);return{"engine/input.json":e,"review.json":i,...t}}function dp(e,t){be(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;be(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];be(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(be(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return xn(i),i}var bn={type:"object",properties:{version:{const:1},voiceLimit:{type:"integer",minimum:1,maximum:500},ceilingDb:{type:"number",minimum:-80,maximum:0},cues:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},ms:{type:"integer",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},gainDb:{type:"number",minimum:-100,maximum:30},peakDb:{type:"number",minimum:-100,maximum:12},pan:{type:"number",minimum:-1,maximum:1}},required:["id","ms","durationMs","gainDb","peakDb","pan"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","voiceLimit","ceilingDb","cues"],additionalProperties:!1};function mp(e,{flag:t,point:i,file:a}){qo(e.cues),be(e.cues.every(m=>!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i.test(m.id)),"Reserved device name");let r=[];for(let m of e.cues){let f=10**((m.peakDb+m.gainDb)/20),p=f*Math.min(1,1-m.pan),v=f*Math.min(1,1+m.pan);r.push({ms:m.ms,L:p,R:v,id:m.id,sign:1},{ms:m.ms+m.durationMs,L:-p,R:-v,id:m.id,sign:-1})}r.sort((m,f)=>m.ms-f.ms||m.sign-f.sign);let n=0,l=0,o=0,u=0,s=0,c=new Set,h=[];for(let m=0;m<r.length;m++){let f=r[m];f.sign===1?c.add(f.id):c.delete(f.id),n+=f.L,l+=f.R;let p=r[m+1]?.ms;if(!p||f.ms===p)continue;let v=Math.max(0,n,l),y=v>1e-10?ii(20*Math.log10(v)):null;o=Math.max(o,v),u=Math.max(u,c.size),c.size>e.voiceLimit&&t("VOICES",f.ms,c.size),y!==null&&y>e.ceilingDb&&(t("HEADROOM",f.ms,y),s+=p-f.ms),h.push({ms:f.ms,end:p,active:[...c],peakBoundDb:y}),i(f.ms+" ms",v,(y??"\u2212\u221E")+" dB \xB7 "+[...c].join(", "))}let d=ii(20*Math.log10(o));return a("segments.json",h),{metrics:{voices:u,peakDb:d,overMs:s},suggestedTrimDb:Math.min(0,ii(e.ceilingDb-d))}}function fp(e){let t=new DataView(e),i=s=>t.getUint16(s,!0),a=s=>t.getUint32(s,!0),r=s=>String.fromCharCode(...new Uint8Array(e,s,4));be(r(0)==="RIFF"&&r(8)==="WAVE","Expected RIFF/WAVE");let n,l,o,u;for(let s=12;s+8<=t.byteLength;){let c=a(s+4);be(s+8+c<=t.byteLength,"Truncated WAV"),r(s)==="fmt "&&(be(c>=16&&i(s+8)===1&&i(s+22)===16,"Use signed PCM16 WAV"),l=i(s+10),n=a(s+12)),r(s)==="data"&&(o=s+8,u=c),s+=8+c+c%2}return be(n>=8e3&&n<=192e3&&(l===1||l===2)&&u&&u%(2*l)===0,"Invalid sample format"),{rate:n,count:u/(l*2),read:(s,c)=>t.getInt16(o+2*(s*l+Math.min(c,l-1)),!0)/32768}}function pp(e,t){Sr(e,bn),qo(e.cues);let i=e.cues.map(d=>(be(t.has(d.id),"Missing "+d.id+".wav"),fp(t.get(d.id)))),a=i[0].rate;be(i.every(d=>d.rate===a),"Sample rates must match");let r=Math.ceil(Math.max(...e.cues.map(d=>d.ms+d.durationMs))*a/1e3);be(r<=12e6,"Mix exceeds 12M sample frames");let n=new Float32Array(r),l=new Float32Array(r),o=0;for(let[d,m]of e.cues.entries()){let f=Math.round(m.ms*a/1e3),p=i[d],v=Math.min(p.count,Math.round(m.durationMs*a/1e3));o+=v,be(o<=5e7,"Too many overlapping samples");let y=10**(m.gainDb/20);for(let _=0;_<v;_++)n[f+_]+=y*p.read(_,0)*Math.min(1,1-m.pan),l[f+_]+=y*p.read(_,1)*Math.min(1,1+m.pan)}let u=0,s=0,c=0,h=0;for(let d=0;d<r;d++){let m=Math.max(Math.abs(n[d]),Math.abs(l[d]));m>u&&(u=m,s=d),m>10**(e.ceilingDb/20)&&c++,m>=1&&h++}return{status:c?"review":"valid",rate:a,sampleFrames:r,peak:u,peakDb:u?ii(20*Math.log10(u)):null,peakMs:ii(1e3*s/a),over:c,clipped:h}}var gp={schema:bn,run:xn,compile:hp,revise:dp,mix:pp};typeof _n<"u"&&(_n.exports=gp)});var $o=le((vg,Sn)=>{"use strict";function Bt(e,t){if(!e)throw Error(t)}var vp=e=>new Set(e).size===e.length;function Mn(e,t,i="$"){let a=(r,n)=>Bt(r,i+" "+n);switch(t.const!==void 0&&a(e===t.const,"expected "+t.const),t.enum&&a(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":a(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))a(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,n]of Object.entries(t.properties))Mn(e[r],n,i+"."+r);break;case"array":a(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,n)=>Mn(r,t.items,i+"["+n+"]"));break;case"string":a(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":a(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":a(typeof e=="boolean","expected boolean");break}}var Zo=e=>Math.round(e*1e6)/1e6,yp=(e,t)=>Bt(vp(e.map(i=>i[t])),"Duplicate "+t),Yo=e=>(yp(e,"id"),new Map(e.map(t=>[t.id,t])));function wr(e){Mn(e,Jo);let t=[],i=[],a={},o=xp(e,{flag:(u,s,c)=>t.push({code:u,item:s,detail:c}),point:(u,s,c)=>i.push({label:String(u),value:Zo(s),note:String(c)}),file:(u,s)=>a[u]=s});return{status:t.length?"review":"valid",issues:t,points:i,...o,artifacts:a}}function Cp(e){let{artifacts:t,...i}=wr(e);return{"engine/input.json":e,"review.json":i,...t}}function _p(e,t){Bt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let a of t){let{path:r,before:n,after:l}=a;Bt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let o=i;for(let u=0;u<r.length;u++){let s=r[u];Bt(o&&typeof o=="object"&&Object.hasOwn(o,s)&&(Array.isArray(o)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),u===r.length-1?(Bt(JSON.stringify(o[s])===JSON.stringify(n),"Stale value at "+r.join(".")),o[s]=l):o=o[s]}}return wr(i),i}var Jo={type:"object",properties:{version:{const:1},tolerancePct:{type:"number",minimum:0,maximum:1e9},before:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500},after:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","tolerancePct","before","after"],additionalProperties:!1};function xp(e,{flag:t,point:i,file:a}){let r=Yo(e.before),n=Yo(e.after),l=[],o=h=>h.cooldownMs?1e3*h.hits*h.damage/h.cooldownMs:null,u=0,s=0,c=0;for(let h of new Set([...r.keys(),...n.keys()])){let d=r.get(h),m=n.get(h);if(!d||!m){d?(s++,t("REMOVED",h,d.name)):u++,l.push({id:h,kind:d?"removed":"added",value:d||m}),i(h,0,d?"REMOVED":"ADDED");continue}let f=[];for(let y of["name","damage","hits","cooldownMs","mana","nominalDps"]){let _=y==="nominalDps"?o(d):d[y],C=y==="nominalDps"?o(m):m[y];if(_===C)continue;let x=typeof _=="number"&&typeof C=="number"&&_!==0?Zo((C/_-1)*100):null;if(f.push({k:y,before:_,after:C,pct:x}),y!=="name"&&(x===null||Math.abs(x)>e.tolerancePct)){let w=y==="mana"||y==="cooldownMs"?C>_:C<_;t(x===null?"BASELINE_CHANGE":w?"REGRESSION":"INCREASE",h+"."+y,{before:_,after:C,pct:x})}}f.length&&(c++,l.push({id:h,kind:"changed",diff:f}));let p=o(d),v=o(m);i(h,p&&v!==null?(v/p-1)*100:0,f.map(y=>y.k).join(", ")||"=")}return a("changes.json",l),{metrics:{added:u,removed:s,changed:c},changes:l}}function bp(e,t){function i(n){return Bt(n?.version===1&&Array.isArray(n.skills),"Expected Forge catalog"),n.skills.map(({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h})=>({id:l,name:o,damage:u,mana:s,cooldownMs:c,hits:h}))}let r={version:1,tolerancePct:10,before:i(e),after:i(t)};return wr(r),r}var Mp={schema:Jo,run:wr,compile:Cp,revise:_p,fromForge:bp};typeof Sn<"u"&&(Sn.exports=Mp)});var Dp=le((yg,tl)=>{var Ko=wn();An();var _t={SkillFlare3D:so(),SkillJudge:oo(),SkillBalanceLab:lo(),SkillForgeAI:mo(),SkillCombo:go(),SkillEvolution:_o(),SkillReadability:wo(),SkillTrace:Eo(),SkillStatusLab:To(),SkillTest:ko(),SkillTooltipAI:Po(),SkillTimeline:Ro(),SkillSynergy:Uo(),SkillBossLab:Fo(),SkillPerformance:Vo(),SkillFormula:Go(),SkillMigration:Wo(),SkillAudio:Xo(),SkillRegression:$o()},Sp=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Qo=Ko.map(e=>e.p);function Ar(e,t){if(!Qo.includes(e))throw Error("Unknown tool "+e);if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected an input object");if(e==="SkillFlare3D")return{status:"recipe",..._t[e].validate(t)};if(e==="SkillFlare"){if(!t.id&&!t.layers)throw Error("Missing effect");return{status:"recipe",recipe:globalThis.Flare.recipe(t)}}if(e==="SkillJudge")return _t[e].judge(t);if(e==="SkillBalanceLab"){let i=_t[e].analyze(t),a=i.scenarios.reduce((r,n)=>r+n.rows.filter(l=>l.flags.length).length,0);return{status:a?"review":"valid",flags:a,...i}}return _t[e].run(t)}function el(e){if(e?.version!==1||typeof e.name!="string"||!e.name.trim()||!e.inputs||Array.isArray(e.inputs)||typeof e.inputs!="object")throw Error("Expected SkillStudio project v1");for(let[t,i]of Object.entries(e.inputs))try{Ar(t,i)}catch(a){throw Error(t+" \xB7 "+a.message)}return e}function wp(e){el(e);let t=Object.entries(e.inputs).map(([i,a])=>{let r=Ar(i,a);return{tool:i,status:r.status,count:r.flags??r.issues?.length??r.warnings?.length??(r.loop?1:0),metrics:r.metrics||null}});return{name:e.name,rows:t,review:t.filter(i=>["review","failed","loop","inconclusive","needs_image"].includes(i.status)).length,unassigned:Qo.filter(i=>!Sp(e.inputs,i))}}function Ap(e,t,i){let a=_t.SkillForgeAI.compile(e),r=t||e.skills[0].id;if(!e.skills.some(o=>o.id===r))throw Error("Unknown skill ID");let n={SkillForgeAI:e,SkillFlare:a["flare/"+r+".json"],SkillJudge:a["judge/"+r+".json"],SkillBalanceLab:a["balance/lab.json"],SkillCombo:a["combo/links.json"],SkillEvolution:a["evolution/tree.json"]},l=[];for(let[o,u]of Object.entries(_t))if(u.fromForge)try{if(o==="SkillRegression"){if(!i)continue;n[o]=u.fromForge(i,e)}else o==="SkillFlare3D"?n[o]=u.fromForge(e,r):n[o]=u.fromForge(e)}catch(s){l.push({tool:o,error:s.message})}return{inputs:n,skipped:l,assumptions:a["review.json"].assumptions}}function Ep(e,t){let i=Ar(e,t);return e==="SkillReadability"||!_t[e]?.compile?{"review.json":i}:_t[e].compile(t)}tl.exports={registry:Ko,validate:el,batch:wp,check:Ar,derive:Ap,compile:Ep}});return Dp();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
