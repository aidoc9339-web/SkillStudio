"use strict";var Studio=(()=>{var oe=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};var va=oe((yp,Wo)=>{Wo.exports=[{p:"SkillFlare",title:"SkillFlare",ko:"2D \uC774\uD399\uD2B8 \uC81C\uC791",group:0},{p:"SkillJudge",title:"SkillJudge",ko:"\uD53C\uACA9 \uD310\uC815 \uAC80\uC99D",group:1},{p:"SkillBalanceLab",title:"SkillBalance Lab",ko:"\uC804\uD22C \uBC38\uB7F0\uC2A4",group:2},{p:"SkillForgeAI",title:"SkillForge AI",ko:"\uC2A4\uD0AC \uC124\uACC4",group:0},{p:"SkillCombo",title:"SkillCombo",ko:"\uBB34\uD55C \uC5F0\uACC4",group:1},{p:"SkillEvolution",title:"SkillEvolution",ko:"\uC2A4\uD0AC \uC9C4\uD654",group:0},{p:"SkillReadability",title:"SkillReadability",ko:"\uD654\uBA74 \uAC00\uB9BC",group:3},{p:"SkillTrace",title:"SkillTrace",ko:"\uC804\uD22C \uB85C\uADF8 \uCD94\uC801",group:1},{p:"SkillStatusLab",title:"SkillStatus Lab",ko:"\uC0C1\uD0DC\uC774\uC0C1 \uC2E4\uD5D8\uC2E4",group:1},{p:"SkillTest",title:"SkillTest",ko:"\uC2A4\uD0AC \uD14C\uC2A4\uD2B8 \uC0DD\uC131\uAE30",group:1},{p:"SkillTooltipAI",title:"SkillTooltip AI",ko:"\uC2A4\uD0AC \uC124\uBA85 \uAC80\uC218",group:0},{p:"SkillTimeline",title:"SkillTimeline",ko:"\uC2A4\uD0AC \uD0C0\uC784\uB77C\uC778",group:0},{p:"SkillSynergy",title:"SkillSynergy",ko:"\uC2DC\uB108\uC9C0 \uD0D0\uC0C9",group:2},{p:"SkillBossLab",title:"SkillBoss Lab",ko:"\uBCF4\uC2A4 \uD68C\uD53C \uACBD\uB85C",group:1},{p:"SkillPerformance",title:"SkillPerformance",ko:"\uC774\uD399\uD2B8 \uC131\uB2A5 \uBD84\uC11D",group:3},{p:"SkillFormula",title:"SkillFormula",ko:"\uD53C\uD574 \uACF5\uC2DD \uAC80\uC99D",group:2},{p:"SkillMigration",title:"SkillMigration",ko:"\uC5D4\uC9C4 \uB370\uC774\uD130 \uBCC0\uD658",group:3},{p:"SkillAudio",title:"SkillAudio",ko:"\uD6A8\uACFC\uC74C \uBBF9\uC2A4 \uAC80\uC0AC",group:3},{p:"SkillRegression",title:"SkillRegression",ko:"\uBCC0\uACBD \uC804\uD6C4 \uD68C\uADC0 \uAC80\uC0AC",group:3},{p:"SkillFlare3D",title:"SkillFlare 3D",ko:"3D \uC774\uD399\uD2B8 \uC81C\uC791",group:0}]});var ya=oe(()=>{(function(e){let t=[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate","#54daff"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash","#ac82ff"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst","#ff752e"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike","#859eff"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom","#43efaf"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex","#d65eff"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis","#ffc856"],["comet","\uD61C\uC131 \uB099\uD558","Meteor","#ff507e"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut","#36efe8"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare","#ffe4a0"]],i=[["\uC77C\uBC18","Common","#a9b6cf"],["\uACE0\uAE09","Fine","#52eabc"],["\uD76C\uADC0","Rare","#60bdff"],["\uC601\uC6C5","Epic","#c094ff"],["\uC804\uC124","Legendary","#ffb853"],["\uC2E0\uD654","Mythic","#ff799d"]],n=[["fire","\uD654\uC5FC","Fire","#ff7735"],["ice","\uC5BC\uC74C","Ice","#51ddff"],["bolt","\uBC88\uAC1C","Bolt","#ffe66d"],["void","\uC554\uD751","Void","#be65ff"],["leaf","\uC790\uC5F0","Nature","#5affb3"]],r=[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam",0,1],["plasma","\uB1CC\uC5FC","Plasma",0,2],["eclipse","\uD751\uC5FC","Eclipse",0,3],["bloom","\uD64D\uB828","Ember bloom",0,4],["storm","\uBE59\uB8B0","Frost storm",1,2],["obsidian","\uD751\uBE59","Black ice",1,3],["lotus","\uC124\uB828","Snow lotus",1,4],["rift","\uACF5\uD5C8\uB8B0","Rift",2,3],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn",2,4],["venom","\uB3C5\uBB34","Venom",3,4]],a=[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]];function o(g,b,w,C,S){let T=g[b]??w;if(!Number.isInteger(T)||T<C||T>S)throw Error(b+" "+C+"\u2013"+S);return T}function c(g){let b=t.find(C=>C[0]===g.id);if(!b)throw Error("Unknown preset");let w={id:b[0],fusion:g.fusion??"none",motion:g.motion??"still",color:g.color??a.find(C=>C[0]===g.motion)?.[3]??b[3],visible:g.visible??!0,blend:g.blend??"lighter",size:g.size??90};if(!a.some(C=>C[0]===w.motion)||w.fusion!=="none"&&!r.some(C=>C[0]===w.fusion))throw Error("Unknown motion or fusion");if(typeof w.color!="string"||!/^#[0-9a-f]{6}$/i.test(w.color))throw Error("Use #rrggbb");if(typeof w.visible!="boolean"||!["lighter","source-over","screen"].includes(w.blend))throw Error("Invalid layer");if(!Number.isFinite(w.size)||w.size<20||w.size>120)throw Error("Size 20\u2013120");for(let C of[["power",78,0,100],["particles",56,0,120],["start",0,0,99],["end",100,1,100],["angle",0,-180,180],["tier",0,0,5],["opacity",100,0,100],["x",0,-128,128],["y",0,-128,128]])w[C[0]]=o(g,...C);for(let C of[["heading",0,-180,180],["reach",90,10,104],["shots",8,2,16],["spread",80,10,180],["trail",64,0,100]])w[C[0]]=o(g,...C);if(g.phase!==void 0){if(!["cast","attack","echo","finish","aura","state"].includes(g.phase))throw Error("Invalid phase");w.phase=g.phase}if(g.keys!==void 0){if(!Array.isArray(g.keys)||g.keys.length>48)throw Error("Up to 48 keys");if(w.keys=g.keys.map(C=>{let S=C.ease??"linear";if(!["linear","smooth","hold"].includes(S))throw Error("Invalid easing");return{at:o(C,"at",-1,0,1e3),x:o(C,"x",0,-128,128),y:o(C,"y",0,-128,128),scale:o(C,"scale",100,1,300),turn:o(C,"turn",0,-1080,1080),alpha:o(C,"alpha",100,0,100),ease:S}}).sort((C,S)=>C.at-S.at),w.keys.some((C,S)=>S&&C.at===w.keys[S-1].at))throw Error("Duplicate key time")}if(w.start>=w.end)throw Error("Start must precede end");return w}function l(g={}){if(!g||typeof g!="object"||Array.isArray(g))throw Error("Expected recipe");let b=o(g,"frames",24,8,48),w=o(g,"fps",20,6,48),C;if(g.layers!==void 0){if(!Array.isArray(g.layers)||!g.layers.length||g.layers.length>8)throw Error("1\u20138 layers");C=g.layers.map(c)}else{let T=c({id:"nova",...g});C=[T],g.overlay&&C.push(c({...T,id:g.overlay,color:g.tint,start:g.delay??30,size:Math.max(20,T.size*.83),particles:Math.floor(T.particles*.5)}))}let S={frames:b,fps:w,layers:C};if(g.kind!==void 0){if(!["normal","ultimate"].includes(g.kind))throw Error("Invalid kind");S.kind=g.kind}return S}let s=Math.PI*2;function u(g,b){let w=Math.min(b-1,Math.ceil(g.start*b/100));return[w,Math.max(w,Math.ceil(g.end*b/100)-1)]}let h=new WeakMap;function d(g,b){let w={at:b,x:0,y:0,turn:0,scale:100,alpha:100,ease:"linear"};if(!g?.length)return w;let C=g.findIndex(P=>P.at>=b);if(C<=0||g[C].at===b)return{...g[Math.max(0,C<0?g.length-1:C)],at:b};let S=g[C-1],T=g[C],D=(b-S.at)/(T.at-S.at),F=S.ease==="hold"?0:S.ease==="smooth"?D*D*(3-2*D):D;for(let P of["x","y","scale","turn","alpha"])w[P]=S[P]+F*(T[P]-S[P]);return w.ease=S.ease,w}function m(g,b,w,C){g.translate((b.x+w.x)*C/256,(b.y+w.y)*C/256),(w.turn||w.scale!==100)&&(g.translate(C/2,C/2),g.rotate(w.turn*s/360),g.scale(w.scale/100,w.scale/100),g.translate(-C/2,-C/2))}function f(g,b,w,C){for(let S of b.layers){let[T,D]=u(S,b.frames),F=Math.floor(w*b.frames+1e-8);if(!S.visible||!S.opacity||F<T||F>D)continue;let P=v(S.motion)?D===T?.5:(F-T)/(D-T):(w-S.start/100)/(S.end/100-S.start/100),U=d(S.keys,Math.round(1e3*(F-T)/Math.max(1,D-T))),j=S.opacity*U.alpha/100;if(!j)continue;if(j===100&&S.blend==="lighter"){g.save(),m(g,S,U,C),M(g,S,Math.max(0,P),C),g.restore();continue}let V=h.get(g);(!V||V.width!==C)&&(V=typeof document>"u"?new g.canvas.constructor(C,C):document.createElement("canvas"),V.width=V.height=C,h.set(g,V));let W=V.getContext("2d",{willReadFrequently:!!g.getContextAttributes?.().willReadFrequently});W.clearRect(0,0,C,C),W.save(),m(W,S,U,C),M(W,S,Math.max(0,P),C),W.restore(),g.save(),g.globalCompositeOperation=S.blend,g.globalAlpha=j/100,g.drawImage(V,0,0),g.restore()}}let p=new Set(a.slice(10).map(g=>g[0])),v=g=>p.has(g)||!!e.Flare?.extras?.has(g),_=new WeakMap;function x(g,b,w,C){let S=b.color,T=b.size/90,D=b.reach,F=b.motion,P=R=>Math.max(0,Math.min(1,R));function U(R,k,L,B=1,J=!1){g.globalAlpha=P(B),g.strokeStyle=g.fillStyle=L,g.lineWidth=k,g.beginPath();for(let[Y,$]of R)g.lineTo(Y,$);J?g.fill():g.stroke()}function j(R,k,L,B=1,J=S){let Y=g.createRadialGradient(R,k,0,R,k,L);Y.addColorStop(0,"#ffffff"),Y.addColorStop(.18,J),Y.addColorStop(1,J+"00"),g.globalAlpha=P(B*b.power/85),g.fillStyle=Y,g.fillRect(R-L,k-L,2*L,2*L)}function V(R,k,L,B=1){g.globalAlpha=P(B),g.drawImage(C,R-L,k-L,L*2,L*2)}function W(R,k,L,B,J,Y,$=S){g.beginPath(),g.ellipse(R,k,L,L*B,0,0,s),g.globalAlpha=P(Y),g.lineWidth=J,g.strokeStyle=$,g.stroke()}function z(R,k,L,B){let J=1-L*.57;W(R,k,B*Math.sqrt(L),.25,2,J),W(R,k,B*Math.sqrt(L)*.8,.24,1,J,"white"),j(R,k,B*.85,1.7*J),V(R,k-5,B*(.3+.42*Math.sin(L*Math.PI)),J);for(let Y=0;Y<b.particles;Y++){let $=Math.sin(Y*42)*(.45+.55*Math.cos(Y*74)),G=.45+.8*Math.abs(Math.sin(Y*53)),E=R+B*$*L,N=k-B*(G*L*2.1-1.58*L*L);U([[E,N],[E-7*$,N+6*(G-1.5*L)]],1+Y%3*.45,Y%4?S:"white",J)}}if(e.Flare.extras?.has(F)){e.Flare.extraFX({c:g,p:b,t:w,M:F,S:T,R:D,col:S,orb:V,halo:j,ring:W,line:U,tau:s});return}if(F==="meteor"||F==="rain"){let R=F==="rain"?b.shots:1;for(let k=0;k<R;k++){let L=R===1?w:(w-.52*k/(R-1))/.48;if(L<0||L>1)continue;let B=R===1?0:((k*.618+.5)%1-.5)*159,J=R===1?D*.72:25+45*Math.sin(k*24),Y=(R===1?29:13)*T;if(L>=.64){z(B,J,(L-.64)/.36,Y*2.85);continue}let $=L/.64,G=.35*$+.65*$*$,E=B+(1-G)*D*(R===1?.52:.32),N=-D+(J+D)*G;g.save(),g.translate(E,N),g.rotate(R===1?.294:.23);let H=b.trail*1.9;if(H){let O=g.createLinearGradient(0,0,0,-H);O.addColorStop(0,"#fff7ce"),O.addColorStop(.22,S),O.addColorStop(1,S+"00");for(let X=0;X<15;X++){let K=H*(.55+.43*Math.sin(X*12+w*32)),ne=(X-7)*Y*.08;U([[ne-Y*.16,1],[ne*1.7,-K*.45],[ne*1.5+Math.sin(X*9+w*46)*Y*.32,-K],[ne+Y*.19,0]],1,O,.6,!0)}for(let X=0;X<b.particles/2;X++){let K=(w*2.7+X*.618)%1,ne=Y*Math.sin(X*42)*(1+K);U([[ne,-K*H],[ne,-K*H-7]],1.1,X%3?S:"white",1-K)}}j(0,0,Y*1.48,.76),V(0,0,Y*1.2),g.restore()}}else if(F==="beam"){let R=P((w-.14)*4),k=-D+2*D*R,L=(.18+.82*Math.sin(w*Math.PI))*T;V(-D,0,22*T),j(-D,0,42);for(let[B,J]of[[48,.1],[25,.25],[13,.57],[5,1]])U([[-D,0],[k,0]],B*L,B===5?"white":S,J);for(let B=0;B<3;B++)U(Array.from({length:51},(J,Y)=>[-D+(k+D)*Y/50,L*13*Math.sin(Y*.33+B*2.09-w*23)]),1.4,S,.9);for(let B=0;B<b.particles;B++){let J=(B*.618+w*3)%1,Y=-D+(k+D)*J,$=Math.sin(B*73)*22*L;U([[Y,$],[Math.min(k,Y+12),$]],1,S,.8)}j(k,0,42*T),V(k,0,20*T)}else if(F==="chain"){let R=L=>[-D+2*D*L/b.shots,Math.sin(L*2.17)*45],k=w*b.shots*1.32;V(...R(0),19*T);for(let L=0;L<Math.min(b.shots,k);L++){let[B,J]=R(L),[Y,$]=R(L+1),G=P(k-L),E=P(1.3-(k-L)/5),N=Array.from({length:17},(H,O)=>{let X=O/16*G,K=Math.sin(O*113+L*30+Math.floor(w*32)*16)*10*Math.sin(Math.PI*X);return[B+(Y-B)*X+K,J+($-J)*X+K*.67]});U(N,7*T,S,E*.36),U(N,2*T,"white",E),j(...N[16],22*T,E),V(...N[16],(9+10*E)*T,Math.max(.42,E))}}else if(F==="implosion"){for(let R=0;R<b.shots;R++){g.save(),g.rotate(s*(R/b.shots+w*1.3));let k=D*(1-w),L=Array.from({length:21},(B,J)=>[(k+J)*Math.cos(-J*.07),(k+J)*Math.sin(-J*.07)]);U(L,2,S,.65),V(k,0,13*T,.9),g.restore()}V(0,0,(12+37*w*w)*T),j(0,0,45*w+3,.82)}else if(F==="wave"){let R=D*(1-(1-w)**2);V(0,0,(17+18*(1-w))*T,1-.65*w);for(let k=0;k<5;k++)W(0,0,Math.max(.1,R-k*3),1,k===1?3:1,1-k*.16,k===1?"white":S);for(let k=0;k<b.particles;k++){let L=k*2.399,B=R*(1+.1*Math.sin(k*67+w*8)),J=4+12*Math.sin(k*21)**2;U([[B*Math.cos(L),B*Math.sin(L)],[(B-J)*Math.cos(L),(B-J)*Math.sin(L)]],1.5,S,.92)}for(let k=0;k<b.shots;k++){let L=s*k/b.shots+w*.51;j(R*Math.cos(L),R*Math.sin(L),12*T)}}else for(let R=0;R<b.shots;R++){let k=(w-.65*R/(b.shots-1))/.35;if(k<0||k>1)continue;let L=-D+2*D*R/(b.shots-1),B=42+Math.sin(R*54)*6,J=Math.min(22,1.4*D/b.shots),Y=(.13+.87*Math.sin(Math.PI*k)**.65)*(86+27*Math.cos(R*40))*T;U([[L-J,B],[L-7,B-Y*.5],[L+Y*.21,B-Y],[L+J,B]],1,S,.73,!0),U([[L,B],[L+Y*.21,B-Y],[L+J*.65,B-Y*.4]],1,"#ffffff",.71,!0),V(L,B,18*T),j(L,B,22)}}function y(g,b,w,C){let S=b.motion==="forward",T=b.motion==="fan",D=S?1:b.shots,F=b.heading*s/360,P=Math.min(1,Math.max(0,(w-.08)/.83)),U=P*(1.2-.2*P),j=S?-b.reach:T?-b.reach*.65:0,V=U*b.reach*(S?2:T?1.65:1),W=(S?28:T?16:17)*b.size/90*(.65+.35*Math.min(1,w/.1)),z=Math.max(48,Math.ceil(C*W/128)),R=_.get(g);(!R||R.width!==z)&&(R=typeof document>"u"?new g.canvas.constructor(z,z):document.createElement("canvas"),R.width=R.height=z,_.set(g,R));let k=R.getContext("2d",{willReadFrequently:!!g.getContextAttributes?.().willReadFrequently});k.clearRect(0,0,z,z),M(k,{...b,motion:"still",size:94},w,z),g.save(),g.translate(C/2,C/2),g.scale(C/256,C/256),g.rotate(F),g.translate(j,0),g.globalCompositeOperation="lighter";function L(B,J,Y){g.globalAlpha=Y,g.strokeStyle=b.color,g.lineWidth=1.3,g.beginPath(),g.arc(B,0,J,0,s),g.stroke()}if(!S&&!T&&b.motion!=="radial"){x(g,b,w,R),g.restore();return}w<.48&&L(0,4+52*w,1-w/.48);for(let B=0;B<D;B++){let J=S?0:T?(B/(D-1)-.5)*b.spread*s/360:B*s/D;g.save(),g.rotate(J),g.translate(V,0);let Y=Math.min(V,b.trail*(S?1.25:.78))*(1-.65*Math.max(0,(w-.91)/.09));if(Y>0){let $=g.createLinearGradient(-Y,0,0,0);$.addColorStop(0,b.color+"00"),$.addColorStop(.7,b.color+"ac"),$.addColorStop(1,"white"),g.fillStyle=$;for(let G of[.48,.18,.05]){g.globalAlpha=G>.3?.42:.86;let E=W*G;g.beginPath(),g.moveTo(-Y,0),g.quadraticCurveTo(-Y*.25,-E*.4,0,-E),g.lineTo(0,E),g.quadraticCurveTo(-Y*.25,E*.4,-Y,0),g.fill()}for(let G=0;G<Math.ceil(b.particles/6);G++){let E=(G*.618+w*1.7)%1,N=Math.sin(G*52+B*17)*W*(.2+E*.6);g.globalAlpha=1-E,g.fillStyle=G%3?b.color:"#ffffff",g.fillRect(-Y*E,N,W*.15,.9)}}w>.86&&L(0,W*(.2+(w-.86)*6),.92),g.globalAlpha=S?1:Math.min(1,1/D+U*2.4),g.drawImage(R,-W,-W,2*W,2*W),g.restore()}g.restore()}function M(g,b,w,C){if(v(b.motion))return y(g,b,w,C);let S=w*s,T=.5-.5*Math.cos(S),D=b.power/100,F=b.color,P=F.match(/\w\w/g).map(E=>parseInt(E,16)),U="rgb("+P.map(E=>Math.round(177+E*.3)).join(",")+")",j=777;function V(){return j=j*16807%2147483647,j/2147483647}switch(g.save(),g.translate(C/2,C/2),g.scale(C*b.size/51200,C*b.size/51200),b.motion){case"sweep":g.translate(270*w-135,30*Math.sin(S));break;case"fall":g.translate(0,280*w*w-140);break;case"rise":g.translate(25*Math.sin(S*2),130-260*w);break;case"orbit":g.translate(80*Math.cos(S),80*Math.sin(S));break;case"dash":g.translate(140*Math.tanh(7*(w-.5)),60-120*w),g.rotate(-.35);break;case"spiral":g.translate(110*(1-w)*Math.cos(2*S),110*(1-w)*Math.sin(2*S)),g.rotate(S);break;case"pulse":g.scale(.56+.54*T,.56+.54*T);break;case"spin":g.rotate(-S);break;case"arc":g.translate(260*w-130,75-180*Math.sin(w*Math.PI));break}g.rotate(b.angle*s/360),g.globalCompositeOperation="lighter";function W(E,N,H,O=.5,X=F){let K=g.createRadialGradient(E,N,0,E,N,H);K.addColorStop(0,X),K.addColorStop(.35,X+"66"),K.addColorStop(1,X+"00"),g.globalAlpha=Math.min(1,O*D),g.fillStyle=K,g.fillRect(E-H,N-H,2*H,2*H)}function z(E,N=2,H=1,O=F,X=!1){g.beginPath();for(let[K,ne]of E)g.lineTo(K,ne);g.globalAlpha=Math.min(1,Math.max(0,H)),g.lineWidth=N,g.strokeStyle=g.fillStyle=O,X?g.fill():g.stroke()}function R(E,N){return[E*Math.cos(N),E*Math.sin(N)]}function k(E,N,H,O,X,K=F,ne=88){z(Array.from({length:ne+1},(re,De)=>R(E,N+H*De/ne)),O,X,K)}function L(E,N,H,O=1,X=.26){z([[E,N-H],[E+H*X,N],[E,N+H],[E-H*X,N]],1,O,U,!0)}function B(E,N,H,O=1){W(E,N,Math.min(H*2,215),O),L(E,N,H,O,.13),z([[E-H*.84,N],[E,N-1.8],[E+H*.84,N],[E,N+1.8]],1,O,U,!0)}function J(E,N,H){k(E,N,s,1.6,.9),k(E-5,N,s,1,.52);for(let O=0;O<H;O++){g.save(),g.rotate(N+O*s/H),z([[-5,-E+11],[0,-E+19],[5,-E+11],[0,-E+8],[-5,-E+11]],1.6,.85),z([[0,-E+12],[0,-E+24]],1,.8,U);for(let X=1;X<5;X++){let K=X*s/H/5-s/4;z([R(E-10,K),R(E-(X%2?14:18),K)],1.4,.65)}g.restore()}}let Y=r.findIndex(E=>E[0]===b.fusion);if(Y>=0){let E=r[Y];for(let N=0;N<2;N++){let H=E[N+3],O=n[H][3],X=5+H;for(let K=0;K<X;K++){g.save();let ne=s*K/X+(N?1:-1)*S+Y*.29;g.rotate(ne);let re=144+32*Math.cos(S*2+s*K/X)+N*28;switch(W(re,0,42,.64,O),H){case 0:z([[re-12,10],[re-28,-34],[re-19,-27],[re-30,-76],[re+8,-32],[re+11,4],[re,18]],1,.82,O,!0),z([[re-2,9],[re-10,-35],[re+6,-9]],1,.93,"#ffe797",!0);break;case 1:z([[re-22,0],[re,-12],[re+45,0],[re,12],[re-22,0]],2,.93,O),z([[re-21,0],[re+43,0],[re,-11]],1,.62,O,!0);break;case 2:{let De=Array.from({length:15},(Qt,yt)=>R(re+11*Math.sin(yt*19+5*S+K),yt*.048));z(De,5,.42,O),z(De,1.5,1,O);break}case 3:for(let De=0;De<4;De++)k(re+De*3,-.56,.48,3,.7-De*.13,O);B(re,0,13);break;case 4:z([[re-28,0],[re-6,-19],[re+25,-16],[re+49,0],[re+15,11],[re-6,14]],1,.69,O,!0),z([[re-28,0],[re+41,-1]],1.7,.9,U);break}g.restore()}}}if(b.tier){let E="#ffb641";for(let N=0;N<6;N++){let H=S+N*s/6,O=165+13*Math.sin(2*S+N*s/3);W(...R(O,H),40,.58),B(...R(O,H),9+6*T),k(O,H-.48,.44,2,.68)}if(b.tier>=2)for(let N=0;N<18;N++){g.save(),g.rotate(N*s/18-S/3);let H=190+7*Math.cos(S+2*N);z([[H-13,0],[H,5],[H+16,0],[H,-5],[H-13,0]],1.8,.95),z([[H-6,0],[H+11,0]],2,.87,U),g.restore()}if(b.tier>=3)for(let N=0;N<3;N++){let H=N*s/3-S;for(let O=0;O<25;O++){let X=O/25,K=215-66*X*X,ne=H-X*1.66;k(K,ne,.077,5*(1-X),1-X*.93,O<5?U:F,4),O%3===0&&W(...R(K,ne),22,.46*(1-X))}B(...R(215,H),24)}if(b.tier>=4)for(let N=0;N<8;N++){g.save(),g.rotate(N*s/8+S/8);let H=224+10*T;z([[181,0],[211,10],[H+14,0],[211,-10],[181,0]],2,.96,E),z([[195,0],[211,6],[H+8,0],[211,-6]],1,.87,E,!0),W(211,0,32,.68,E),L(211,0,9),k(210,.08,.61,1.6,.85,E),g.restore()}if(b.tier===5){for(let N=0;N<12;N++){let H=N*s/12+S/6,O=[];for(let X=0;X<17;X++){let K=138+X*6+Math.sin(19*N+9*X+S*4)*8;O.push(R(K,H+X*.019+.03*Math.sin(N*4+X*7+S*6)))}z(O,5,.32,"#ff4499"),z(O,1.5,.99,U),W(...O[16],32,.95,"#ff348d"),B(...O[16],8+10*T)}k(126+w*124,0,s,3,Math.sin(w*Math.PI)*.72,"#ff8fc5")}}function $(E){g.save(),g.rotate(E);let N=[[],[],[]],H=[];for(let O=0;O<=88;O++){let X=O/88,K=X*3.95-3.1+.7*T,ne=Math.sin(X*Math.PI)**1.5,re=(Qt,yt)=>[197*Math.cos(yt)*Qt,121*Math.sin(yt)*Qt+52],De=re(1,K);O%3==0&&W(...De,58,.24*ne),H.push(De),[.44,.21,.067].forEach((Qt,yt)=>N[yt].push(re(1-Qt*ne,K)))}N.forEach((O,X)=>z([...H,...O.reverse()],1,[.23,.8,1][X],X===2?U:F,!0)),g.restore()}let G=b.id;if(W(0,0,230,.24+.24*T),G==="nova"||G==="shield"){let E=148+10*T;J(E+16,S/6,12),k(E-14,0,s,2,.95),k(E-20,0,s,1,.55);for(let N=0;N<2;N++)k(E-17,S/3+N*Math.PI,s,2,.68,F,3);for(let N=0;N<6;N++){if(g.save(),g.rotate(N*s/6+S/3),W(E,0,52,.74),B(E+16,0,11+T*9),k(E+23,.05,.95,3,.65),z([[E-18,0],[E+12,-9],[E+43,0],[E+12,9],[E-18,0]],2,.95),G==="nova"){let H=114+6*T;z([[18,0],[72,-12],[H,0],[72,12]],1,.55,F,!0),z([[8,0],[H,0]],3,1,U);for(let O of[1,-1])z([[37,0],[69,31*O],[62,12*O],[94,20*O],[80,7*O]],2,.95)}g.restore()}if(G==="shield"){let N=[[0,-92],[75,-55],[61,23],[42,58],[0,98],[-42,58],[-61,23],[-75,-55],[0,-92]];z(N,1,.22,F,!0),z(N,6,1),z(N,2,1,U),L(0,0,69,.85,.45)}W(0,0,105,1),B(0,0,42+T*18)}else if(G==="slash"||G==="blade")$(-.65),G==="blade"&&$(.65),B(97,-90,34*T);else if(G==="bolt"){for(let E=-2;E<=2;E++){let N=[[0,-203]];for(let H=1;H<15;H++)N.push([E*H*4+Math.sin(H*27+Math.floor(w*12)+E)*32,-203+H*24]);for(let H of N)W(...H,E?30:72,.45);z(N,E?2:12,.85),z(N,E?1:4,.9,U)}B(0,134,64),W(0,134,97)}else if(G==="heal"){for(let E=0;E<8;E++)g.save(),g.rotate(E*s/8+S/8),k(144,0,.55,4,.8),L(0,110,39,.55,.45),g.restore();for(let E=0;E<2;E++)g.rotate(s/4),z([[-69,0],[69,0]],39,.87),z([[-69,0],[69,0]],25,.87,U);W(0,0,160,.9)}else if(G==="void"){for(let E=0;E<8;E++){let N=[];for(let H=0;H<82;H++){let O=H/82,X=R(51+O*O*146,S+E*s/8+O*3);N.push(X),H%5===0&&W(...X,43,.33)}z(N,2,.83),z(N.slice(0,35),5,.9)}k(50,0,s,4,1,U)}else if(G==="comet"){g.save(),g.rotate(.76),g.translate(0,105*T-42);for(let E=0;E<28;E++){let N=V()*97-48;z([[N-9,0],[N,-90-V()*110],[N+9,0]],1,.4,F,!0)}for(let E=0;E<6;E++)W(0,-E*12,88,.68);k(55,0,s,6,1),B(0,0,60),g.restore()}else{for(let E=0;E<32;E++){g.save(),g.rotate(E*s/32+S/8);let N=(E%4?50+V()*70:184)*(.7+.3*T);z([[0,-N],[-14,-25],[14,-25]],1,.7,F,!0),L(0,-N*.49,N*.49,.7,.05),W(0,-N*.6,49,.43),g.restore()}if(k(63+116*w,0,s,5,1-w),B(0,0,G==="star"?209:83),G==="fire")for(let E=0;E<44;E++){let N=R(V()*149,V()*s);W(N[0],N[1]-40*T,20+V()*36,.72,"#ff490a")}}for(let E=0;E<b.particles;E++){let N=(V()+w)%1,H=V()*s,O=2+V()*7,X=Math.sin(N*Math.PI),[K,ne]=R(64+N*167,H+.22*N);G==="heal"&&(ne=191-382*N),W(K,ne,O*3,.76*X),E%6===0?B(K,ne,O*1.7,X):L(K,ne,O,X,.43)}g.restore()}function A(g,b,w){let C=l(g);if(!Number.isInteger(b)||!C.layers[b])throw Error("Layer index out of range");return C.layers[b]=c({...C.layers[b],...w}),C}e.Flare={all:t,recipe:l,draw:f,tiers:i,track:c,range:u,enhance:A,elements:n,fusions:r,motions:a,isShot:v,sample:d}})(globalThis)});var Zs=oe((Pp,Xs)=>{var rn=Object.defineProperty,qo=Object.getOwnPropertyDescriptor,Yo=Object.getOwnPropertyNames,Xo=Object.prototype.hasOwnProperty,Zo=(e,t)=>{for(var i in t)rn(e,i,{get:t[i],enumerable:!0})},Jo=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Yo(t))!Xo.call(e,r)&&r!==i&&rn(e,r,{get:()=>t[r],enumerable:!(n=qo(t,r))||n.enumerable});return e},$o=e=>Jo(rn({},"__esModule",{value:!0}),e),ls={};Zo(ls,{bake:()=>tm,byCode:()=>om,cast:()=>um,checkCast:()=>$i,clamp:()=>mt,compose:()=>Ys,elements:()=>Yi,entries:()=>ci,events:()=>Sd,forms:()=>qi,fromForge:()=>Cd,genres:()=>im,glb:()=>em,layer:()=>Ge,library:()=>hi,limits:()=>en,motions:()=>jt,moves:()=>mn,names:()=>wd,position:()=>Pe,preset:()=>pi,presets:()=>pn,ranges:()=>tn,routes:()=>js,sample:()=>Id,search:()=>rm,shapes:()=>Gs,signatures:()=>dn,themes:()=>Ji,timing:()=>fn,validate:()=>Yt});Xs.exports=$o(ls);var Ko=1,Qo=3,cs=0,el=1,qr=2,tl=1,il=2,rl=100,nl=204,al=205,_a=0,xa=1,Ma=2,Yr=3,ba=4,Sa=5,wa=6,Ca=7,us=0,sl=1,ol=2,hs=1,ds=2,ms=3,fs=4,ps=5,gs=6,vs=7,ys=300,ll=302,Xr=1e3,ai=1001,Zr=1002,cl=1003,ul=1004,hl=1005,_s=1006,dl=1007,xs=1008,ml=1009,fl=1015,Ms=1023,ui=2300,ji=2301,_r=2302,Aa=2303,Ea=2400,Ta=2401,Ia=2402,pl=2500,gl=0,nn="",Le="srgb",Da="srgb-linear",Na="linear",xr="srgb",Mr=7680,vl=519,yl=35044,vi=2e3,ka=2001;function _l(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Pa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var La={},Gi=null;function bs(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function he(...e){e=bs(e);let t="THREE."+e.shift();if(Gi)Gi("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function le(...e){e=bs(e);let t="THREE."+e.shift();if(Gi)Gi("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function br(...e){let t=e.join(" ");t in La||(La[t]=!0,he(...e))}var Mp={[_a]:_a,[Ma]:wa,[ba]:ba,[Yr]:Sa,[xa]:xa,[wa]:Ma,[Ca]:Ca,[Sa]:Yr},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=1234567,an=Math.PI/180,Ss=180/Math.PI;function wt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pe[e&255]+pe[e>>8&255]+pe[e>>16&255]+pe[e>>24&255]+"-"+pe[t&255]+pe[t>>8&255]+"-"+pe[t>>16&15|64]+pe[t>>24&255]+"-"+pe[i&63|128]+pe[i>>8&255]+"-"+pe[i>>16&255]+pe[i>>24&255]+pe[n&255]+pe[n>>8&255]+pe[n>>16&255]+pe[n>>24&255]).toLowerCase()}function ie(e,t,i){return Math.max(t,Math.min(i,e))}function sn(e,t){return(e%t+t)%t}function Ml(e,t,i,n,r){return n+(e-t)*(r-n)/(i-t)}function bl(e,t,i){return e!==t?(i-e)/(t-e):0}function oi(e,t,i){return(1-i)*e+i*t}function Sl(e,t,i,n){return oi(e,t,1-Math.exp(-i*n))}function wl(e,t=1){return t-Math.abs(sn(e,t*2)-t)}function Cl(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Al(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function El(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Tl(e,t){return e+Math.random()*(t-e)}function Il(e){return e*(.5-Math.random())}function Dl(e){e!==void 0&&(Ra=e);let t=Ra+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nl(e){return e*an}function kl(e){return e*Ss}function Pl(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ll(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Rl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ol(e,t,i,n,r){let a=Math.cos,o=Math.sin,c=a(i/2),l=o(i/2),s=a((t+n)/2),u=o((t+n)/2),h=a((t-n)/2),d=o((t-n)/2),m=a((n-t)/2),f=o((n-t)/2);switch(r){case"XYX":e.set(c*u,l*h,l*d,c*s);break;case"YZY":e.set(l*d,c*u,l*h,c*s);break;case"ZXZ":e.set(l*h,l*d,c*u,c*s);break;case"XZX":e.set(c*u,l*f,l*m,c*s);break;case"YXY":e.set(l*m,c*u,l*f,c*s);break;case"ZYZ":e.set(l*f,l*m,c*u,c*s);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function on(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ws(e,t){if(t.constructor===Float32Array)return e;let i=on(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Cs(e,t){if(t.constructor===Float32Array)return e;let i=on(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Jr={DEG2RAD:an,RAD2DEG:Ss,generateUUID:wt,clamp:ie,euclideanModulo:sn,mapLinear:Ml,inverseLerp:bl,lerp:oi,damp:Sl,pingpong:wl,smoothstep:Cl,smootherstep:Al,randInt:El,randFloat:Tl,randFloatSpread:Il,seededRandom:Dl,degToRad:Nl,radToDeg:kl,isPowerOfTwo:Pl,ceilPowerOfTwo:Ll,floorPowerOfTwo:Rl,setQuaternionFromProperEuler:Ol,normalize:Cs,denormalize:ws},de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],s=i[n+2],u=i[n+3],h=r[a+0],d=r[a+1],m=r[a+2],f=r[a+3];if(u!==f||c!==h||l!==d||s!==m){let p=c*h+l*d+s*m+u*f;p<0&&(h=-h,d=-d,m=-m,f=-f,p=-p);let v=1-o;if(p<.9995){let _=Math.acos(p),x=Math.sin(_);v=Math.sin(v*_)/x,o=Math.sin(o*_)/x,c=c*v+h*o,l=l*v+d*o,s=s*v+m*o,u=u*v+f*o}else{c=c*v+h*o,l=l*v+d*o,s=s*v+m*o,u=u*v+f*o;let _=1/Math.sqrt(c*c+l*l+s*s+u*u);c*=_,l*=_,s*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=s,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],s=i[n+3],u=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+s*u+c*d-l*h,e[t+1]=c*m+s*h+l*u-o*d,e[t+2]=l*m+s*d+o*h-c*u,e[t+3]=s*m-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),s=o(n/2),u=o(r/2),h=c(i/2),d=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=h*s*u+l*d*m,this._y=l*d*u-h*s*m,this._z=l*s*m+h*d*u,this._w=l*s*u-h*d*m;break;case"YXZ":this._x=h*s*u+l*d*m,this._y=l*d*u-h*s*m,this._z=l*s*m-h*d*u,this._w=l*s*u+h*d*m;break;case"ZXY":this._x=h*s*u-l*d*m,this._y=l*d*u+h*s*m,this._z=l*s*m+h*d*u,this._w=l*s*u-h*d*m;break;case"ZYX":this._x=h*s*u-l*d*m,this._y=l*d*u+h*s*m,this._z=l*s*m-h*d*u,this._w=l*s*u+h*d*m;break;case"YZX":this._x=h*s*u+l*d*m,this._y=l*d*u+h*s*m,this._z=l*s*m-h*d*u,this._w=l*s*u-h*d*m;break;case"XZY":this._x=h*s*u-l*d*m,this._y=l*d*u-h*s*m,this._z=l*s*m+h*d*u,this._w=l*s*u+h*d*m;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],s=t[6],u=t[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(s-c)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(s-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+s)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(c+s)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ie(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,s=t._w;return this._x=i*s+a*o+n*l-r*c,this._y=n*s+a*c+r*o-i*l,this._z=r*s+a*l+i*c-n*o,this._w=a*s-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),s=Math.sin(l);c=Math.sin(c*l)/s,t=Math.sin(t*l)/s,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),s=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*s,this.y=i+c*s+o*l-r*u,this.z=n+c*u+r*s-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sr.copy(this).projectOnVector(e),this.sub(Sr)}reflect(e){return this.sub(Sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sr=new I,Oa=new Ze,Q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let s=this.elements;return s[0]=e,s[1]=n,s[2]=o,s[3]=t,s[4]=r,s[5]=c,s[6]=i,s[7]=a,s[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],s=i[4],u=i[7],h=i[2],d=i[5],m=i[8],f=n[0],p=n[3],v=n[6],_=n[1],x=n[4],y=n[7],M=n[2],A=n[5],g=n[8];return r[0]=a*f+o*_+c*M,r[3]=a*p+o*x+c*A,r[6]=a*v+o*y+c*g,r[1]=l*f+s*_+u*M,r[4]=l*p+s*x+u*A,r[7]=l*v+s*y+u*g,r[2]=h*f+d*_+m*M,r[5]=h*p+d*x+m*A,r[8]=h*v+d*y+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],s=e[8];return t*a*s-t*o*l-i*r*s+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],s=e[8],u=s*a-o*l,h=o*c-s*r,d=l*r-a*c,m=t*u+i*h+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/m;return e[0]=u*f,e[1]=(n*l-s*i)*f,e[2]=(o*i-n*a)*f,e[3]=h*f,e[4]=(s*t-n*c)*f,e[5]=(n*r-o*t)*f,e[6]=d*f,e[7]=(i*c-l*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wr.makeScale(e,t)),this}rotate(e){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Q,Ba=new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ua=new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bl(){let e={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===xr&&(r.r=nt(r.r),r.g=nt(r.g),r.b=nt(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xr&&(r.r=Vt(r.r),r.g=Vt(r.g),r.b=Vt(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nn?Na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[Da]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:Ba,fromXYZ:Ua,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Ba,fromXYZ:Ua,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var ze=Bl();function nt(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Vt(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Tt,As=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tt===void 0&&(Tt=Pa("canvas")),Tt.width=e.width,Tt.height=e.height;let n=Tt.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Tt}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=nt(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nt(t[i]/255)*255):t[i]=nt(t[i]);return{data:t,width:e.width,height:e.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ul=0,$r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ul++}),this.uuid=wt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Cr(n[a].image)):r.push(Cr(n[a]))}else r=Cr(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cr(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?As.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var zl=0,Ar=new I,Xi=class Hi extends di{constructor(t=Hi.DEFAULT_IMAGE,i=Hi.DEFAULT_MAPPING,n=ai,r=ai,a=_s,o=xs,c=Ms,l=ml,s=Hi.DEFAULT_ANISOTROPY,u=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zl++}),this.uuid=wt(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=s,this.format=c,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ar).x}get height(){return this.source.getSize(Ar).y}get depth(){return this.source.getSize(Ar).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let n=t[i];if(n===void 0){he(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){he(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[i]=n}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ys)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xi.DEFAULT_IMAGE=null;Xi.DEFAULT_MAPPING=ys;Xi.DEFAULT_ANISOTROPY=1;var ln=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,a=e.elements,o=a[0],c=a[4],l=a[8],s=a[1],u=a[5],h=a[9],d=a[2],m=a[6],f=a[10];if(Math.abs(c-s)<.01&&Math.abs(l-d)<.01&&Math.abs(h-m)<.01){if(Math.abs(c+s)<.1&&Math.abs(l+d)<.1&&Math.abs(h+m)<.1&&Math.abs(o+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(o+1)/2,_=(u+1)/2,x=(f+1)/2,y=(c+s)/4,M=(l+d)/4,A=(h+m)/4;return v>_&&v>x?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=y/i,r=M/i):_>x?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=y/n,r=A/n):x<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(x),i=M/r,n=A/r),this.set(i,n,r,t),this}let p=Math.sqrt((m-h)*(m-h)+(l-d)*(l-d)+(s-c)*(s-c));return Math.abs(p)<.001&&(p=1),this.x=(m-h)/p,this.y=(l-d)/p,this.z=(s-c)/p,this.w=Math.acos((o+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this.w=ie(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this.w=ie(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xe=class Es{static{this.prototype.isMatrix4=!0}constructor(t,i,n,r,a,o,c,l,s,u,h,d,m,f,p,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,n,r,a,o,c,l,s,u,h,d,m,f,p,v)}set(t,i,n,r,a,o,c,l,s,u,h,d,m,f,p,v){let _=this.elements;return _[0]=t,_[4]=i,_[8]=n,_[12]=r,_[1]=a,_[5]=o,_[9]=c,_[13]=l,_[2]=s,_[6]=u,_[10]=h,_[14]=d,_[3]=m,_[7]=f,_[11]=p,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Es().fromArray(this.elements)}copy(t){let i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(t){let i=this.elements,n=t.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,n){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,i,n){return this.set(t.x,i.x,n.x,0,t.y,i.y,n.y,0,t.z,i.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,n=t.elements,r=1/It.setFromMatrixColumn(t,0).length(),a=1/It.setFromMatrixColumn(t,1).length(),o=1/It.setFromMatrixColumn(t,2).length();return i[0]=n[0]*r,i[1]=n[1]*r,i[2]=n[2]*r,i[3]=0,i[4]=n[4]*a,i[5]=n[5]*a,i[6]=n[6]*a,i[7]=0,i[8]=n[8]*o,i[9]=n[9]*o,i[10]=n[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,n=t.x,r=t.y,a=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(r),s=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){let d=o*u,m=o*h,f=c*u,p=c*h;i[0]=l*u,i[4]=-l*h,i[8]=s,i[1]=m+f*s,i[5]=d-p*s,i[9]=-c*l,i[2]=p-d*s,i[6]=f+m*s,i[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*h,f=s*u,p=s*h;i[0]=d+p*c,i[4]=f*c-m,i[8]=o*s,i[1]=o*h,i[5]=o*u,i[9]=-c,i[2]=m*c-f,i[6]=p+d*c,i[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*h,f=s*u,p=s*h;i[0]=d-p*c,i[4]=-o*h,i[8]=f+m*c,i[1]=m+f*c,i[5]=o*u,i[9]=p-d*c,i[2]=-o*s,i[6]=c,i[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*h,f=c*u,p=c*h;i[0]=l*u,i[4]=f*s-m,i[8]=d*s+p,i[1]=l*h,i[5]=p*s+d,i[9]=m*s-f,i[2]=-s,i[6]=c*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*s,f=c*l,p=c*s;i[0]=l*u,i[4]=p-d*h,i[8]=f*h+m,i[1]=h,i[5]=o*u,i[9]=-c*u,i[2]=-s*u,i[6]=m*h+f,i[10]=d-p*h}else if(t.order==="XZY"){let d=o*l,m=o*s,f=c*l,p=c*s;i[0]=l*u,i[4]=-h,i[8]=s*u,i[1]=d*h+p,i[5]=o*u,i[9]=m*h-f,i[2]=f*h-m,i[6]=c*u,i[10]=p*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fl,t,Hl)}lookAt(t,i,n){let r=this.elements;return we.subVectors(t,i),we.lengthSq()===0&&(we.z=1),we.normalize(),ct.crossVectors(n,we),ct.lengthSq()===0&&(Math.abs(n.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),ct.crossVectors(n,we)),ct.normalize(),yi.crossVectors(we,ct),r[0]=ct.x,r[4]=yi.x,r[8]=we.x,r[1]=ct.y,r[5]=yi.y,r[9]=we.y,r[2]=ct.z,r[6]=yi.z,r[10]=we.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let n=t.elements,r=i.elements,a=this.elements,o=n[0],c=n[4],l=n[8],s=n[12],u=n[1],h=n[5],d=n[9],m=n[13],f=n[2],p=n[6],v=n[10],_=n[14],x=n[3],y=n[7],M=n[11],A=n[15],g=r[0],b=r[4],w=r[8],C=r[12],S=r[1],T=r[5],D=r[9],F=r[13],P=r[2],U=r[6],j=r[10],V=r[14],W=r[3],z=r[7],R=r[11],k=r[15];return a[0]=o*g+c*S+l*P+s*W,a[4]=o*b+c*T+l*U+s*z,a[8]=o*w+c*D+l*j+s*R,a[12]=o*C+c*F+l*V+s*k,a[1]=u*g+h*S+d*P+m*W,a[5]=u*b+h*T+d*U+m*z,a[9]=u*w+h*D+d*j+m*R,a[13]=u*C+h*F+d*V+m*k,a[2]=f*g+p*S+v*P+_*W,a[6]=f*b+p*T+v*U+_*z,a[10]=f*w+p*D+v*j+_*R,a[14]=f*C+p*F+v*V+_*k,a[3]=x*g+y*S+M*P+A*W,a[7]=x*b+y*T+M*U+A*z,a[11]=x*w+y*D+M*j+A*R,a[15]=x*C+y*F+M*V+A*k,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[12],o=t[1],c=t[5],l=t[9],s=t[13],u=t[2],h=t[6],d=t[10],m=t[14],f=t[3],p=t[7],v=t[11],_=t[15],x=l*m-s*d,y=c*m-s*h,M=c*d-l*h,A=o*m-s*u,g=o*d-l*u,b=o*h-c*u;return i*(p*x-v*y+_*M)-n*(f*x-v*A+_*g)+r*(f*y-p*A+_*b)-a*(f*M-p*g+v*b)}determinantAffine(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],s=t[6],u=t[10];return i*(o*u-c*s)-n*(a*u-c*l)+r*(a*s-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=n),this}invert(){let t=this.elements,i=t[0],n=t[1],r=t[2],a=t[3],o=t[4],c=t[5],l=t[6],s=t[7],u=t[8],h=t[9],d=t[10],m=t[11],f=t[12],p=t[13],v=t[14],_=t[15],x=i*c-n*o,y=i*l-r*o,M=i*s-a*o,A=n*l-r*c,g=n*s-a*c,b=r*s-a*l,w=u*p-h*f,C=u*v-d*f,S=u*_-m*f,T=h*v-d*p,D=h*_-m*p,F=d*_-m*v,P=x*F-y*D+M*T+A*S-g*C+b*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(c*F-l*D+s*T)*U,t[1]=(r*D-n*F-a*T)*U,t[2]=(p*b-v*g+_*A)*U,t[3]=(d*g-h*b-m*A)*U,t[4]=(l*S-o*F-s*C)*U,t[5]=(i*F-r*S+a*C)*U,t[6]=(v*M-f*b-_*y)*U,t[7]=(u*b-d*M+m*y)*U,t[8]=(o*D-c*S+s*w)*U,t[9]=(n*S-i*D-a*w)*U,t[10]=(f*g-p*M+_*x)*U,t[11]=(h*M-u*g-m*x)*U,t[12]=(c*C-o*T-l*w)*U,t[13]=(i*T-n*C+r*w)*U,t[14]=(p*y-f*A-v*x)*U,t[15]=(u*A-h*y+d*x)*U,this}scale(t){let i=this.elements,n=t.x,r=t.y,a=t.z;return i[0]*=n,i[4]*=r,i[8]*=a,i[1]*=n,i[5]*=r,i[9]*=a,i[2]*=n,i[6]*=r,i[10]*=a,i[3]*=n,i[7]*=r,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,n,r))}makeTranslation(t,i,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let n=Math.cos(i),r=Math.sin(i),a=1-n,o=t.x,c=t.y,l=t.z,s=a*o,u=a*c;return this.set(s*o+n,s*c-r*l,s*l+r*c,0,s*c+r*l,u*c+n,u*l-r*o,0,s*l-r*c,u*l+r*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,i,n){return this.set(t,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,i,n,r,a,o){return this.set(1,n,a,0,t,1,o,0,i,r,1,0,0,0,0,1),this}compose(t,i,n){let r=this.elements,a=i._x,o=i._y,c=i._z,l=i._w,s=a+a,u=o+o,h=c+c,d=a*s,m=a*u,f=a*h,p=o*u,v=o*h,_=c*h,x=l*s,y=l*u,M=l*h,A=n.x,g=n.y,b=n.z;return r[0]=(1-(p+_))*A,r[1]=(m+M)*A,r[2]=(f-y)*A,r[3]=0,r[4]=(m-M)*g,r[5]=(1-(d+_))*g,r[6]=(v+x)*g,r[7]=0,r[8]=(f+y)*b,r[9]=(v-x)*b,r[10]=(1-(d+p))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),i.identity(),this;let o=It.set(r[0],r[1],r[2]).length(),c=It.set(r[4],r[5],r[6]).length(),l=It.set(r[8],r[9],r[10]).length();a<0&&(o=-o),Fe.copy(this);let s=1/o,u=1/c,h=1/l;return Fe.elements[0]*=s,Fe.elements[1]*=s,Fe.elements[2]*=s,Fe.elements[4]*=u,Fe.elements[5]*=u,Fe.elements[6]*=u,Fe.elements[8]*=h,Fe.elements[9]*=h,Fe.elements[10]*=h,i.setFromRotationMatrix(Fe),n.x=o,n.y=c,n.z=l,this}makePerspective(t,i,n,r,a,o,c=vi,l=!1){let s=this.elements,u=2*a/(i-t),h=2*a/(n-r),d=(i+t)/(i-t),m=(n+r)/(n-r),f,p;if(l)f=a/(o-a),p=o*a/(o-a);else if(c===vi)f=-(o+a)/(o-a),p=-2*o*a/(o-a);else if(c===ka)f=-o/(o-a),p=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return s[0]=u,s[4]=0,s[8]=d,s[12]=0,s[1]=0,s[5]=h,s[9]=m,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(t,i,n,r,a,o,c=vi,l=!1){let s=this.elements,u=2/(i-t),h=2/(n-r),d=-(i+t)/(i-t),m=-(n+r)/(n-r),f,p;if(l)f=1/(o-a),p=o/(o-a);else if(c===vi)f=-2/(o-a),p=-(o+a)/(o-a);else if(c===ka)f=-1/(o-a),p=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return s[0]=u,s[4]=0,s[8]=0,s[12]=d,s[1]=0,s[5]=h,s[9]=0,s[13]=m,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(t){let i=this.elements,n=t.elements;for(let r=0;r<16;r++)if(i[r]!==n[r])return!1;return!0}fromArray(t,i=0){for(let n=0;n<16;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){let n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t[i+9]=n[9],t[i+10]=n[10],t[i+11]=n[11],t[i+12]=n[12],t[i+13]=n[13],t[i+14]=n[14],t[i+15]=n[15],t}},It=new I,Fe=new Xe,Fl=new I(0,0,0),Hl=new I(1,1,1),ct=new I,yi=new I,we=new I,za=new Xe,Fa=new Ze,at=class Ts{constructor(t=0,i=0,n=0,r=Ts.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,n,r=this._order){return this._x=t,this._y=i,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,n=!0){let r=t.elements,a=r[0],o=r[4],c=r[8],l=r[1],s=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,s),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,s)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,s));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,s),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,s),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,n){return za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(za,i,n)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Fa.setFromEuler(this),this.setFromQuaternion(Fa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};at.DEFAULT_ORDER="XYZ";var Vl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jl=0,Ha=new I,Dt=new Ze,$e=new Xe,_i=new I,ei=new I,Gl=new I,Wl=new Ze,Va=new I(1,0,0),ja=new I(0,1,0),Ga=new I(0,0,1),Wa={type:"added"},ql={type:"removed"},Nt={type:"childadded",child:null},Er={type:"childremoved",child:null},Ct=class Vi extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=wt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vi.DEFAULT_UP.clone();let t=new I,i=new at,n=new Ze,r=new I(1,1,1);function a(){n.setFromEuler(i,!1)}function o(){i.setFromQuaternion(n,void 0,!1)}i._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Q}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Vi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Dt.setFromAxisAngle(t,i),this.quaternion.multiply(Dt),this}rotateOnWorldAxis(t,i){return Dt.setFromAxisAngle(t,i),this.quaternion.premultiply(Dt),this}rotateX(t){return this.rotateOnAxis(Va,t)}rotateY(t){return this.rotateOnAxis(ja,t)}rotateZ(t){return this.rotateOnAxis(Ga,t)}translateOnAxis(t,i){return Ha.copy(t).applyQuaternion(this.quaternion),this.position.add(Ha.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Va,t)}translateY(t){return this.translateOnAxis(ja,t)}translateZ(t){return this.translateOnAxis(Ga,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($e.copy(this.matrixWorld).invert())}lookAt(t,i,n){t.isVector3?_i.copy(t):_i.set(t,i,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$e.lookAt(ei,_i,this.up):$e.lookAt(_i,ei,this.up),this.quaternion.setFromRotationMatrix($e),r&&($e.extractRotation(r.matrixWorld),Dt.setFromRotationMatrix($e),this.quaternion.premultiply(Dt.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wa),Nt.child=t,this.dispatchEvent(Nt),Nt.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ql),Er.child=t,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$e.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$e.multiply(t.parent.matrixWorld)),t.applyMatrix4($e),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wa),Nt.child=t,this.dispatchEvent(Nt),Nt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,n=[]){this[t]===i&&n.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(t,i,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,t,Gl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,Wl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=i-a[0]*i-a[4]*n-a[8]*r,a[13]+=n-a[1]*i-a[5]*n-a[9]*r,a[14]+=r-a[2]*i-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateMatrixWorld(t)}updateWorldMatrix(t,i,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){let a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let i=t===void 0||typeof t=="string",n={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let s=0,u=l.length;s<u;s++){let h=l[s];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,s=this.material.length;l<s;l++)c.push(a(t.materials,this.material[l]));r.material=c}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];r.animations.push(a(t.animations,l))}}if(i){let c=o(t.geometries),l=o(t.materials),s=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),f=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),s.length>0&&(n.textures=s),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=r,n;function o(c){let l=[];for(let s in c){let u=c[s];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new I(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yl=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Is={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ut={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Tr(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=ze.workingColorSpace){if(e=sn(e,1),t=ie(t,0,1),i=ie(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Tr(a,r,e+1/3),this.g=Tr(a,r,e),this.b=Tr(a,r,e-1/3)}return ze.colorSpaceToWorking(this,n),this}setStyle(e,t=Le){function i(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:he("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);he("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let i=Is[e.toLowerCase()];return i!==void 0?this.setHex(i,t):he("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nt(e.r),this.g=nt(e.g),this.b=nt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return ze.workingToColorSpace(ge.copy(this),e),Math.round(ie(ge.r*255,0,255))*65536+Math.round(ie(ge.g*255,0,255))*256+Math.round(ie(ge.b*255,0,255))}getHexString(e=Le){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.workingToColorSpace(ge.copy(this),t);let i=ge.r,n=ge.g,r=ge.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,s=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=s<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=s,e}getRGB(e,t=ze.workingColorSpace){return ze.workingToColorSpace(ge.copy(this),t),e.r=ge.r,e.g=ge.g,e.b=ge.b,e}getStyle(e=Le){ze.workingToColorSpace(ge.copy(this),e);let t=ge.r,i=ge.g,n=ge.b;return e!==Le?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ut),this.setHSL(ut.h+e,ut.s+t,ut.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ut),e.getHSL(xi);let i=oi(ut.h,xi.h,t),n=oi(ut.s,xi.s,t),r=oi(ut.l,xi.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ge=new se;se.NAMES=Is;var qa=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new at,this.environmentIntensity=1,this.environmentRotation=new at,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},He=new I,Ke=new I,Ir=new I,Qe=new I,kt=new I,Pt=new I,Ya=new I,Dr=new I,Nr=new I,kr=new I,Pr=new ln,Lr=new ln,Rr=new ln,zt=class Ft{constructor(t=new I,i=new I,n=new I){this.a=t,this.b=i,this.c=n}static getNormal(t,i,n,r){r.subVectors(n,i),He.subVectors(t,i),r.cross(He);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,i,n,r,a){He.subVectors(r,i),Ke.subVectors(n,i),Ir.subVectors(t,i);let o=He.dot(He),c=He.dot(Ke),l=He.dot(Ir),s=Ke.dot(Ke),u=Ke.dot(Ir),h=o*s-c*c;if(h===0)return a.set(0,0,0),null;let d=1/h,m=(s*l-c*u)*d,f=(o*u-c*l)*d;return a.set(1-m-f,f,m)}static containsPoint(t,i,n,r){return this.getBarycoord(t,i,n,r,Qe)===null?!1:Qe.x>=0&&Qe.y>=0&&Qe.x+Qe.y<=1}static getInterpolation(t,i,n,r,a,o,c,l){return this.getBarycoord(t,i,n,r,Qe)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Qe.x),l.addScaledVector(o,Qe.y),l.addScaledVector(c,Qe.z),l)}static getInterpolatedAttribute(t,i,n,r,a,o){return Pr.setScalar(0),Lr.setScalar(0),Rr.setScalar(0),Pr.fromBufferAttribute(t,i),Lr.fromBufferAttribute(t,n),Rr.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Pr,a.x),o.addScaledVector(Lr,a.y),o.addScaledVector(Rr,a.z),o}static isFrontFacing(t,i,n,r){return He.subVectors(n,i),Ke.subVectors(t,i),He.cross(Ke).dot(r)<0}set(t,i,n){return this.a.copy(t),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(t,i,n,r){return this.a.copy(t[i]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,n,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return He.subVectors(this.c,this.b),Ke.subVectors(this.a,this.b),He.cross(Ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ft.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ft.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,n,r,a){return Ft.getInterpolation(t,this.a,this.b,this.c,i,n,r,a)}containsPoint(t){return Ft.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ft.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let n=this.a,r=this.b,a=this.c,o,c;kt.subVectors(r,n),Pt.subVectors(a,n),Dr.subVectors(t,n);let l=kt.dot(Dr),s=Pt.dot(Dr);if(l<=0&&s<=0)return i.copy(n);Nr.subVectors(t,r);let u=kt.dot(Nr),h=Pt.dot(Nr);if(u>=0&&h<=u)return i.copy(r);let d=l*h-u*s;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),i.copy(n).addScaledVector(kt,o);kr.subVectors(t,a);let m=kt.dot(kr),f=Pt.dot(kr);if(f>=0&&m<=f)return i.copy(a);let p=m*s-l*f;if(p<=0&&s>=0&&f<=0)return c=s/(s-f),i.copy(n).addScaledVector(Pt,c);let v=u*f-m*h;if(v<=0&&h-u>=0&&m-f>=0)return Ya.subVectors(a,r),c=(h-u)/(h-u+(m-f)),i.copy(r).addScaledVector(Ya,c);let _=1/(v+p+d);return o=p*_,c=d*_,i.copy(n).addScaledVector(kt,o).addScaledVector(Pt,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ve.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ve.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ve.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ve):Ve.fromBufferAttribute(r,a),Ve.applyMatrix4(e.matrixWorld),this.expandByPoint(Ve);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mi.copy(i.boundingBox)),Mi.applyMatrix4(e.matrixWorld),this.union(Mi)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ve),Ve.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ti),bi.subVectors(this.max,ti),Lt.subVectors(e.a,ti),Rt.subVectors(e.b,ti),Ot.subVectors(e.c,ti),ht.subVectors(Rt,Lt),dt.subVectors(Ot,Rt),_t.subVectors(Lt,Ot);let t=[0,-ht.z,ht.y,0,-dt.z,dt.y,0,-_t.z,_t.y,ht.z,0,-ht.x,dt.z,0,-dt.x,_t.z,0,-_t.x,-ht.y,ht.x,0,-dt.y,dt.x,0,-_t.y,_t.x,0];return!Or(t,Lt,Rt,Ot,bi)||(t=[1,0,0,0,1,0,0,0,1],!Or(t,Lt,Rt,Ot,bi))?!1:(Si.crossVectors(ht,dt),t=[Si.x,Si.y,Si.z],Or(t,Lt,Rt,Ot,bi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ve).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ve).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(et[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),et[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),et[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),et[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),et[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),et[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),et[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),et[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(et),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},et=[new I,new I,new I,new I,new I,new I,new I,new I],Ve=new I,Mi=new mi,Lt=new I,Rt=new I,Ot=new I,ht=new I,dt=new I,_t=new I,ti=new I,bi=new I,Si=new I,xt=new I;function Or(e,t,i,n,r){for(let a=0,o=e.length-3;a<=o;a+=3){xt.fromArray(e,a);let c=r.x*Math.abs(xt.x)+r.y*Math.abs(xt.y)+r.z*Math.abs(xt.z),l=t.dot(xt),s=i.dot(xt),u=n.dot(xt);if(Math.max(-Math.max(l,s,u),Math.min(l,s,u))>c)return!1}return!0}var ue=new I,wi=new de,Xl=0,Te=class extends di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yl,this.updateRanges=[],this.gpuType=fl,this.version=0,this._normalizationScale=e!==void 0?on(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXY(t,wi.x,wi.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ue.fromBufferAttribute(this,t),ue.applyMatrix3(e),this.setXYZ(t,ue.x,ue.y,ue.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ue.fromBufferAttribute(this,t),ue.applyMatrix4(e),this.setXYZ(t,ue.x,ue.y,ue.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ue.fromBufferAttribute(this,t),ue.applyNormalMatrix(e),this.setXYZ(t,ue.x,ue.y,ue.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ue.fromBufferAttribute(this,t),ue.transformDirection(e),this.setXYZ(t,ue.x,ue.y,ue.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ws(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cs(e,this.array)}},Zl=class extends Te{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Jl=class extends Te{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ie=class extends Te{constructor(e,t,i){super(new Float32Array(e),t,i)}},$l=new mi,ii=new I,Br=new I,Ds=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$l.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ii.subVectors(e,this.center);let t=ii.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ii,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ii.copy(e.center).add(Br)),this.expandByPoint(ii.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kl=0,Ne=new Xe,Ur=new Ct,Bt=new I,Ce=new mi,ri=new mi,me=new I,Gt=class Ns extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kl++}),this.uuid=wt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_l(t)?Jl:Zl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,n=0){this.groups.push({start:t,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Q().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,i,n){return Ne.makeTranslation(t,i,n),this.applyMatrix4(Ne),this}scale(t,i,n){return Ne.makeScale(t,i,n),this.applyMatrix4(Ne),this}lookAt(t){return Ur.lookAt(t),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bt).negate(),this.translate(Bt.x,Bt.y,Bt.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,i.count);for(let r=0;r<n;r++){let a=t[r];i.setXYZ(r,a.x,a.y,a.z||0)}t.length>i.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let n=0,r=i.length;n<r;n++){let a=i[n];Ce.setFromBufferAttribute(a),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),i)for(let a=0,o=i.length;a<o;a++){let c=i[a];ri.setFromBufferAttribute(c),this.morphTargetsRelative?(me.addVectors(Ce.min,ri.min),Ce.expandByPoint(me),me.addVectors(Ce.max,ri.max),Ce.expandByPoint(me)):(Ce.expandByPoint(ri.min),Ce.expandByPoint(ri.max))}Ce.getCenter(n);let r=0;for(let a=0,o=t.count;a<o;a++)me.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(me));if(i)for(let a=0,o=i.length;a<o;a++){let c=i[a],l=this.morphTargetsRelative;for(let s=0,u=c.count;s<u;s++)me.fromBufferAttribute(c,s),l&&(Bt.fromBufferAttribute(t,s),me.add(Bt)),r=Math.max(r,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=i.position,r=i.normal,a=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],s=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new I,l[C]=new I;let u=new I,h=new I,d=new I,m=new de,f=new de,p=new de,v=new I,_=new I;function x(C,S,T){s[C]=s[S]=s[T]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,T),m.fromBufferAttribute(a,C),f.fromBufferAttribute(a,S),p.fromBufferAttribute(a,T),h.sub(u),d.sub(u),f.sub(m),p.sub(m);let D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(D),_.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(D),c[C].add(v),c[S].add(v),c[T].add(v),l[C].add(_),l[S].add(_),l[T].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){let T=y[C],D=T.start,F=T.count;for(let P=D,U=D+F;P<U;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new I,A=new I,g=new I,b=new I;function w(C){g.fromBufferAttribute(r,C),b.copy(g);let S=c[C];M.copy(S),M.sub(g.multiplyScalar(g.dot(S))).normalize(),A.crossVectors(b,S);let T=A.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,T)}for(let C=0,S=n.count;C<S;++C)s[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new Te(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new I,a=new I,o=new I,c=new I,l=new I,s=new I,u=new I,h=new I;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);r.fromBufferAttribute(i,f),a.fromBufferAttribute(i,p),o.fromBufferAttribute(i,v),u.subVectors(o,a),h.subVectors(r,a),u.cross(h),c.fromBufferAttribute(n,f),l.fromBufferAttribute(n,p),s.fromBufferAttribute(n,v),c.add(u),l.add(u),s.add(u),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,s.x,s.y,s.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),u.subVectors(o,a),h.subVectors(r,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,n=t.count;i<n;i++)me.fromBufferAttribute(t,i),me.normalize(),t.setXYZ(i,me.x,me.y,me.z)}toNonIndexed(){function t(c,l){let s=c.array,u=c.itemSize,h=c.normalized,d=new s.constructor(l.length*u),m=0,f=0;for(let p=0,v=l.length;p<v;p++){c.isInterleavedBufferAttribute?m=l[p]*c.data.stride+c.offset:m=l[p]*u;for(let _=0;_<u;_++)d[f++]=s[m++]}return new Te(d,u,h)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Ns,n=this.index.array,r=this.attributes;for(let c in r){let l=r[c],s=t(l,n);i.setAttribute(c,s)}let a=this.morphAttributes;for(let c in a){let l=[],s=a[c];for(let u=0,h=s.length;u<h;u++){let d=s[u],m=t(d,n);l.push(m)}i.morphAttributes[c]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let s=o[c];i.addGroup(s.start,s.count,s.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let s in l)l[s]!==void 0&&(t[s]=l[s]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let n=this.attributes;for(let l in n){let s=n[l];t.data.attributes[l]=s.toJSON(t.data)}let r={},a=!1;for(let l in this.morphAttributes){let s=this.morphAttributes[l],u=[];for(let h=0,d=s.length;h<d;h++){let m=s[h];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let s in r){let u=r[s];this.setAttribute(s,u.clone(i))}let a=t.morphAttributes;for(let s in a){let u=[],h=a[s];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(i));this.morphAttributes[s]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let s=0,u=o.length;s<u;s++){let h=o[s];this.addGroup(h.start,h.count,h.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=new I,Ql=new I,ec=new Q,tc=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=zr.subVectors(i,t).cross(Ql.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(zr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ec.getNormalMatrix(e),n=this.coplanarPoint(zr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ic=0,ks=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=wt(),this.name="",this.type="Material",this.blending=tl,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=al,this.blendEquation=rl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){he(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){he(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new tc().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tt=new I,Fr=new I,Ci=new I,Ai=new I,rc=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tt.copy(this.origin).addScaledVector(this.direction,t),tt.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Fr.copy(e).add(t).multiplyScalar(.5),Ci.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Fr);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ci),o=Ai.dot(this.direction),c=-Ai.dot(Ci),l=Ai.lengthSq(),s=Math.abs(1-a*a),u,h,d,m;if(s>0)if(u=a*c-o,h=a*o-c,m=r*s,u>=0)if(h>=-m)if(h<=m){let f=1/s;u*=f,h*=f,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Fr).addScaledVector(Ci,h),d}intersectSphere(e,t){if(e.radius<0)return null;tt.subVectors(e.center,this.origin);let i=tt.dot(this.direction),n=tt.dot(tt)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,s=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,n=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,n=(e.min.x-h.x)*l),s>=0?(r=(e.min.y-h.y)*s,a=(e.max.y-h.y)*s):(r=(e.max.y-h.y)*s,a=(e.min.y-h.y)*s),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,tt)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,s=o.z,u=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,f=t.y-a.y,p=t.z-a.z,v=i.x-a.x,_=i.y-a.y,x=i.z-a.z,y=Math.abs(c),M=Math.abs(l),A=Math.abs(s),g,b,w,C,S,T,D,F,P,U,j,V;if(y>=M&&y>=A?(w=c,T=u,P=m,V=v,c>=0?(g=l,b=s,C=h,S=d,D=f,F=p,U=_,j=x):(g=s,b=l,C=d,S=h,D=p,F=f,U=x,j=_)):M>=A?(w=l,T=h,P=f,V=_,l>=0?(g=s,b=c,C=d,S=u,D=p,F=m,U=x,j=v):(g=c,b=s,C=u,S=d,D=m,F=p,U=v,j=x)):(w=s,T=d,P=p,V=x,s>=0?(g=c,b=l,C=u,S=h,D=m,F=f,U=v,j=_):(g=l,b=c,C=h,S=u,D=f,F=m,U=_,j=v)),w===0)return null;let W=g/w,z=b/w,R=1/w,k=C-W*T,L=S-z*T,B=D-W*P,J=F-z*P,Y=U-W*V,$=j-z*V,G=Y*J-$*B,E=k*$-L*Y,N=B*L-J*k;if(n){if(G<0||E<0||N<0)return null}else if((G<0||E<0||N<0)&&(G>0||E>0||N>0))return null;let H=G+E+N;if(H===0)return null;let O=R*(G*T+E*P+N*V);return(H>0?O<0:O>0)?null:this.at(O/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ps=class extends ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.combine=us,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xa=new Xe,Mt=new rc,Ei=new Ds,Za=new I,Ti=new I,Ii=new I,Di=new I,Hr=new I,Ni=new I,Ja=new I,ki=new I,nc=class extends Ct{constructor(e=new Gt,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Ni.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let s=o[c],u=r[c];s!==0&&(Hr.fromBufferAttribute(u,e),a?Ni.addScaledVector(Hr,s):Ni.addScaledVector(Hr.sub(t),s))}t.add(Ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ei.copy(i.boundingSphere),Ei.applyMatrix4(r),Mt.copy(e.ray).recast(e.near),!(Ei.containsPoint(Mt.origin)===!1&&(Mt.intersectSphere(Ei,Za)===null||Mt.origin.distanceToSquared(Za)>(e.far-e.near)**2))&&(Xa.copy(r).invert(),Mt.copy(e.ray).applyMatrix4(Xa),!(i.boundingBox!==null&&Mt.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mt)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,s=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,f=h.length;m<f;m++){let p=h[m],v=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=x;y<M;y+=3){let A=o.getX(y),g=o.getX(y+1),b=o.getX(y+2);n=Pi(this,v,e,i,l,s,u,A,g,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),f=Math.min(o.count,d.start+d.count);for(let p=m,v=f;p<v;p+=3){let _=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);n=Pi(this,a,e,i,l,s,u,_,x,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,f=h.length;m<f;m++){let p=h[m],v=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=x;y<M;y+=3){let A=y,g=y+1,b=y+2;n=Pi(this,v,e,i,l,s,u,A,g,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),f=Math.min(c.count,d.start+d.count);for(let p=m,v=f;p<v;p+=3){let _=p,x=p+1,y=p+2;n=Pi(this,a,e,i,l,s,u,_,x,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function ac(e,t,i,n,r,a,o,c){let l;if(t.side===el?l=n.intersectTriangle(o,a,r,!0,c):l=n.intersectTriangle(r,a,o,t.side===cs,c),l===null)return null;ki.copy(c),ki.applyMatrix4(e.matrixWorld);let s=i.ray.origin.distanceTo(ki);return s<i.near||s>i.far?null:{distance:s,point:ki.clone(),object:e}}function Pi(e,t,i,n,r,a,o,c,l,s){e.getVertexPosition(c,Ti),e.getVertexPosition(l,Ii),e.getVertexPosition(s,Di);let u=ac(e,t,i,n,Ti,Ii,Di,Ja);if(u){let h=new I;zt.getBarycoord(Ja,Ti,Ii,Di,h),r&&(u.uv=zt.getInterpolatedAttribute(r,c,l,s,h,new de)),a&&(u.uv1=zt.getInterpolatedAttribute(a,c,l,s,h,new de)),o&&(u.normal=zt.getInterpolatedAttribute(o,c,l,s,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:l,c:s,normal:new I,materialIndex:0};zt.getNormal(Ti,Ii,Di,d.normal),u.face=d,u.barycoord=h}return u}var Li=class extends Xi{constructor(e=[],t,i,n,r,a,o,c,l,s,u,h){super(null,a,o,c,l,s,n,r,u,h),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},sc=class Ls extends Gt{constructor(t=1,i=1,n=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:n,widthSegments:r,heightSegments:a,depthSegments:o};let c=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let l=[],s=[],u=[],h=[],d=0,m=0;f("z","y","x",-1,-1,n,i,t,o,a,0),f("z","y","x",1,-1,n,i,-t,o,a,1),f("x","z","y",1,1,t,n,i,r,o,2),f("x","z","y",1,-1,t,n,-i,r,o,3),f("x","y","z",1,-1,t,i,n,r,a,4),f("x","y","z",-1,-1,t,i,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(h,2));function f(p,v,_,x,y,M,A,g,b,w,C){let S=M/b,T=A/w,D=M/2,F=A/2,P=g/2,U=b+1,j=w+1,V=0,W=0,z=new I;for(let R=0;R<j;R++){let k=R*T-F;for(let L=0;L<U;L++){let B=L*S-D;z[p]=B*x,z[v]=k*y,z[_]=P,s.push(z.x,z.y,z.z),z[p]=0,z[v]=0,z[_]=g>0?1:-1,u.push(z.x,z.y,z.z),h.push(L/b),h.push(1-R/w),V+=1}}for(let R=0;R<w;R++)for(let k=0;k<b;k++){let L=d+k+U*R,B=d+k+U*(R+1),J=d+(k+1)+U*(R+1),Y=d+(k+1)+U*R;l.push(L,B,Y),l.push(B,J,Y),W+=6}c.addGroup(m,W,C),m+=W,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Rs=class Os extends Gt{constructor(t=[],i=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:n,detail:r};let a=[],o=[];c(r),s(n),u(),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(a.slice(),3)),this.setAttribute("uv",new Ie(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(x){let y=new I,M=new I,A=new I;for(let g=0;g<i.length;g+=3)m(i[g+0],y),m(i[g+1],M),m(i[g+2],A),l(y,M,A,x)}function l(x,y,M,A){let g=A+1,b=[];for(let w=0;w<=g;w++){b[w]=[];let C=x.clone().lerp(M,w/g),S=y.clone().lerp(M,w/g),T=g-w;for(let D=0;D<=T;D++)D===0&&w===g?b[w][D]=C:b[w][D]=C.clone().lerp(S,D/T)}for(let w=0;w<g;w++)for(let C=0;C<2*(g-w)-1;C++){let S=Math.floor(C/2);C%2===0?(d(b[w][S+1]),d(b[w+1][S]),d(b[w][S])):(d(b[w][S+1]),d(b[w+1][S+1]),d(b[w+1][S]))}}function s(x){let y=new I;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(x),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function u(){let x=new I;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];let M=v(x)/2/Math.PI+.5,A=_(x)/Math.PI+.5;o.push(M,1-A)}f(),h()}function h(){for(let x=0;x<o.length;x+=6){let y=o[x+0],M=o[x+2],A=o[x+4],g=Math.max(y,M,A),b=Math.min(y,M,A);g>.9&&b<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){a.push(x.x,x.y,x.z)}function m(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function f(){let x=new I,y=new I,M=new I,A=new I,g=new de,b=new de,w=new de;for(let C=0,S=0;C<a.length;C+=9,S+=6){x.set(a[C+0],a[C+1],a[C+2]),y.set(a[C+3],a[C+4],a[C+5]),M.set(a[C+6],a[C+7],a[C+8]),g.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),A.copy(x).add(y).add(M).divideScalar(3);let T=v(A);p(g,S+0,x,T),p(b,S+2,y,T),p(w,S+4,M,T)}}function p(x,y,M,A){A<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=A/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.vertices,t.indices,t.radius,t.detail)}},Ri=new I,Oi=new I,Vr=new I,Bi=new zt,oc=class extends Gt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),n=Math.cos(an*t),r=e.getIndex(),a=e.getAttribute("position"),o=r?r.count:a.count,c=[0,0,0],l=["a","b","c"],s=new Array(3),u=new Map,h=[];for(let d=0;d<o;d+=3){r?(c[0]=r.getX(d),c[1]=r.getX(d+1),c[2]=r.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:m,b:f,c:p}=Bi;if(m.fromBufferAttribute(a,c[0]),f.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Bi.getNormal(Vr),s[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,s[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,s[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(s[0]===s[1]||s[1]===s[2]||s[2]===s[0]))for(let v=0;v<3;v++){let _=(v+1)%3,x=s[v],y=s[_],M=Bi[l[v]],A=Bi[l[_]],g=`${x}_${y}`,b=`${y}_${x}`,w=u.get(b);w?(Vr.dot(w.normal)<=n&&(h.push(M.x,M.y,M.z),h.push(A.x,A.y,A.z)),u.set(b,null)):u.has(g)||u.set(g,{index0:c[v],index1:c[_],normal:Vr.clone()})}}for(let d of u.values())if(d){let{index0:m,index1:f}=d;Ri.fromBufferAttribute(a,m),Oi.fromBufferAttribute(a,f),h.push(Ri.x,Ri.y,Ri.z),h.push(Oi.x,Oi.y,Oi.z)}this.setAttribute("position",new Ie(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bs=class Us extends Rs{constructor(t=1,i=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Us(t.radius,t.detail)}},lc=class zs extends Rs{constructor(t=1,i=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new zs(t.radius,t.detail)}};function cc(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let r=e[i][n];if($a(r))r.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=r.clone();else if(Array.isArray(r))if($a(r[0])){let a=[];for(let o=0,c=r.length;o<c;o++)a[o]=r[o].clone();t[i][n]=a}else t[i][n]=r.slice();else t[i][n]=r}}return t}function be(e){let t={};for(let i=0;i<e.length;i++){let n=cc(e[i]);for(let r in n)t[r]=n[r]}return t}function $a(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}var uc=class extends ks{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new at,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ft(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function si(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function hc(e){function t(r,a){return e[r]-e[a]}let i=e.length,n=new Array(i);for(let r=0;r!==i;++r)n[r]=r;return n.sort(t),n}function Ka(e,t,i){let n=e.length,r=new e.constructor(n);for(let a=0,o=0;o!==n;++a){let c=i[a]*t;for(let l=0;l!==t;++l)r[o++]=e[c+l]}return r}function dc(e,t,i,n){let r=1,a=e[0];for(;a!==void 0&&a[n]===void 0;)a=e[r++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(t.push(a.time),i.push(...o)),a=e[r++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(t.push(a.time),o.toArray(i,i.length)),a=e[r++];while(a!==void 0);else do o=a[n],o!==void 0&&(t.push(a.time),i.push(o)),a=e[r++];while(a!==void 0)}var fi=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{r:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends fi{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ea,endingEnd:Ea}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ta:r=e,o=2*t-i;break;case Ia:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ta:a=e,c=2*i-t;break;case Ia:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,s=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*s,this._offsetNext=a*s}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(n-t),f=m*m,p=f*m,v=-h*p+2*h*f-h*m,_=(1+h)*p+(-1.5-2*h)*f+(-.5+h)*m+1,x=(-1-d)*p+(1.5+d)*f+.5*m,y=d*p-d*f;for(let M=0;M!==o;++M)r[M]=v*a[s+M]+_*a[l+M]+x*a[c+M]+y*a[u+M];return r}},fc=class extends fi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=(i-t)/(n-t),u=1-s;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*s;return r}},pc=class extends fi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},gc=class extends fi{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,s=this.inTangents,u=this.outTangents;if(!s||!u){let m=(i-t)/(n-t),f=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*f+a[c+p]*m;return r}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let f=a[l+m],p=a[c+m],v=d*h+m*2,_=u[v],x=u[v+1],y=e*h+m*2,M=s[y],A=s[y+1],g=yc(i,t,_,M,n);r[m]=Fs(g,f,x,A,p)}return r}};function Fs(e,t,i,n,r){let a=1-e;return a*a*a*t+3*a*a*e*i+3*a*e*e*n+e*e*e*r}function vc(e,t,i,n,r){let a=1-e;return 3*a*a*(i-t)+6*a*e*(n-i)+3*e*e*(r-n)}function yc(e,t,i,n,r){let a=(e-t)/(r-t);for(let o=0;o<8;o++){let c=Fs(a,t,i,n,r)-e;if(Math.abs(c)<1e-10)break;let l=vc(a,t,i,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-c/l))}return a}var We=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ft(t,this.TimeBufferType),this.values=ft(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ft(e.times,Array),values:ft(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),si(e.settings)&&(i.settings={inTangents:ft(e.settings.inTangents,Array),outTangents:ft(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ui:t=this.InterpolantFactoryMethodDiscrete;break;case ji:t=this.InterpolantFactoryMethodLinear;break;case _r:t=this.InterpolantFactoryMethodSmooth;break;case Aa:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return he("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ui;case this.InterpolantFactoryMethodLinear:return ji;case this.InterpolantFactoryMethodSmooth:return _r;case this.InterpolantFactoryMethodBezier:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;si(this.settings)&&(Qa(this.settings.inTangents,e),Qa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;si(this.settings)&&(es(this.settings.inTangents,e),es(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){le("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){le("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&xl(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){le("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===_r,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],s=e[o+1];if(l!==s&&(o!==1||l!==e[0]))if(n)c=!0;else{let u=o*i,h=u-i,d=u+i;for(let m=0;m!==i;++m){let f=t[u+m];if(f!==t[h+m]||f!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,si(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Qa(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function es(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}We.prototype.ValueTypeName="";We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=ji;var Wt=class extends We{constructor(e,t,i){super(e,t,i)}};Wt.prototype.ValueTypeName="bool";Wt.prototype.ValueBufferType=Array;Wt.prototype.DefaultInterpolation=ui;Wt.prototype.InterpolantFactoryMethodLinear=void 0;Wt.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends We{constructor(e,t,i,n){super(e,t,i,n)}};Hs.prototype.ValueTypeName="color";var cn=class extends We{constructor(e,t,i,n){super(e,t,i,n)}};cn.prototype.ValueTypeName="number";var _c=class extends fi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let s=l+o;l!==s;l+=4)Ze.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zi=class extends We{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var qt=class extends We{constructor(e,t,i){super(e,t,i)}};qt.prototype.ValueTypeName="string";qt.prototype.ValueBufferType=Array;qt.prototype.DefaultInterpolation=ui;qt.prototype.InterpolantFactoryMethodLinear=void 0;qt.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends We{constructor(e,t,i,n){super(e,t,i,n)}};Wi.prototype.ValueTypeName="vector";var xc=class{constructor(e="",t=-1,i=[],n=pl){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=wt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(bc(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(We.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let s=hc(c);c=Ka(c,1,s),l=Ka(l,1,s),!n&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new cn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],s=l.name.match(r);if(s&&s.length>1){let u=s[1],h=n[u];h||(n[u]=h=[]),h.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mc(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cn;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Hs;case"quaternion":return Zi;case"bool":case"boolean":return Wt;case"string":return qt}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function bc(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Mc(e.type);if(e.times===void 0){let n=[],r=[];dc(e.keys,n,r,"value"),e.times=n,e.values=r}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),si(e.settings)&&(i.settings={inTangents:ft(e.settings.inTangents,Float32Array),outTangents:ft(e.settings.outTangents,Float32Array)}),i}var Sc=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(s){o++,r===!1&&n.onStart!==void 0&&n.onStart(s,a,o),r=!0},this.itemEnd=function(s){a++,n.onProgress!==void 0&&n.onProgress(s,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(s){n.onError!==void 0&&n.onError(s)},this.resolveURL=function(s){return s=s.normalize("NFC"),c?c(s):s},this.setURLModifier=function(s){return c=s,this},this.addHandler=function(s,u){return l.push(s,u),this},this.removeHandler=function(s){let u=l.indexOf(s);return u!==-1&&l.splice(u,2),this},this.getHandler=function(s){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(s))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wc=new Sc,Cc=class{constructor(e){this.manager=e!==void 0?e:wc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var un="\\[\\]\\.:\\/",Ac=new RegExp("["+un+"]","g"),hn="[^"+un+"]",Ec="[^"+un.replace("\\.","")+"]",Tc=/((?:WC+[\/:])*)/.source.replace("WC",hn),Ic=/(WCOD+)?/.source.replace("WCOD",Ec),Dc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hn),Nc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hn),kc=new RegExp("^"+Tc+Ic+Dc+Nc+"$"),Pc=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let n=i||ae.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ae=class Ht{constructor(t,i,n){this.path=i,this.parsedPath=n||Ht.parseTrackName(i),this.node=Ht.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,n){return t&&t.isAnimationObjectGroup?new Ht.Composite(t,i,n):new Ht(t,i,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ac,"")}static parseTrackName(t){let i=kc.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Pc.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(i);if(n!==void 0)return n}if(t.children){let n=function(a){for(let o=0;o<a.length;o++){let c=a[o];if(c.name===i||c.uuid===i)return c;let l=n(c.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[i++]=n[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,n=i.objectName,r=i.propertyName,a=i.propertyIndex;if(t||(t=Ht.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let s=i.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===s){s=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(s!==void 0){if(t[s]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[s]}}let o=t[r];if(o===void 0){let s=i.nodeName;le("PropertyBinding: Trying to update property for track: "+s+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Lc;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bp=new Float32Array(1),Sp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Rc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oc=`#ifdef USE_ALPHAHASH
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
#endif`,Bc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hc=`#ifdef USE_AOMAP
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
#endif`,Vc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jc=`#ifdef USE_BATCHING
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
#endif`,Gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xc=`#ifdef USE_IRIDESCENCE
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
#endif`,Zc=`#ifdef USE_BUMPMAP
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
#endif`,Jc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nu=`#define PI 3.141592653589793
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
} // validated`,au=`vec3 transformedNormal = objectNormal;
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
#endif`,su=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,du=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fu=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mu=`#ifdef USE_GRADIENTMAP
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
}`,bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Su=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Au=`#ifdef USE_ENVMAP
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
#endif`,Eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nu=`PhysicalMaterial material;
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
#endif`,ku=`uniform sampler2D dfgLUT;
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
}`,Pu=`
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
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ou=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gu=`#if defined( USE_POINTS_UV )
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
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`#ifdef USE_MORPHTARGETS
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
#endif`,$u=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ih=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rh=`#ifdef USE_NORMALMAP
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
#endif`,nh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ah=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ch=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ph=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_h=`float getShadowMask() {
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
}`,xh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mh=`#ifdef USE_SKINNING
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
#endif`,bh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sh=`#ifdef USE_SKINNING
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
#endif`,wh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ch=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ah=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Th=`#ifdef USE_TRANSMISSION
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
#endif`,Ih=`#ifdef USE_TRANSMISSION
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
#endif`,Dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ph=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rh=`uniform sampler2D t2D;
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
}`,Oh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bh=`uniform float backgroundBlurriness;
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
}`,Uh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fh=`#include <common>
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
}`,Hh=`#if DEPTH_PACKING == 3200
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
}`,Vh=`#define DISTANCE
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
}`,jh=`#define DISTANCE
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
}`,Gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qh=`uniform float scale;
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
}`,Yh=`uniform vec3 diffuse;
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
}`,Xh=`#include <common>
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
}`,Zh=`uniform vec3 diffuse;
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
}`,Jh=`#define LAMBERT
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
}`,$h=`#define LAMBERT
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
}`,Kh=`#define MATCAP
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
}`,Qh=`#define MATCAP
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
}`,ed=`#define NORMAL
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
}`,td=`#define NORMAL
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
}`,id=`#define PHONG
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
}`,rd=`#define PHONG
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
}`,nd=`#define STANDARD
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
}`,ad=`#define STANDARD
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
}`,sd=`#define TOON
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
}`,od=`#define TOON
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
}`,ld=`uniform float size;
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
}`,cd=`uniform vec3 diffuse;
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
}`,ud=`#include <common>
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
}`,hd=`uniform vec3 color;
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
}`,dd=`uniform float rotation;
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
}`,md=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Rc,alphahash_pars_fragment:Oc,alphamap_fragment:Bc,alphamap_pars_fragment:Uc,alphatest_fragment:zc,alphatest_pars_fragment:Fc,aomap_fragment:Hc,aomap_pars_fragment:Vc,batching_pars_vertex:jc,batching_vertex:Gc,begin_vertex:Wc,beginnormal_vertex:qc,bsdfs:Yc,iridescence_fragment:Xc,bumpmap_pars_fragment:Zc,clipping_planes_fragment:Jc,clipping_planes_pars_fragment:$c,clipping_planes_pars_vertex:Kc,clipping_planes_vertex:Qc,color_fragment:eu,color_pars_fragment:tu,color_pars_vertex:iu,color_vertex:ru,common:nu,defaultnormal_vertex:au,displacementmap_pars_vertex:su,displacementmap_vertex:ou,emissivemap_fragment:lu,emissivemap_pars_fragment:cu,colorspace_fragment:uu,colorspace_pars_fragment:hu,envmap_fragment:du,envmap_common_pars_fragment:mu,envmap_pars_fragment:fu,envmap_pars_vertex:pu,envmap_physical_pars_fragment:Au,envmap_vertex:gu,fog_vertex:vu,fog_pars_vertex:yu,fog_fragment:_u,fog_pars_fragment:xu,gradientmap_pars_fragment:Mu,lightmap_pars_fragment:bu,lights_lambert_fragment:Su,lights_lambert_pars_fragment:wu,lights_pars_begin:Cu,lights_toon_fragment:Eu,lights_toon_pars_fragment:Tu,lights_phong_fragment:Iu,lights_phong_pars_fragment:Du,lights_physical_fragment:Nu,lights_physical_pars_fragment:ku,lights_fragment_begin:Pu,lights_fragment_maps:Lu,lights_fragment_end:Ru,lightprobes_pars_fragment:Ou,logdepthbuf_fragment:Bu,logdepthbuf_pars_fragment:Uu,logdepthbuf_pars_vertex:zu,logdepthbuf_vertex:Fu,map_fragment:Hu,map_pars_fragment:Vu,map_particle_fragment:ju,map_particle_pars_fragment:Gu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:qu,morphinstance_vertex:Yu,morphcolor_vertex:Xu,morphnormal_vertex:Zu,morphtarget_pars_vertex:Ju,morphtarget_vertex:$u,normal_fragment_begin:Ku,normal_fragment_maps:Qu,normal_pars_fragment:eh,normal_pars_vertex:th,normal_vertex:ih,normalmap_pars_fragment:rh,clearcoat_normal_fragment_begin:nh,clearcoat_normal_fragment_maps:ah,clearcoat_pars_fragment:sh,iridescence_pars_fragment:oh,opaque_fragment:lh,packing:ch,premultiplied_alpha_fragment:uh,project_vertex:hh,dithering_fragment:dh,dithering_pars_fragment:mh,roughnessmap_fragment:fh,roughnessmap_pars_fragment:ph,shadowmap_pars_fragment:gh,shadowmap_pars_vertex:vh,shadowmap_vertex:yh,shadowmask_pars_fragment:_h,skinbase_vertex:xh,skinning_pars_vertex:Mh,skinning_vertex:bh,skinnormal_vertex:Sh,specularmap_fragment:wh,specularmap_pars_fragment:Ch,tonemapping_fragment:Ah,tonemapping_pars_fragment:Eh,transmission_fragment:Th,transmission_pars_fragment:Ih,uv_pars_fragment:Dh,uv_pars_vertex:Nh,uv_vertex:kh,worldpos_vertex:Ph,background_vert:Lh,background_frag:Rh,backgroundCube_vert:Oh,backgroundCube_frag:Bh,cube_vert:Uh,cube_frag:zh,depth_vert:Fh,depth_frag:Hh,distance_vert:Vh,distance_frag:jh,equirect_vert:Gh,equirect_frag:Wh,linedashed_vert:qh,linedashed_frag:Yh,meshbasic_vert:Xh,meshbasic_frag:Zh,meshlambert_vert:Jh,meshlambert_frag:$h,meshmatcap_vert:Kh,meshmatcap_frag:Qh,meshnormal_vert:ed,meshnormal_frag:td,meshphong_vert:id,meshphong_frag:rd,meshphysical_vert:nd,meshphysical_frag:ad,meshtoon_vert:sd,meshtoon_frag:od,points_vert:ld,points_frag:cd,shadow_vert:ud,shadow_frag:hd,sprite_vert:dd,sprite_frag:md},q={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q}},envmap:{envMap:{value:null},envMapRotation:{value:new Q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0},uvTransform:{value:new Q}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}}},ts={basic:{uniforms:be([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:be([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:be([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:be([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:be([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new se(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:be([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:be([q.points,q.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:be([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:be([q.common,q.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:be([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:be([q.sprite,q.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:be([q.common,q.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:be([q.lights,q.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ts.physical={uniforms:be([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var fd=new Q;fd.set(-1,0,0,0,1,0,0,0,1);var wp={[hs]:"LINEAR_TONE_MAPPING",[ds]:"REINHARD_TONE_MAPPING",[ms]:"CINEON_TONE_MAPPING",[fs]:"ACES_FILMIC_TONE_MAPPING",[gs]:"AGX_TONE_MAPPING",[vs]:"NEUTRAL_TONE_MAPPING",[ps]:"CUSTOM_TONE_MAPPING"},Cp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4),Tp={[hs]:"Linear",[ds]:"Reinhard",[ms]:"Cineon",[fs]:"ACESFilmic",[gs]:"AgX",[vs]:"Neutral",[ps]:"Custom"},Ip={[Ko]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"},Dp={[ll]:"ENVMAP_MODE_REFRACTION"},Np={[us]:"ENVMAP_BLENDING_MULTIPLY",[sl]:"ENVMAP_BLENDING_MIX",[ol]:"ENVMAP_BLENDING_ADD"},pd=new Q;pd.set(-1,0,0,0,1,0,0,0,1);var kp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gd=[["auto","\uC790\uB3D9","Auto"],["ice","\uBE59\uC815","Glacial"],["slate","\uD604\uBB34\uC554","Basalt"],["steel","\uB2E8\uC870 \uAE08\uC18D","Forged steel"],["brass","\uD669\uB3D9","Brass"],["coal","\uC6A9\uC554\uC11D","Cinder"],["silk","\uBE44\uB2E8","Silk"],["mist","\uC548\uAC1C","Mist"],["light","\uBC1C\uAD11","Light"]];function vd(e,t){if(e.finish&&e.finish!=="auto")return e.finish;let i=e.type,n=t.cast?.theme;return["lightning","beam","embers"].includes(i)?"light":["nova","seal","helix","slash"].includes(i)?"mist":["sword","hook","chime","cross"].includes(i)?n==="sun"?"brass":"steel":["moth","petal","card"].includes(i)?"silk":["glacier","shards"].includes(i)||n==="frost"?"ice":i==="basalt"?"slate":n==="ember"||n==="blood"?"coal":n==="sun"?"brass":"ice"}function yd(e,t,i){if(t.look==="classic")return new Ps({color:e.color,vertexColors:!0,side:qr,transparent:!0,depthWrite:!1,blending:il,toneMapped:!1});let[n,r,a,o,c,l]={ice:[11324895,.41,.23,.113,.94,.012],steel:[9475733,.85,.91,.265,1,0],brass:[12222527,.87,.88,.32,1,0],slate:[5065545,.97,.09,.82,1,0],coal:[1444875,.985,.19,.75,1,.24],silk:[12687220,.33,.17,.48,.97,0],mist:[7567742,.45,.22,.45,.31,.11],light:[16770762,.14,.11,.32,.86,.72]}[i],s=new se(e.color).lerp(new se(n),r),u=new uc({vertexColors:!0,color:s,metalness:a,roughness:e.roughness??o,side:qr,opacity:c,transparent:c<.9,depthWrite:c>=.9,emissive:new se(e.color),emissiveIntensity:l*(e.glow??1)+Math.max(0,(e.glow??1)-1)*.09});return u.transparent||(u.opacity=1),u.userData.finish=i,u}function _d(e,t,i){let n=t>>>0,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,a=[],o=[];function c(h,d,m,f,p=f,v=f){a.push(...h,...d,...m);for(let _ of[f,p,v]){let x=Math.max(.04,Math.min(1,_));o.push(...i==="ice"?[x**1.75,x**1.12,x**.68]:[x,x*.98,x*.94])}}function l(h,d,m,f,p,v=p){c(h,d,f,p,p,v),c(d,m,f,p,v,v)}let s=e==="sword";if(e==="basalt"){let h=new Bs(1,3),d=h.attributes.position;for(let m=0;m<d.count;m++){let f=d.getX(m),p=d.getY(m),v=d.getZ(m),_=.5+.25*Math.sin(4*f+7*p+t)*Math.cos(v*13)+.17*Math.cos(7*f+11*v+t)+.08*Math.sin(17*p-19*v),x=.8+.27*_;a.push(f*x,p*x,v*x);let y=.28+.52*_+.15*p;o.push(y,y*.97,y*.9)}h.dispose()}else if(s){let h=[[-.47,.055,.046],[-.38,.142,.076],[-.26,.106,.048],[.58,.066,.034],[.87,.001,.001]].map(([d,m,f])=>[[-m,d,0],[-.57*m,d,f*.81],[0,d,f],[.57*m,d,f*.81],[m,d,0],[.57*m,d,-f*.81],[0,d,-f],[-.57*m,d,-f*.81]]);for(let d=0;d<4;d++)for(let m=0;m<8;m++){let f=(m+1)%8;l(h[d][m],h[d+1][m],h[d+1][f],h[d][f],[.98,.42,.6,.94][m%4])}for(let[d,m,f,p]of[[0,-.58,.035,.19],[0,-.415,.28,.026],[0,-.755,.062,.039],[-.26,-.4,.022,.05],[.26,-.4,.022,.05]]){let v=new sc(f*2,p*2,.075).toNonIndexed().translate(d,m,0),_=v.attributes.position.array;for(let x=0;x<_.length;x+=9)c(_.slice(x,x+3),_.slice(x+3,x+6),_.slice(x+6,x+9),m===-.58?.16:.69);v.dispose()}}else{let h=e==="basalt"||i==="slate"||i==="coal",d=h?13:6,m=r()*6.28,f=Array.from({length:d},(_,x)=>[m+6.283185*x/d+r()*.16,.76+.24*r(),r()-.5]),p=h?[[-.95,.42],[-.55,.95],[.12,1],[.74,.82],[1,.37]]:[[-1,.19],[-.78,.68],[-.26,.96],[.43,.91],[.63,.77],[.95,.15],[1,.014]],v=p.map(([_,x],y)=>f.map(([M,A,g])=>{let b=A*x*(h?.76+.35*r():.92+.08*r()),w=_+(y>0&&y<p.length-1?g*(h?.58:.27):0);return[Math.cos(M)*b+.23*_,w,Math.sin(M)*b+.09*_]}));for(let _=0;_<v.length-1;_++)for(let x=0;x<d;x++){let y=(x+1)%d,M=v[_][x],A=v[_][y],g=v[_+1][y],b=v[_+1][x],w=h?.35+r()*.6:.13+.45*_/p.length+.25*r();if(l(M,b,g,A,w,Math.min(1,w+.22*r())),!h&&_>=1&&_<=4){let C=(S,T)=>M.map((D,F)=>((1-T)*((1-S)*D+S*A[F])+T*((1-S)*b[F]+S*g[F]))*(F===1?1:1.008));for(let S=0;S<4;S++){let T=r()*.88,D=r()*.7;c(C(T,D),C(T+.023,D),C(T+.11,D+.18+r()*.1),.91)}}}for(let _=0;_<d;_++)for(let x of[0,v.length-1])c(v[x][_],v[x][(_+1)%d],[x?.23:-.23,x?1:-1,x?.09:-.09],.82)}let u=new Gt;return u.setAttribute("position",new Ie(a,3)),u.setAttribute("color",new Ie(o,3)),u}var dn=[["loom","\uAC08\uB300\uB0A0 \uC9C1\uC870","Reed Loom",4,"forest","hook",2.8,"\uC804\uC9C4\uD558\uBA70 \uAC08\uACE0\uB9AC \uB0A0\uC774 \uAD50\uCC28\uD569\uB2C8\uB2E4.","moving channel","sweep"],["driftglass","\uC720\uBE59 \uB4F1\uB300","Driftglass Beacon",17,"frost","comet",3,"\uC774\uB3D9\uD558\uB294 \uB4F1\uB300\uAC00 \uD30C\uD3B8\uC744 \uBFCC\uB9AC\uACE0 \uC885\uC810\uC5D0\uC11C \uAC1C\uD654\uD569\uB2C8\uB2E4.","moving emitter","fragment"],["cinderbeds","\uC7BF\uBE5B \uC528\uC557\uBC2D","Ashseed Garden",7,"blood","bud",2.8,"\uD734\uBA74 \uC528\uC557\uC774 \uCC28\uB840\uB85C \uD130\uC9C0\uBA70 \uB2E4\uC74C \uC528\uC557\uC744 \uAE68\uC6C1\uB2C8\uB2E4.","chain dormant seeds","detonate"],["chimes","\uD669\uB3D9 \uBCC4\uC885","Brass Chimes",5,"sun","chime",3,"\uC885 \uBAA8\uC591 \uCD94\uB4E4\uC774 \uB098\uC120\uC744 \uADF8\uB9AC\uBA70 \uBA40\uC5B4\uC9D1\uB2C8\uB2E4.","expanding spiral","resonate"],["spindle","\uB9E5\uB3D9 \uBB3C\uB808","Pulse Spindle",9,"moon","star",3.2,"\uC804\uC9C4\uD558\uB294 \uD68C\uC804\uCD95\uC5D0\uC11C \uB9AC\uB4EC\uC5D0 \uB9DE\uCDB0 \uBCC4\uC744 \uBC1C\uC0AC\uD569\uB2C8\uB2E4.","periodic trigger","trigger"],["seedbow","\uAC08\uB9BC\uAF43 \uD65C","Forkbloom",13,"venom","hook",2.4,"\uBAA9\uD45C\uC810\uC5D0\uC11C \uAF43\uBD09\uC624\uB9AC\uAC00 \uAC08\uB77C\uC838 \uB0AB\uB0A0\uC774 \uD37C\uC9D1\uB2C8\uB2E4.","impact split","split"],["kiln","\uAC78\uC5B4\uAC00\uB294 \uAC00\uB9C8","Walking Kiln",12,"ember","bud",3.6,"\uAC78\uC74C\uC744 \uB530\uB77C \uBD88\uC528\uC758 \uC6D0\uC774 \uC774\uB3D9\uD569\uB2C8\uB2E4.","moving aura","burn"],["relay","\uB3C4\uC120 \uBC14\uB298","Relay Needle",5,"thunder","comet",2.3,"\uCCAB \uBC14\uB298\uC774 \uB2FF\uC73C\uBA74 \uC804\uB958\uAC00 \uC8FC\uBCC0 \uD45C\uC2DD\uC744 \uC774\uC5B4 \uAC11\uB2C8\uB2E4.","hit relay","jump"],["ram","\uD30C\uB3C4\uC1C4\uAE30","Tide Ram",1,"tide","hook",1.6,"\uD30C\uB3C4 \uC410\uAE30\uAC00 \uB3CC\uC9C4\uD574 \uB05D\uC5D0\uC11C \uBB3C\uACB0\uC744 \uC77C\uC73C\uD0B5\uB2C8\uB2E4.","rush and stagger","stagger"],["sleet","\uC720\uB9AC\uBE44 \uC815\uC6D0","Glassrain Court",20,"frost","chime",3.6,"\uBC14\uB2E5 \uBB38\uC591 \uC548\uC5D0 \uC720\uB9AC \uC885\uC774 \uC5C7\uAC08\uB824 \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4.","slow field","chill"],["sunpod","\uD574\uC528 \uC810\uD654","Sunpod Ignition",1,"ember","bud",2.5,"\uC751\uCD95\uD55C \uBD88\uC528\uAC00 \uD0C4\uB3C4\uB97C \uB530\uB77C\uAC00\uBA70 \uD3ED\uBC1C\uD569\uB2C8\uB2E4.","charged projectile","burst"],["haven","\uACB9\uC78E \uD53C\uB09C\uCC98","Folded Haven",8,"sun","hook",3.4,"\uACB9\uC78E\uC774 \uCC28\uB840\uB85C \uB2EB\uD600 \uC2DC\uC804\uC790\uB97C \uAC10\uC309\uB2C8\uB2E4.","temporary protection","guard"],["ink","\uBA39\uBE5B \uB9E4\uB4ED","Ink Knot",3,"void","bud",2.1,"\uC5B4\uB460\uC758 \uC138 \uAC00\uB2E5\uC774 \uD55C \uC9C0\uC810\uC73C\uB85C \uC218\uB834\uD569\uB2C8\uB2E4.","converge","bind"],["moths","\uB2EC\uC2E4 \uC815\uCC30\uB300","Moonthread Scouts",7,"moon","comet",3.6,"\uB0A0\uAC1C \uB2EC\uB9B0 \uB4F1\uBD88\uC774 \uB5A0\uC62C\uB77C \uC791\uC740 \uBCC4\uC744 \uC5F0\uC18D \uBC1C\uC0AC\uD569\uB2C8\uB2E4.","summon and volley","assist"]],Re=e=>dn.find(t=>t[0]===e),Me=2*Math.PI,{sin:fe,cos:St}=Math,Kr=e=>["driftglass","spindle","seedbow","relay","moths"].includes(e);function Qr(e,t){let i=e.shots,n=e.mode,r=t/Math.max(1,i-1);if(n==="driftglass"){let a=t<=Math.floor(i*.65)?.15+.48*(t-1)/Math.max(1,Math.floor(i*.65)):.64;return t?[a,a+.19]:[.1,.64]}if(n==="spindle"||n==="moths"){let a=.22+.45*(t-1)/Math.max(1,i-2);return t?[a,a+.18]:[.08,.86]}if(n==="seedbow")return t?[.46,.81]:[.1,.46];if(n==="relay")return t?[.35+.46*(t-1)/(i-1),.35+.46*t/(i-1)]:[.1,.35];if(n==="cinderbeds"){let a=.08+.7*t/i;return[a,a+.7/i]}if(n==="sleet"){let a=.1+.49*r;return[a,a+.23]}return n==="ram"?[.19,.57]:n==="sunpod"?[.32,.7]:[.1,.82]}function xd(e,t){let i=Math.max(0,Math.min(1,(t-.1)/.72)),n=e.mode==="ram"?Math.min(1,Math.max(0,(t-.19)/.38))**.65:["loom","kiln","spindle"].includes(e.mode)?i:0,r=e.heading*Math.PI/180;return[e.range*n*fe(r),0,-e.range*n*St(r)]}function Md(e,t,i){let{mode:n,range:r,shots:a,radius:o,altitude:c}=e,l=Me*t/a,s=Me*(t-1)/Math.max(1,a-1),u=fe(Math.PI*i),h=0,d=1.12,m=-r*i,f=(v,_,x=0)=>{h=v*fe(_),m=x-v*St(_)};if(n==="loom"&&(f(o*(.7+.3*u),l+Me*i*2.5,-r*i),d+=.47*fe(l+Me*i*2)),n==="driftglass"&&t){let v=(Qr(e,t)[0]-.1)/.54;f(o*1.6*i,t*2.4,-r*v),d+=.52*u*fe(t*3.1)}if(n==="cinderbeds"&&(h=o*fe(t*2.4),m=-r*(t+1)/a,d=.18+.38*i),n==="chimes"&&(f(o*(.15+1.65*i),l+Me*1.85*i),d+=.34*fe(l+i*Me)),n==="spindle"||n==="moths"){let v=_=>n==="moths"?[1.2*St(Me*_),1.3+1.1*fe(_*Math.PI),.9*fe(Me*_)]:[0,1.12,-r*Math.max(0,Math.min(1,(_*.78-.02)/.72))];if(!t)[h,d,m]=v(i);else{let[_,x,y]=v((Qr(e,t)[0]-.08)/.78);h=_+(n==="moths"?o*fe(t*2.4)-_:o*1.5*fe(s))*i,m=y+(n==="moths"?-r-y:-o*1.5*St(s))*i,d=x*(1-i)+i+.44*u}}if(n==="seedbow"&&t&&(f(o*1.65*i,s,-r),d+=.56*u),n==="kiln"&&(f(o*(1+.07*fe(i*Me*4)),l+Me*i,-r*i),d=.35+.23*fe(3*l+Me*3*i)),n==="relay"){let v=y=>y<0?[0,0]:y===0?[0,-r]:[o*fe(y*2.4),-r+o*St(y*2.4)],_=v(t-1),x=v(t);h=_[0]+(x[0]-_[0])*i,m=_[1]+(x[1]-_[1])*i}n==="ram"&&(m=-r*i**.65),n==="sleet"&&(f(o*Math.sqrt(t/a),t*2.39996,-r),h+=.5*(1-i),d=c*(1-i*i)),n==="sunpod"&&(d=1.12*(1-i)+4*c*i*(1-i)),n==="haven"&&(f(o*(1-.44*u),l+Me*.27*i),d+=.54*u),n==="ink"&&(f(o*u,l+Me*i,-r*i),d+=.52*u*fe(l+Me*i));let p=e.heading*Math.PI/180;return[h*St(p)-m*fe(p),d,m*St(p)+h*fe(p)]}function bd(e,t){let i=e.mode;return{parentShot:t&&Kr(i)?i==="relay"?t:1:t&&i==="cinderbeds"?t:null,intent:Re(i)[7],phase:Kr(i)&&!t?"source":Re(i)[8]}}var mn=[...dn.map(e=>e.slice(0,4)),["bolt","\uC804\uBC29 \uBC1C\uC0AC","Straight bolt",1],["fan","\uBD80\uCC44\uAF34 \uC77C\uC81C \uC0AC\uACA9","Fan volley",7],["burst","\uC5F0\uC18D \uC0AC\uACA9","Rapid volley",6],["rain","\uD654\uC0B4\uBE44","Arrow rain",14],["meteor","\uC6B4\uC11D \uB099\uD558","Meteor fall",1],["storm","\uB099\uB8B0 \uC9C0\uB300","Storm field",9],["nova","\uC2DC\uC804\uC790 \uC911\uC2EC \uD655\uC0B0","Radial burst",16],["spiral","\uD68C\uC624\uB9AC \uD655\uC0B0","Spiral burst",12],["ring","\uCDA9\uACA9\uD30C \uACE0\uB9AC","Shock ring",1],["arc","\uD3EC\uBB3C\uC120 \uD3ED\uD0C4","Lobbed bombs",3],["return","\uADC0\uD658 \uCE7C\uB0A0","Returning blades",5],["seek","\uC720\uB3C4\uD0C4 \uC218\uB834","Converging bolts",6],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning",5],["twin","\uC774\uC911 \uB098\uC120","Double helix",2],["beam","\uC9D1\uC911 \uAD11\uC120","Focused beam",1],["sweep","\uBD80\uCC44\uAF34 \uAD11\uC120","Sweeping rays",3],["wall","\uC804\uBC29 \uC7A5\uBCBD","Rising wall",9],["spikes","\uC9C0\uBA74 \uAC00\uC2DC \uC5F0\uC1C4","Spike line",10],["orbit","\uACF5\uC804 \uCE7C\uB0A0","Orbiting blades",8],["pull","\uC911\uB825 \uD761\uC785","Gravity well",14],["heal","\uD68C\uBCF5\uC758 \uC0D8","Healing spring",10],["ward","\uBCF4\uD638 \uACB0\uACC4","Protective ward",1],["dash","\uB3CC\uC9C4 \uC794\uC0C1","Dash echoes",5],["leap","\uB3C4\uC57D \uAC15\uD0C0","Leaping smash",1],["slash","\uC804\uBC29 \uAC80\uACA9","Crescent cut",3],["whirl","\uD68C\uC804 \uBCA0\uAE30","Whirlwind",4],["wave","\uD30C\uB3C4 \uC804\uC9C4","Rolling wave",9],["mine","\uC9C0\uB8B0 \uC5F0\uC1C4","Mine field",7],["vortex","\uC0C1\uC2B9 \uD1A0\uB124\uC774\uB3C4","Rising cyclone",12],["drain","\uC0DD\uBA85\uB825 \uD761\uC218","Siphon",8],["satellite","\uC704\uC131 \uD3EC\uACA9","Satellite fire",6],["crossfire","\uC2ED\uC790 \uD3EC\uC704 \uC0AC\uACA9","Crossfire",4]],Ji=[["ember","\uBD88\uAF43","Ember","#ff491e","#ffcf60"],["frost","\uC11C\uB9AC","Frost","#48bfff","#cefaff"],["thunder","\uB1CC\uC804","Thunder","#8552ff","#65faff"],["forest","\uC0DD\uBA85","Verdant","#26ed86","#fff18a"],["void","\uACF5\uD5C8","Void","#8753ff","#fd62db"],["sun","\uC131\uAD11","Sun","#ffa828","#fffaca"],["blood","\uD608\uAE30","Blood","#ed1839","#ff9165"],["venom","\uB9F9\uB3C5","Venom","#9bff35","#15c690"],["tide","\uD574\uC77C","Tide","#125aff","#52ffff"],["moon","\uC6D4\uAD11","Moon","#c480ff","#b2ecff"]],en={shots:[1,24],range:[1,20],altitude:[1,15],angle:[0,360],heading:[-180,180],delay:[0,.32],radius:[.2,6]};function $i(e){if(!e||!mn.some(([t])=>t===e.mode)||!Ji.some(([t])=>t===e.theme)||!Number.isInteger(e.shots))throw Error("Invalid cast mode, theme or shots");if(Re(e.mode)&&e.shots!==Re(e.mode)[3])throw Error("This choreography requires "+Re(e.mode)[3]+" tracks");if(e.mode==="chain"&&e.shots>12)throw Error("Chain supports 1\u201312 links");for(let[t,[i,n]]of Object.entries(en))if(!Number.isFinite(e[t])||e[t]<i||e[t]>n)throw Error(t+" must be "+i+"\u2013"+n);if(Object.keys(e).some(t=>!["mode","theme",...Object.keys(en)].includes(t)))throw Error("Unknown cast option")}var Ae=2*Math.PI,Ui=Math.PI/180,mt=e=>Math.max(0,Math.min(1,e));function fn(e,t){if(Re(e.mode))return Qr(e,t);let i=e.shots===1?0:t/(e.shots-1);if(e.mode==="chain")return[.14+.56*t/e.shots,.14+.56*(t+1)/e.shots];let n=.14+e.delay*i;return[n,n+.56-(e.shots>1?e.delay*.65:0)]}function Pe(e,t,i){if(Re(e.mode))return Md(e,t,i);let{mode:n,range:r,altitude:a,shots:o,radius:c}=e,l=o===1?0:t/(o-1)-.5,s=Ae*t/o,u=l*e.angle*Ui,h=Math.sin(Math.PI*i),d=i*i,m=Math.sin,f=Math.cos,p=0,v=1.1,_=-r*i,x=(A,g,b=0)=>{p=A*m(g),_=-A*f(g)+b},y=A=>{let g=A*2.39996;x(c*Math.sqrt(A/o),g,-r)};switch(n){case"bolt":case"beam":p=2*l*c*i;break;case"burst":p=l*.45*h,v+=.3*m(t*2)*h;break;case"fan":x(r*i,u);break;case"rain":case"storm":case"meteor":y(t),v=a*(1-d),n==="meteor"&&(p-=r*.42*(1-i));break;case"nova":x(r*i,s);break;case"spiral":x(r*i,s+Ae*i),v+=h;break;case"ring":_=0,v=.1;break;case"arc":p=c*2*l*i,v=1.1*(1-i)+4*a*i*(1-i);break;case"return":x(r*h,u),p+=m(Ae*i)*c*.54;break;case"seek":p=2*c*l*h*2,v+=h*(.6+a*(.5+l)*.48);break;case"chain":{let A=w=>w===0?[0,0]:[w===o?0:(w%2?1:-1)*c,-r*w/o],g=A(t),b=A(t+1);p=g[0]+(b[0]-g[0])*i,_=g[1]+(b[1]-g[1])*i;break}case"twin":p=c*h*m(s+2*Ae*i),v+=c*.5*h*f(s+2*Ae*i);break;case"sweep":x(r,(i-.5+l*.4)*e.angle*Ui);break;case"wall":p=c*2*l,_=-r,v=a*i*.55;break;case"spikes":_=-r*(t+1)/o,v=a*.5*h;break;case"orbit":x(c,s+Ae*i),v+=.35*m(s+Ae*i);break;case"pull":x(r*(1-i),s+i*3,-r);break;case"heal":x(c*(1-.7*i),s+i*2),v=a*i;break;case"ward":_=0,v=1.2;break;case"dash":_=-r*(1-(1-i)**3),v=.75;break;case"leap":v=1-i+4*a*i*(1-i);break;case"slash":x(c,(i-.5)*e.angle*Ui),v+=l+.54*f(Math.PI*i);break;case"whirl":x(c,s+Ae*i*2),v+=.55*m(s+Ae*i*2);break;case"wave":p=2*c*l,v=.3+1.6*Math.abs(m(Ae*i+l*2));break;case"mine":y(t),v=.15+.3*h;break;case"vortex":x(c*(.25+i),s+Ae*i*2,-r),v=i*a;break;case"drain":_=-r*(1-i),p=c*h*m(s+Ae*i),v+=h*f(s+Ae*i);break;case"satellite":p=f(s)*c*(1-i),v+=a*(1-i),_+=m(s)*c*(1-i);break;case"crossfire":x(c*2*(1-i),s,-r);break}let M=e.heading*Ui;return[p*f(M)-_*m(M),v,_*f(M)+p*m(M)]}function Sd(e){if(!e.cast)throw Error("Requires a staged cast");let t=e.cast;return $i(t),Array.from({length:t.shots},(i,n)=>{let[r,a]=fn(t,n);return{shot:n+1,...Re(t.mode)?bd(t,n):{},launchSeconds:r*e.duration,endSeconds:a*e.duration,from:Pe(t,n,0),to:Pe(t,n,1),samples:Array.from({length:33},(o,c)=>Pe(t,n,c/32))}})}var Vs={forms:[["nova","\uC11C\uB9AC\uC758 \uBB38","Frost gate"],["slash","\uC6D4\uAD11 \uCC38\uACA9","Lunar slash"],["fire","\uD0DC\uC591 \uD3ED\uBC1C","Solar burst"],["bolt","\uB1CC\uC804 \uAC15\uD0C0","Thunder strike"],["heal","\uC0DD\uBA85\uC758 \uCD95\uBCF5","Bloom"],["void","\uC2EC\uC5F0\uC758 \uC18C\uC6A9\uB3CC\uC774","Vortex"],["shield","\uD669\uAE08 \uBC29\uBCBD","Aegis"],["comet","\uD61C\uC131 \uB099\uD558","Meteor"],["blade","\uC9C8\uD48D \uC5F0\uACA9","Cross cut"],["star","\uBCC4\uBE5B \uC12C\uAD11","Star flare"]],motions:[["still","\uACE0\uC815","Still"],["sweep","\uD6A1\uB2E8","Sweep"],["fall","\uAC15\uD558","Fall"],["rise","\uC0C1\uC2B9","Rise"],["orbit","\uACF5\uC804","Orbit"],["dash","\uB3CC\uC9C4","Dash"],["spiral","\uB098\uC120","Spiral"],["pulse","\uB9E5\uB3D9","Pulse"],["spin","\uD68C\uC804","Spin"],["arc","\uD3EC\uBB3C\uC120","Arc"],["forward","\uC9C1\uC120 \uBC1C\uC0AC","Forward"],["fan","\uBD80\uCC44\uAF34 \uBC1C\uC0AC","Fan"],["radial","\uBC29\uC0AC\uD615 \uD655\uC0B0","Radial"],["meteor","\uBA54\uD14C\uC624","Meteor strike"],["rain","\uC720\uC131\uC6B0","Meteor shower"],["beam","\uAD00\uD1B5 \uAD11\uC120","Beam"],["chain","\uC5F0\uC1C4 \uBC88\uAC1C","Chain lightning"],["implosion","\uACF5\uAC04 \uD761\uC785","Implosion"],["wave","\uCDA9\uACA9\uD30C","Shockwave"],["spikes","\uC9C0\uBA74 \uAC00\uC2DC","Earth spikes"]],elements:[["steam","\uC99D\uAE30 \uD3ED\uD48D","Steam"],["plasma","\uB1CC\uC5FC","Plasma"],["eclipse","\uD751\uC5FC","Eclipse"],["bloom","\uD64D\uB828","Ember bloom"],["storm","\uBE59\uB8B0","Frost storm"],["obsidian","\uD751\uBE59","Black ice"],["lotus","\uC124\uB828","Snow lotus"],["rift","\uACF5\uD5C8\uB8B0","Rift"],["thorn","\uAC00\uC2DC \uBC88\uAC1C","Thunder thorn"],["venom","\uB3C5\uBB34","Venom"]],genres:[["summon","\uC18C\uD658 RPG","Summoner RPG"],["arena","MOBA","MOBA"],["martial","\uBB34\uD611","Wuxia"],["fighter","\uB300\uC804 \uACA9\uD22C","Fighting"],["defense","\uD0C0\uC6CC \uB514\uD39C\uC2A4","Tower defense"],["tactics","\uC804\uC220 \uC804\uB7B5","Tactics"],["scifi","SF \uC288\uD130","Sci-fi shooter"],["bullet","\uD0C4\uB9C9 \uC288\uD305","Bullet hell"],["rogue","\uB85C\uADF8\uB77C\uC774\uD06C","Roguelike"],["cards","\uB371\uBE4C\uB529","Deck builder"],["puzzle","\uD37C\uC990","Puzzle"],["rhythm","\uB9AC\uB4EC","Rhythm"],["racing","\uB808\uC774\uC2F1","Racing"],["sports","\uC2A4\uD3EC\uCE20","Sports"],["platform","\uD50C\uB7AB\uD3EC\uBA38","Platformer"],["survival","\uC0DD\uC874 \xB7 \uC81C\uC791","Survival crafting"],["cozy","\uB18D\uC7A5 \xB7 \uC0DD\uD65C","Farming sim"],["horror","\uACF5\uD3EC \xB7 \uC7A0\uC785","Stealth horror"],["nature","\uC6D0\uC18C \uB9C8\uBC95","Elemental magic"],["raid","\uD611\uB3D9 \uB808\uC774\uB4DC","Co-op raid"]],entries:[{genre:"summon",ko:"\uC815\uB839 \uC18C\uD658",en:"Wisp circle",motion:"wisp",color:"#b48aff",finish:"nova",number:0},{genre:"summon",ko:"\uC218\uD638 \uACE8\uB818",en:"Stone sentinel",motion:"sentinel",color:"#b48aff",finish:"shield",number:1},{genre:"summon",ko:"\uD658\uC601 \uB098\uBE44\uB5BC",en:"Phantom flock",motion:"flock",color:"#b48aff",finish:"vortex",number:2},{genre:"summon",ko:"\uC131\uBB3C \uAC15\uB9BC",en:"Sacred relic",motion:"relic",color:"#b48aff",finish:"heal",number:3},{genre:"summon",ko:"\uC6A9\uC758 \uC2B9\uCC9C",en:"Sky serpent",motion:"wyrm",color:"#b48aff",finish:"spiral",number:4},{genre:"arena",ko:"\uAC08\uACE0\uB9AC \uACAC\uC778",en:"Grapple",motion:"hook",color:"#50e2cb",finish:"return",number:5},{genre:"arena",ko:"\uC9C1\uC120 \uC18D\uBC15",en:"Lane snare",motion:"lane",color:"#50e2cb",finish:"slow",number:6},{genre:"arena",ko:"\uAC70\uC810 \uC7A5\uC545",en:"Capture zone",motion:"dome",color:"#50e2cb",finish:"wave",number:7},{genre:"arena",ko:"\uACF5\uAC04 \uAD50\uD658",en:"Position swap",motion:"switchgate",color:"#50e2cb",finish:"cross",number:8},{genre:"arena",ko:"\uC0DD\uBA85 \uC5F0\uACB0",en:"Life tether",motion:"tether",color:"#50e2cb",finish:"heal",number:9},{genre:"martial",ko:"\uC5B4\uAC80\uC9C4",en:"Sword array",motion:"swords",color:"#ffc25e",finish:"radial",number:10},{genre:"martial",ko:"\uC5F0\uD654\uC7A5",en:"Lotus palm",motion:"lotuspalm",color:"#ffc25e",finish:"wave",number:11},{genre:"martial",ko:"\uC77C\uC12C",en:"Flash cut",motion:"pierce",color:"#ffc25e",finish:"dash",number:12},{genre:"martial",ko:"\uAE30\uACF5\uD0C4",en:"Chi shot",motion:"qi",color:"#ffc25e",finish:"forward",number:13},{genre:"martial",ko:"\uBD09\uC778 \uBD80\uC801",en:"Sealing talisman",motion:"seal",color:"#ffc25e",finish:"curse",number:14},{genre:"fighter",ko:"\uC2B9\uB8E1\uACA9",en:"Rising uppercut",motion:"uppercut",color:"#ff755d",finish:"rise",number:15},{genre:"fighter",ko:"\uBC18\uACA9",en:"Counter",motion:"counter",color:"#ff755d",finish:"shield",number:16},{genre:"fighter",ko:"\uC5F0\uC18D \uAD8C\uACA9",en:"Fist barrage",motion:"barrage",color:"#ff755d",finish:"salvo",number:17},{genre:"fighter",ko:"\uB0B4\uB824\uCC0D\uAE30",en:"Axe kick",motion:"heel",color:"#ff755d",finish:"spikes",number:18},{genre:"fighter",ko:"\uBB34\uAE30 \uCDA9\uB3CC",en:"Weapon clash",motion:"clash",color:"#ff755d",finish:"cross",number:19},{genre:"defense",ko:"\uC790\uB3D9 \uD3EC\uD0D1",en:"Auto turret",motion:"turret",color:"#ffbb53",finish:"salvo",number:20},{genre:"defense",ko:"\uAC10\uC751 \uC9C0\uB8B0",en:"Proximity mine",motion:"mine",color:"#ffbb53",finish:"wave",number:21},{genre:"defense",ko:"\uC804\uACA9 \uCCA0\uB9DD",en:"Shock fence",motion:"fence",color:"#ffbb53",finish:"shock",number:22},{genre:"defense",ko:"\uD1B1\uB2C8 \uB36B",en:"Jaw trap",motion:"trap",color:"#ffbb53",finish:"stun",number:23},{genre:"defense",ko:"\uC99D\uD3ED \uC7A5\uCE58",en:"Amplifier",motion:"beacon",color:"#ffbb53",finish:"guard",number:24},{genre:"tactics",ko:"\uACA9\uC790 \uD3ED\uACA9",en:"Tile strike",motion:"gridstrike",color:"#6aacff",finish:"meteor",number:25},{genre:"tactics",ko:"\uC9D1\uACB0 \uAE43\uBC1C",en:"Rally flag",motion:"rally",color:"#6aacff",finish:"powerup",number:26},{genre:"tactics",ko:"\uBC29\uBCBD \uC804\uAC1C",en:"Barricade",motion:"bastion",color:"#6aacff",finish:"shield",number:27},{genre:"tactics",ko:"\uC591\uC775 \uD3EC\uC704",en:"Pincer",motion:"flank",color:"#6aacff",finish:"cross",number:28},{genre:"tactics",ko:"\uBCF4\uAE09 \uB099\uD558",en:"Supply drop",motion:"supply",color:"#6aacff",finish:"heal",number:29},{genre:"scifi",ko:"\uC804\uC790\uAE30\uD3EC",en:"Railgun",motion:"railgun",color:"#52f6ff",finish:"beam",number:30},{genre:"scifi",ko:"\uB4DC\uB860 \uD3B8\uB300",en:"Drone squadron",motion:"drone",color:"#52f6ff",finish:"parallel",number:31},{genre:"scifi",ko:"\uC57D\uC810 \uD0D0\uC0C9",en:"Target scanner",motion:"scan",color:"#52f6ff",finish:"bolt",number:32},{genre:"scifi",ko:"\uC6DC\uD640 \uB3C4\uC57D",en:"Wormhole",motion:"wormhole",color:"#52f6ff",finish:"dash",number:33},{genre:"scifi",ko:"\uADA4\uB3C4 \uD3EC\uACA9",en:"Orbital lance",motion:"orbitallance",color:"#52f6ff",finish:"meteor",number:34},{genre:"bullet",ko:"\uC7A5\uBBF8 \uD0C4\uB9C9",en:"Rose barrage",motion:"rosette",color:"#fa79f1",finish:"radial",number:35},{genre:"bullet",ko:"\uACA9\uC790 \uD0C4\uB9C9",en:"Lattice rain",motion:"lattice",color:"#fa79f1",finish:"parallel",number:36},{genre:"bullet",ko:"\uD64D\uCC44 \uAC1C\uD3D0",en:"Iris gate",motion:"iris",color:"#fa79f1",finish:"vortex",number:37},{genre:"bullet",ko:"\uD30C\uB3C4 \uD0C4\uB9C9",en:"Woven bullets",motion:"weave",color:"#fa79f1",finish:"helix",number:38},{genre:"bullet",ko:"\uC2DC\uACC4\uCD94 \uD0C4\uB9C9",en:"Clock sweep",motion:"clock",color:"#fa79f1",finish:"spin",number:39},{genre:"rogue",ko:"\uC6B4\uBA85\uC758 \uC8FC\uC0AC\uC704",en:"Fate dice",motion:"dice",color:"#b7e774",finish:"star",number:40},{genre:"rogue",ko:"\uC704\uC131 \uCE7C\uB0A0",en:"Saw satellites",motion:"satellite",color:"#b7e774",finish:"orbit",number:41},{genre:"rogue",ko:"\uBCF4\uBB3C \uBD84\uCD9C",en:"Loot shower",motion:"treasure",color:"#b7e774",finish:"rain",number:42},{genre:"rogue",ko:"\uC720\uBB3C \uC7AC\uC870\uD569",en:"Relic reroll",motion:"reroll",color:"#b7e774",finish:"spin",number:43},{genre:"rogue",ko:"\uC601\uD63C \uC218\uD655",en:"Soul harvest",motion:"reap",color:"#b7e774",finish:"implosion",number:44},{genre:"cards",ko:"\uCE74\uB4DC \uBF51\uAE30",en:"Card draw",motion:"drawcard",color:"#fbb171",finish:"rise",number:45},{genre:"cards",ko:"\uD328 \uD3BC\uCE58\uAE30",en:"Fan hand",motion:"fanhand",color:"#fbb171",finish:"fan",number:46},{genre:"cards",ko:"\uCE74\uB4DC \uC18C\uAC01",en:"Exhaust",motion:"burncard",color:"#fbb171",finish:"burn",number:47},{genre:"cards",ko:"\uCE74\uB4DC \uC735\uD569",en:"Card merge",motion:"combine",color:"#fbb171",finish:"wave",number:48},{genre:"cards",ko:"\uD328 \uAD50\uCCB4",en:"Discard",motion:"discard",color:"#fbb171",finish:"vortex",number:49},{genre:"puzzle",ko:"3\uAC1C \uC5F0\uACB0",en:"Match three",motion:"match",color:"#81dbff",finish:"star",number:50},{genre:"puzzle",ko:"\uAC00\uB85C\uC904 \uC81C\uAC70",en:"Row clear",motion:"rowclear",color:"#81dbff",finish:"beam",number:51},{genre:"puzzle",ko:"\uBE14\uB85D \uB099\uD558",en:"Gravity drop",motion:"gravity",color:"#81dbff",finish:"fall",number:52},{genre:"puzzle",ko:"\uBE14\uB85D \uAD50\uD658",en:"Tile swap",motion:"swap",color:"#81dbff",finish:"cross",number:53},{genre:"puzzle",ko:"\uC5F0\uC1C4 \uC18C\uAC70",en:"Cascade",motion:"cascade",color:"#81dbff",finish:"chain",number:54},{genre:"rhythm",ko:"\uBE44\uD2B8 \uD310\uC815",en:"Beat pulse",motion:"beat",color:"#ff87c6",finish:"wave",number:55},{genre:"rhythm",ko:"\uC74C\uB7C9 \uC99D\uD3ED",en:"Equalizer",motion:"equalizer",color:"#ff87c6",finish:"spikes",number:56},{genre:"rhythm",ko:"\uD654\uC74C",en:"Chord",motion:"chord",color:"#ff87c6",finish:"parallel",number:57},{genre:"rhythm",ko:"\uB871 \uB178\uD2B8",en:"Hold note",motion:"holdnote",color:"#ff87c6",finish:"beam",number:58},{genre:"rhythm",ko:"\uBC15\uC790 \uAC00\uC18D",en:"Tempo shift",motion:"tempo",color:"#ff87c6",finish:"haste",number:59},{genre:"racing",ko:"\uB2C8\uD2B8\uB85C \uBD84\uC0AC",en:"Nitro jets",motion:"nitro",color:"#ff7352",finish:"dash",number:60},{genre:"racing",ko:"\uB4DC\uB9AC\uD504\uD2B8",en:"Drift",motion:"drift",color:"#ff7352",finish:"arc",number:61},{genre:"racing",ko:"\uC2AC\uB9BD\uC2A4\uD2B8\uB9BC",en:"Slipstream",motion:"slipstream",color:"#ff7352",finish:"forward",number:62},{genre:"racing",ko:"\uC624\uC77C \uD2B8\uB7A9",en:"Oil slick",motion:"oil",color:"#ff7352",finish:"slow",number:63},{genre:"racing",ko:"\uAC00\uC18D \uBC1C\uD310",en:"Boost pad",motion:"boostpad",color:"#ff7352",finish:"haste",number:64},{genre:"sports",ko:"\uAC10\uC544\uCC28\uAE30",en:"Curve shot",motion:"curveball",color:"#61ffc6",finish:"arc",number:65},{genre:"sports",ko:"\uAC15\uD0C0",en:"Power smash",motion:"slam",color:"#61ffc6",finish:"wave",number:66},{genre:"sports",ko:"\uC288\uD37C \uC138\uC774\uBE0C",en:"Goal save",motion:"saveball",color:"#61ffc6",finish:"shield",number:67},{genre:"sports",ko:"\uC0BC\uAC01 \uD328\uC2A4",en:"Triangle pass",motion:"pass",color:"#61ffc6",finish:"chain",number:68},{genre:"sports",ko:"\uD3EC\uBB3C\uC120 \uC29B",en:"Hoop shot",motion:"freethrow",color:"#61ffc6",finish:"lob",number:69},{genre:"platform",ko:"\uC774\uB2E8 \uC810\uD504",en:"Double jump",motion:"jump",color:"#65ccff",finish:"rise",number:70},{genre:"platform",ko:"\uBCBD\uCC28\uAE30",en:"Wall kick",motion:"wallkick",color:"#65ccff",finish:"bounce",number:71},{genre:"platform",ko:"\uC640\uC774\uC5B4 \uC774\uB3D9",en:"Zipline",motion:"zip",color:"#65ccff",finish:"dash",number:72},{genre:"platform",ko:"\uAE09\uAC15\uD558 \uCC29\uC9C0",en:"Ground pound",motion:"stomp",color:"#65ccff",finish:"spikes",number:73},{genre:"platform",ko:"\uC21C\uAC04 \uC774\uB3D9",en:"Blink",motion:"blink",color:"#65ccff",finish:"star",number:74},{genre:"survival",ko:"\uBAA8\uB2E5\uBD88",en:"Campfire",motion:"camp",color:"#eec983",finish:"burn",number:75},{genre:"survival",ko:"\uC790\uC6D0 \uCC44\uC9D1",en:"Gather",motion:"harvest",color:"#eec983",finish:"implosion",number:76},{genre:"survival",ko:"\uB2E8\uC870",en:"Forge",motion:"forge",color:"#eec983",finish:"wave",number:77},{genre:"survival",ko:"\uAD6C\uC870\uBB3C \uAC74\uC124",en:"Construction",motion:"build",color:"#eec983",finish:"guard",number:78},{genre:"survival",ko:"\uBAA8\uB798 \uD3ED\uD48D",en:"Sandstorm",motion:"weather",color:"#eec983",finish:"vortex",number:79},{genre:"cozy",ko:"\uC0C8\uC2F9 \uC131\uC7A5",en:"Sprout",motion:"sprout",color:"#88e694",finish:"heal",number:80},{genre:"cozy",ko:"\uBB3C\uC8FC\uAE30",en:"Watering",motion:"water",color:"#88e694",finish:"rain",number:81},{genre:"cozy",ko:"\uC5F4\uB9E4 \uC218\uD655",en:"Fruit harvest",motion:"orchard",color:"#88e694",finish:"rise",number:82},{genre:"cozy",ko:"\uB09A\uC2EF\uB300 \uC785\uC9C8",en:"Fishing bite",motion:"fish",color:"#88e694",finish:"wave",number:83},{genre:"cozy",ko:"\uAF43\uAC00\uB8E8 \uC218\uBD84",en:"Pollination",motion:"pollinate",color:"#88e694",finish:"fan",number:84},{genre:"horror",ko:"\uAC10\uC2DC \uC2DC\uC57C",en:"Vision cone",motion:"vision",color:"#d492fc",finish:"stun",number:85},{genre:"horror",ko:"\uBC1C\uC790\uAD6D \uCD94\uC801",en:"Footprints",motion:"footprint",color:"#d492fc",finish:"slow",number:86},{genre:"horror",ko:"\uC2EC\uC5F0\uC758 \uB208",en:"Watcher",motion:"eye",color:"#d492fc",finish:"curse",number:87},{genre:"horror",ko:"\uADF8\uB9BC\uC790 \uC740\uC2E0",en:"Shadow cloak",motion:"mist",color:"#d492fc",finish:"implosion",number:88},{genre:"horror",ko:"\uACBD\uBCF4 \uBC1C\uC0DD",en:"Alarm",motion:"alarm",color:"#d492fc",finish:"shock",number:89},{genre:"nature",ko:"\uD654\uC0B0 \uD3ED\uBC1C",en:"Eruption",motion:"volcano",color:"#72ebbb",finish:"rain",number:90},{genre:"nature",ko:"\uD574\uC77C",en:"Tidal wave",motion:"tsunami",color:"#72ebbb",finish:"wave",number:91},{genre:"nature",ko:"\uD68C\uC624\uB9AC",en:"Cyclone",motion:"tornado",color:"#72ebbb",finish:"vortex",number:92},{genre:"nature",ko:"\uBE59\uBCBD",en:"Ice wall",motion:"glacier",color:"#72ebbb",finish:"freeze",number:93},{genre:"nature",ko:"\uAC00\uC2DC \uB369\uAD74",en:"Grasping roots",motion:"roots",color:"#72ebbb",finish:"slow",number:94},{genre:"raid",ko:"\uB3C4\uB11B \uC7A5\uD310",en:"Donut zone",motion:"donut",color:"#ff9178",finish:"wave",number:95},{genre:"raid",ko:"\uBD80\uCC44\uAF34 \uC7A5\uD310",en:"Sector zone",motion:"sector",color:"#ff9178",finish:"fan",number:96},{genre:"raid",ko:"\uD53C\uD574 \uBD84\uB2F4",en:"Stack marker",motion:"stack",color:"#ff9178",finish:"guard",number:97},{genre:"raid",ko:"\uC0B0\uAC1C \uC720\uB3C4",en:"Spread markers",motion:"spreadout",color:"#ff9178",finish:"radial",number:98},{genre:"raid",ko:"\uC548\uC804 \uAD6C\uC5ED",en:"Safe tile",motion:"safespot",color:"#ff9178",finish:"shield",number:99}]},js=[...Vs.motions,["return","\uC655\uBCF5","Return"],["swap","\uC21C\uAC04 \uC774\uB3D9","Blink"],["swing","\uACE1\uC120","Curve"]],Gs=["glacier","basalt","hook","bud","chime","moth","sword","card","star","petal","cross","seal","nova","shards","helix","slash","orbit","beam","lightning","aegis","core","comet","embers"],wd=["\uBE59\uC8FC","\uC554\uD3B8","\uAC08\uACE0\uB9AC","\uC528\uBC29","\uD48D\uACBD","\uB2EC\uB098\uBC29","\uAC80","\uCE74\uB4DC","\uBCC4","\uAF43\uC78E","\uC2ED\uC790\uAC00","\uAC01\uC778","\uCDA9\uACA9\uD30C","\uACB0\uC815 \uD30C\uD3B8","\uB098\uC120","\uCC38\uACA9","\uADA4\uB3C4","\uAD11\uC120","\uBC88\uAC1C","\uBCF4\uD638\uB9C9","\uC911\uC2EC\uD575","\uD61C\uC131","\uBD88\uD2F0"],ke="#35e8ff",je="#ffb534",bt="#9974ff",Ut="#57ffb0",ni="#ff582d",zi="#ff5099",it="#eafaff";function Ge(e,t={}){return{type:e,color:ke,count:{glacier:13,basalt:18,hook:3,bud:1,chime:4,moth:1,sword:6,card:5,star:3,petal:10,cross:4,seal:1,nova:3,shards:18,helix:3,slash:2,orbit:12,beam:3,lightning:4,aegis:1,core:1,comet:4,embers:56}[e],size:1,height:0,tilt:0,yaw:0,spin:.5,start:0,end:1,enabled:!0,...t}}var Z=(e,t,i,n)=>Ge(e,{color:t,size:i,...n}),pn=[["Astral Bloom","\uC131\uC6B4 \uAC1C\uD654",[Z("seal",ke,1,{spin:.18}),Z("helix",bt,1.05),Z("orbit",ke,1,{tilt:23}),Z("shards",ke,.95,{count:15}),Z("core",it,.8,{height:1.35}),Z("embers",bt,1.05)]],["Emberfall","\uD654\uC5FC \uB099\uD558",[Z("seal",ni,1.05),Z("comet",je,1,{count:6}),Z("nova",ni,1.18,{start:.18}),Z("embers",je,1.35),Z("core",je,1.3,{start:.25})]],["Moon Sever","\uC6D4\uAD11 \uCC38\uACA9",[Z("slash",ke,1.25,{tilt:26}),Z("slash",it,1.12,{tilt:-35,count:1,spin:-.7}),Z("embers",ke,.85),Z("nova",bt,.95)]],["Thorn Citadel","\uAC00\uC2DC \uC131\uCC44",[Z("seal",Ut,.94),Z("shards",Ut,1.15,{count:24}),Z("shards",je,.58,{count:8}),Z("helix",Ut,.72),Z("embers",it,.84)]],["Storm Gate","\uD3ED\uD48D \uAD00\uBB38",[Z("seal",bt,1),Z("lightning",ke,1.15,{count:6}),Z("core",it,.75,{height:.75}),Z("nova",ke,1),Z("embers",bt,1)]],["Solar Lance","\uD0DC\uC591\uC758 \uCC3D",[Z("beam",je,1.1,{tilt:54}),Z("seal",je,.64,{tilt:54,height:1.1}),Z("orbit",ni,.72,{tilt:54}),Z("embers",it,.7)]],["Verdant Ward","\uC2E0\uB85D \uC218\uD638",[Z("aegis",Ut,1),Z("seal",Ut,.95),Z("orbit",je,1.04,{tilt:35}),Z("embers",Ut,1)]],["Violet Rift","\uBCF4\uB78F\uBE5B \uADE0\uC5F4",[Z("seal",bt,.94,{tilt:79,height:1.75}),Z("helix",zi,1,{tilt:70}),Z("core",bt,1.6,{height:1.4}),Z("embers",zi,1.2)]],["Dawn Spiral","\uC5EC\uBA85 \uB098\uC120",[Z("helix",je,1.25,{count:4}),Z("helix",zi,.78,{spin:-1}),Z("core",it,.7,{height:2.4}),Z("nova",zi,1.1)]],["Frost Crown","\uC11C\uB9AC \uC655\uAD00",[Z("seal",it,.85),Z("shards",ke,1.15,{count:10}),Z("aegis",ke,.72),Z("embers",it,1.2)]],["Binary Stars","\uC30D\uC131 \uADA4\uB3C4",[Z("orbit",je,1.05,{tilt:48}),Z("orbit",ke,1.05,{tilt:-48,spin:-.5}),Z("core",it,1.4,{height:1.5}),Z("embers",ke,.95)]],["Wildfire","\uB4E4\uBD88",[Z("nova",ni,1.25,{count:4}),Z("slash",je,.9,{count:3}),Z("shards",ni,.92),Z("embers",je,1.35,{count:80})]]];pn.push(["Icefall","\uBE59\uD558 \uADE0\uC5F4",[Z("glacier","#5da6ba",1.2,{count:10,spin:0}),Z("glacier","#acd3d5",.72,{count:16,spin:0,start:.08,yaw:17}),Z("basalt","#574d43",1.1,{count:30,spin:0}),Z("glacier","#c7e4f0",.39,{count:23,spin:0,start:.14}),Z("embers","#cbebf4",1.1,{count:78,finish:"ice",spin:.1})]],["Caldera","\uD654\uC0B0\uC554 \uBD84\uCD9C",[Z("basalt","#8f6750",1,{count:30,spin:0}),Z("glacier","#ff5613",.97,{count:11,spin:0,finish:"coal"}),Z("basalt","#ff5822",.6,{count:24,finish:"coal",spin:0}),Z("embers","#ff7722",1.2,{count:110,glow:1.7})]],["Iron Oath","\uAC15\uCCA0 \uC11C\uC57D",[Z("sword","#7d96a9",1.35,{count:7,spin:.23}),Z("sword","#c99659",.74,{count:5,finish:"brass",spin:-.22}),Z("basalt","#594638",.76,{count:23,spin:0}),Z("embers","#d9c5ab",.86,{count:39,finish:"brass"})]]);function pi(e=0){let[t,,i]=pn[e];return{version:1,name:t,duration:2.4,fps:24,seed:73+e,bloom:1.05,layers:structuredClone(i)}}function ce(e,t){if(!e)throw Error("Invalid "+t)}function is(e,t){ce(e&&typeof e=="object"&&Object.keys(e).every(i=>t.includes(i)),"fields")}var tn={size:[.05,4],count:[1,128],height:[-6,6],tilt:[-180,180],yaw:[-180,180],spin:[-4,4],start:[0,.99],end:[.01,1]};function Yt(e){is(e,["version","name","duration","fps","seed","bloom","cast","look","sun","exposure","vapor","layers"]),ce(e.look===void 0||["classic","studio"].includes(e.look),"look");for(let[i,n,r]of[["vapor",0,1],["sun",-180,180],["exposure",.2,2.5]])ce(e[i]===void 0||Number.isFinite(e[i])&&e[i]>=n&&e[i]<=r,i);e.cast!==void 0&&$i(e.cast),ce(e.version===1&&typeof e.name=="string"&&e.name.trim().length>0&&e.name.length<=80,"v1 name"),ce(Number.isFinite(e.duration)&&e.duration>=.25&&e.duration<=10,"duration 0.25\u201310"),ce(Number.isInteger(e.fps)&&e.fps>=6&&e.fps<=60,"fps 6\u201360"),ce(Number.isInteger(e.seed)&&e.seed>=0&&e.seed<2147483648,"seed"),ce(Number.isFinite(e.bloom)&&e.bloom>=0&&e.bloom<=3,"bloom"),ce(Array.isArray(e.layers)&&e.layers.length>=1&&e.layers.length<=16,"layers 1\u201316");let t=0;for(let[i,n]of e.layers.entries()){is(n,["type","color","enabled",...Object.keys(tn),"path","travel","role","finish","roughness","glow"]),ce(n.finish===void 0||gd.some(r=>r[0]===n.finish),"finish");for(let[r,a]of[["roughness",1],["glow",3]])ce(n[r]===void 0||Number.isFinite(n[r])&&n[r]>=0&&n[r]<=a,r);n.role!==void 0&&ce(e.cast&&["source","head","sparks","trail1","trail2","trail3","impact","mark","flash","link"].includes(n.role),"cast role"),ce(n.path===void 0||js.some(r=>r[0]===n.path),"motion"),ce(n.travel===void 0||Number.isFinite(n.travel)&&n.travel>=0&&n.travel<=4,"travel"),ce(Gs.includes(n.type)&&typeof n.enabled=="boolean","layer "+i+" type"),ce(typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color),"layer "+i+" color");for(let[r,[a,o]]of Object.entries(tn))ce(Number.isFinite(n[r])&&n[r]>=a&&n[r]<=o,"layer "+i+" "+r);ce(n.start<n.end&&Number.isInteger(n.count),"layer "+i+" time or count"),ce(n.count<=(["embers","shards"].includes(n.type)?128:["seal","aegis","core"].includes(n.type)?4:32),"layer "+i+" count"),n.enabled&&(t+=n.count)}return ce(t>=1&&t<=400,"enabled instances 1\u2013400"),{name:e.name,layers:e.layers.length,nodes:t,frames:Math.ceil(e.duration*e.fps),duration:e.duration}}function Cd(e,t){let i=e?.skills?.find(r=>r.id===t);ce(i,"skill ID");let n=pi({slash:2,blade:2,nova:0,fire:1,bolt:4,heal:6,shield:6,comet:1,star:10,void:7}[i.effect]??0);return n.name=i.name,n.layers[0].color=i.color,n.duration=Math.max(.25,Math.min(10,i.endMs/1e3)),Yt(n),n}var Fi=new I(0,1,0);function Ad(e,t,i,n,r){let a=n;n%=i.shots;let[o,c]=fn(i,n),l=t.role,s=l.startsWith("trail")?Number(l.at(-1))*.072:0,u=mt((r-o)/(c-o)-s),h=mt((r-c)/.2),d=Pe(i,n,1),m=Pe(i,n,u),f=Math.min(1,u*10,(1-u)*18),p=1,v=1,_=new Ze;if(l==="source")["loom","spindle","kiln","ram","haven"].includes(i.mode)?(m=xd(i,r),m[1]=t.type==="aegis"?1.17:t.type==="slash"?.92:.065,f=Math.min(1,r*8,(1-r)*7)):i.mode==="sleet"&&(m=Pe(i,0,1),m[1]=.05,f=Math.min(1,r*9,(1-r)*6)),t.type==="moth"&&(p=1+.23*Math.sin(54*r));else if(l==="sparks"){let y=Math.floor(a/i.shots),M=y*2.39996,A=(1.2+.38*Math.sin(y))*Math.sqrt(h),g=new I(Math.sin(M),.22+.33*(y%4),Math.cos(M));m=d.map((b,w)=>b+g.getComponent(w)*A),m[1]-=.6*h*h,f=Math.sin(Math.PI*h)**.55,p=.05,v=.32,_.setFromUnitVectors(Fi,g.normalize())}else if(s&&t.type==="beam"){let y=mt((r-o)/(c-o)-s+.072),M=new I(...Pe(i,n,y)).sub(new I(...m));p=.9,v=M.length()/(3.8*t.size),f=Math.min(1,y*20,(1-u)*12),M.lengthSq()>1e-10&&_.setFromUnitVectors(Fi,M.normalize())}else if(l==="mark")m=d,m[1]=.045,f=.65*Math.min(1,r*12,mt((c-r)*20));else if(l==="impact"||l==="flash")m=d,f=l==="impact"?Math.sqrt(h)*Math.min(1,(1-h)*5):Math.max(0,Math.sin(h*Math.PI))**.55,i.mode==="ring"&&l==="impact"&&(f*=i.range/2);else if(l==="link"){let y=i.mode==="storm"||i.mode==="chain"||i.mode==="relay"?Pe(i,n,0):[0,1.1,0],M=new I(...i.mode==="storm"?d:m).sub(new I(...y));v=M.length()/(t.type==="lightning"?3.2:3.8),p=1+.17*Math.sin(r*85+n),m=y,v>0&&_.setFromUnitVectors(Fi,M.normalize())}else if(l==="head"&&i.mode==="ring")f=u*i.range/2*Math.min(1,(1-u)*15);else if(t.type==="comet"||t.type==="sword"){let y=new I(...Pe(i,n,mt(u+.003))).sub(new I(...Pe(i,n,mt(u-.003))));y.lengthSq()>1e-12&&_.setFromUnitVectors(Fi,y.normalize()),t.type==="comet"&&(p=.25,v=i.mode==="meteor"?.46:.52)}l==="head"&&i.mode==="ward"&&(f*=i.radius/1.7),l==="head"&&n===0&&["driftglass","moths","spindle"].includes(i.mode)&&(f=0);let x=mt((r-t.start)/(t.end-t.start));f*=Math.min(1,x*30,(1-x)*30),e.position.set(...m),e.position.y+=t.height,e.quaternion.copy(_).multiply(new Ze().setFromEuler(new at(t.tilt*Math.PI/180,t.yaw*Math.PI/180+t.spin*6.283185*x,0))),e.scale.set(p,v,p).multiplyScalar(t.size).max(new I(.001,.001,.001)).multiplyScalar(Math.max(1e-6,f))}var Se=2*Math.PI,rs=Math.PI/180,Ye=(...e)=>new I(...e);function Ed(e,t){let i=[],n=[],r=(u,h)=>{i.push(...u),n.push(h,h,h)},a=(u,h,d,m,f=1,p=f)=>{r(u,f),r(h,f),r(d,p),r(u,f),r(d,p),r(m,p)},o=(u,h,d=0)=>[u*Math.cos(h),d,u*Math.sin(h)];function c(u,h,d=0,m=Se,f=0){let p=Math.ceil(120*m/Se);for(let v=0;v<p;v++){let _=d+m*v/p,x=d+m*(v+1)/p;a(o(u,_,f),o(u+h,_,f),o(u+h,x,f),o(u,x,f))}}function l(u,h,d){let m=Ye(...h).sub(Ye(...u)).normalize(),f=Math.abs(m.y)<.95?Ye(0,1,0):Ye(1,0,0),p=m.clone().cross(f).normalize().multiplyScalar(d),v=m.clone().cross(p);for(let _ of[p,v])a(Ye(...u).add(_).toArray(),Ye(...u).sub(_).toArray(),Ye(...h).sub(_).toArray(),Ye(...h).add(_).toArray())}if(e==="hook"){for(let u=0;u<36;u++){let h=(f,p)=>{let v=3.9*f,_=.84-.32*f-p*.27*Math.sin(Math.PI*f);return[_*Math.cos(v),_*Math.sin(v),.24*f]},d=u/36,m=(u+1)/36;a(h(d,0),h(d,1),h(m,1),h(m,0),.23+d*.7,.23+m*.7)}l([.84,0,0],[.33,-.68,0],.034)}else if(e==="bud"||e==="chime"){let u=e==="bud";for(let h=0;h<6;h++){let d=Se*h/6,m=u?.47:.39,f=o(m,d,0),p=o(m,d+Se/6,0),v=o(u?.12:.56,d+.25,-.46),_=o(u?.12:.56,d+.25+Se/6,-.46);l(f,p,.021),l(f,[0,.69,0],.024),l(f,v,.017),l(v,_,.018),a(f,p,_,v,.28,.07)}l([0,.68,0],[0,-.72,0],.061)}else if(e==="moth"){for(let u of[-1,1])for(let h of[-1,1]){let d=[0,0,0],m=[.49*u,.31*h,.18],f=[1.06*u,h*.74,-.09],p=[u*.78,h*.07,-.24];a(d,m,f,p,.09,.65),l(d,f,.018),l(f,p,.034),l(p,d,.014)}l([0,-.32,0],[0,.35,0],.09)}else if(e==="petal"){let u=(h,d)=>[.14+1.85*h,.62*h*h+.25*Math.sin(h*Math.PI),d*.34*Math.sin(h*Math.PI)];for(let h=0;h<24;h++){let d=h/24,m=(h+1)/24;a(u(d,1),u(d,-1),u(m,-1),u(m,1),.18+.7*d,.18+.7*m)}}else if(["sword","card","star","cross"].includes(e)){let u=(h,d,m,f,p)=>l([h,d,0],[m,f,0],p);if(e==="sword"){u(0,-.7,0,.7,.042),u(-.25,-.41,.25,-.41,.035);for(let h of[-1,1])u(h*.09,-.36,h*.09,.56,.015),u(h*.09,.56,0,.78,.015)}else if(e==="cross")u(0,-.35,0,.35,.063),u(-.25,.06,.25,.06,.063);else{if(e==="card")for(let d of[-1,1])u(-.32,.49*d,.32,.49*d,.021),u(.32*d,-.49,.32*d,.49,.021);let h=d=>{let m=d*Math.PI/5,f=(d%2?.32:1)*(e==="card"?.21:.59);return[Math.sin(m)*f,Math.cos(m)*f,0]};for(let d=0;d<10;d++)l(h(d),h(d+1),.021)}}else if(e==="seal"){for(let[u,h]of[[1.05,.018],[1.12,.012],[1.52,.036],[1.9,.018],[2,.042]])c(u,h);for(let u=0;u<72;u++){let h=Se*u/72;if(c(u%3?1.79:1.63,u%3?.08:.23,h,.016),u%6===0){let d=h+Math.PI/12;for(let m of[-1,1])l(o(1.57,d),o(1.73,d+m*.07),.014),l(o(1.73,d+m*.07),o(1.88,d),.014);l(o(1.46,h),o(1.46,h+Math.PI*2/3),.011),c(.84,.035,h,.27)}}}else if(e==="nova"){c(1.94,.06),c(1.8,.012);for(let u=0;u<12;u++)c(2.08,.022,u*Se/12,.25)}else if(e==="aegis"){let u=new oc(new Bs(1.7,1),1).getAttribute("position");for(let h=0;h<u.count;h+=2)l(Ye().fromBufferAttribute(u,h).toArray(),Ye().fromBufferAttribute(u,h+1).toArray(),.007)}else if(e==="lightning"){let u=[0,0,0];for(let h=1;h<=15;h++){let d=[h===15?0:(t()-.5)*.35,h*3.2/15,h===15?0:(t()-.5)*.35];l(u,d,.024),h%4===2&&l(d,[d[0]+.26,d[1]+.4,d[2]+.31],.009),u=d}}else if(e==="helix"||e==="slash"){let u=function(d){let m=d*(h?4.9:7.2),f=h?Math.sin(d*Math.PI)*.14:3.2*d,p=h?1.95:1.45-.84*d+.24*Math.sin(5*d),v=.002+(h?.33:.17)*Math.sin(d*Math.PI)**.8;return[o(p,m,f),o(p-v,m,f+(h?.04:v))]},h=e==="slash";for(let d=0;d<96;d++){let[m,f]=u(d/96),[p,v]=u((d+1)/96);a(m,f,v,p,.1+.9*d/96,.1+.9*(d+1)/96)}}else if(e==="beam")for(let u=0;u<8;u++){let h=Se*u/8,d=h+Se/8;a(o(.044,h),o(.044,d),o(.018,d,3.8),o(.018,h,3.8),1,.55)}let s=new Gt;return s.setAttribute("position",new Ie(i,3)),s.setAttribute("color",new Ie(n,3)),s}function Td(){let e=new lc(1,0),t=e.attributes.position,i=[];for(let n=0;n<t.count;n++){let r=t.getY(n)>0?1:.12+.55*Math.abs(t.getX(n));i.push(r,r,r)}return e.deleteAttribute("uv"),e.setAttribute("color",new Ie(i,3)),e}function gn(e){let t=Yt(e),i=new Yl;i.name="SkillEffect";let n=[],r=new Map;for(let[c,l]of e.layers.entries()){if(!l.enabled)continue;let s=e.seed+c*10007>>>0,u=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,h=l.type,d=new Ze().setFromEuler(new at(l.tilt*rs,l.yaw*rs,0,"YXZ")),m=vd(l,e),f=yd(l,e,m);for(let p=0;p<l.count;p++){let v=function(C){if(l.role){Ad(y,l,e.cast,p,C),e.look!=="classic"&&l.role==="head"&&h==="comet"&&y.scale.multiplyScalar(1.24);return}let S=Math.max(0,Math.min(1,(C-l.start)/(l.end-l.start))),T=Math.min(1,S*8,(1-S)*6),D=Math.sin(Math.PI*S),F=l.spin*Se*S,P=A+F,U=1.4,j=0,V=0,W=0,z=0,R=-P,k=0,L=1,B=1,J=1,Y=(O,X=P)=>{j=O*Math.cos(X),W=O*Math.sin(X)};if(h==="glacier"||h==="basalt"){let O=h==="basalt",X=Math.min(1,Math.max(0,(S-.11*g)*3.6))*(1-Math.max(0,(S-.77)/.23)**2),K=O?.48+g*1.65:.23+1.1*g;Y(K,P);let ne=O?.07+.24*w:(.36+1.22*(1-g))*(.67+.45*b);L=(O?.09+.31*b:.16+.25*w)*(.56+.44*X),J=L*(.61+.39*b),B=ne*(.04+.96*X),V=B*(O?.2:.69)-.09+(O?Math.sin(Math.min(1,S*2.6)*Math.PI)*w*.55:0),k=O?b*1.6:-.18-.64*g,z=O?w*.98:(b-.5)*.43,R=-P}else h==="petal"?(k=.5*Math.sin(Se*S+A*.5),V=.34+.28*D):["sword","card","star","cross"].includes(h)&&(Y(1.3*D),V=.93+.5*Math.sin(A+3*S),R=-P+Math.PI/2,k=h==="sword"?-.65*D:h==="star"?F:0);if(h==="seal"&&(L=B=J=(1-.4*(1-D))*(1-.18*M),V=.01+p*.025),h==="nova"){let O=(S+M)%1;L=B=J=(.06+Math.pow(O,.6))*Math.min(1,O*20,(1-O)*10),V=.07+.24*O}else if(h==="helix")z=.085,B=.48+.6*D,L=J=.82+.17*D;else if(h==="slash")V=1.32+.45*Math.sin(P),k=.42*Math.cos(A),z=.4*Math.sin(A),L=J=.8+.2*D,R=-P-2.7*S;else if(h==="shards")Y((1.05+.28*g)*(.6+.4*D),A+F*.22),V=.35+.4*D+w*.35,k=-.22-.32*b,R=-A-F*.22,L=J=.074+.09*w,B=(.28+.72*g)*(.15+.9*D);else if(h==="orbit")Y(1.64,P),V=1.4+.38*Math.sin(3*P),L=B=.06+.05*g,J=.19+.13*w,z=.4*Math.cos(3*P);else if(h==="beam")Y(p?.18:0),L=J=p?.52:2+.5*Math.sin(13*S),B=.3+.7*D;else if(h==="lightning")Y(.78+g*.8,A+F*.04),k=-.15,B=.7+.34*b,L=J=.65+.35*Math.sin(52*S+A);else if(h==="core")V=.26+M*.5,z=F,k=F*.4,L=B=J=.19+.2*D+.055*Math.sin(Se*S*3);else if(h==="aegis")V=1.35,z=F*.4,L=B=J=.76+.23*D;else if(h==="comet"){let O=(S+M)%1;Y(.5+1.1*g,A),V=3.7*(1-O),k=.32,L=J=.16*Math.sin(O*Math.PI),B=.76*Math.sin(O*Math.PI)}else if(h==="embers"){let O=(S+w)%1;Y((.24+g*1.7)*(.4+O*.76),A+F*.26),V=3.35*O*(.45+.55*b),L=J=.025*Math.sin(Math.PI*O),B=L*(1+b*4),k=-.33}let $=l.path,G=l.travel??1,E=C,N=Math.sin(Math.PI*E),H=Se*E;if($==="sweep"&&(j+=G*(6*E-3)),$==="fall"&&(V+=4*G*(1-E)),$==="rise"&&(V+=4*G*E),$==="orbit"&&(j+=2*G*Math.cos(H),W+=2*G*Math.sin(H)),$==="dash"&&(j+=G*(6*Math.min(1,E*E*2)-3)),$==="spiral"&&(j+=2*G*(1-E)*Math.cos(H*2),W+=2*G*(1-E)*Math.sin(H*2),V+=G*3*E),$==="pulse"){let O=1+.2*G*Math.sin(3*H);L*=O,B*=O,J*=O}$==="spin"&&(R+=H*G),$==="arc"&&(j+=G*(6*E-3),V+=3*N*G),$==="forward"&&(W+=G*(3-6*E)),$==="fan"&&(j+=G*6*(M-.5)*E,W-=G*4*E),$==="radial"&&(j+=3*G*E*Math.cos(A),W+=3*G*E*Math.sin(A)),$==="meteor"&&(j+=4*G*(E-1),V+=5*G*(1-E*E)),$==="rain"&&(j+=G*(b-.5)*5,V+=G*5*(1-E),W+=G*(w-.5)*5),$==="beam"&&(z+=Math.PI/2,B*=1+2*N*G),$==="chain"&&(j+=G*(6*E-3),W+=G*Math.sin(3*H)),$==="implosion"&&(j+=4*G*(1-E)*Math.cos(A),W+=4*G*(1-E)*Math.sin(A)),$==="wave"&&(V+=G*Math.sin(H*2+A),j+=G*(4*E-2)),$==="spikes"&&(B*=1+3*G*Math.max(0,Math.sin(2*H+A)),j+=4*G*(M-.5)),$==="return"&&(W-=4*G*N),$==="swap"&&(j+=2*G*Math.tanh((E-.5)*18),V+=G*N),$==="swing"&&(j+=3*G*(2*E-1),W+=3*G*N),y.position.set(j*l.size,V*l.size,W*l.size).applyQuaternion(d),y.position.y+=l.height,y.quaternion.setFromEuler(new at(z,R,k,"YXZ")).premultiply(d),y.scale.set(L,B,J).multiplyScalar(l.size*Math.max(1e-6,T))},_=["glacier","basalt"].includes(h)||e.look!=="classic"&&["shards","core","comet","orbit","sword"].includes(h),x=_?h+m+c+"_"+p%8:h==="lightning"?h+"_"+c+"_"+p:h;r.has(x)||r.set(x,_?_d(h,e.seed+c*83+p*7919,m):["core","shards","comet","orbit","embers"].includes(h)?Td():Ed(h,u));let y=new nc(r.get(x),f);if(!y.geometry.attributes.normal){y.geometry.computeVertexNormals();let C=y.geometry.attributes.normal;for(let S=0;S<C.count;S++)C.getX(S)===0&&C.getY(S)===0&&C.getZ(S)===0&&C.setXYZ(S,0,1,0)}y.castShadow=y.receiveShadow=e.look!=="classic"&&!f.transparent,y.name="L"+c+"_"+h+"_"+p,i.add(y);let M=p/l.count,A=Se*M,g=u(),b=u(),w=u();n.push({mesh:y,animate:v})}}let a=c=>{for(let l of n)l.animate(c);i.updateMatrixWorld(!0)},o=()=>{for(let c of r.values())c.dispose();for(let c of new Set(n.map(l=>l.mesh.material)))c.dispose()};return a(.45),{root:i,nodes:n,pose:a,dispose:o,stats:t}}function Id(e,t){if(!Number.isFinite(t)||t<0||t>e.duration)throw Error("Time in seconds must be within clip");let i=gn(e);i.pose(t/e.duration);let n=i.nodes.map(({mesh:r})=>({name:r.name,xyz:r.position.toArray(),rotation:r.quaternion.toArray(),scale:r.scale.toArray()}));return i.dispose(),n}var ns={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},li=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Fd(e)}),this.register(function(e){return new Hd(e)}),this.register(function(e){return new Wd(e)}),this.register(function(e){return new qd(e)}),this.register(function(e){return new Yd(e)}),this.register(function(e){return new Xd(e)}),this.register(function(e){return new Vd(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new Gd(e)}),this.register(function(e){return new Zd(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new $d(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new Qd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,n){let r=new zd,a=[];for(let o=0,c=this.pluginCallbacks.length;o<c;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,n).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,n,r,t)})}},ee={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},jr="KHR_mesh_quantization",Ee={};Ee[cl]=ee.NEAREST;Ee[ul]=ee.NEAREST_MIPMAP_NEAREST;Ee[hl]=ee.NEAREST_MIPMAP_LINEAR;Ee[_s]=ee.LINEAR;Ee[dl]=ee.LINEAR_MIPMAP_NEAREST;Ee[xs]=ee.LINEAR_MIPMAP_LINEAR;Ee[ai]=ee.CLAMP_TO_EDGE;Ee[Xr]=ee.REPEAT;Ee[Zr]=ee.MIRRORED_REPEAT;var as={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Dd=new se,ss=12,Nd=1179937895,kd=2,os=8,Pd=1313821514,Ld=5130562;function rt(e,t){return e.length===t.length&&e.every(function(i,n){return i===t[n]})}function Rd(e){return new TextEncoder().encode(e).buffer}function Od(e){return rt(e.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Bd(e,t,i){let n={min:new Array(e.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(e.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=t;r<t+i;r++)for(let a=0;a<e.itemSize;a++){let o;e.itemSize>4?o=e.array[r*e.itemSize+a]:(a===0?o=e.getX(r):a===1?o=e.getY(r):a===2?o=e.getZ(r):a===3&&(o=e.getW(r)),e.normalized===!0&&(o=Jr.normalize(o,e.array))),n.min[a]=Math.min(n.min[a],o),n.max[a]=Math.max(n.max[a],o)}return n}function Ws(e){return Math.ceil(e/4)*4}function Gr(e,t=0){let i=Ws(e.byteLength);if(i!==e.byteLength){let n=new Uint8Array(i);if(n.set(new Uint8Array(e)),t!==0)for(let r=e.byteLength;r<i;r++)n[r]=t;return n.buffer}return e}function Wr(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Ud(e,t){if(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){let i;return t==="image/jpeg"?i=.92:t==="image/webp"&&(i=.8),e.convertToBlob({type:t,quality:i})}else return new Promise(i=>e.toBlob(i,t))}var zd=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let n=this,r=n.buffers,a=n.json;i=n.options;let o=n.extensionsUsed,c=n.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),s=Object.keys(o),u=Object.keys(c);if(s.length>0&&(a.extensionsUsed=s),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=l.size),i.copyright&&(a.asset.copyright=i.copyright),i.binary===!0){let h=new FileReader;h.readAsArrayBuffer(l),h.onloadend=function(){let d=Gr(h.result),m=new DataView(new ArrayBuffer(os));m.setUint32(0,d.byteLength,!0),m.setUint32(4,Ld,!0);let f=Gr(Rd(JSON.stringify(a)),32),p=new DataView(new ArrayBuffer(os));p.setUint32(0,f.byteLength,!0),p.setUint32(4,Pd,!0);let v=new ArrayBuffer(ss),_=new DataView(v);_.setUint32(0,Nd,!0),_.setUint32(4,kd,!0);let x=ss+p.byteLength+f.byteLength+m.byteLength+d.byteLength;_.setUint32(8,x,!0);let y=new Blob([v,p,f,m,d],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(y),M.onloadend=function(){t(M.result)}}}else if(a.buffers&&a.buffers.length>0){let h=new FileReader;h.readAsDataURL(l),h.onloadend=function(){let d=h.result;a.buffers[0].uri=d,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,n=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in r.gltfExtensions)t.extensions[a]=r.gltfExtensions[a],n[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new I;for(let i=0,n=e.count;i<n;i++)if(Math.abs(t.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),n=new I;for(let r=0,a=i.count;r<a;r++)n.fromBufferAttribute(i,r),n.x===0&&n.y===0&&n.z===0?n.setX(1):n.normalize(),i.setXYZ(r,n.x,n.y,n.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,n={};(t.offset.x!==0||t.offset.y!==0)&&(n.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(n.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(n.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=n,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(h){return h.colorSpace===Le?function(d){return d<.04045?d*.0773993808:Math.pow(d*.9478672986+.0521327014,2.4)}:function(d){return d}}e instanceof Li&&(e=await this.decompressTextureAsync(e)),t instanceof Li&&(t=await this.decompressTextureAsync(t));let n=e?e.image:null,r=t?t.image:null,a=Math.max(n?n.width:0,r?r.width:0),o=Math.max(n?n.height:0,r?r.height:0),c=Wr();c.width=a,c.height=o;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,a,o);let s=l.getImageData(0,0,a,o);if(n){l.drawImage(n,0,0,a,o);let h=i(e),d=l.getImageData(0,0,a,o).data;for(let m=2;m<d.length;m+=4)s.data[m]=h(d[m]/256)*256}if(r){l.drawImage(r,0,0,a,o);let h=i(t),d=l.getImageData(0,0,a,o).data;for(let m=1;m<d.length;m+=4)s.data[m]=h(d[m]/256)*256}l.putImageData(s,0,0);let u=(e||t).clone();return u.source=new $r(c),u.colorSpace=nn,u.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),u}async buildNormalMapTextureAsync(e,t,i){e instanceof Li&&(e=await this.decompressTextureAsync(e));let n=e.image,r=Wr();r.width=n.width,r.height=n.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,r.width,r.height);let o=a.getImageData(0,0,r.width,r.height),c=o.data;for(let s=0;s<c.length;s+=4)t&&(c[s+0]=255-c[s+0]),i&&(c[s+1]=255-c[s+1]);a.putImageData(o,0,0);let l=e.clone();return l.source=new $r(r),l}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,n,r){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case ee.BYTE:case ee.UNSIGNED_BYTE:o=1;break;case ee.SHORT:case ee.UNSIGNED_SHORT:o=2;break;default:o=4}let c=e.itemSize*o;r===ee.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=Ws(n*c),s=new DataView(new ArrayBuffer(l)),u=0;for(let d=i;d<i+n;d++){for(let m=0;m<e.itemSize;m++){let f;e.itemSize>4?f=e.array[d*e.itemSize+m]:(m===0?f=e.getX(d):m===1?f=e.getY(d):m===2?f=e.getZ(d):m===3&&(f=e.getW(d)),e.normalized===!0&&(f=Jr.normalize(f,e.array))),t===ee.FLOAT?s.setFloat32(u,f,!0):t===ee.INT?s.setInt32(u,f,!0):t===ee.UNSIGNED_INT?s.setUint32(u,f,!0):t===ee.SHORT?s.setInt16(u,f,!0):t===ee.UNSIGNED_SHORT?s.setUint16(u,f,!0):t===ee.BYTE?s.setInt8(u,f):t===ee.UNSIGNED_BYTE&&s.setUint8(u,f),u+=o}u%c!==0&&(u+=c-u%c)}let h={buffer:this.processBuffer(s.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(h.target=r),r===ee.ARRAY_BUFFER&&(h.byteStride=c),this.byteOffset+=l,a.bufferViews.push(h),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(n){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let a=Gr(r.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,n(i.bufferViews.push(o)-1)}})}processAccessor(e,t,i,n){let r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=ee.FLOAT;else if(e.array.constructor===Int32Array)o=ee.INT;else if(e.array.constructor===Uint32Array)o=ee.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=ee.SHORT;else if(e.array.constructor===Uint16Array)o=ee.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=ee.BYTE;else if(e.array.constructor===Uint8Array)o=ee.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(n===void 0||n===1/0)&&(n=e.count),n===0)return null;let c=Bd(e,i,n),l;t!==void 0&&(l=e===t.index?ee.ELEMENT_ARRAY_BUFFER:ee.ARRAY_BUFFER);let s=this.processBufferView(e,o,i,n,l),u={bufferView:s.id,byteOffset:s.byteOffset,componentType:o,count:n,max:c.max,min:c.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,i,n="image/png"){if(e!==null){let r=this,a=r.cache,o=r.json,c=r.options,l=r.pending;a.images.has(e)||a.images.set(e,{});let s=a.images.get(e),u=n+":flipY/"+i.toString();if(s[u]!==void 0)return s[u];o.images||(o.images=[]);let h={mimeType:n},d=Wr();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==Ms&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let v=0;v<p.length;v+=4)p[v+0]=e.data[v+0],p[v+1]=e.data[v+1],p[v+2]=e.data[v+2],p[v+3]=e.data[v+3];m.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(Ud(d,n).then(p=>r.processBufferViewImage(p)).then(p=>{h.bufferView=p})):h.uri=As.getDataURL(d,n);let f=o.images.push(h)-1;return s[u]=f,f}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:Ee[e.magFilter],minFilter:Ee[e.minFilter],wrapS:Ee[e.wrapS],wrapT:Ee[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let t=this.options,i=this.cache,n=this.json;if(i.textures.has(e))return i.textures.get(e);n.textures||(n.textures=[]),e instanceof Li&&(e=await this.decompressTextureAsync(e,t.maxTextureSize));let r=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,r),o={sampler:this.processSampler(e)};r==="image/webp"?(o.extensions=o.extensions||{},o.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):o.source=a,e.name&&(o.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,o)});let c=n.textures.push(o)-1;return i.textures.set(e,c),c}async processMaterialAsync(e,t){let i=this.cache,n=this.json,r=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+r:e.uuid;if(i.materials.has(a))return i.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let c=e.color.toArray().concat([e.opacity]);if(rt(c,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=c),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let s=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(s),texCoord:s.channel};this.applyTextureTransform(u,s),o.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let s={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(s,e.map),o.pbrMetallicRoughness.baseColorTexture=s}if(e.emissive){let s=e.emissive;if(Math.max(s.r,s.g,s.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let u={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(u,e.emissiveMap),o.emissiveTexture=u}}if(e.normalMap){let s=e.normalScale,u=s.x<0,h=r?s.y<0:s.y>0,d=e.normalMap;if(u||h){i.normalMaps.has(e.normalMap)===!1&&i.normalMaps.set(e.normalMap,{});let f=i.normalMaps.get(e.normalMap),p=`${u}:${h}`;f[p]===void 0&&(f[p]=await this.buildNormalMapTextureAsync(e.normalMap,u,h)),d=f[p]}let m={index:await this.processTextureAsync(d),texCoord:e.normalMap.channel};Math.abs(s.x)!==1&&(m.scale=Math.abs(s.x)),this.applyTextureTransform(m,e.normalMap),o.normalTexture=m}if(e.aoMap){let s={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(s.strength=e.aoMapIntensity),this.applyTextureTransform(s,e.aoMap),o.occlusionTexture=s}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===qr&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(s){s.writeMaterialAsync&&await s.writeMaterialAsync(e,o)});let l=n.materials.push(o)-1;return i.materials.set(a,l),l}async processMeshAsync(e){let t=this.cache,i=this.json,n=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,M=e.material.length;y<M;y++)n.push(e.material[y].uuid);else n.push(e.material.uuid);let r=n.join(":");if(t.meshes.has(r))return t.meshes.get(r);let a=e.geometry,o;e.isLineSegments?o=ee.LINES:e.isLineLoop?o=ee.LINE_LOOP:e.isLine?o=ee.LINE_STRIP:e.isPoints?o=ee.POINTS:o=e.material.wireframe?ee.LINES:ee.TRIANGLES;let c={},l={},s=[],u=[],h={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=a.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let y in a.attributes){if(y.slice(0,5)==="morph")continue;let M=a.attributes[y];if(y=h[y]||y.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)&&!y.startsWith("_")&&(y="_"+y),t.attributes.has(this.getUID(M))){l[y]=t.attributes.get(this.getUID(M));continue}m=null;let A=M.array;y==="JOINTS_0"&&!(A instanceof Uint16Array)&&!(A instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=li.Utils.toTypedBufferAttribute(M,Uint16Array)):(A instanceof Uint32Array||A instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),m=li.Utils.toTypedBufferAttribute(M,Float32Array));let g=this.processAccessor(m||M,a);g!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,M),l[y]=g,t.attributes.set(this.getUID(M),g))}if(d!==void 0&&a.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],M=[],A={};if(e.morphTargetDictionary!==void 0)for(let g in e.morphTargetDictionary)A[e.morphTargetDictionary[g]]=g;for(let g=0;g<e.morphTargetInfluences.length;++g){let b={},w=!1;for(let C in a.morphAttributes){if(C!=="position"&&C!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let S=a.morphAttributes[C][g],T=C.toUpperCase(),D=a.attributes[C];if(t.attributes.has(this.getUID(S,!0))){b[T]=t.attributes.get(this.getUID(S,!0));continue}let F=S.clone();if(!a.morphTargetsRelative)for(let P=0,U=S.count;P<U;P++)for(let j=0;j<S.itemSize;j++)j===0&&F.setX(P,S.getX(P)-D.getX(P)),j===1&&F.setY(P,S.getY(P)-D.getY(P)),j===2&&F.setZ(P,S.getZ(P)-D.getZ(P)),j===3&&F.setW(P,S.getW(P)-D.getW(P));b[T]=this.processAccessor(F,a),t.attributes.set(this.getUID(D,!0),b[T])}u.push(b),y.push(e.morphTargetInfluences[g]),e.morphTargetDictionary!==void 0&&M.push(A[g])}c.weights=y,M.length>0&&(c.extras={},c.extras.targetNames=M)}let f=Array.isArray(e.material);if(f&&a.groups.length===0)return null;let p=!1;if(f&&a.index===null){let y=[];for(let M=0,A=a.attributes.position.count;M<A;M++)y[M]=M;a.setIndex(y),p=!0}let v=f?e.material:[e.material],_=f?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,M=_.length;y<M;y++){let A={mode:o,attributes:l};if(this.serializeUserData(a,A),u.length>0&&(A.targets=u),a.index!==null){let b=this.getUID(a.index);(_[y].start!==void 0||_[y].count!==void 0)&&(b+=":"+_[y].start+":"+_[y].count),t.attributes.has(b)?A.indices=t.attributes.get(b):(A.indices=this.processAccessor(a.index,a,_[y].start,_[y].count),t.attributes.set(b,A.indices)),A.indices===null&&delete A.indices}let g=await this.processMaterialAsync(v[_[y].materialIndex],a);g!==null&&(A.material=g),s.push(A)}p===!0&&a.setIndex(null),c.primitives=s,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let x=i.meshes.push(c)-1;return t.meshes.set(r,x),x}detectMeshQuantization(e,t){if(this.extensionsUsed[jr])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let n=e.split("_",1)[0];ns[n]&&ns[n].includes(i)&&(this.extensionsUsed[jr]=!0,this.extensionsRequired[jr]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,n={type:i?"orthographic":"perspective"};return i?n.orthographic={xmag:e.right,ymag:e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:n.perspective={aspectRatio:e.aspect,yfov:Jr.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(n.name=e.type),t.cameras.push(n)-1}processAnimation(e,t){let i=this.json,n=this.nodeMap;i.animations||(i.animations=[]),e=li.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,a=[],o=[];for(let l=0;l<r.length;++l){let s=r[l],u=ae.parseTrackName(s.name),h=ae.findNode(t,u.nodeName),d=as[u.propertyName];if(u.objectName==="bones"&&(h.isSkinnedMesh===!0?h=h.skeleton.getBoneByName(u.objectIndex):h=void 0),!h||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',s.name);continue}let m=1,f=s.values.length/s.times.length;d===as.morphTargetInfluences&&(f/=h.morphTargetInfluences.length);let p;s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",f/=3):s.getInterpolation()===ui?p="STEP":p="LINEAR",o.push({input:this.processAccessor(new Te(s.times,m)),output:this.processAccessor(new Te(s.values,f)),interpolation:p}),a.push({sampler:o.length-1,target:{node:n.get(h),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:o,channels:a};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,n=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],c=new Float32Array(r.bones.length*16),l=new Xe;for(let s=0;s<r.bones.length;++s)o.push(i.get(r.bones[s])),l.copy(r.boneInverses[s]),l.multiply(e.bindMatrix).toArray(c,s*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Te(c,16)),joints:o,skeleton:i.get(a)}),n.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,n=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(i.trs){let o=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();rt(o,[0,0,0,1])||(r.rotation=o),rt(c,[0,0,0])||(r.translation=c),rt(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),Od(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(r.mesh=o)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(r)-1;if(n.set(e,a),e.children.length>0){let o=[];for(let c=0,l=e.children.length;c<l;c++){let s=e.children[c];if(s.visible||i.onlyVisible===!1){let u=await this.processNodeAsync(s);u!==null&&o.push(u)}}o.length>0&&(r.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,r)}),a}async _processNodeWithPivotAsync(e){let t=this.json,i=this.options,n=this.nodeMap,r=e.pivot,a={},o=e.quaternion.toArray(),c=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],l=e.scale.toArray();rt(o,[0,0,0,1])||(a.rotation=o),rt(c,[0,0,0])||(a.translation=c),rt(l,[1,1,1])||(a.scale=l),a.extras={pivot:r.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let s=t.nodes.push(a)-1;n.set(e,s);let u={},h=[-r.x,-r.y,-r.z];if(rt(h,[0,0,0])||(u.translation=h),e.isMesh||e.isLine||e.isPoints){let m=await this.processMeshAsync(e);m!==null&&(u.mesh=m)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let d=[t.nodes.push(u)-1];if(e.children.length>0){let m=[];for(let f=0,p=e.children.length;f<p;f++){let v=e.children[f];if(v.visible||i.onlyVisible===!1){let _=await this.processNodeAsync(v);_!==null&&m.push(_)}}m.length>0&&(u.children=m)}return a.children=d,await this._invokeAllAsync(function(m){m.writeNode&&m.writeNode(e,a)}),s}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let n={};e.name!==""&&(n.name=e.name),t.scenes.push(n);let r=[];for(let a=0,o=e.children.length;a<o;a++){let c=e.children[a];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(n.nodes=r),this.serializeUserData(e,n)}async processObjectsAsync(e){let t=new qa;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(n){n.beforeParse&&n.beforeParse(e)});let i=[];for(let n=0;n<e.length;n++)e[n]instanceof qa?await this.processSceneAsync(e[n]):i.push(e[n]);i.length>0&&await this.processObjectsAsync(i);for(let n=0;n<this.skins.length;++n)this.processSkin(this.skins[n]);if(e.length===1)for(let n=0;n<t.animations.length;++n)this.processAnimation(t.animations[n],e[0]);else for(let n=0;n<e.length;n++){let r=t.animations[n]||[];for(let a=0;a<r.length;++a)this.processAnimation(r[a],e[n])}await this._invokeAllAsync(function(n){n.afterParse&&n.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Fd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,n=i.json,r=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(n.extensions=n.extensions||{},n.extensions[this.name]={lights:[]},r[this.name]=!0);let o=n.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Hd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Vd=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(a,e.clearcoatNormalMap),r.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},jd=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,n={};n.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},Gd=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Wd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),r.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},qd=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,n=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),r.thicknessTexture=a}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Yd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,n={};n.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},Xd=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Dd)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.specularIntensityMap){let a={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),r.specularTexture=a}if(e.specularColorMap){let a={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),r.specularColorTexture=a}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Zd=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let a={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Jd=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.anisotropyMap){let a={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},$d=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,n={};n.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=n,i[this.name]=!0}},Kd=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,n=i.extensionsUsed,r={};if(e.bumpMap){let a={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),r.bumpTexture=a}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,n[this.name]=!0}},Qd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,n=e,r=new Float32Array(n.count*3),a=new Float32Array(n.count*4),o=new Float32Array(n.count*3),c=new Xe,l=new I,s=new Ze,u=new I;for(let d=0;d<n.count;d++)n.getMatrixAt(d,c),c.decompose(l,s,u),l.toArray(r,d*3),s.toArray(a,d*4),u.toArray(o,d*3);let h={TRANSLATION:i.processAccessor(new Te(r,3)),ROTATION:i.processAccessor(new Te(a,4)),SCALE:i.processAccessor(new Te(o,3))};n.instanceColor&&(h._COLOR_0=i.processAccessor(n.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:h},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};li.Utils={insertKeyframe:function(e,t){let i=e.getValueSize(),n=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+i),a=e.createInterpolant(new e.ValueBufferType(i)),o;if(e.times.length===0){n[0]=t;for(let c=0;c<i;c++)r[c]=0;o=0}else if(t<e.times[0]){if(Math.abs(e.times[0]-t)<.001)return 0;n[0]=t,n.set(e.times,1),r.set(a.evaluate(t),0),r.set(e.values,i),o=0}else if(t>e.times[e.times.length-1]){if(Math.abs(e.times[e.times.length-1]-t)<.001)return e.times.length-1;n[n.length-1]=t,n.set(e.times,0),r.set(e.values,0),r.set(a.evaluate(t),e.values.length),o=n.length-1}else for(let c=0;c<e.times.length;c++){if(Math.abs(e.times[c]-t)<.001)return c;if(e.times[c]<t&&e.times[c+1]>t){n.set(e.times.slice(0,c+1),0),n[c+1]=t,n.set(e.times.slice(c+1),c+2),r.set(e.values.slice(0,(c+1)*i),0),r.set(a.evaluate(t),(c+1)*i),r.set(e.values.slice((c+1)*i),(c+2)*i),o=c+1;break}}return e.times=n,e.values=r,o},mergeMorphTargetTracks:function(e,t){let i=[],n={},r=e.tracks;for(let a=0;a<r.length;++a){let o=r[a],c=ae.parseTrackName(o.name),l=ae.findNode(t,c.nodeName);if(c.propertyName!=="morphTargetInfluences"||c.propertyIndex===void 0){i.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(ji)}let s=l.morphTargetInfluences.length,u=l.morphTargetDictionary[c.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+c.propertyIndex);let h;if(n[l.uuid]===void 0){h=o.clone();let m=new h.ValueBufferType(s*h.times.length);for(let f=0;f<h.times.length;f++)m[f*s+u]=h.values[f];h.name=(c.nodeName||"")+".morphTargetInfluences",h.values=m,n[l.uuid]=h,i.push(h);continue}let d=o.createInterpolant(new o.ValueBufferType(1));h=n[l.uuid];for(let m=0;m<h.times.length;m++)h.values[m*s+u]=d.evaluate(h.times[m]);for(let m=0;m<o.times.length;m++){let f=this.insertKeyframe(h,o.times[m]);h.values[f*s+u]=o.values[m]}}return e.tracks=i,e},toTypedBufferAttribute:function(e,t){let i=new Te(new t(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return i.array.set(e.array),i;for(let n=0,r=e.count;n<r;n++)for(let a=0;a<e.itemSize;a++)i.setComponent(n,a,e.getComponent(n,a));return i}};async function em(e){let t=gn(e);try{let i=Math.max(8,t.stats.frames),n=[],r=[];for(let{mesh:o,animate:c}of t.nodes){let l=[],s=[],u=[],h=null;for(let d=0;d<=i;d++)n.length<=i&&n.push(e.duration*d/i),c(d/i),h&&h.dot(o.quaternion)<0&&o.quaternion.set(...o.quaternion.toArray().map(m=>-m)),h=o.quaternion.clone(),l.push(...o.position.toArray()),s.push(...o.quaternion.toArray()),u.push(...o.scale.toArray());r.push(new Wi(o.name+".position",n,l),new Zi(o.name+".quaternion",n,s),new Wi(o.name+".scale",n,u))}t.pose(.45);let a=new xc("Cast",e.duration,r);return await new li().parseAsync(t.root,{binary:!0,trs:!0,animations:[a]})}finally{t.dispose()}}function tm(e){let t=gn(e);try{let i=t.stats.frames,n=t.nodes.map(({mesh:r,animate:a})=>{let o=r.geometry.getAttribute("position").array,c=[];for(let l=0;l<=i;l++)a(l/i),c.push(...r.position.toArray(),...r.quaternion.toArray(),...r.scale.toArray());return{name:r.name,finish:r.material.userData.finish||"light",...r.material.isMeshStandardMaterial?{lit:!r.material.transparent,metallic:r.material.metalness,smoothness:1-r.material.roughness,emission:r.material.emissive.clone().multiplyScalar(r.material.emissiveIntensity).toArray()}:{},color:"#"+r.material.color.getHexString(),vertices:Array.from(o),intensity:Array.from(r.geometry.getAttribute("color").array),keys:c}});return{version:1,name:e.name,duration:e.duration,frames:i,nodes:n}}finally{t.dispose()}}var{forms:qi,elements:Yi,motions:jt,genres:im,entries:ci}=Vs,hi=[];function qs(e,t,i,n=""){let r="SF"+String(hi.length+1).padStart(4,"0"),a=qi[e],o=Yi[t];hi.push({code:r,form:a[0],element:o[0],motion:i[0],genre:n,ko:(n?i[1]:o[1])+" \xB7 "+a[1]+(n?"":" \xB7 "+i[1]),en:(n?i[2]:o[2])+" \xB7 "+a[2]+(n?"":" \xB7 "+i[2])})}for(let e of[jt.slice(0,10),jt.slice(10,13),jt.slice(13)])for(let t=0;t<10;t++)for(let i=0;i<10;i++)for(let n of e)qs(t,i,n);for(let[e,t]of ci.entries())for(let i=0;i<10;i++)qs(i,(e+i)%10,[t.motion,t.ko,t.en],t.genre);function rm(e=""){let t=e.toLowerCase().trim().split(/\s+/);return hi.filter(i=>{let n=Object.values(i).join(" ").toLowerCase();return t.every(r=>n.includes(r))})}var nm=["76eafa ffa06f helix","ff462a b782ff lightning","a772ff ff515a slash","ff5983 ffbe5c petal","55dfff e5faff shards","896fff 56afff aegis","9afaff f1a3ff petal","b345ff 71fcff beam","c2ff50 ffea84 sword","61ffa5 c456ff embers"],am=[["nova","shards"],["slash","sword"],["core","embers"],["lightning","nova"],["petal","cross"],["helix","orbit"],["aegis","seal"],["comet","shards"],["sword","slash"],["star","orbit"]],sm="star aegis petal seal helix sword beam aegis seal lightning sword petal sword helix seal beam aegis sword slash nova core seal beam sword star nova sword aegis slash comet beam orbit seal helix lightning petal sword petal helix slash core sword star orbit slash card card card card card core beam shards core nova nova beam star beam orbit beam slash helix seal nova core comet aegis star core petal sword lightning nova orbit seal sword beam core comet petal beam star helix petal slash seal core helix beam shards nova helix shards sword nova slash seal star seal".split(" ");function Ys({form:e,element:t,motion:i,seed:n=73}){let r=(_,x)=>_.findIndex(y=>y[0]===x),a=r(qi,e),o=r(Yi,t),c=ci.findIndex(_=>_.motion===i),l=r(jt,i);if(a<0||o<0||c<0&&l<0)throw Error("Unknown form, element or motion");let[s,u,h]=nm[o].split(" "),[d,m]=am[a],f=c<0?i:lm[c],p=pi();p.seed=n,p.duration=c<0?2.4:2.8,p.name=[Yi[o][2],qi[a][2],c<0?jt[l][2]:ci[c].en].join(" / ");let v=(_,x,y,M,A,g={})=>Ge(_,{color:"#"+x,size:y,start:M,end:A,...g});return p.layers=[v("seal",u,.58,0,.34,{spin:-.26}),v(d,s,.88,.1,.94,{path:f,travel:1}),v(m,u,.83,.18,1,{path:f,travel:1,spin:-.6}),v(h,u,.68,.25,.94,{path:f,travel:1,spin:1+o*.12}),v("nova",s,1,.68,1,{count:2,path:f,travel:1}),v("embers",u,.83,.22,1,{count:24,path:f,travel:1})],c>=0&&p.layers.push(v(sm[c],ci[c].color.slice(1),1.12,.06,.96,{path:f,travel:1,yaw:c%5*30,spin:(c%5-2)*.42})),Yt(p),p}function om(e){let t=hi[Number(e.slice(2))-1];if(!t||t.code!==e)throw Error("Unknown SF code");let i=Ys({...t,seed:73+Number(e.slice(2))});return i.name=t.code+" "+t.en,i}var lm=`orbit rise fan fall spiral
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
pulse fan implosion radial orbit`.trim().split(/\s+/);function cm(e){let t=e.mode,[,,i,,,n,r]=Re(t),[,,,a,o]=Ji.find(h=>h[0]===e.theme),c=pi();c.name=i,c.cast=e,c.duration=r,c.fps=36,c.bloom=.74;let l=(...h)=>h.includes(t),s=(h,d,m,f,p={})=>Ge(d,{role:h,count:e.shots,color:m,size:f,spin:0,...p}),u=(h,d,m,f)=>s("source",h,d,m,{count:1,...f});if(c.layers=[Ge("seal",{color:a,size:.49,end:.36}),Ge("embers",{count:22,color:o,size:.48,end:.42}),s("head",n,o,l("ram","sunpod")?1.2:l("sleet","kiln","spindle","moths")?.41:.75,{spin:n==="comet"?0:1})],l("driftglass","seedbow","sunpod","ink")&&c.layers.push(u("bud",a,.82,{spin:1.5}),u("aegis",o,.32,{spin:-.72})),t==="moths"&&c.layers.push(u("moth",a,1.4),u("bud",o,.36,{spin:1})),l("loom","spindle","kiln","ram","haven")&&c.layers.push(u("nova",a,e.radius*.5,{spin:.35}),u(l("loom","spindle","ram")?"slash":"helix",o,e.radius*.46,{spin:l("loom","spindle")?3:.86})),t==="haven"&&c.layers.push(u("aegis",a,e.radius*.53,{spin:.42})),l("sleet","cinderbeds")&&c.layers.push(s("mark","nova",a,t==="sleet"?.18:.44)),t==="sleet"&&c.layers.push(u("seal",o,e.radius/2,{spin:.23})),t==="relay"&&c.layers.push(s("link","lightning",a,1)),!l("cinderbeds","haven","kiln","relay"))for(let h=1;h<=3;h++)c.layers.push(s("trail"+h,"beam",h===1?o:a,(4-h)*.65));return t==="sunpod"&&c.layers.push(Ge("helix",{size:.6,end:.35,color:o})),t==="kiln"&&c.layers.push(u("seal",o,e.radius*.42,{spin:-.3})),c.layers.push(s("impact","nova",a,l("sunpod","ram")?1.38:t==="cinderbeds"?.79:.28),s("flash","star",o,l("ram","sunpod")?1.4:.52,{spin:1})),Kr(t)&&c.layers.push(s("impact","nova",o,1.06,{count:1})),e.shots<=8&&c.layers.push(s("sparks","embers",a,1,{count:e.shots*12})),Yt(c),c}function um(e={}){let t=e.mode??"bolt",i=mn.find(f=>f[0]===t);if(!i)throw Error("Unknown cast mode");let n=(...f)=>f.includes(t),r={mode:t,theme:n("heal","drain")?"forest":n("storm","chain","beam","twin")?"thunder":n("rain","wall","spikes")?"frost":n("ward","ring")?"sun":n("return","orbit","slash","whirl")?"moon":n("pull","satellite","vortex")?"void":"ember",shots:i[3],range:n("nova","spiral","ring","pull")?4:7,altitude:5,radius:2,heading:0,angle:t==="slash"?145:80,delay:n("burst","rain","storm","spikes","mine","dash")?.31:n("slash","satellite","arc")?.15:0,...Re(t)?{theme:Re(t)[4],range:["loom","kiln","spindle"].includes(t)?4:7,altitude:t==="sunpod"?2.3:5,radius:t==="sleet"?3:2}:{},...e};if($i(r),Re(t))return cm(r);let[,,a,o,c]=Ji.find(f=>f[0]===r.theme),l=pi();l.cast=r,l.name=a+" / "+i[2],l.duration=2.2,l.fps=30,l.bloom=.85;let s=(f,p,v,_,x={})=>Ge(f,{color:p,size:v,count:r.shots,role:_,spin:0,...x}),u=n("return","orbit","slash","whirl","wall","spikes","rain"),h=n("beam","chain","storm","sweep"),d=t==="ward"?"aegis":t==="ring"?"nova":t==="heal"?"cross":t==="mine"?"star":u?"sword":"comet";if(l.layers=[Ge("seal",{color:o,start:0,end:.52,size:.59}),Ge("embers",{color:c,count:20,size:.48,end:.48})],n("meteor","storm","rain","arc","leap","mine","satellite","spikes")&&l.layers.push(s("nova",o,.32,"mark")),h&&l.layers.push(s(t==="storm"||t==="chain"?"lightning":"beam",o,1.65,"link")),l.layers.push(s(d,c,n("ward","ring")?1:u?.87:t==="meteor"?1.65:.82,"head")),!n("ward","ring","mine","wall","spikes"))for(let f=1;f<=3;f++)l.layers.push(s("beam",f===1?c:o,(4-f)*.8,"trail"+f));l.layers.push(s("nova",o,r.shots===1?1:.34,"impact"),s("star",c,r.shots===1?1:.55,"flash",{spin:1}));let m={ember:"shards",frost:"sword",thunder:"lightning",forest:"petal",void:"slash",sun:"star",blood:"slash",venom:"helix",tide:"nova",moon:"orbit"};return l.layers.push(Ge(m[r.theme],{color:o,start:.02,end:.46,size:.47,spin:.6})),r.shots<=6&&l.layers.push(s("embers",c,.72,"sparks",{count:r.shots*12})),Yt(l),l}typeof globalThis.FileReader>"u"&&(globalThis.FileReader=class{readAsArrayBuffer(e){e.arrayBuffer().then(t=>{this.result=t,this.onloadend()})}});});var Js=oe((H0,vn)=>{"use strict";function hm(e){let t=(p,v)=>{if(!p)throw new Error("Invalid "+v)},i=(p,v,_=0)=>t(Number.isFinite(p)&&p>=_&&p<=1e9,v);t(e?.version===1,"version (expected 1)"),t(typeof e.name=="string"&&e.name.trim().length,"name"),t(e.draft===void 0||typeof e.draft=="boolean","draft");for(let p of["tolerance","timeToleranceMs","telegraphMs","minWarningMs","visualStartMs","visualEndMs","damageStartMs","damageEndMs"])i(e[p],p);for(let p of["visual","damage",..."mirror"in e?["mirror"]:[]]){let v=e[p];for(let _ of["x","y"])i(v?.[_],p+"."+_,-1e9);i(v.r,p+".r",1e-6)}for(let p of["visual","damage"])t(e[p+"EndMs"]>e[p+"StartMs"],p+" duration");t(Number.isSafeInteger(e.expectedHits)&&e.expectedHits>0,"expectedHits"),t(Array.isArray(e.hitsMs),"hitsMs"),e.hitsMs.forEach((p,v)=>i(p,"hitsMs["+v+"]"));let n=[],r=(p,v,_,x)=>n.push({code:p,actual:v,expected:_,unit:x}),a=e.visual,o=e.damage,c=e.mirror,l=Math.hypot(o.x-a.x,o.y-a.y),s=l+o.r-a.r,u=l+a.r-o.r;if(e.draft&&r("UNCONFIRMED","draft","verified inputs","state"),s>e.tolerance&&r("OUTSIDE",s,e.tolerance,"units max"),u>e.tolerance&&r("UNCOVERED",u,e.tolerance,"units max"),c){let p=Math.hypot(c.x+o.x,c.y-o.y)+Math.abs(c.r-o.r);p>e.tolerance&&r("MIRROR",p,e.tolerance,"units max")}let h=e.damageStartMs-e.visualStartMs;Math.abs(h)>e.timeToleranceMs&&r(h<0?"EARLY":"LATE",e.damageStartMs,e.visualStartMs,"ms");let d=e.damageEndMs-e.visualEndMs;Math.abs(d)>e.timeToleranceMs&&r(d>0?"LINGER":"SHORT",e.damageEndMs,e.visualEndMs,"ms");let m=e.damageStartMs-e.telegraphMs;m<e.minWarningMs&&r("WARNING",m,e.minWarningMs,"ms min"),e.hitsMs.length!==e.expectedHits&&r("COUNT",e.hitsMs.length,e.expectedHits,"hits");let f=e.hitsMs.filter(p=>p<e.damageStartMs||p>=e.damageEndMs);return f.length&&r("STRAY",f,[e.damageStartMs,e.damageEndMs],"ms [start,end)"),{name:e.name,status:n.length?"failed":"passed",mirrorChecked:!!c,issues:n}}function dm(e){if(!Number.isSafeInteger(e?.frames)||e.frames<1||!Number.isFinite(e.fps)||e.fps<=0||!(e.id||Array.isArray(e.layers)))throw Error("Expected SkillFlare frames, fps and id/layers");let t=e.frames*1e3/e.fps,i={x:0,y:0,r:100};return{version:1,name:String(e.id||"SkillFlare"),draft:!0,visual:i,damage:{...i},telegraphMs:0,minWarningMs:0,visualStartMs:0,visualEndMs:t,damageStartMs:0,damageEndMs:t,expectedHits:1,hitsMs:[],tolerance:0,timeToleranceMs:0}}typeof vn<"u"&&(vn.exports={judge:hm,fromFlare:dm})});var $s=oe((V0,xn)=>{"use strict";function Mn(e){let t=(l,s)=>{if(!l)throw Error("Invalid "+s)};function i(l,s,u){t(l&&typeof l=="object"&&!Array.isArray(l),s);for(let h of Object.keys(l))t(Object.hasOwn(u,h),s+"."+h+" (unknown)");for(let[h,d]of Object.entries(u)){let m=l[h],f=s+"."+h;if(d==="name")t(typeof m=="string"&&m.trim()===m&&m.length>0&&m.length<=80&&!/[\x00-\x1f]/.test(m),f);else if(typeof d=="number")t(Array.isArray(m)&&m.length<=d&&(h==="rotations"||m.length>0),f);else{let[p,v,_]=d;t(Number.isFinite(m)&&m>=p&&m<=v&&(!_||Number.isInteger(m)),f+" ["+p+","+v+"]")}}}i(e,"lab",{version:[1,1],rank:[1,100,!0],thresholdPct:[0,100],skills:500,scenarios:20,rotations:50});let n=[0,1e9],r=[0,6e5,!0],a=[1,1e3,!0],o=[0,100],c=new Set;for(let l of["skills","rotations","scenarios"]){let s=l==="scenarios"?new Set:c;e[l].forEach((u,h)=>{let d=l+"["+h+"]";i(u,d,l==="skills"?{name:"name",damage:n,cooldownMs:r,lockMs:[50,6e5,!0],mana:n,targets:a,hits:[1,1e3,!0],intervalMs:r,delayMs:r,critPct:o,critMult:[1,100],growthPct:[0,1e3],ampPct:[0,1e3],ampMs:r}:l==="scenarios"?{name:"name",durationMs:[1,6e5,!0],targets:a,mana:n,regen:n,reductionPct:o}:{name:"name",priority:32}),t(!s.has(u.name),d+".name (duplicate)"),s.add(u.name),l==="rotations"&&t(new Set(u.priority).size===u.priority.length&&u.priority.every(m=>e.skills.some(f=>f.name===m)),d+".priority")})}return e}function yn(e,t,i,n=!1){let r=e.map(()=>0),a=e.map(()=>0),o=[],c=0,l=0,s=t.mana,u=0,h=0,d=0,m=0,f=0,p=0,v=0,_=[];for(;c<t.durationMs;){let b=function(P){return g>=P?0:M.intervalMs===0?M.hits:Math.min(M.hits,Math.ceil((P-g)/M.intervalMs))};s=Math.min(t.mana,s+(c-l)*t.regen/1e3),l=c;let y=e.findIndex((P,U)=>r[U]<=c&&P.mana<=s+1e-9&&P.mana<=t.mana);if(y<0){let P=Math.min(t.durationMs,...e.map((U,j)=>U.mana>t.mana?1/0:Math.max(r[j],U.mana<=s?c:t.regen?c+Math.max(1,Math.ceil((U.mana-s)*1e3/t.regen-1e-9)):1/0)));h+=Math.max(0,P-Math.max(c,Math.min(...r))),c=P;continue}let M=e[y];s=Math.max(0,s-M.mana),u+=M.mana,a[y]++,r[y]=c+M.cooldownMs,_=_.filter(P=>P.until>c);let A=Math.max(0,..._.map(P=>P.pct)),g=c+M.delayMs,w=Math.min(t.targets,M.targets),C=b(t.durationMs)*w,S=M.damage*(1+(i-1)*M.growthPct/100)*(1-t.reductionPct/100),T=M.critPct/100,D=S*(1+T*(M.critMult-1)),F=1+A/100;m+=D*C,d+=D*C*F,v+=C,p+=C*T*(1-T)*(S*F*(M.critMult-1))**2,f+=D*F*w*b(Math.min(3e3,t.durationMs)),n&&o.push({ms:c,skill:M.name,manaAfter:s,bonusPct:A,hits:C,damage:D*C*F}),M.ampPct&&M.ampMs&&(_=_.filter(P=>P.index!==y),_.push({index:y,pct:M.ampPct,until:c+M.ampMs})),c+=M.lockMs}let x=t.durationMs/1e3;return{dps:d/x,damage:d,first3s:f,dpsSD:Math.sqrt(p)/x,casts:a.reduce((y,M)=>y+M,0),hits:v,manaSpent:u,damagePerMana:u?d/u:null,manaWaitMs:h,ampGainPct:m?(d/m-1)*100:0,breakdown:e.map((y,M)=>({name:y.name,casts:a[M]})),...n?{events:o}:{}}}function _n(e,t){if(Mn(e),t!==void 0&&![...e.skills,...e.rotations].some(r=>r.name===t))throw Error("Unknown trace name");let i=[...e.skills.map(r=>({name:r.name,skills:[r],type:"solo"})),...e.rotations.map(r=>({name:r.name,skills:r.priority.map(a=>e.skills.find(o=>o.name===a)),type:"rotation"}))],n=e.scenarios.map(r=>{let a=i.map(l=>({name:l.name,type:l.type,...yn(l.skills,r,e.rank,t===l.name)})),o=a.filter(l=>l.type==="solo").sort((l,s)=>l.dps-s.dps),c=(o[Math.floor((o.length-1)/2)].dps+o[Math.floor(o.length/2)].dps)/2;for(let l of a)l.deltaPct=c?(l.dps/c-1)*100:null,l.flags=[],l.casts?l.hits||l.flags.push("NO_HIT"):l.flags.push("NO_CAST"),l.type==="solo"&&o.length>=3&&c>0&&Math.abs(l.deltaPct)>e.thresholdPct+1e-9&&l.flags.push(l.deltaPct>0?"HIGH":"LOW"),l.ampGainPct>e.thresholdPct+1e-9&&l.flags.push("AMP"),l.manaWaitMs>=r.durationMs*.25&&l.flags.push("MANA");return{name:r.name,median:c,rows:a.sort((l,s)=>s.dps-l.dps)}});return{version:1,rank:e.rank,thresholdPct:e.thresholdPct,scenarios:n}}function mm(e,t){let i=_n(e),n=_n(t);if(e.scenarios.length!==t.scenarios.length||e.scenarios.some(r=>!t.scenarios.some(a=>Object.keys(r).every(o=>r[o]===a[o]))))throw Error("Scenario conditions differ");return n.scenarios.map(r=>{let a=i.scenarios.find(o=>o.name===r.name);return{name:r.name,rows:[...new Set([...r.rows,...a.rows].map(o=>o.name))].map(o=>{let c=a.rows.find(s=>s.name===o),l=r.rows.find(s=>s.name===o);return{name:o,before:c?.dps??null,after:l?.dps??null,changePct:c?.dps&&l?(l.dps/c.dps-1)*100:null}})}})}function fm(e){let t=["name","type","dps","damage","first3s","dpsSD","casts","hits","manaSpent","damagePerMana","manaWaitMs","ampGainPct","deltaPct","flags"],i=n=>'"'+String(n??"").replace(/^([=+@-])/,r=>typeof n=="string"?"'"+r:r).replaceAll('"','""')+'"';return[["scenario","rank",...t],...e.scenarios.flatMap(n=>n.rows.map(r=>[n.name,e.rank,...t.map(a=>r[a])]))].map(n=>n.map(i).join(",")).join(`\r
`)}typeof xn<"u"&&(xn.exports={validate:Mn,analyze:_n,compare:mm,csv:fm,pairs:pm});function pm(e,t,i=10){Mn(e);let n=e.scenarios.find(o=>o.name===t);if(!n)throw Error("Unknown scenario");if(e.skills.length>64)throw Error("Pair search: choose up to 64 skills");let r=new Map(e.skills.map(o=>[o.name,yn([o],n,e.rank).dps])),a=[];for(let o of e.skills)for(let c of e.skills){if(o===c)continue;let l=yn([o,c],n,e.rank),s=Math.max(r.get(o.name),r.get(c.name));l.breakdown.every(u=>u.casts)&&a.push({priority:[o.name,c.name],dps:l.dps,vsBestSoloPct:s?(l.dps/s-1)*100:null,ampGainPct:l.ampGainPct})}return a.sort((o,c)=>c.dps-o.dps).slice(0,i)}});var to=oe((j0,Cn)=>{"use strict";function ve(e,t){if(!e)throw Error(t)}var Ki=e=>new Set(e).size===e.length,Ks={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Qs={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},ot=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),bn=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),Sn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function wn(e,t,i="$"){let n=(r,a)=>ve(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))wn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>wn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function An(e){wn(e,eo);let t=e.skills||e.nodes||[];return ve(Ki(t.map(i=>i.id)),"Duplicate ID"),ve(Ki(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function gm(e,t){ve(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=An(i);for(let r of t){ve(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);ve(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),ve(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Qi(i),i}var st=(e=0,t=1e6)=>ot(e,t,"number"),vm={id:Ks,name:Qs,effect:{enum:["nova","slash","fire","bolt","void","comet","blade","star","shield","heal"]},color:{type:"string",pattern:"^#[a-fA-F0-9]{6}$"},damage:st(),cooldownMs:ot(),mana:st(),hits:ot(1,1e3),intervalMs:ot(),delayMs:ot(),endMs:ot(1),lockMs:ot(50),radius:st(.001),x:st(-1e6),y:st(-1e6),targets:ot(1,1e3),critPct:st(0,100),critMult:st(1,100),growthPct:st(0,1e3),ampPct:st(0,1e3),ampMs:ot()},eo=bn({version:{const:1},skills:Sn(bn(vm),1),rotations:Sn(bn({name:Qs,priority:Sn(Ks,1,32)}),0,50)});function Qi(e){let t=An(e),i=[];ve(Ki([...e.skills,...e.rotations].map(r=>r.name)),"Duplicate rotation or skill name");for(let r of e.rotations)ve(Ki(r.priority)&&r.priority.every(a=>t.has(a)),r.name+": unknown or duplicate priority ID");let n=e.skills.map(r=>{ve(!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/.test(r.id),r.id+": reserved filename"),ve(Math.abs(Math.round(r.mana*1e3)/1e3-r.mana)<1e-8,"Mana supports up to 3 decimals");let a=r.delayMs+(r.hits-1)*r.intervalMs;return ve(a<r.endMs,r.id+": last hit "+a+" ms must precede endMs"),ve(!!r.ampPct==!!r.ampMs,r.id+": set both ampPct and ampMs or neither"),r.lockMs<r.endMs&&i.push(r.id+": action unlocks before the attack ends"),r.cooldownMs<r.lockMs&&i.push(r.id+": lock limits solo cast rate"),r.hits>1&&!r.intervalMs&&i.push(r.id+": simultaneous hits"),{id:r.id,lastHitMs:a,perTarget:r.damage*r.hits,earliestRecastMs:Math.max(r.lockMs,r.cooldownMs)}});return{status:i.length?"review":"valid",skills:n,warnings:i}}function ym(e){let t=Qi(e),i={},n=An(e),r=[["Boss",3e4,1,200,12,25],["Wave",1e4,5,150,10,0],["Endurance",9e4,1,80,4,10]].map(([a,o,c,l,s,u])=>({name:a,durationMs:o,targets:c,mana:l,regen:s,reductionPct:u}));i["balance/lab.json"]={version:1,rank:1,thresholdPct:25,scenarios:r,skills:e.skills.map(({id:a,effect:o,color:c,x:l,y:s,radius:u,endMs:h,...d})=>d),rotations:e.rotations.map(a=>({name:a.name,priority:a.priority.map(o=>n.get(o).name)}))};for(let a of e.skills){let o={x:a.x,y:a.y,r:a.radius};i["judge/"+a.id+".json"]={version:1,name:a.name,draft:!0,visual:o,damage:{...o},telegraphMs:0,minWarningMs:a.delayMs,visualStartMs:a.delayMs,visualEndMs:a.endMs,damageStartMs:a.delayMs,damageEndMs:a.endMs,expectedHits:a.hits,hitsMs:[],tolerance:0,timeToleranceMs:0},i["flare/"+a.id+".json"]={frames:24,fps:20,layers:[{id:a.effect,color:a.color,size:82,power:75,particles:48,start:0,end:100}]}}return i["evolution/tree.json"]={version:1,level:1,budget:10,owned:[],nodes:e.skills.map(({id:a,name:o})=>({id:a,name:o,level:1,cost:1,requires:[]}))},i["combo/links.json"]={version:1,mana:100,regenPerSec:0,starters:e.skills.map(a=>a.id),skills:e.skills.map(a=>({id:a.id,name:a.name,cooldownMs:a.cooldownMs,stunMs:0,cost:a.mana,gain:0})),links:[]},i["engine/catalog.json"]=e,i["review.json"]={...t,assumptions:["Judge geometry is intended only. Supply observed hits and actual collision data.","Flare recipes are 1.2 s styling previews only.","Lab encounters are examples. Combo stun/links and evolution dependencies require authoring."]},i}function _m(e){ve(e&&typeof e=="object"&&Array.isArray(e.skills),"Provide skills[] with at least id and name"),ve(Object.keys(e).every(n=>["skills","rotations","version"].includes(n))&&(!Object.hasOwn(e,"version")||e.version===1),"Unexpected brief field or version");let t=[],i={version:1,skills:e.skills.map(n=>{ve(n&&n.id&&n.name,"id and name required");let a={...{effect:"nova",color:"#70dcff",damage:100,cooldownMs:1500,mana:10,hits:1,intervalMs:100,delayMs:250,radius:60,x:0,y:0,targets:1,critPct:0,critMult:2,growthPct:0,ampPct:0,ampMs:0},...n};return a.endMs=n.endMs===void 0?a.delayMs+(a.hits-1)*a.intervalMs+100:n.endMs,a.lockMs=n.lockMs===void 0?Math.max(50,a.endMs):n.lockMs,t.push({id:n.id,fields:Object.keys(a).filter(o=>!Object.hasOwn(n,o))}),a}),rotations:e.rotations===void 0?[]:e.rotations};return{catalog:i,assumed:t,report:Qi(i)}}var xm={schema:eo,run:Qi,compile:ym,revise:gm,draft:_m};typeof Cn<"u"&&(Cn.exports=xm)});var no=oe((G0,Dn)=>{"use strict";function qe(e,t){if(!e)throw Error(t)}var rr=e=>new Set(e).size===e.length,er={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Mm={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},ir=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),En=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),Tn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function In(e,t,i="$"){let n=(r,a)=>qe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))In(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>In(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function io(e){In(e,ro);let t=e.skills||e.nodes||[];return qe(rr(t.map(i=>i.id)),"Duplicate ID"),qe(rr(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function bm(e,t){qe(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=io(i);for(let r of t){qe(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);qe(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),qe(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Nn(i),i}var tr=ir(0,1e6,"number"),ro=En({version:{const:1},mana:tr,regenPerSec:tr,starters:Tn(er,1),skills:Tn(En({id:er,name:Mm,cooldownMs:ir(),stunMs:ir(),cost:tr,gain:tr}),1),links:Tn(En({from:er,to:er,atMs:ir(1),reset:{type:"boolean"}}),0,4e3)});function Nn(e){let t=io(e),{skills:i,links:n}=e,r=A=>{let g=Math.round(A*1e3);return qe(Math.abs(g/1e3-A)<1e-8,"Use at most three decimal places for resources"),g},a=r(e.mana),o=r(e.regenPerSec),c=new Map(i.map((A,g)=>[A.id,g])),l=i.map(()=>[]),s=new Set,u=new Set;qe(rr(e.starters)&&e.starters.every(A=>t.has(A)),"Invalid starter IDs"),qe(rr(n.map(A=>[A.from,A.to,A.atMs,A.reset].join())),"Duplicate link");for(let A of i)r(A.cost),r(A.gain);n.forEach((A,g)=>{qe(t.has(A.from)&&t.has(A.to),"Unknown link #"+g),l[c.get(A.from)].push(g)});let h=new Set,d=new Map,m=[],f=[],p=Math.min(25e3,Math.floor(15e5/i.length)),v=!1,_=null,x=0,y=[];function M(A,g,b,w,C){let S=c.get(A),T=i[S];g=Math.min(a,g-r(T.cost)+r(T.gain)),b[S]=T.cooldownMs;let D=[S,g,...b].join(),F={id:A,ms:w,via:C,mana:g/1e3};if(d.has(D)){let P=d.get(D);_={prefix:m.slice(0,P),cycle:[...m.slice(P),F],periodMs:w-m[P].ms};return}if(!h.has(D)){if(h.size>=p){v=!0;return}h.add(D),d.set(D,m.length),m.push(F),f.push({key:D,i:S,cd:b,mana:g,ms:w,next:0})}}for(let A of e.starters){if(r(t.get(A).cost)>a){s.add("starter "+A+": mana");continue}for(M(A,a,i.map(()=>0),0,null);f.length&&!_&&!v;){let g=f.at(-1);if(g.next===l[g.i].length){y.length||(y=m.slice()),f.pop(),d.delete(g.key),m.pop();continue}if(++x>2e5){v=!0;break}let b=l[g.i][g.next++],w=n[b],C=w.atMs,S=t.get(w.to);if(C>=i[g.i].stunMs){s.add("#"+b+": stun expired");continue}if(!w.reset&&g.cd[c.get(w.to)]>C){s.add("#"+b+": cooldown");continue}let T=Math.min(a,g.mana+Math.floor(C*o/1e3));if(T<r(S.cost)){s.add("#"+b+": mana");continue}u.add(b),M(w.to,T,g.cd.map(D=>Math.max(0,D-C)),g.ms+C,b)}if(_||v)break}return{status:_?"loop":v?"inconclusive":"finite",states:h.size,limit:p,loop:_,sample:_?[]:y,blockedSamples:[...s],traversed:[...u]}}function Sm(e){return{"engine/combo.json":e,"review.json":Nn(e)}}var wm={schema:ro,run:Nn,compile:Sm,revise:bm};typeof Dn<"u"&&(Dn.exports=wm)});var lo=oe((W0,Rn)=>{"use strict";function ye(e,t){if(!e)throw Error(t)}var ar=e=>new Set(e).size===e.length,kn={type:"string",pattern:"^[a-z][a-z0-9_]{0,39}$"},Cm={type:"string",pattern:"^\\S(?:[^\\u0000-\\u001f]*\\S)?$",minLength:1,maxLength:80},nr=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),ao=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1}),Pn=(e,t=0,i=500)=>({type:"array",items:e,minItems:t,maxItems:i});function Ln(e,t,i="$"){let n=(r,a)=>ye(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Ln(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Ln(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function so(e){Ln(e,oo);let t=e.skills||e.nodes||[];return ye(ar(t.map(i=>i.id)),"Duplicate ID"),ye(ar(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Am(e,t){ye(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=so(i);for(let r of t){ye(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);ye(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),ye(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return sr(i),i}var oo=ao({version:{const:1},level:nr(1,1e4),budget:nr(0,1e9),owned:Pn(kn),nodes:Pn(ao({id:kn,name:Cm,requires:Pn(kn),level:nr(1,1e4),cost:nr(0,1e6)}),1)});function sr(e){let t=so(e),i=new Set(e.owned),n=new Map,r=[],a=new Set;ye(ar(e.owned)&&e.owned.every(l=>t.has(l)),"Invalid owned IDs");function o(l,s){if(ye(t.has(l),"Unknown requirement "+l),ye(!a.has(l),"Cycle: "+[...s,l].join(" \u2192 ")),n.has(l))return n.get(l);let u=t.get(l),h=new Set;ye(ar(u.requires),l+": duplicate requirement"),a.add(l);let d=0,m=u.level;for(let f of u.requires){let p=o(f,[...s,l]);for(let v of p.deps)h.add(v);h.add(f),d=Math.max(d,p.tier+1),m=Math.max(m,p.level)}return a.delete(l),r.push(l),n.set(l,{tier:d,level:m,deps:h}),n.get(l)}for(let l of e.nodes)o(l.id,[]);for(let l of i)ye([...n.get(l).deps].every(s=>i.has(s)),l+": owned without prerequisites"),ye(n.get(l).level<=e.level,l+": owned above player level");let c=r.map(l=>{let s=n.get(l),u=t.get(l),h=[...s.deps,l].filter(m=>!i.has(m)),d=h.reduce((m,f)=>m+t.get(f).cost,0);return{id:l,name:u.name,tier:s.tier,level:s.level,plan:h,total:d,shortfall:Math.max(0,d-e.budget),fusion:u.requires.length>1,status:i.has(l)?"owned":s.level>e.level?"level":d>e.budget?"budget":h.length===1?"ready":"reachable"}});return{status:"valid",tiers:1+Math.max(...c.map(l=>l.tier)),nodes:c}}function Em(e){ye(Array.isArray(e?.skills)&&e.skills.length,"Expected skills array"),ye(e.fusion===void 0||typeof e.fusion=="boolean","fusion must be boolean");let t=e.width??2;ye(Number.isInteger(t)&&t>=1&&t<=10,"Width 1..10");let i=e.skills.map(({id:a,name:o},c)=>{let l=Math.floor((c-1)/t),s=1,u=c?[e.skills[l].id]:[];return e.fusion===!0&&c===e.skills.length-1&&c>=3&&u.splice(0,1,e.skills[c-2].id,e.skills[c-1].id),{id:a,name:o,level:s,cost:s,requires:u}}),n={version:1,level:1,budget:1,owned:[],nodes:i},r=sr(n);for(let a of r.nodes){let o=i.find(c=>c.id===a.id);o.level=o.cost=a.tier+1}return n}function Tm(e){let t=sr(e);return{"engine/tree.json":e,"review.json":t,"tree.mmd":`flowchart TD
`+e.nodes.map(i=>"  n_"+i.id+'["'+i.name.replace(/[^\p{L}\p{N} _-]/gu," ")+`"]
`+i.requires.map(n=>"  n_"+n+" --> n_"+i.id).join(`
`)).join(`
`)}}var Im={schema:oo,run:sr,compile:Tm,revise:Am,generate:Em};typeof Rn<"u"&&(Rn.exports=Im)});var fo=oe((q0,Bn)=>{"use strict";function Oe(e,t){if(!e)throw Error(t)}var co=e=>new Set(e).size===e.length,gi=(e=0,t=6e5,i="integer")=>({type:i,minimum:e,maximum:t}),uo=e=>({type:"object",properties:e,required:Object.keys(e),additionalProperties:!1});function On(e,t,i="$"){let n=(r,a)=>Oe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))On(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>On(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}function ho(e){On(e,mo);let t=e.skills||e.nodes||[];return Oe(co(t.map(i=>i.id)),"Duplicate ID"),Oe(co(t.map(i=>i.name)),"Duplicate name"),new Map(t.map(i=>[i.id,i]))}function Dm(e,t){Oe(Array.isArray(t)&&t.length>0&&t.length<=500,"Expected an array of edits");let i=structuredClone(e),n=ho(i);for(let r of t){Oe(r&&typeof r=="object"&&Object.keys(r).sort().join()==="after,before,field,id","Expected id, field, before, after");let a=n.get(r.id);Oe(a&&typeof r.field=="string"&&r.field!=="id"&&Object.hasOwn(a,r.field),"Unknown ID or field"),Oe(JSON.stringify(a[r.field])===JSON.stringify(r.before),"Stale edit: "+r.id+"."+r.field),a[r.field]=r.after}return Un(i),i}var Xt=gi(0,100,"number"),mo=uo({version:{const:1},mode:{enum:["overlay","difference"]},columns:gi(1,500),rows:gi(1,500),frames:gi(1,4096),threshold:gi(1,255),screenLimit:Xt,focusLimit:Xt,focus:uo({x:Xt,y:Xt,w:Xt,h:Xt})});function Nm(){let i=new Uint8ClampedArray(921600);for(let n=0;n<360;n++)for(let r=0;r<640;r++){let a=Math.hypot(r-355,n-178),o=Math.atan2(n-178,r-355),c=Math.max(0,1-a/190),l=Math.max(0,1-Math.abs(a-100-10*Math.sin(o*7))/22),s=(n*640+r)*4;i.set([255,120+100*l,70+100*l,Math.min(255,255*(c**1.4+l+.5*c*Math.cos(12*o+a*.04)**6))],s)}return{width:640,height:360,data:i}}function Un(e,t,i){ho(e);let{focus:n,columns:r,rows:a,frames:o,mode:c}=e;if(Oe(n.w>0&&n.h>0&&n.x+n.w<=100&&n.y+n.h<=100,"Invalid focus rectangle"),Oe(o<=r*a,"Frames exceed sheet capacity"),!t)return{status:"needs_image"};Oe(t.width%r===0&&t.height%a===0,"Sheet does not divide evenly");let l=t.width/r,s=t.height/a,u=c==="difference";u&&Oe(i&&t.width===i.width&&t.height===i.height,"Supply a matching clean PNG");let h=Math.floor(l*n.x/100),d=Math.ceil(l*(n.x+n.w)/100),m=Math.floor(s*n.y/100),f=Math.ceil(s*(n.y+n.h)/100),p=[],v=!0,_=0,x=0;for(let A=0;A<o;A++){let g=A%r*l,b=Math.floor(A/r)*s,w=0,C=0,S=0;for(let P=0;P<s;P++)for(let U=0;U<l;U++){let j=((b+P)*t.width+g+U)*4,V=t.data,W=i?.data;if(V[j+3]<255&&(v=!1),u&&(V[j+3]!==255||W[j+3]!==255))throw Error("Difference mode requires opaque screenshot pairs");let z=u?Math.max(Math.abs(V[j]-W[j]),Math.abs(V[j+1]-W[j+1]),Math.abs(V[j+2]-W[j+2])):V[j+3];S+=z,z>=e.threshold&&(w++,U>=h&&U<d&&P>=m&&P<f&&C++)}let T=100*w/(l*s),D=100*C/((d-h)*(f-m)),F=T>e.screenLimit||D>e.focusLimit;_=F?_+1:0,x=Math.max(x,_),p.push({frame:A+1,screenPct:T,focusPct:D,meanSignal:S/(l*s),over:F})}let y=A=>p.reduce((g,b)=>g[A]>=b[A]?g:b),M=v&&!u?["Fully opaque input. Use difference mode for screenshots."]:[];return{status:x||M.length?"review":"within_limits",mode:c,width:l,height:s,warnings:M,peakScreen:y("screenPct"),peakFocus:y("focusPct"),longestRun:x,frames:p}}function km(e,t,i){let n=Un(e,t,i);return Oe(n.frames,"PNG required"),{"engine/visibility.json":e,"review.json":n,"frames.csv":`frame,screenPct,focusPct,meanSignal,over
`+n.frames.map(r=>Object.values(r).join(",")).join(`
`)}}var Pm={schema:mo,run:Un,compile:km,revise:Dm,synthetic:Nm};typeof Bn<"u"&&(Bn.exports=Pm)});var go=oe((Y0,Fn)=>{"use strict";function pt(e,t){if(!e)throw Error(t)}var Lm=e=>new Set(e).size===e.length;function zn(e,t,i="$"){let n=(r,a)=>pt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))zn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>zn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Rm=e=>Math.round(e*1e6)/1e6,Om=(e,t)=>pt(Lm(e.map(i=>i[t])),"Duplicate "+t),Bm=e=>(Om(e,"id"),new Map(e.map(t=>[t.id,t])));function or(e){zn(e,po);let t=[],i=[],n={},c=Fm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Rm(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Um(e){let{artifacts:t,...i}=or(e);return{"engine/input.json":e,"review.json":i,...t}}function zm(e,t){pt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;pt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];pt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(pt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return or(i),i}var po={type:"object",properties:{version:{const:1},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},kind:{enum:["cast","spend","hit","cancel","end"]},cast:{type:"string",maxLength:500,pattern:"\\S"},skill:{type:"string",maxLength:500,pattern:"\\S"},actor:{type:"string",maxLength:500,pattern:"\\S"},target:{type:"string",maxLength:500,pattern:"\\S"},token:{type:"string",maxLength:500,pattern:"\\S"},value:{type:"number",minimum:0,maximum:1e9}},required:["ms","kind","cast","skill","actor","target","token","value"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","skills","events"],additionalProperties:!1};function Fm(e,{flag:t,point:i,file:n}){let r=Bm(e.skills),a=new Map,o=new Map,c=[];e.events.length||t("NO_EVENTS","input","Provide recorded casts");let l=-1,s=0;for(let[h,d]of e.events.entries()){let m=JSON.stringify([d.actor,d.cast]),f=JSON.stringify([d.actor,d.skill]),p=r.get(d.skill);pt(p,"Unknown skill "+d.skill),d.ms<l&&t("UNSORTED",h,d.ms),l=d.ms;let v=a.get(m);if(d.kind==="cast"){if(v){t("DUPLICATE_CAST",h,d.cast);continue}d.ms<(o.get(f)||0)&&t("COOLDOWN",h,o.get(f)-d.ms),o.set(f,d.ms+p.cooldownMs),v={cast:d.cast,actor:d.actor,skill:d.skill,start:d.ms,spent:0,seen:new Set,counts:new Map,damage:0,closed:!1},a.set(m,v)}else if(v)if(d.skill!==v.skill){t("SKILL_CHANGED",h,d.cast);continue}else if(v.closed){t("AFTER_CLOSE",h,d.kind);continue}else if(d.kind==="spend")v.spent+=d.value,v.spent>p.mana+1e-6&&t("OVERSPEND",h,v.spent);else if(d.kind==="hit"){let _=JSON.stringify([d.target,d.token]);v.seen.has(_)&&t("DUPLICATE_HIT",h,d.target+" / "+d.token),v.seen.add(_);let x=1+(v.counts.get(d.target)||0);v.counts.set(d.target,x),x>p.hits&&t("HIT_LIMIT",h,x),v.damage+=d.value,s+=d.value}else v.closed=d.kind;else{t("ORPHAN",h,d.cast);continue}c.push({index:h,ms:d.ms,kind:d.kind,cast:d.cast,elapsed:d.ms-v.start}),i(d.ms+" ms \xB7 "+d.kind,d.ms,d.skill+" / "+d.cast)}let u=[];for(let h of a.values())h.closed||t("UNCLOSED",h.cast,h.skill),h.closed!=="cancel"&&Math.abs(h.spent-r.get(h.skill).mana)>1e-6&&t("COST",h.cast,h.spent),u.push({actor:h.actor,cast:h.cast,skill:h.skill,spent:h.spent,damage:h.damage,closed:h.closed});return n("casts.json",u),{metrics:{casts:a.size,damage:s,events:e.events.length},rows:c}}function Hm(e,t){function i(a){return pt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,skills:i(e),events:[]};return or(r),r}var Vm={schema:po,run:or,compile:Um,revise:zm,fromForge:Hm};typeof Fn<"u"&&(Fn.exports=Vm)});var yo=oe((X0,Vn)=>{"use strict";function Be(e,t){if(!e)throw Error(t)}var jm=e=>new Set(e).size===e.length;function Hn(e,t,i="$"){let n=(r,a)=>Be(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Hn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Hn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var lr=e=>Math.round(e*1e6)/1e6,Gm=(e,t)=>Be(jm(e.map(i=>i[t])),"Duplicate "+t),Wm=e=>(Gm(e,"id"),new Map(e.map(t=>[t.id,t])));function jn(e){Hn(e,vo);let t=[],i=[],n={},c=Xm(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:lr(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function qm(e){let{artifacts:t,...i}=jn(e);return{"engine/input.json":e,"review.json":i,...t}}function Ym(e,t){Be(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Be(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Be(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Be(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return jn(i),i}var vo={type:"object",properties:{version:{const:1},durationMs:{type:"integer",minimum:1,maximum:6e5},hp:{type:"number",minimum:1,maximum:1e9},enemyHp:{type:"number",minimum:1,maximum:1e9},definitions:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},kind:{enum:["dot","boost","resist","reflect","immune","stun","silence"]},power:{type:"number",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},tickMs:{type:"integer",minimum:0,maximum:1e9},cap:{type:"integer",minimum:1,maximum:1e4},policy:{enum:["ignore","stack","refresh"]}},required:["id","kind","power","durationMs","tickMs","cap","policy"],additionalProperties:!1},minItems:1,maxItems:500},events:{type:"array",items:{type:"object",properties:{ms:{type:"integer",minimum:0,maximum:1e9},action:{enum:["apply","cleanse","attack","heal"]},status:{type:"string",maxLength:500},target:{enum:["A","B"]},amount:{type:"number",minimum:0,maximum:1e9}},required:["ms","action","status","target","amount"],additionalProperties:!1},minItems:0,maxItems:2e4}},required:["version","durationMs","hp","enemyHp","definitions","events"],additionalProperties:!1};function Xm(e,{flag:t,point:i,file:n}){let r=Wm(e.definitions),a={A:e.hp,B:e.enemyHp},o={A:new Map,B:new Map},c=[...e.events].sort((x,y)=>x.ms-y.ms);for(let x of c)Be(x.ms<e.durationMs,"Event outside duration"),["attack","heal"].includes(x.action)||Be(r.has(x.status),"Unknown status "+x.status);for(let x of r.values())x.kind==="dot"&&Be(x.tickMs>=1,"DOT interval required");let l=(x,y)=>[...o[x].values()].filter(M=>M.kind===y),s=(x,y)=>l(x,y).reduce((M,A)=>M+A.power*A.stacks,0),u=x=>x==="A"?"B":"A",h=0,d=0,m=0,f=0,p=[],v=0;function _(x,y,M,A=!1){if(a[x]<=0)return;l(x,"immune").length&&(y=0),y=Math.max(0,lr(y*(1-Math.min(100,s(x,"resist"))/100))),f+=Math.min(a[x],y),a[x]=lr(Math.max(0,a[x]-y)),p.push({ms:h,target:x,kind:M,amount:y,hp:a[x]}),i(h+" ms \xB7 "+x,y,M+" / HP "+a[x]);let g=s(x,"reflect");if(y>0&&g>0){if(A){t("REFLECT_GUARD",h,"Reciprocal reflection suppressed");return}_(u(x),y*g/100,"reflection",!0)}}for(;h<e.durationMs;){Be(++m<=3e4,"Simulation step limit");for(let y of Object.values(o))for(let[M,A]of y)h>=A.end&&y.delete(M);for(;d<c.length&&c[d].ms===h;){let y=c[d++],M=o[y.target],A=r.get(y.status),g=M.get(y.status);if(y.action==="heal")a[y.target]>0&&(a[y.target]=Math.min(y.target==="A"?e.hp:e.enemyHp,a[y.target]+y.amount));else if(y.action==="attack"){let b=u(y.target);a[b]<=0||l(b,"stun").length||l(b,"silence").length?t("BLOCKED_ATTACK",h,b):_(y.target,y.amount*(1+s(b,"boost")/100),"attack")}else if(y.action==="cleanse")M.delete(y.status);else if(["stun","silence","dot"].includes(A.kind)&&l(y.target,"immune").length)t("STATUS_BLOCKED",h,A.id);else if(!(g&&A.policy==="ignore")){let b=g&&A.policy==="stack"?Math.min(A.cap,g.stacks+1):1;M.set(A.id,{...A,stacks:b,end:h+A.durationMs,next:g?.next??(A.kind==="dot"?h+A.tickMs:1/0)})}}let x=c[d]?.ms??e.durationMs;for(let y of["A","B"])for(let M of o[y].values())Be(++v<=2e6,"Reduce status workload"),M.next===h&&(_(y,M.power*M.stacks,M.id),M.next+=M.tickMs),x=Math.min(x,M.next,M.end);Be(x>h,"Invalid event interval"),h=x}return n("damage-log.json",p),{metrics:{hpA:a.A,hpB:a.B,damage:lr(f)},hp:a}}var Zm={schema:vo,run:jn,compile:qm,revise:Ym};typeof Vn<"u"&&(Vn.exports=Zm)});var Mo=oe((Z0,Wn)=>{"use strict";function At(e,t){if(!e)throw Error(t)}var Jm=e=>new Set(e).size===e.length;function Gn(e,t,i="$"){let n=(r,a)=>At(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Gn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Gn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var $m=e=>Math.round(e*1e6)/1e6,_o=(e,t)=>At(Jm(e.map(i=>i[t])),"Duplicate "+t),Km=e=>(_o(e,"id"),new Map(e.map(t=>[t.id,t])));function cr(e){Gn(e,xo);let t=[],i=[],n={},c=tf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:$m(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Qm(e){let{artifacts:t,...i}=cr(e);return{"engine/input.json":e,"review.json":i,...t}}function ef(e,t){At(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;At(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];At(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(At(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return cr(i),i}var xo={type:"object",properties:{version:{const:1},range:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},observed:{type:"array",items:{type:"object",properties:{caseId:{type:"string",maxLength:500,pattern:"\\S"},actual:{type:"boolean"}},required:["caseId","actual"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","range","skills","observed"],additionalProperties:!1};function tf(e,{flag:t,point:i,file:n}){Km(e.skills),_o(e.observed,"caseId");let r=new Map(e.observed.map(l=>[l.caseId,l.actual])),a=[],o=0,c=0;for(let l of e.skills){let s={skill:l.id,mana:l.mana,alive:!0,silenced:!1,elapsedMs:l.cooldownMs,distance:e.range},u=(h,d,m)=>{let f=l.id+"."+h,p=r.get(f);r.delete(f),p===void 0?c++:p!==m?t("FAILED",f,{expected:m,actual:p}):o++,a.push({caseId:f,input:{...s,...d},expected:m,actual:p??null}),i(f,p===void 0?0:p===m?1:-1,p===void 0?"PENDING":p===m?"PASS":"FAIL")};u("ready",{},!0),u("dead",{alive:!1},!1),u("silenced",{silenced:!0},!1),l.mana>0&&u("mana_low",{mana:Math.max(0,l.mana-1)},!1),l.cooldownMs>0&&u("cooldown",{elapsedMs:l.cooldownMs-1},!1),u("out_of_range",{distance:e.range+1},!1)}for(let l of r.keys())t("UNKNOWN_CASE",l,"Unused observation");return c&&t("PENDING","observed",c),n("cases.json",a),n("runner.cjs",`// node runner.cjs ./adapter.cjs > observations.json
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
})().catch(e=>{console.error(e);process.exitCode=2})`),{metrics:{cases:a.length,passed:o,pending:c}}}function rf(e,t){function i(a){return At(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,range:400,skills:i(e),observed:[]};return cr(r),r}var nf={schema:xo,run:cr,compile:Qm,revise:ef,fromForge:rf};typeof Wn<"u"&&(Wn.exports=nf)});var So=oe((J0,Yn)=>{"use strict";function lt(e,t){if(!e)throw Error(t)}var af=e=>new Set(e).size===e.length;function qn(e,t,i="$"){let n=(r,a)=>lt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))qn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>qn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var sf=e=>Math.round(e*1e6)/1e6,of=(e,t)=>lt(af(e.map(i=>i[t])),"Duplicate "+t),lf=e=>(of(e,"id"),new Map(e.map(t=>[t.id,t])));function ur(e){qn(e,bo);let t=[],i=[],n={},c=hf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:sf(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function cf(e){let{artifacts:t,...i}=ur(e);return{"engine/input.json":e,"review.json":i,...t}}function uf(e,t){lt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;lt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];lt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(lt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return ur(i),i}var bo={type:"object",properties:{version:{const:1},maxWidth:{type:"integer",minimum:1,maximum:5e3},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:1,maxItems:500},translations:{type:"array",items:{type:"object",properties:{skill:{type:"string",maxLength:500,pattern:"\\S"},locale:{enum:["ko","en","ja","zh"]},label:{type:"string",maxLength:500,pattern:"\\S"},template:{type:"string",maxLength:500,pattern:"\\S"},displayed:{type:"string",maxLength:500}},required:["skill","locale","label","template","displayed"],additionalProperties:!1},minItems:0,maxItems:3e3}},required:["version","maxWidth","skills","translations"],additionalProperties:!1};function hf(e,{flag:t,point:i,file:n}){let r=lf(e.skills),a=[],o=new Set;for(let s of e.translations){let u=r.get(s.skill),h=s.skill+"."+s.locale;lt(u,"Unknown skill "+s.skill),lt(!o.has(h),"Duplicate translation "+h),o.add(h);let d={name:s.label,damage:u.damage,mana:u.mana,hits:u.hits,seconds:u.cooldownMs/1e3},m=s.template.replace(/\{([^{}]*)\}/g,(p,v)=>Object.hasOwn(d,v)?d[v]:p);/[{}]/.test(m)&&t("TOKEN",h,m);for(let p of Object.keys(d))s.template.includes("{"+p+"}")||t("OMITTED",h,p);let f=[...m].reduce((p,v)=>p+(/\p{Mark}/u.test(v)?0:v.codePointAt(0)>255?2:1),0);f>e.maxWidth&&t("WIDTH",h,f),s.displayed&&m!==s.displayed&&t("MISMATCH",h,{expected:m,actual:s.displayed}),a.push({skill:u.id,locale:s.locale,text:m,width:f}),i(h,f,m)}for(let s of r.keys())for(let u of["ko","en","ja","zh"])o.has(s+"."+u)||t("MISSING",s,u);let c={ko:"{name} \uD53C\uD574 {damage} \xD7 {hits}\uD68C \xB7 \uB9C8\uB098 {mana} \xB7 {seconds}\uCD08",en:"{name} {damage} \xD7 {hits} hits \xB7 {mana} MP \xB7 {seconds}s",ja:"{name} {damage} \xD7 {hits}\u56DE \xB7 MP {mana} \xB7 {seconds}\u79D2",zh:"{name} \u4F24\u5BB3 {damage} \xD7 {hits}\u6B21 \xB7 \u6CD5\u529B {mana} \xB7 {seconds}\u79D2"},l=[];for(let s of e.skills)for(let u of Object.keys(c))o.has(s.id+"."+u)||l.push({skill:s.id,locale:u,label:s.name,template:c[u],displayed:""});return n("strings.json",a),n("all-locales.json",{...e,translations:[...e.translations,...l]}),{metrics:{skills:r.size,strings:a.length,longest:Math.max(...a.map(s=>s.width))}}}function df(e,t){function i(a){return lt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,maxWidth:65,skills:i(e),translations:[]};return ur(r),r}var mf={schema:bo,run:ur,compile:cf,revise:uf,fromForge:df};typeof Yn<"u"&&(Yn.exports=mf)});var Co=oe(($0,Zn)=>{"use strict";function Zt(e,t){if(!e)throw Error(t)}function Xn(e,t,i="$"){let n=(r,a)=>Zt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Xn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Xn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var ff=e=>Math.round(e*1e6)/1e6;function hr(e){Xn(e,wo);let t=[],i=[],n={},c=vf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:ff(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function pf(e){let{artifacts:t,...i}=hr(e);return{"engine/input.json":e,"review.json":i,...t}}function gf(e,t){Zt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Zt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Zt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Zt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return hr(i),i}var wo={type:"object",properties:{version:{const:1},fps:{type:"number",minimum:1,maximum:1e3},durationMs:{type:"integer",minimum:1,maximum:6e5},toleranceMs:{type:"number",minimum:0,maximum:1e9},cues:{type:"array",items:{type:"object",properties:{group:{type:"string",maxLength:500,pattern:"\\S"},track:{enum:["animation","hit","audio","vfx"]},ms:{type:"integer",minimum:0,maximum:1e9},offsetMs:{type:"integer",minimum:-6e5,maximum:6e5}},required:["group","track","ms","offsetMs"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","fps","durationMs","toleranceMs","cues"],additionalProperties:!1};function vf(e,{flag:t,point:i,file:n}){let r=new Map,a=[];for(let o of e.cues)r.has(o.group)||r.set(o.group,[]),r.get(o.group).push(o);for(let[o,c]of r){let l=c.filter(s=>s.track==="hit");l.length!==1&&t("HIT_COUNT",o,l.length);for(let s of["animation","vfx","audio"])c.some(u=>u.track===s)||t("MISSING",o,s);for(let s of c){let u=Math.round(s.ms*e.fps/1e3),h=l.length===1?l[0].ms+s.offsetMs:null,d=h===null?null:s.ms-h;(s.ms>=e.durationMs||h!==null&&(h<0||h>=e.durationMs))&&t("OUTSIDE",o,s.track),s.track==="hit"&&s.offsetMs!==0&&t("HIT_OFFSET",o,s.offsetMs),d!==null&&Math.abs(d)>e.toleranceMs&&t("DRIFT",o+"."+s.track,d),a.push({...s,frame:u,driftMs:d,suggestedMs:h})}}a.sort((o,c)=>o.ms-c.ms);for(let o of a)i(o.group+" \xB7 "+o.track,o.ms,"F"+o.frame+" / \u0394 "+(o.driftMs??"?")+" ms");return n("timeline.json",a),n("aligned.json",{...e,cues:a.map(({suggestedMs:o,driftMs:c,frame:l,...s})=>({...s,ms:s.track==="hit"||o===null||o<0||o>=e.durationMs?s.ms:o}))}),{metrics:{groups:r.size,cues:a.length,maxDrift:Math.max(...a.map(o=>Math.abs(o.driftMs??0)))}}}function yf(e,t){function i(a){return Zt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let n=i(e),r={version:1,fps:60,durationMs:Math.max(...e.skills.map(a=>a.endMs)),toleranceMs:35,cues:e.skills.flatMap(a=>Array.from({length:a.hits},(o,c)=>({group:a.id+"_"+c,track:"hit",ms:a.delayMs+c*a.intervalMs,offsetMs:0})))};return hr(r),r}var _f={schema:wo,run:hr,compile:pf,revise:gf,fromForge:yf};typeof Zn<"u"&&(Zn.exports=_f)});var Eo=oe((K0,$n)=>{"use strict";function Ue(e,t){if(!e)throw Error(t)}var xf=e=>new Set(e).size===e.length;function Jn(e,t,i="$"){let n=(r,a)=>Ue(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Jn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Jn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Jt=e=>Math.round(e*1e6)/1e6,Mf=(e,t)=>Ue(xf(e.map(i=>i[t])),"Duplicate "+t),bf=e=>(Mf(e,"id"),new Map(e.map(t=>[t.id,t])));function dr(e){Jn(e,Ao);let t=[],i=[],n={},c=Cf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Jt(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Sf(e){let{artifacts:t,...i}=dr(e);return{"engine/input.json":e,"review.json":i,...t}}function wf(e,t){Ue(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Ue(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Ue(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Ue(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return dr(i),i}var Ao={type:"object",properties:{version:{const:1},manaPerSec:{type:"number",minimum:0,maximum:1e9},maxSize:{type:"integer",minimum:2,maximum:3},limit:{type:"integer",minimum:1,maximum:500},warningPct:{type:"number",minimum:0,maximum:1e9},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4},uptimePct:{type:"number",minimum:0,maximum:100}},required:["id","name","damage","mana","cooldownMs","hits","uptimePct"],additionalProperties:!1},minItems:1,maxItems:500},effects:{type:"array",items:{type:"object",properties:{from:{type:"string",maxLength:500,pattern:"\\S"},to:{type:"string",maxLength:500,pattern:"\\S"},bonusPct:{type:"number",minimum:-100,maximum:1e3}},required:["from","to","bonusPct"],additionalProperties:!1},minItems:0,maxItems:5e3}},required:["version","manaPerSec","maxSize","limit","warningPct","skills","effects"],additionalProperties:!1};function Cf(e,{flag:t,point:i,file:n}){let r=bf(e.skills),a=new Map;for(let m of e.effects){Ue(r.has(m.from)&&r.has(m.to)&&m.from!==m.to,"Unknown or self effect");let f=JSON.stringify([m.from,m.to]);Ue(!a.has(f),"Duplicate edge"),a.set(f,m.bonusPct)}let o=e.skills.length;Ue(e.maxSize===2||o<=120,"Triples support at most 120 skills. Use pairs for up to 500."),Ue(o>=2,"Two skills required");let c=e.skills.map(m=>{Ue(m.cooldownMs>0,"Positive cooldown required");let f=m.uptimePct*10/m.cooldownMs;return{...m,base:f*m.damage*m.hits,cost:f*m.mana}}),l=0,s=0,u=[],h=[];function d(m){l++;let f=m.reduce((y,M)=>y+M.cost,0),p=f?Math.min(1,e.manaPerSec/f):1,v=0,_=0;for(let y of m){let M=0;for(let A of m)A!==y&&(M+=(a.get(JSON.stringify([A.id,y.id]))||0)*A.uptimePct/100);v+=y.base*p,_+=y.base*p*Math.max(0,1+M/100)}let x=v?(_/v-1)*100:0;x>e.warningPct+1e-8&&s++,x>0&&(h.length<e.limit||x>h.at(-1).gainPct)&&(h.push({members:m.map(y=>y.id),gainPct:Jt(x),dps:Jt(_)}),h.sort((y,M)=>M.gainPct-y.gainPct),h.length>e.limit&&h.pop()),(u.length<e.limit||_>u.at(-1).dps)&&(u.push({members:m.map(y=>y.id),dps:_,base:v,gainPct:Jt(x),manaScale:Jt(p)}),u.sort((y,M)=>M.dps-y.dps),u.length>e.limit&&u.pop())}for(let m=0;m<o;m++)for(let f=m+1;f<o;f++)if(d([c[m],c[f]]),e.maxSize===3)for(let p=f+1;p<o;p++)d([c[m],c[f],c[p]]);for(let m of u)i(m.members.join(" + "),m.dps,m.gainPct+"% \xB7 MP \xD7"+m.manaScale);return s&&t("AMPLIFIED","all",s),n("ranking.json",u),n("amplifiers.json",h),{metrics:{tested:l,alerts:s,bestDps:Jt(u[0].dps)},top:u}}function Af(e,t){function i(a){return Ue(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let n=i(e),r={version:1,manaPerSec:20,maxSize:n.length<=120?3:2,limit:12,warningPct:30,skills:n.map(a=>({...a,uptimePct:100})),effects:[]};return dr(r),r}var Ef={schema:Ao,run:dr,compile:Sf,revise:wf,fromForge:Af};typeof $n<"u"&&($n.exports=Ef)});var Io=oe((Q0,ea)=>{"use strict";function Je(e,t){if(!e)throw Error(t)}function Kn(e,t,i="$"){let n=(r,a)=>Je(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))Kn(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>Kn(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Qn=e=>Math.round(e*1e6)/1e6;function ta(e){Kn(e,To);let t=[],i=[],n={},c=Df(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Qn(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Tf(e){let{artifacts:t,...i}=ta(e);return{"engine/input.json":e,"review.json":i,...t}}function If(e,t){Je(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Je(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Je(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Je(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return ta(i),i}var To={type:"object",properties:{version:{const:1},width:{type:"integer",minimum:1,maximum:80},height:{type:"integer",minimum:1,maximum:80},startX:{type:"integer",minimum:0,maximum:1e9},startY:{type:"integer",minimum:0,maximum:1e9},stepMs:{type:"integer",minimum:1,maximum:1e4},speed:{type:"number",minimum:0,maximum:1e4},steps:{type:"integer",minimum:1,maximum:300},radius:{type:"number",minimum:0,maximum:1e9},hazards:{type:"array",items:{type:"object",properties:{shape:{enum:["circle","cone","beam","projectile","homing"]},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},size:{type:"number",minimum:0,maximum:1e9},angle:{type:"number",minimum:-360,maximum:360},spread:{type:"number",minimum:0,maximum:360},warningMs:{type:"integer",minimum:0,maximum:1e9},startMs:{type:"integer",minimum:0,maximum:1e9},endMs:{type:"integer",minimum:0,maximum:1e9}},required:["shape","x","y","size","angle","spread","warningMs","startMs","endMs"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","width","height","startX","startY","stepMs","speed","steps","radius","hazards"],additionalProperties:!1};function Df(e,{flag:t,point:i,file:n}){let{width:r,height:a,startX:o,startY:c,stepMs:l,speed:s,radius:u}=e;Je(o<r&&c<a,"Start outside arena"),Je(e.steps*r*a*e.hazards.length<=6e6,"Reduce grid, attacks or steps");for(let M of e.hazards)Je(M.warningMs<=M.startMs&&M.startMs<M.endMs,"Invalid warning or attack time"),(M.startMs%l||M.endMs%l)&&t("SUBSTEP",M.shape,"Align activity to grid or lower stepMs"),M.endMs>e.steps*l+l&&t("TRUNCATED",M.shape,M.endMs);function h(M,A,g){return e.hazards.some(b=>{if(b.shape==="homing"||g<b.startMs||g>=b.endMs)return!1;let w=b.angle*Math.PI/180,C=M-b.x,S=A-b.y,T=C*Math.cos(w)+S*Math.sin(w),D=Math.abs(S*Math.cos(w)-C*Math.sin(w));if(b.shape==="circle")return Math.hypot(C,S)<=b.size+u;if(b.shape==="beam")return T>=-u&&T<=b.size+u&&D<=b.spread/2+u;if(b.shape==="cone"){let F=Math.atan2(D,T),P=Math.hypot(C,S);return P<=b.size+u&&(P<=u||F<=b.spread*Math.PI/360+Math.asin(u/P))}return Math.hypot(M-(b.x+Math.cos(w)*b.spread*(g-b.startMs)/1e3),A-(b.y+Math.sin(w)*b.spread*(g-b.startMs)/1e3))<=b.size+u})}let d=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],m=e.hazards.filter(M=>M.shape==="homing");Je(m.length<=4,"At most four homing orbs");let f=0;Math.abs(s*l-1e3)>1e-6&&t("GRID_SPEED","cells/step",s*l/1e3);let p=new Map([[c*r+o,null]]),v=[],_=0,x=null;for(let M=0;M<=e.steps;M++){let A=new Map,g=M*l,b=[];for(let C=0;C<r*a;C++)h(C%r,Math.floor(C/r),g)&&b.push(C);let w=new Set(b);for(let[C,S]of p)for(let[T,D]of M&&Math.floor(M*s*l/1e3)>Math.floor((M-1)*s*l/1e3)?d:[[0,0]]){let F=S?S.y*r+S.x:C;Je(++f<=1e6,"Homing search limit: reduce horizon or grid");let P=F%r+T,U=Math.floor(F/r)+D,j=U*r+P;if(P<0||P>=r||U<0||U>=a||w.has(j))continue;let V=m.map((z,R)=>{if(g<z.startMs||g>=z.endMs)return null;let k=S?.orbs[R]||{x:z.x,y:z.y},L=Math.hypot(P-k.x,U-k.y),B=L?Math.min(1,z.spread*Math.min(l,g-z.startMs)/1e3/L):0;return{x:Qn(k.x+B*(P-k.x)),y:Qn(k.y+B*(U-k.y))}});if(V.some((z,R)=>z&&Math.hypot(z.x-P,z.y-U)<=m[R].size+u))continue;let W=m.length?j+":"+JSON.stringify(V):j;A.has(W)||A.set(W,{x:P,y:U,ms:g,parent:S,orbs:V})}!A.size&&x===null&&(x=g,t("NO_ROUTE",g,"No reachable safe cell")),_=Math.max(_,w.size),v.push({ms:g,danger:b,reachable:new Set([...A.values()].map(C=>C.y*r+C.x)).size}),i(g+" ms",A.size,w.size+" danger"),p=A}let y=[];for(let M=p.values().next().value;M;M=M.parent)y.unshift({x:M.x,y:M.y,ms:M.ms,orbs:M.orbs});return n("route.json",y),{metrics:{route:y.length,blockedMs:x??"\u2014",peakCells:_},route:y,frames:v}}var Nf={schema:To,run:ta,compile:Tf,revise:If};typeof ea<"u"&&(ea.exports=Nf)});var No=oe((eg,ra)=>{"use strict";function $t(e,t){if(!e)throw Error(t)}function ia(e,t,i="$"){let n=(r,a)=>$t(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))ia(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>ia(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var mr=e=>Math.round(e*1e6)/1e6;function na(e){ia(e,Do);let t=[],i=[],n={},c=Lf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:mr(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function kf(e){let{artifacts:t,...i}=na(e);return{"engine/input.json":e,"review.json":i,...t}}function Pf(e,t){$t(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;$t(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];$t(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?($t(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return na(i),i}var Do={type:"object",properties:{version:{const:1},targetFps:{type:"number",minimum:1,maximum:1e3},particleLimit:{type:"number",minimum:0,maximum:1e9},drawLimit:{type:"number",minimum:0,maximum:1e9},frames:{type:"array",items:{type:"object",properties:{frame:{type:"integer",minimum:0,maximum:1e9},ms:{type:"number",minimum:1e-5,maximum:1e9},cpuMs:{type:"number",minimum:0,maximum:1e9},gpuMs:{type:"number",minimum:0,maximum:1e9},particles:{type:"integer",minimum:0,maximum:1e9},draws:{type:"integer",minimum:0,maximum:1e9},active:{type:"string",maxLength:500}},required:["frame","ms","cpuMs","gpuMs","particles","draws","active"],additionalProperties:!1},minItems:1,maxItems:1e5}},required:["version","targetFps","particleLimit","drawLimit","frames"],additionalProperties:!1};function Lf(e,{flag:t,point:i,file:n}){let r=1e3/e.targetFps,a=e.frames.map(p=>p.ms).sort((p,v)=>p-v),o=p=>a[Math.ceil(p*a.length)-1],c=0,l=0,s=0,u=0,h=-1,d=new Map,m=[];for(let p of e.frames){$t(p.frame>h,"Frame indices must strictly increase"),p.frame!==h+1&&(l=0),h=p.frame,u+=p.ms;let v=p.ms>r;v&&c++,l=v?l+1:0,s=Math.max(l,s);let _=[];v&&_.push("FRAME"),p.draws>e.drawLimit&&_.push("DRAWS"),p.particles>e.particleLimit&&_.push("PARTICLES"),_.length&&m.push({frame:p.frame,reasons:_,ms:p.ms,cpuMs:p.cpuMs,gpuMs:p.gpuMs});for(let x of new Set(p.active.split(",").map(y=>y.trim()).filter(Boolean))){let y=d.get(x)||{id:x,frames:0,slow:0,total:0};y.frames++,y.total+=p.ms,v&&y.slow++,d.set(x,y)}i("#"+p.frame,p.ms,p.active+" \xB7 "+(_.join(" / ")||"OK"))}m.length&&t("OVER_BUDGET","frames",m.length);let f=[...d.values()].map(p=>({id:p.id,frames:p.frames,meanMs:mr(p.total/p.frames),slowPct:mr(p.slow*100/p.frames)}));return n("overruns.json",m),n("by-effect.json",f),{metrics:{avgFPS:mr(1e3*a.length/u),p95ms:o(.95),slow:c},p99ms:o(.99),budgetMs:r,longest:s,summary:f}}var Rf={schema:Do,run:na,compile:kf,revise:Pf};typeof ra<"u"&&(ra.exports=Rf)});var Po=oe((tg,oa)=>{"use strict";function _e(e,t){if(!e)throw Error(t)}var Of=e=>new Set(e).size===e.length;function aa(e,t,i="$"){let n=(r,a)=>_e(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))aa(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>aa(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var sa=e=>Math.round(e*1e6)/1e6,Bf=(e,t)=>_e(Of(e.map(i=>i[t])),"Duplicate "+t);function la(e){aa(e,ko);let t=[],i=[],n={},c=Hf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:sa(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Uf(e){let{artifacts:t,...i}=la(e);return{"engine/input.json":e,"review.json":i,...t}}function zf(e,t){_e(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;_e(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];_e(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(_e(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return la(i),i}var ko={type:"object",properties:{version:{const:1},expression:{type:"string",maxLength:500,pattern:"\\S"},axis:{type:"string",maxLength:500,pattern:"\\S"},start:{type:"number",minimum:-1e9,maximum:1e9},end:{type:"number",minimum:-1e9,maximum:1e9},step:{type:"number",minimum:1e-7,maximum:1e9},expected:{enum:["increasing","decreasing","any"]},maxJump:{type:"number",minimum:0,maximum:1e9},variables:{type:"array",items:{type:"object",properties:{name:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},value:{type:"number",minimum:-1e9,maximum:1e9}},required:["name","value"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","expression","axis","start","end","step","expected","maxJump","variables"],additionalProperties:!1};function Ff(e){let t=e.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z_]\w*|\S/g)||[];_e(t.length&&t.length<=200,"Use 1..200 tokens");let i=0,n={"+":[1,(s,u)=>s+u],"-":[1,(s,u)=>s-u],"*":[2,(s,u)=>s*u],"/":[2,(s,u)=>s/u],"%":[2,(s,u)=>s%u],"^":[4,(s,u)=>s**u]},r={min:[2,Math.min],max:[2,Math.max],abs:[1,Math.abs],floor:[1,Math.floor],ceil:[1,Math.ceil],sqrt:[1,Math.sqrt],round:[1,Math.round],clamp:[3,(s,u,h)=>Math.min(h,Math.max(u,s))]},a=s=>(_e(Number.isFinite(s),"Non-finite result"),s);function o(s){_e(t[i++]===s,"Expected "+s+" at token "+i)}function c(s=0){let u=t[i++],h;if(u==="(")h=c(),o(")");else if(u==="-"||u==="+"){let d=c(3);h=m=>u==="-"?-d(m):d(m)}else if(Number.isFinite(Number(u)))h=()=>Number(u);else if(u&&/^[A-Za-z_]\w*$/.test(u))if(t[i]==="("){_e(Object.hasOwn(r,u),"Unknown function "+u),i++;let[d,m]=r[u],f=[c()];for(;t[i]===",";)i++,f.push(c());o(")"),_e(f.length===d,"Arity of "+u),h=p=>a(m(...f.map(v=>v(p))))}else h=d=>a(d.get(u));else throw Error("Unexpected token "+String(u));for(;Object.hasOwn(n,t[i])&&n[t[i]][0]>=s;){let d=t[i++],[m,f]=n[d],p=h,v=c(m+(d==="^"?0:1));h=_=>a(f(p(_),v(_)))}return h}let l=c();return _e(i===t.length,"Unexpected trailing token"),l}function Hf(e,{flag:t,point:i,file:n}){Bf(e.variables,"name");let r=new Map(e.variables.map(d=>[d.name,d.value]));_e(r.has(e.axis)&&e.start<=e.end,"Invalid sweep axis or bounds"),_e(e.variables.every(d=>/^[A-Za-z_]\w*$/.test(d.name)),"Invalid variable name");let a=Ff(e.expression),o=Math.floor((e.end-e.start)/e.step+1e-10)+1;_e(o<=10001,"Max 10001 samples");let c=null,l=null,s=null,u=null;try{u=a(r)}catch{t("INVALID_BASE",e.axis,r.get(e.axis))}let h=[];for(let d=0;d<o;d++){let m=e.start+d*e.step;r.set(e.axis,m);let f;try{f=a(r),_e(Math.abs(f)<=1e15,"Magnitude exceeds 1e15")}catch(v){t("DOMAIN",m,v.message),h.push({x:m,y:null}),c=null;continue}f<0&&t("NEGATIVE",m,f);let p=c===null?0:f-c;(e.expected==="increasing"&&p<0||e.expected==="decreasing"&&p>0)&&t("REVERSAL",m,p),Math.abs(p)>e.maxJump&&t("JUMP",m,p),l=l===null?f:Math.min(l,f),s=s===null?f:Math.max(s,f),h.push({x:m,y:f,delta:p}),i(e.axis+" "+sa(m),f,"\u0394 "+sa(p)),c=f}return n("sweep.json",h),{metrics:{current:u??"\u2014",min:l??"\u2014",max:s??"\u2014"}}}var Vf={schema:ko,run:la,compile:Uf,revise:zf};typeof oa<"u"&&(oa.exports=Vf)});var Lo=oe((ig,ua)=>{"use strict";function gt(e,t){if(!e)throw Error(t)}var jf=e=>new Set(e).size===e.length;function fr(e,t,i="$"){let n=(r,a)=>gt(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))fr(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>fr(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var ca=e=>Math.round(e*1e6)/1e6,Gf=(e,t)=>gt(jf(e.map(i=>i[t])),"Duplicate "+t),Wf=e=>(Gf(e,"id"),new Map(e.map(t=>[t.id,t])));function pr(e){fr(e,ha);let t=[],i=[],n={},c=Xf(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:ca(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function qf(e){let{artifacts:t,...i}=pr(e);return{"engine/input.json":e,"review.json":i,...t}}function Yf(e,t){gt(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;gt(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];gt(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(gt(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return pr(i),i}var ha={type:"object",properties:{version:{const:1},source:{enum:["unity","godot","unreal"]},target:{enum:["unity","godot","unreal"]},pixelsPerMeter:{type:"number",minimum:.001,maximum:1e7},skills:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},x:{type:"number",minimum:-1e12,maximum:1e12},y:{type:"number",minimum:-1e12,maximum:1e12},z:{type:"number",minimum:-1e12,maximum:1e12},radius:{type:"number",minimum:0,maximum:1e9},cooldown:{type:"number",minimum:0,maximum:1e12},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","x","y","z","radius","cooldown","damage","mana","hits"],additionalProperties:!1},minItems:1,maxItems:500}},required:["version","source","target","pixelsPerMeter","skills"],additionalProperties:!1};function Xf(e,{flag:t,point:i,file:n}){Wf(e.skills);let r={unity:1,godot:e.pixelsPerMeter,unreal:100};function a(s,u,h){let d=r[u],m=r[h];gt(u==="unreal"?s.y===0:s.z===0,s.id+": non-planar coordinates");let f=s.x/d,p=u==="unreal"?s.z/d:u==="godot"?-s.y/d:s.y/d,v=u==="godot"?s.cooldown/1e3:s.cooldown;return{...s,x:f*m,y:h==="unreal"?0:(h==="godot"?-p:p)*m,z:h==="unreal"?p*m:0,radius:s.radius*m/d,cooldown:h==="godot"?v*1e3:v}}let o=0,c=e.skills.map(s=>{let u=a(s,e.source,e.target),h=a(u,e.target,e.source),d=Math.max(...["x","y","z","radius","cooldown"].map(m=>Math.abs(s[m]-h[m])));return o=Math.max(d,o),d>1e-7&&t("PRECISION",s.id,d),i(s.name,u.radius,"("+[u.x,u.y,u.z].map(ca).join(", ")+")"),u});e.source===e.target&&t("NO_CHANGE",e.source,"Same source and target");let l={...e,source:e.target,target:e.source,skills:c};return fr(l,ha),n("converted.json",l),n("mapping.json",{from:e.source,to:e.target,pixelsPerMeter:e.pixelsPerMeter,roundTripMaxError:o,fields:["x","y","z","radius","cooldown"]}),{metrics:{rows:c.length,distanceScale:ca(r[e.target]/r[e.source]),maxError:o},converted:l}}function Zf(e,t){function i(a){return gt(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let n=i(e),r={version:1,source:"unity",target:"godot",pixelsPerMeter:100,skills:e.skills.map(({id:a,name:o,x:c,y:l,radius:s,cooldownMs:u,damage:h,mana:d,hits:m})=>({id:a,name:o,x:c,y:l,z:0,radius:s,cooldown:u/1e3,damage:h,mana:d,hits:m}))};return pr(r),r}var Jf={schema:ha,run:pr,compile:qf,revise:Yf,fromForge:Zf};typeof ua<"u"&&(ua.exports=Jf)});var Oo=oe((rg,da)=>{"use strict";function xe(e,t){if(!e)throw Error(t)}var $f=e=>new Set(e).size===e.length;function gr(e,t,i="$"){let n=(r,a)=>xe(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))gr(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>gr(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Kt=e=>Math.round(e*1e6)/1e6,Kf=(e,t)=>xe($f(e.map(i=>i[t])),"Duplicate "+t),Ro=e=>(Kf(e,"id"),new Map(e.map(t=>[t.id,t])));function ma(e){gr(e,fa);let t=[],i=[],n={},c=tp(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Kt(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function Qf(e){let{artifacts:t,...i}=ma(e);return{"engine/input.json":e,"review.json":i,...t}}function ep(e,t){xe(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;xe(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];xe(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(xe(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return ma(i),i}var fa={type:"object",properties:{version:{const:1},voiceLimit:{type:"integer",minimum:1,maximum:500},ceilingDb:{type:"number",minimum:-80,maximum:0},cues:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},ms:{type:"integer",minimum:0,maximum:1e9},durationMs:{type:"integer",minimum:1,maximum:6e5},gainDb:{type:"number",minimum:-100,maximum:30},peakDb:{type:"number",minimum:-100,maximum:12},pan:{type:"number",minimum:-1,maximum:1}},required:["id","ms","durationMs","gainDb","peakDb","pan"],additionalProperties:!1},minItems:1,maxItems:1e3}},required:["version","voiceLimit","ceilingDb","cues"],additionalProperties:!1};function tp(e,{flag:t,point:i,file:n}){Ro(e.cues),xe(e.cues.every(m=>!/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i.test(m.id)),"Reserved device name");let r=[];for(let m of e.cues){let f=10**((m.peakDb+m.gainDb)/20),p=f*Math.min(1,1-m.pan),v=f*Math.min(1,1+m.pan);r.push({ms:m.ms,L:p,R:v,id:m.id,sign:1},{ms:m.ms+m.durationMs,L:-p,R:-v,id:m.id,sign:-1})}r.sort((m,f)=>m.ms-f.ms||m.sign-f.sign);let a=0,o=0,c=0,l=0,s=0,u=new Set,h=[];for(let m=0;m<r.length;m++){let f=r[m];f.sign===1?u.add(f.id):u.delete(f.id),a+=f.L,o+=f.R;let p=r[m+1]?.ms;if(!p||f.ms===p)continue;let v=Math.max(0,a,o),_=v>1e-10?Kt(20*Math.log10(v)):null;c=Math.max(c,v),l=Math.max(l,u.size),u.size>e.voiceLimit&&t("VOICES",f.ms,u.size),_!==null&&_>e.ceilingDb&&(t("HEADROOM",f.ms,_),s+=p-f.ms),h.push({ms:f.ms,end:p,active:[...u],peakBoundDb:_}),i(f.ms+" ms",v,(_??"\u2212\u221E")+" dB \xB7 "+[...u].join(", "))}let d=Kt(20*Math.log10(c));return n("segments.json",h),{metrics:{voices:l,peakDb:d,overMs:s},suggestedTrimDb:Math.min(0,Kt(e.ceilingDb-d))}}function ip(e){let t=new DataView(e),i=s=>t.getUint16(s,!0),n=s=>t.getUint32(s,!0),r=s=>String.fromCharCode(...new Uint8Array(e,s,4));xe(r(0)==="RIFF"&&r(8)==="WAVE","Expected RIFF/WAVE");let a,o,c,l;for(let s=12;s+8<=t.byteLength;){let u=n(s+4);xe(s+8+u<=t.byteLength,"Truncated WAV"),r(s)==="fmt "&&(xe(u>=16&&i(s+8)===1&&i(s+22)===16,"Use signed PCM16 WAV"),o=i(s+10),a=n(s+12)),r(s)==="data"&&(c=s+8,l=u),s+=8+u+u%2}return xe(a>=8e3&&a<=192e3&&(o===1||o===2)&&l&&l%(2*o)===0,"Invalid sample format"),{rate:a,count:l/(o*2),read:(s,u)=>t.getInt16(c+2*(s*o+Math.min(u,o-1)),!0)/32768}}function rp(e,t){gr(e,fa),Ro(e.cues);let i=e.cues.map(d=>(xe(t.has(d.id),"Missing "+d.id+".wav"),ip(t.get(d.id)))),n=i[0].rate;xe(i.every(d=>d.rate===n),"Sample rates must match");let r=Math.ceil(Math.max(...e.cues.map(d=>d.ms+d.durationMs))*n/1e3);xe(r<=12e6,"Mix exceeds 12M sample frames");let a=new Float32Array(r),o=new Float32Array(r),c=0;for(let[d,m]of e.cues.entries()){let f=Math.round(m.ms*n/1e3),p=i[d],v=Math.min(p.count,Math.round(m.durationMs*n/1e3));c+=v,xe(c<=5e7,"Too many overlapping samples");let _=10**(m.gainDb/20);for(let x=0;x<v;x++)a[f+x]+=_*p.read(x,0)*Math.min(1,1-m.pan),o[f+x]+=_*p.read(x,1)*Math.min(1,1+m.pan)}let l=0,s=0,u=0,h=0;for(let d=0;d<r;d++){let m=Math.max(Math.abs(a[d]),Math.abs(o[d]));m>l&&(l=m,s=d),m>10**(e.ceilingDb/20)&&u++,m>=1&&h++}return{status:u?"review":"valid",rate:n,sampleFrames:r,peak:l,peakDb:l?Kt(20*Math.log10(l)):null,peakMs:Kt(1e3*s/n),over:u,clipped:h}}var np={schema:fa,run:ma,compile:Qf,revise:ep,mix:rp};typeof da<"u"&&(da.exports=np)});var Fo=oe((ng,ga)=>{"use strict";function Et(e,t){if(!e)throw Error(t)}var ap=e=>new Set(e).size===e.length;function pa(e,t,i="$"){let n=(r,a)=>Et(r,i+" "+a);switch(t.const!==void 0&&n(e===t.const,"expected "+t.const),t.enum&&n(t.enum.includes(e),"expected "+t.enum.join("|")),t.type){case"object":n(e&&typeof e=="object"&&!Array.isArray(e),"expected object");for(let r of Object.keys(e))n(Object.hasOwn(t.properties,r),"unknown field "+r);for(let[r,a]of Object.entries(t.properties))pa(e[r],a,i+"."+r);break;case"array":n(Array.isArray(e)&&e.length>=t.minItems&&e.length<=t.maxItems,"expected "+t.minItems+".."+t.maxItems+" items"),e.forEach((r,a)=>pa(r,t.items,i+"["+a+"]"));break;case"string":n(typeof e=="string"&&(!t.pattern||new RegExp(t.pattern).test(e))&&(!t.maxLength||[...e].length<=t.maxLength),"invalid string");break;case"integer":case"number":n(Number.isFinite(e)&&(t.type!=="integer"||Number.isInteger(e))&&e>=t.minimum&&e<=t.maximum,"expected "+t.type+" "+t.minimum+".."+t.maximum);break;case"boolean":n(typeof e=="boolean","expected boolean");break}}var Uo=e=>Math.round(e*1e6)/1e6,sp=(e,t)=>Et(ap(e.map(i=>i[t])),"Duplicate "+t),Bo=e=>(sp(e,"id"),new Map(e.map(t=>[t.id,t])));function vr(e){pa(e,zo);let t=[],i=[],n={},c=cp(e,{flag:(l,s,u)=>t.push({code:l,item:s,detail:u}),point:(l,s,u)=>i.push({label:String(l),value:Uo(s),note:String(u)}),file:(l,s)=>n[l]=s});return{status:t.length?"review":"valid",issues:t,points:i,...c,artifacts:n}}function op(e){let{artifacts:t,...i}=vr(e);return{"engine/input.json":e,"review.json":i,...t}}function lp(e,t){Et(Array.isArray(t)&&t.length>0,"Expected edits[]");let i=structuredClone(e);for(let n of t){let{path:r,before:a,after:o}=n;Et(Array.isArray(r)&&r.length&&r.length<=3,"Use a path array");let c=i;for(let l=0;l<r.length;l++){let s=r[l];Et(c&&typeof c=="object"&&Object.hasOwn(c,s)&&(Array.isArray(c)?Number.isSafeInteger(s):typeof s=="string"),"Invalid path"),l===r.length-1?(Et(JSON.stringify(c[s])===JSON.stringify(a),"Stale value at "+r.join(".")),c[s]=o):c=c[s]}}return vr(i),i}var zo={type:"object",properties:{version:{const:1},tolerancePct:{type:"number",minimum:0,maximum:1e9},before:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500},after:{type:"array",items:{type:"object",properties:{id:{type:"string",maxLength:500,pattern:"^[A-Za-z_][a-zA-Z0-9_-]{0,63}$"},name:{type:"string",maxLength:500,pattern:"\\S"},damage:{type:"number",minimum:0,maximum:1e9},mana:{type:"number",minimum:0,maximum:1e9},cooldownMs:{type:"integer",minimum:0,maximum:1e9},hits:{type:"integer",minimum:1,maximum:1e4}},required:["id","name","damage","mana","cooldownMs","hits"],additionalProperties:!1},minItems:0,maxItems:500}},required:["version","tolerancePct","before","after"],additionalProperties:!1};function cp(e,{flag:t,point:i,file:n}){let r=Bo(e.before),a=Bo(e.after),o=[],c=h=>h.cooldownMs?1e3*h.hits*h.damage/h.cooldownMs:null,l=0,s=0,u=0;for(let h of new Set([...r.keys(),...a.keys()])){let d=r.get(h),m=a.get(h);if(!d||!m){d?(s++,t("REMOVED",h,d.name)):l++,o.push({id:h,kind:d?"removed":"added",value:d||m}),i(h,0,d?"REMOVED":"ADDED");continue}let f=[];for(let _ of["name","damage","hits","cooldownMs","mana","nominalDps"]){let x=_==="nominalDps"?c(d):d[_],y=_==="nominalDps"?c(m):m[_];if(x===y)continue;let M=typeof x=="number"&&typeof y=="number"&&x!==0?Uo((y/x-1)*100):null;if(f.push({k:_,before:x,after:y,pct:M}),_!=="name"&&(M===null||Math.abs(M)>e.tolerancePct)){let A=_==="mana"||_==="cooldownMs"?y>x:y<x;t(M===null?"BASELINE_CHANGE":A?"REGRESSION":"INCREASE",h+"."+_,{before:x,after:y,pct:M})}}f.length&&(u++,o.push({id:h,kind:"changed",diff:f}));let p=c(d),v=c(m);i(h,p&&v!==null?(v/p-1)*100:0,f.map(_=>_.k).join(", ")||"=")}return n("changes.json",o),{metrics:{added:l,removed:s,changed:u},changes:o}}function up(e,t){function i(a){return Et(a?.version===1&&Array.isArray(a.skills),"Expected Forge catalog"),a.skills.map(({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h})=>({id:o,name:c,damage:l,mana:s,cooldownMs:u,hits:h}))}let r={version:1,tolerancePct:10,before:i(e),after:i(t)};return vr(r),r}var hp={schema:zo,run:vr,compile:op,revise:lp,fromForge:up};typeof ga<"u"&&(ga.exports=hp)});var gp=oe((ag,Go)=>{var Ho=va();ya();var vt={SkillFlare3D:Zs(),SkillJudge:Js(),SkillBalanceLab:$s(),SkillForgeAI:to(),SkillCombo:no(),SkillEvolution:lo(),SkillReadability:fo(),SkillTrace:go(),SkillStatusLab:yo(),SkillTest:Mo(),SkillTooltipAI:So(),SkillTimeline:Co(),SkillSynergy:Eo(),SkillBossLab:Io(),SkillPerformance:No(),SkillFormula:Po(),SkillMigration:Lo(),SkillAudio:Oo(),SkillRegression:Fo()},dp=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Vo=Ho.map(e=>e.p);function yr(e,t){if(!Vo.includes(e))throw Error("Unknown tool "+e);if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected an input object");if(e==="SkillFlare3D")return{status:"recipe",...vt[e].validate(t)};if(e==="SkillFlare"){if(!t.id&&!t.layers)throw Error("Missing effect");return{status:"recipe",recipe:globalThis.Flare.recipe(t)}}if(e==="SkillJudge")return vt[e].judge(t);if(e==="SkillBalanceLab"){let i=vt[e].analyze(t),n=i.scenarios.reduce((r,a)=>r+a.rows.filter(o=>o.flags.length).length,0);return{status:n?"review":"valid",flags:n,...i}}return vt[e].run(t)}function jo(e){if(e?.version!==1||typeof e.name!="string"||!e.name.trim()||!e.inputs||Array.isArray(e.inputs)||typeof e.inputs!="object")throw Error("Expected SkillStudio project v1");for(let[t,i]of Object.entries(e.inputs))try{yr(t,i)}catch(n){throw Error(t+" \xB7 "+n.message)}return e}function mp(e){jo(e);let t=Object.entries(e.inputs).map(([i,n])=>{let r=yr(i,n);return{tool:i,status:r.status,count:r.flags??r.issues?.length??r.warnings?.length??(r.loop?1:0),metrics:r.metrics||null}});return{name:e.name,rows:t,review:t.filter(i=>["review","failed","loop","inconclusive","needs_image"].includes(i.status)).length,unassigned:Vo.filter(i=>!dp(e.inputs,i))}}function fp(e,t,i){let n=vt.SkillForgeAI.compile(e),r=t||e.skills[0].id;if(!e.skills.some(c=>c.id===r))throw Error("Unknown skill ID");let a={SkillForgeAI:e,SkillFlare:n["flare/"+r+".json"],SkillJudge:n["judge/"+r+".json"],SkillBalanceLab:n["balance/lab.json"],SkillCombo:n["combo/links.json"],SkillEvolution:n["evolution/tree.json"]},o=[];for(let[c,l]of Object.entries(vt))if(l.fromForge)try{if(c==="SkillRegression"){if(!i)continue;a[c]=l.fromForge(i,e)}else c==="SkillFlare3D"?a[c]=l.fromForge(e,r):a[c]=l.fromForge(e)}catch(s){o.push({tool:c,error:s.message})}return{inputs:a,skipped:o,assumptions:n["review.json"].assumptions}}function pp(e,t){let i=yr(e,t);return e==="SkillReadability"||!vt[e]?.compile?{"review.json":i}:vt[e].compile(t)}Go.exports={registry:Ho,validate:jo,batch:mp,check:yr,derive:fp,compile:pp}});return gp();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
