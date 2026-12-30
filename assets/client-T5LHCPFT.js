import{a as Yt,b as Ze,c as et,d as tt,e as ot,f as nt,g as at,h as it,i as be,j as st,k as rt,l as lt,m as ve,p as ct,q as ht}from"./chunks/chunk-H2OIG4A3.js";import{a as dt}from"./chunks/chunk-SC73H2H5.js";import{B as me,D as ge,G as Le,H as Ue,J,K as ze,O as Be,Q as qe,R as Ke,S as fe,T as He,U as Ve,a as $,b as _,ca as Ye,e as te,fa as $e,h as q,ha as _e,i as he,ia as Qe,j as ue,ja as X,ka as Je,l as De,m as pe,na as Xe,s as Q,sa as ye,ta as j,u as oe,ua as we,va as K,x as Ge,y as ne}from"./chunks/chunk-XQCKKP57.js";import{d as M}from"./chunks/chunk-NM6J3ND7.js";var Dt=M(Yt(),1);var H=M($(),1);var E=M(j(),1);function ut({site:o,current:t}){let l=(0,H.useRef)(null),s=(0,H.useRef)(null),[h,d]=(0,H.useState)(),[g,u]=(0,H.useState)("");async function y(){if(l.current?.showModal(),!h){u("Opening Kitvyn AI\u2026");try{let n=await import("./chunks/chat-EAOCHQZN.js");d(()=>n.default)}catch{u("Check your connection, then close and try again.")}}}return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)("button",{className:"ai-launch",ref:s,"aria-haspopup":"dialog","aria-label":"Ask Kitvyn AI",onClick:y,children:[(0,E.jsx)(dt,{}),(0,E.jsx)("span",{children:"Ask Kitvyn AI"})]}),(0,E.jsx)("dialog",{className:"ai-pop",ref:l,"aria-labelledby":"toolnest-chat-title",onClick:n=>{n.target===l.current&&l.current.close()},onClose:()=>s.current?.focus(),children:h?(0,E.jsx)(h,{site:o,current:t,close:()=>l.current?.close()}):(0,E.jsxs)("div",{style:{padding:24},children:[(0,E.jsx)("p",{id:"toolnest-chat-title",role:"status",children:g}),(0,E.jsx)("button",{className:"btn secondary",onClick:()=>l.current?.close(),children:"Close"})]})})]})}var S=M($(),1);var ae=M($(),1);var A=M(j(),1);function pt({email:o=!1,value:t,href:l}){let[s,h]=(0,ae.useState)(!1),d=o?Be:Ke,g=o?{}:{target:"_blank",rel:"noopener noreferrer"},u=o?"email address":"WhatsApp number";(0,ae.useEffect)(()=>{if(!s)return;let n=setTimeout(()=>h(!1),2200);return()=>clearTimeout(n)},[s]);async function y(){try{await navigator.clipboard.writeText(t),h(!0)}catch{window.prompt("Copy the "+u,t)}}return(0,A.jsxs)("div",{className:"support-option",children:[(0,A.jsx)("span",{className:"support-icon "+(o?"mail":"whatsapp"),children:(0,A.jsx)(d,{size:25})}),(0,A.jsx)("h2",{children:o?"Email us":"WhatsApp"}),(0,A.jsx)("a",{className:"support-value",href:l,...g,children:t}),(0,A.jsxs)("div",{className:"actions",children:[(0,A.jsx)("a",{className:o?"btn":"btn whatsapp-button",href:l,...g,children:o?"Write an email":"Message on WhatsApp"}),(0,A.jsxs)("button",{className:"btn secondary",onClick:y,"aria-label":"Copy "+u,children:[s?(0,A.jsx)(Q,{size:16}):(0,A.jsx)(ne,{size:16}),(0,A.jsx)("span",{"aria-live":"polite",children:s?"Copied":"Copy"})]})]})]})}function mt({t:o,admin:t,topic:l}){let s=o.contact||o.phone;return(0,A.jsxs)("section",{className:"support",children:[(0,A.jsx)("h1",{children:"Contact us"}),s?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("p",{className:"lead",children:[l?"Need help with "+l+"?":"Found a broken link, a setup issue, or a tool that isn\u2019t working?"," Tell us what happened and which device you used."]}),(0,A.jsxs)("div",{className:"support-grid",children:[o.contact&&(0,A.jsx)(pt,{value:o.contact,email:!0,href:ht(o.contact,o.name,l)}),o.phone&&(0,A.jsx)(pt,{value:o.phone,href:ct(o.phone,o.name,l)})]}),(0,A.jsxs)("p",{className:"support-note",children:[(0,A.jsx)(X,{size:19}),"Keep passwords, verification codes, and product keys private."]})]}):(0,A.jsx)("p",{className:"lead",children:t?"Add your support email or WhatsApp number to make contact options visible to visitors.":"Contact options are currently unavailable."}),t&&(0,A.jsxs)("a",{className:"btn secondary",href:"/admin?tab=contact",children:[(0,A.jsx)(J,{size:18}),"Manage contact details"]})]})}var O=M($(),1),$t=Object.defineProperty,ie=Object.getOwnPropertySymbols,ft=Object.prototype.hasOwnProperty,yt=Object.prototype.propertyIsEnumerable,gt=(o,t,l)=>t in o?$t(o,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):o[t]=l,ke=(o,t)=>{for(var l in t||(t={}))ft.call(t,l)&&gt(o,l,t[l]);if(ie)for(var l of ie(t))yt.call(t,l)&&gt(o,l,t[l]);return o},Ce=(o,t)=>{var l={};for(var s in o)ft.call(o,s)&&t.indexOf(s)<0&&(l[s]=o[s]);if(o!=null&&ie)for(var s of ie(o))t.indexOf(s)<0&&yt.call(o,s)&&(l[s]=o[s]);return l};var B;(o=>{let t=class k{constructor(n,i,a,r){if(this.version=n,this.errorCorrectionLevel=i,this.modules=[],this.isFunction=[],n<k.MIN_VERSION||n>k.MAX_VERSION)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=n*4+17;let c=[];for(let m=0;m<this.size;m++)c.push(!1);for(let m=0;m<this.size;m++)this.modules.push(c.slice()),this.isFunction.push(c.slice());this.drawFunctionPatterns();let p=this.addEccAndInterleave(a);if(this.drawCodewords(p),r==-1){let m=1e9;for(let w=0;w<8;w++){this.applyMask(w),this.drawFormatBits(w);let b=this.getPenaltyScore();b<m&&(r=w,m=b),this.applyMask(w)}}d(0<=r&&r<=7),this.mask=r,this.applyMask(r),this.drawFormatBits(r),this.isFunction=[]}static encodeText(n,i){let a=o.QrSegment.makeSegments(n);return k.encodeSegments(a,i)}static encodeBinary(n,i){let a=o.QrSegment.makeBytes(n);return k.encodeSegments([a],i)}static encodeSegments(n,i,a=1,r=40,c=-1,p=!0){if(!(k.MIN_VERSION<=a&&a<=r&&r<=k.MAX_VERSION)||c<-1||c>7)throw new RangeError("Invalid value");let m,w;for(m=a;;m++){let C=k.getNumDataCodewords(m,i)*8,R=u.getTotalBits(n,m);if(R<=C){w=R;break}if(m>=r)throw new RangeError("Data too long")}for(let C of[k.Ecc.MEDIUM,k.Ecc.QUARTILE,k.Ecc.HIGH])p&&w<=k.getNumDataCodewords(m,C)*8&&(i=C);let b=[];for(let C of n){s(C.mode.modeBits,4,b),s(C.numChars,C.mode.numCharCountBits(m),b);for(let R of C.getData())b.push(R)}d(b.length==w);let P=k.getNumDataCodewords(m,i)*8;d(b.length<=P),s(0,Math.min(4,P-b.length),b),s(0,(8-b.length%8)%8,b),d(b.length%8==0);for(let C=236;b.length<P;C^=253)s(C,8,b);let x=[];for(;x.length*8<b.length;)x.push(0);return b.forEach((C,R)=>x[R>>>3]|=C<<7-(R&7)),new k(m,i,x,c)}getModule(n,i){return 0<=n&&n<this.size&&0<=i&&i<this.size&&this.modules[i][n]}getModules(){return this.modules}drawFunctionPatterns(){for(let a=0;a<this.size;a++)this.setFunctionModule(6,a,a%2==0),this.setFunctionModule(a,6,a%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let n=this.getAlignmentPatternPositions(),i=n.length;for(let a=0;a<i;a++)for(let r=0;r<i;r++)a==0&&r==0||a==0&&r==i-1||a==i-1&&r==0||this.drawAlignmentPattern(n[a],n[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(n){let i=this.errorCorrectionLevel.formatBits<<3|n,a=i;for(let c=0;c<10;c++)a=a<<1^(a>>>9)*1335;let r=(i<<10|a)^21522;d(r>>>15==0);for(let c=0;c<=5;c++)this.setFunctionModule(8,c,h(r,c));this.setFunctionModule(8,7,h(r,6)),this.setFunctionModule(8,8,h(r,7)),this.setFunctionModule(7,8,h(r,8));for(let c=9;c<15;c++)this.setFunctionModule(14-c,8,h(r,c));for(let c=0;c<8;c++)this.setFunctionModule(this.size-1-c,8,h(r,c));for(let c=8;c<15;c++)this.setFunctionModule(8,this.size-15+c,h(r,c));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let n=this.version;for(let a=0;a<12;a++)n=n<<1^(n>>>11)*7973;let i=this.version<<12|n;d(i>>>18==0);for(let a=0;a<18;a++){let r=h(i,a),c=this.size-11+a%3,p=Math.floor(a/3);this.setFunctionModule(c,p,r),this.setFunctionModule(p,c,r)}}drawFinderPattern(n,i){for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++){let c=Math.max(Math.abs(r),Math.abs(a)),p=n+r,m=i+a;0<=p&&p<this.size&&0<=m&&m<this.size&&this.setFunctionModule(p,m,c!=2&&c!=4)}}drawAlignmentPattern(n,i){for(let a=-2;a<=2;a++)for(let r=-2;r<=2;r++)this.setFunctionModule(n+r,i+a,Math.max(Math.abs(r),Math.abs(a))!=1)}setFunctionModule(n,i,a){this.modules[i][n]=a,this.isFunction[i][n]=!0}addEccAndInterleave(n){let i=this.version,a=this.errorCorrectionLevel;if(n.length!=k.getNumDataCodewords(i,a))throw new RangeError("Invalid argument");let r=k.NUM_ERROR_CORRECTION_BLOCKS[a.ordinal][i],c=k.ECC_CODEWORDS_PER_BLOCK[a.ordinal][i],p=Math.floor(k.getNumRawDataModules(i)/8),m=r-p%r,w=Math.floor(p/r),b=[],P=k.reedSolomonComputeDivisor(c);for(let C=0,R=0;C<r;C++){let v=n.slice(R,R+w-c+(C<m?0:1));R+=v.length;let N=k.reedSolomonComputeRemainder(v,P);C<m&&v.push(0),b.push(v.concat(N))}let x=[];for(let C=0;C<b[0].length;C++)b.forEach((R,v)=>{(C!=w-c||v>=m)&&x.push(R[C])});return d(x.length==p),x}drawCodewords(n){if(n.length!=Math.floor(k.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let i=0;for(let a=this.size-1;a>=1;a-=2){a==6&&(a=5);for(let r=0;r<this.size;r++)for(let c=0;c<2;c++){let p=a-c,w=(a+1&2)==0?this.size-1-r:r;!this.isFunction[w][p]&&i<n.length*8&&(this.modules[w][p]=h(n[i>>>3],7-(i&7)),i++)}}d(i==n.length*8)}applyMask(n){if(n<0||n>7)throw new RangeError("Mask value out of range");for(let i=0;i<this.size;i++)for(let a=0;a<this.size;a++){let r;switch(n){case 0:r=(a+i)%2==0;break;case 1:r=i%2==0;break;case 2:r=a%3==0;break;case 3:r=(a+i)%3==0;break;case 4:r=(Math.floor(a/3)+Math.floor(i/2))%2==0;break;case 5:r=a*i%2+a*i%3==0;break;case 6:r=(a*i%2+a*i%3)%2==0;break;case 7:r=((a+i)%2+a*i%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[i][a]&&r&&(this.modules[i][a]=!this.modules[i][a])}}getPenaltyScore(){let n=0;for(let c=0;c<this.size;c++){let p=!1,m=0,w=[0,0,0,0,0,0,0];for(let b=0;b<this.size;b++)this.modules[c][b]==p?(m++,m==5?n+=k.PENALTY_N1:m>5&&n++):(this.finderPenaltyAddHistory(m,w),p||(n+=this.finderPenaltyCountPatterns(w)*k.PENALTY_N3),p=this.modules[c][b],m=1);n+=this.finderPenaltyTerminateAndCount(p,m,w)*k.PENALTY_N3}for(let c=0;c<this.size;c++){let p=!1,m=0,w=[0,0,0,0,0,0,0];for(let b=0;b<this.size;b++)this.modules[b][c]==p?(m++,m==5?n+=k.PENALTY_N1:m>5&&n++):(this.finderPenaltyAddHistory(m,w),p||(n+=this.finderPenaltyCountPatterns(w)*k.PENALTY_N3),p=this.modules[b][c],m=1);n+=this.finderPenaltyTerminateAndCount(p,m,w)*k.PENALTY_N3}for(let c=0;c<this.size-1;c++)for(let p=0;p<this.size-1;p++){let m=this.modules[c][p];m==this.modules[c][p+1]&&m==this.modules[c+1][p]&&m==this.modules[c+1][p+1]&&(n+=k.PENALTY_N2)}let i=0;for(let c of this.modules)i=c.reduce((p,m)=>p+(m?1:0),i);let a=this.size*this.size,r=Math.ceil(Math.abs(i*20-a*10)/a)-1;return d(0<=r&&r<=9),n+=r*k.PENALTY_N4,d(0<=n&&n<=2568888),n}getAlignmentPatternPositions(){if(this.version==1)return[];{let n=Math.floor(this.version/7)+2,i=this.version==32?26:Math.ceil((this.version*4+4)/(n*2-2))*2,a=[6];for(let r=this.size-7;a.length<n;r-=i)a.splice(1,0,r);return a}}static getNumRawDataModules(n){if(n<k.MIN_VERSION||n>k.MAX_VERSION)throw new RangeError("Version number out of range");let i=(16*n+128)*n+64;if(n>=2){let a=Math.floor(n/7)+2;i-=(25*a-10)*a-55,n>=7&&(i-=36)}return d(208<=i&&i<=29648),i}static getNumDataCodewords(n,i){return Math.floor(k.getNumRawDataModules(n)/8)-k.ECC_CODEWORDS_PER_BLOCK[i.ordinal][n]*k.NUM_ERROR_CORRECTION_BLOCKS[i.ordinal][n]}static reedSolomonComputeDivisor(n){if(n<1||n>255)throw new RangeError("Degree out of range");let i=[];for(let r=0;r<n-1;r++)i.push(0);i.push(1);let a=1;for(let r=0;r<n;r++){for(let c=0;c<i.length;c++)i[c]=k.reedSolomonMultiply(i[c],a),c+1<i.length&&(i[c]^=i[c+1]);a=k.reedSolomonMultiply(a,2)}return i}static reedSolomonComputeRemainder(n,i){let a=i.map(r=>0);for(let r of n){let c=r^a.shift();a.push(0),i.forEach((p,m)=>a[m]^=k.reedSolomonMultiply(p,c))}return a}static reedSolomonMultiply(n,i){if(n>>>8||i>>>8)throw new RangeError("Byte out of range");let a=0;for(let r=7;r>=0;r--)a=a<<1^(a>>>7)*285,a^=(i>>>r&1)*n;return d(a>>>8==0),a}finderPenaltyCountPatterns(n){let i=n[1];d(i<=this.size*3);let a=i>0&&n[2]==i&&n[3]==i*3&&n[4]==i&&n[5]==i;return(a&&n[0]>=i*4&&n[6]>=i?1:0)+(a&&n[6]>=i*4&&n[0]>=i?1:0)}finderPenaltyTerminateAndCount(n,i,a){return n&&(this.finderPenaltyAddHistory(i,a),i=0),i+=this.size,this.finderPenaltyAddHistory(i,a),this.finderPenaltyCountPatterns(a)}finderPenaltyAddHistory(n,i){i[0]==0&&(n+=this.size),i.pop(),i.unshift(n)}};t.MIN_VERSION=1,t.MAX_VERSION=40,t.PENALTY_N1=3,t.PENALTY_N2=3,t.PENALTY_N3=40,t.PENALTY_N4=10,t.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],t.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];let l=t;o.QrCode=t;function s(y,n,i){if(n<0||n>31||y>>>n)throw new RangeError("Value out of range");for(let a=n-1;a>=0;a--)i.push(y>>>a&1)}function h(y,n){return(y>>>n&1)!=0}function d(y){if(!y)throw new Error("Assertion error")}let g=class T{constructor(n,i,a){if(this.mode=n,this.numChars=i,this.bitData=a,i<0)throw new RangeError("Invalid argument");this.bitData=a.slice()}static makeBytes(n){let i=[];for(let a of n)s(a,8,i);return new T(T.Mode.BYTE,n.length,i)}static makeNumeric(n){if(!T.isNumeric(n))throw new RangeError("String contains non-numeric characters");let i=[];for(let a=0;a<n.length;){let r=Math.min(n.length-a,3);s(parseInt(n.substring(a,a+r),10),r*3+1,i),a+=r}return new T(T.Mode.NUMERIC,n.length,i)}static makeAlphanumeric(n){if(!T.isAlphanumeric(n))throw new RangeError("String contains unencodable characters in alphanumeric mode");let i=[],a;for(a=0;a+2<=n.length;a+=2){let r=T.ALPHANUMERIC_CHARSET.indexOf(n.charAt(a))*45;r+=T.ALPHANUMERIC_CHARSET.indexOf(n.charAt(a+1)),s(r,11,i)}return a<n.length&&s(T.ALPHANUMERIC_CHARSET.indexOf(n.charAt(a)),6,i),new T(T.Mode.ALPHANUMERIC,n.length,i)}static makeSegments(n){return n==""?[]:T.isNumeric(n)?[T.makeNumeric(n)]:T.isAlphanumeric(n)?[T.makeAlphanumeric(n)]:[T.makeBytes(T.toUtf8ByteArray(n))]}static makeEci(n){let i=[];if(n<0)throw new RangeError("ECI assignment value out of range");if(n<128)s(n,8,i);else if(n<16384)s(2,2,i),s(n,14,i);else if(n<1e6)s(6,3,i),s(n,21,i);else throw new RangeError("ECI assignment value out of range");return new T(T.Mode.ECI,0,i)}static isNumeric(n){return T.NUMERIC_REGEX.test(n)}static isAlphanumeric(n){return T.ALPHANUMERIC_REGEX.test(n)}getData(){return this.bitData.slice()}static getTotalBits(n,i){let a=0;for(let r of n){let c=r.mode.numCharCountBits(i);if(r.numChars>=1<<c)return 1/0;a+=4+c+r.bitData.length}return a}static toUtf8ByteArray(n){n=encodeURI(n);let i=[];for(let a=0;a<n.length;a++)n.charAt(a)!="%"?i.push(n.charCodeAt(a)):(i.push(parseInt(n.substring(a+1,a+3),16)),a+=2);return i}};g.NUMERIC_REGEX=/^[0-9]*$/,g.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,g.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let u=g;o.QrSegment=g})(B||(B={}));(o=>{let t;(l=>{let s=class{constructor(g,u){this.ordinal=g,this.formatBits=u}};s.LOW=new s(0,1),s.MEDIUM=new s(1,0),s.QUARTILE=new s(2,3),s.HIGH=new s(3,2);let h=s;l.Ecc=s})(t=o.QrCode||(o.QrCode={}))})(B||(B={}));(o=>{let t;(l=>{let s=class{constructor(g,u){this.modeBits=g,this.numBitsCharCount=u}numCharCountBits(g){return this.numBitsCharCount[Math.floor((g+7)/17)]}};s.NUMERIC=new s(1,[10,12,14]),s.ALPHANUMERIC=new s(2,[9,11,13]),s.BYTE=new s(4,[8,16,16]),s.KANJI=new s(8,[8,10,12]),s.ECI=new s(7,[0,0,0]);let h=s;l.Mode=s})(t=o.QrSegment||(o.QrSegment={}))})(B||(B={}));var V=B;var _t={L:V.QrCode.Ecc.LOW,M:V.QrCode.Ecc.MEDIUM,Q:V.QrCode.Ecc.QUARTILE,H:V.QrCode.Ecc.HIGH},wt=128,bt="L",vt="#FFFFFF",kt="#000000",Ct=!1,xt=1,Qt=4,Jt=0,Xt=.1;function St(o,t=0){let l=[];return o.forEach(function(s,h){let d=null;s.forEach(function(g,u){if(!g&&d!==null){l.push(`M${d+t} ${h+t}h${u-d}v1H${d+t}z`),d=null;return}if(u===s.length-1){if(!g)return;d===null?l.push(`M${u+t},${h+t} h1v1H${u+t}z`):l.push(`M${d+t},${h+t} h${u+1-d}v1H${d+t}z`);return}g&&d===null&&(d=u)})}),l.join("")}function At(o,t){return o.slice().map((l,s)=>s<t.y||s>=t.y+t.h?l:l.map((h,d)=>d<t.x||d>=t.x+t.w?h:!1))}function Zt(o,t,l,s){if(s==null)return null;let h=o.length+l*2,d=Math.floor(t*Xt),g=h/t,u=(s.width||d)*g,y=(s.height||d)*g,n=s.x==null?o.length/2-u/2:s.x*g,i=s.y==null?o.length/2-y/2:s.y*g,a=s.opacity==null?1:s.opacity,r=null;if(s.excavate){let p=Math.floor(n),m=Math.floor(i),w=Math.ceil(u+n-p),b=Math.ceil(y+i-m);r={x:p,y:m,w,h:b}}let c=s.crossOrigin;return{x:n,y:i,h:y,w:u,excavation:r,opacity:a,crossOrigin:c}}function eo(o,t){return t!=null?Math.max(Math.floor(t),0):o?Qt:Jt}function Tt({value:o,level:t,minVersion:l,includeMargin:s,marginSize:h,imageSettings:d,size:g,boostLevel:u}){let y=O.default.useMemo(()=>{let p=(Array.isArray(o)?o:[o]).reduce((m,w)=>(m.push(...V.QrSegment.makeSegments(w)),m),[]);return V.QrCode.encodeSegments(p,_t[t],l,void 0,void 0,u)},[o,t,l,u]),{cells:n,margin:i,numCells:a,calculatedImageSettings:r}=O.default.useMemo(()=>{let c=y.getModules(),p=eo(s,h),m=c.length+p*2,w=Zt(c,g,p,d);return{cells:c,margin:p,numCells:m,calculatedImageSettings:w}},[y,g,d,s,h]);return{qrcode:y,margin:i,cells:n,numCells:a,calculatedImageSettings:r}}var to=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),xe=O.default.forwardRef(function(t,l){let s=t,{value:h,size:d=wt,level:g=bt,bgColor:u=vt,fgColor:y=kt,includeMargin:n=Ct,minVersion:i=xt,boostLevel:a,marginSize:r,imageSettings:c}=s,m=Ce(s,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:w}=m,b=Ce(m,["style"]),P=c?.src,x=O.default.useRef(null),C=O.default.useRef(null),R=O.default.useCallback(z=>{x.current=z,typeof l=="function"?l(z):l&&(l.current=z)},[l]),[v,N]=O.default.useState(!1),{margin:U,cells:de,numCells:ce,calculatedImageSettings:W}=Tt({value:h,level:g,minVersion:i,boostLevel:a,includeMargin:n,marginSize:r,imageSettings:c,size:d});O.default.useEffect(()=>{if(x.current!=null){let z=x.current,D=z.getContext("2d");if(!D)return;let Ee=de,Y=C.current,We=W!=null&&Y!==null&&Y.complete&&Y.naturalHeight!==0&&Y.naturalWidth!==0;We&&W.excavation!=null&&(Ee=At(de,W.excavation));let Fe=window.devicePixelRatio||1;z.height=z.width=d*Fe;let je=d/ce*Fe;D.scale(je,je),D.fillStyle=u,D.fillRect(0,0,ce,ce),D.fillStyle=y,to?D.fill(new Path2D(St(Ee,U))):de.forEach(function(qt,Kt){qt.forEach(function(Ht,Vt){Ht&&D.fillRect(Vt+U,Kt+U,1,1)})}),W&&(D.globalAlpha=W.opacity),We&&D.drawImage(Y,W.x+U,W.y+U,W.w,W.h)}}),O.default.useEffect(()=>{N(!1)},[P]);let Bt=ke({height:d,width:d},w),Ne=null;return P!=null&&(Ne=O.default.createElement("img",{src:P,key:P,style:{display:"none"},onLoad:()=>{N(!0)},ref:C,crossOrigin:W?.crossOrigin})),O.default.createElement(O.default.Fragment,null,O.default.createElement("canvas",ke({style:Bt,height:d,width:d,ref:R,role:"img"},b)),Ne)});xe.displayName="QRCodeCanvas";var oo=O.default.forwardRef(function(t,l){let s=t,{value:h,size:d=wt,level:g=bt,bgColor:u=vt,fgColor:y=kt,includeMargin:n=Ct,minVersion:i=xt,boostLevel:a,title:r,marginSize:c,imageSettings:p}=s,m=Ce(s,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:w,cells:b,numCells:P,calculatedImageSettings:x}=Tt({value:h,level:g,minVersion:i,boostLevel:a,includeMargin:n,marginSize:c,imageSettings:p,size:d}),C=b,R=null;p!=null&&x!=null&&(x.excavation!=null&&(C=At(b,x.excavation)),R=O.default.createElement("image",{href:p.src,height:x.h,width:x.w,x:x.x+w,y:x.y+w,preserveAspectRatio:"none",opacity:x.opacity,crossOrigin:x.crossOrigin}));let v=St(C,w);return O.default.createElement("svg",ke({height:d,width:d,viewBox:`0 0 ${P} ${P}`,ref:l,role:"img"},m),!!r&&O.default.createElement("title",null,r),O.default.createElement("path",{fill:u,d:`M0,0 h${P}v${P}H0z`,shapeRendering:"crispEdges"}),O.default.createElement("path",{fill:y,d:v,shapeRendering:"crispEdges"}),R)});oo.displayName="QRCodeSVG";var I=M($(),1);var f=M(j(),1);function It({value:o}){let[t,l]=(0,I.useState)("Copy");return(0,f.jsxs)("button",{className:"btn secondary",disabled:!o,onClick:async()=>{try{await navigator.clipboard.writeText(o),l("Copied"),setTimeout(()=>l("Copy"),1700)}catch{window.prompt("Copy this text",o)}},children:[(0,f.jsx)(ne,{size:17}),t]})}function no(){let[o,t]=(0,I.useState)(""),l=(0,I.useRef)(null),[s,h]=(0,I.useState)("");return(0,I.useEffect)(()=>{if(!o.trim())return;let d="",g=!1,u=requestAnimationFrame(()=>{l.current?.toBlob(y=>{y&&!g&&(d=URL.createObjectURL(y),h(d))},"image/png")});return()=>{g=!0,cancelAnimationFrame(u),d&&URL.revokeObjectURL(d)}},[o]),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{children:["Link or text",(0,f.jsx)("textarea",{maxLength:450,value:o,placeholder:"https://example.com",onChange:d=>{h(""),t(d.target.value)}})]}),o.trim()&&(0,f.jsxs)("div",{className:"qrcode",children:[(0,f.jsx)(xe,{ref:l,size:900,marginSize:4,level:"M",value:o.trim(),style:{display:"none"}}),s&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("img",{width:"300",height:"300",src:s,alt:"Generated QR code"}),(0,f.jsxs)("a",{className:"btn",href:s,download:"qr-code.png",children:[(0,f.jsx)(me,{size:17}),"Save PNG"]}),(0,f.jsx)("small",{children:"You can also right-click or hold the image to save it."})]})]})]})}var ao=["abcdefghijkmnopqrstuvwxyz","ABCDEFGHJKLMNPQRSTUVWXYZ","0123456789","!@#$%&*+-_=?"];function Se(o){let t=new Uint32Array(1),l=Math.floor(4294967296/o)*o;do crypto.getRandomValues(t);while(t[0]>=l);return t[0]%o}function io(){let[o,t]=(0,I.useState)(20),[l,s]=(0,I.useState)([!0,!0,!0,!0]),[h,d]=(0,I.useState)("");function g(){let u=ao.filter((i,a)=>l[a]),y=u.join(""),n=u.map(i=>i[Se(i.length)]);for(;n.length<o;)n.push(y[Se(y.length)]);for(let i=n.length-1;i>0;i--){let a=Se(i+1);[n[i],n[a]]=[n[a],n[i]]}d(n.join(""))}return(0,I.useEffect)(g,[o,l]),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("output",{className:"pass",children:h}),(0,f.jsxs)("label",{children:["Length \xB7 ",o,(0,f.jsx)("input",{type:"range",min:"8",max:"64",value:o,onChange:u=>t(+u.target.value)})]}),(0,f.jsx)("div",{className:"pills",children:["Lowercase","Uppercase","Numbers","Symbols"].map((u,y)=>(0,f.jsxs)("label",{className:"tick",children:[(0,f.jsx)("input",{type:"checkbox",checked:l[y],disabled:l[y]&&l.filter(Boolean).length===1,onChange:()=>s(l.map((n,i)=>i===y?!n:n))}),u]},u))}),(0,f.jsxs)("div",{className:"actions",children:[(0,f.jsxs)("button",{className:"btn",onClick:g,children:[(0,f.jsx)(Ye,{size:17}),"Regenerate"]}),(0,f.jsx)(It,{value:h})]})]})}function so(){let[o,t]=(0,I.useState)(null),[l,s]=(0,I.useState)(78),[h,d]=(0,I.useState)("webp"),[g,u]=(0,I.useState)(""),[y,n]=(0,I.useState)(!1),[i,a]=(0,I.useState)(null),r=(0,I.useRef)(0);(0,I.useEffect)(()=>()=>{i&&URL.revokeObjectURL(i.url)},[i]);function c(){r.current++,a(null),u(""),n(!1)}async function p(){if(!o)return;c();let m=r.current;n(!0);try{if(o.size>24e6)throw Error("Choose an image under 24 MB.");let w=await createImageBitmap(o);if(w.width*w.height>32e6||w.width>14e3||w.height>14e3)throw w.close(),Error("Choose an image under 32 megapixels and 14,000 pixels per side.");let b=document.createElement("canvas");b.width=w.width,b.height=w.height;let P=b.getContext("2d");h==="jpeg"&&(P.fillStyle="white",P.fillRect(0,0,w.width,w.height)),P.drawImage(w,0,0),w.close();let x=await new Promise(C=>b.toBlob(C,"image/"+h,l/100));if(!x||x.type!=="image/"+h)throw Error("This browser cannot export that format. Try JPEG.");m===r.current&&a({size:x.size,url:URL.createObjectURL(x)})}catch(w){m===r.current&&u(w instanceof DOMException?"Choose a valid PNG, JPEG or WebP image.":w.message)}finally{m===r.current&&n(!1)}}return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{className:"drop",children:[(0,f.jsx)(ze,{})," ",o?.name||"Choose a JPEG, PNG or WebP image",(0,f.jsx)("input",{type:"file",accept:"image/png,image/jpeg,image/webp",onChange:m=>{c(),t(m.target.files?.[0]||null)}})]}),(0,f.jsxs)("label",{children:["Quality \xB7 ",l,"%",(0,f.jsx)("input",{type:"range",min:10,max:100,value:l,onChange:m=>{c(),s(+m.target.value)}})]}),(0,f.jsxs)("label",{children:["Output format",(0,f.jsxs)("select",{value:h,onChange:m=>{c(),d(m.target.value)},children:[(0,f.jsx)("option",{value:"webp",children:"WebP"}),(0,f.jsx)("option",{value:"jpeg",children:"JPEG (white background)"})]})]}),(0,f.jsx)("button",{className:"btn",onClick:p,disabled:!o||y,children:y?"Compressing\u2026":"Compress image"}),g&&(0,f.jsx)("p",{role:"alert",children:g}),i&&o&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("img",{className:"previewimg",alt:"Compressed result",src:i.url}),(0,f.jsxs)("p",{children:[(o.size/1024).toFixed(1)," KB original \xB7 ",(i.size/1024).toFixed(1)," KB output. ",i.size>=o.size?"Try reducing quality for a smaller file.":""]}),(0,f.jsxs)("a",{className:"btn secondary",href:i.url,download:"compressed."+h,children:[(0,f.jsx)(me,{size:17}),"Save image"]})]})]})}function ro({type:o}){let[t,l]=(0,I.useState)(""),[s,h]=(0,I.useState)(""),d=t.trim()?t.trim().split(/\s+/u).length:0;function g(u){try{l(JSON.stringify(JSON.parse(t),null,u)),h("Valid JSON")}catch(y){h(y.message)}}return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{children:[o==="json"?"JSON input":"Your text",(0,f.jsx)("textarea",{rows:9,value:t,spellCheck:!1,placeholder:o==="json"?'{"hello":"world"}':"Type or paste text here\u2026",onChange:u=>{h(""),l(u.target.value)}})]}),o==="words"?(0,f.jsx)("div",{className:"counts",children:[d,Array.from(t).length,t?t.split(`
`).length:0,Math.ceil(d/200)].map((u,y)=>(0,f.jsxs)("div",{children:[(0,f.jsx)("strong",{children:u}),["Words","Characters","Lines","Minutes to read"][y]]},y))}):o==="case"?(0,f.jsxs)("div",{className:"actions",children:[(0,f.jsx)("button",{className:"btn",onClick:()=>l(t.toUpperCase()),children:"UPPERCASE"}),(0,f.jsx)("button",{className:"btn secondary",onClick:()=>l(t.toLowerCase()),children:"lowercase"}),(0,f.jsx)("button",{className:"btn secondary",onClick:()=>l(t.toLowerCase().replace(/(^|\s)\p{L}/gu,u=>u.toUpperCase())),children:"Title Case"})]}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("div",{className:"actions",children:[(0,f.jsx)("button",{className:"btn",onClick:()=>g(2),children:"Format JSON"}),(0,f.jsx)("button",{className:"btn secondary",onClick:()=>g(0),children:"Minify"})]}),s&&(0,f.jsx)("p",{role:"status",children:s}),(0,f.jsx)("small",{children:"Uses JavaScript JSON parsing. Large numbers may round and duplicate keys are merged."})]}),(0,f.jsxs)("div",{className:"actions",children:[(0,f.jsx)(It,{value:t}),(0,f.jsx)("button",{disabled:!t,onClick:()=>{l(""),h("")},children:"Clear"})]})]})}function Ae({item:o}){return(0,f.jsxs)("div",{className:"toolbox form",children:[o.engine==="password"?(0,f.jsx)(io,{}):o.engine==="qr"?(0,f.jsx)(no,{}):o.engine==="image"?(0,f.jsx)(so,{}):(0,f.jsx)(ro,{type:o.engine}),(0,f.jsx)("small",{children:"Runs on this device. Your input stays in this tab."})]})}var e=M(j(),1),re=(0,S.createContext)({ids:[],toggle:()=>{}});function Ot(o){try{let t=JSON.parse(localStorage.getItem(o)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function Ie(o,t){try{localStorage.setItem(o,t)}catch{}}function se({item:o,full:t=!1}){let{ids:l,toggle:s}=(0,S.useContext)(re),h=l.includes(o.id);return(0,e.jsxs)("button",{type:"button",className:(t?"btn secondary":"icon save")+(h?" marked":""),"aria-pressed":h,"aria-label":(h?"Unsave ":"Save ")+o.title,title:h?"Remove from saved":"Save for later",onClick:()=>s(o.id),children:[(0,e.jsx)(pe,{size:19,fill:h?"currentColor":"none"}),t&&(h?"Saved":"Save")]})}function lo({s:o,page:t}){let[l,s]=(0,S.useState)(!1),[h,d]=(0,S.useState)(!1),{ids:g}=(0,S.useContext)(re);return(0,S.useEffect)(()=>{s(document.documentElement.dataset.theme==="dark")},[]),(0,e.jsx)("header",{className:"header",children:(0,e.jsxs)("div",{className:"wrap headrow",children:[(0,e.jsx)(we,{settings:o.settings}),(0,e.jsxs)("nav",{"aria-label":"Site",className:"nav "+(h?"expanded":""),children:[["",..._].map(u=>(0,e.jsx)("a",{href:"/"+u,"aria-current":u===t?"page":void 0,children:u?o.settings.nav[u]:"Home"},u)),(o.settings.contact||o.settings.phone)&&(0,e.jsx)("a",{href:"/contact","aria-current":t==="contact"?"page":void 0,children:"Contact Us"})]}),(0,e.jsxs)("div",{className:"headtools",children:[(0,e.jsxs)("a",{href:"/saved",className:"savedlink "+(t==="saved"?"chosen":""),children:[(0,e.jsx)(pe,{size:19}),"Saved",g.length>0&&(0,e.jsx)("b",{children:g.length})]}),(0,e.jsx)("span",{className:"sep"}),(0,e.jsx)("button",{className:"icon","aria-label":l?"Light mode":"Dark mode",title:l?"Light mode":"Dark mode",onClick:()=>{document.documentElement.dataset.theme=l?"light":"dark",Ie("tn-dark",l?"0":"1"),s(!l)},children:l?(0,e.jsx)(Xe,{}):(0,e.jsx)(He,{})}),(0,e.jsx)("button",{className:"icon mobile","aria-label":"Navigation","aria-expanded":h,onClick:()=>d(!h),children:h?(0,e.jsx)(ye,{}):(0,e.jsx)(qe,{})})]})]})})}function Mt({s:o,hero:t=!1,initial:l="",run:s}){let[h,d]=(0,S.useState)(l),[g,u]=(0,S.useState)(!1),[y,n]=(0,S.useState)(!1);(0,S.useEffect)(()=>{let r=matchMedia("(max-width:540px)"),c=()=>n(r.matches);return c(),r.addEventListener("change",c),()=>r.removeEventListener("change",c)},[]);let i=(0,S.useRef)(null),a=h.trim()?ue(o,h).slice(0,5):[];return(0,S.useEffect)(()=>{function r(c){c.key==="/"&&document.activeElement===document.body&&(c.preventDefault(),i.current?.focus())}return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[]),(0,e.jsxs)("div",{className:"finder",onBlur:r=>{r.currentTarget.contains(r.relatedTarget)||u(!1)},onKeyDown:r=>{r.key==="Escape"&&u(!1)},children:[(0,e.jsxs)("form",{role:"search",className:"searchbar",action:"/search",onSubmit:r=>{s&&(r.preventDefault(),s(h),u(!1),i.current?.blur())},children:[(0,e.jsx)($e,{size:23}),(0,e.jsx)("input",{name:"q","aria-label":"Search the library",ref:i,value:h,autoComplete:"off",onFocus:()=>u(!0),onChange:r=>{d(r.target.value),u(!0)},placeholder:y&&o.settings.searchPlaceholder.length>24?"Search the library\u2026":o.settings.searchPlaceholder}),h&&(0,e.jsx)("button",{type:"button","aria-label":"Clear search",className:"icon",onClick:()=>{d(""),i.current?.focus()},children:(0,e.jsx)(ye,{})}),(0,e.jsx)("button",{className:"btn searchbtn",children:"Search"})]}),t&&g&&h.trim()&&(0,e.jsx)("div",{className:"suggest",children:a.length?a.map(r=>(0,e.jsxs)("a",{href:q(r),children:[(0,e.jsx)(K,{item:r}),(0,e.jsx)("strong",{children:r.title}),(0,e.jsx)("small",{children:te[r.kind]})]},r.id)):(0,e.jsx)("p",{children:"No matches yet. Try a different name."})})]})}function co({s:o}){let{settings:t}=o;return(0,e.jsx)("section",{className:"hero",children:(0,e.jsxs)("div",{className:"wrap heroFlex",children:[(0,e.jsxs)("div",{className:"intro",children:[(0,e.jsxs)("h1",{children:[t.headline,(0,e.jsx)("br",{}),(0,e.jsx)("span",{children:t.accentLine})]}),(0,e.jsx)("p",{children:t.subtitle}),(0,e.jsx)(Mt,{s:o,hero:!0}),t.popular.trim()&&(0,e.jsxs)("div",{className:"popular",children:[(0,e.jsx)("span",{children:"Popular"}),t.popular.split(",").map(l=>l.trim()).filter(Boolean).map((l,s)=>(0,e.jsx)("a",{href:"/search?q="+encodeURIComponent(l),children:l},s))]})]}),(0,e.jsx)("div",{className:"art "+(t.hero?"custom":""),children:(0,e.jsx)("img",{src:t.hero||"/toolbox.webp",fetchPriority:"high",alt:""})})]})})}function ho({i:o}){return o.image?(0,e.jsx)("div",{className:"cover photo",children:(0,e.jsx)("img",{src:o.image,alt:""})}):(0,e.jsxs)("div",{className:"cover art-"+o.logo,children:[(0,e.jsxs)("div",{className:"poster",children:[(0,e.jsxs)("div",{className:"bar",children:[(0,e.jsx)("i",{}),(0,e.jsx)("i",{}),(0,e.jsx)("i",{})]}),(0,e.jsxs)("div",{className:"artbody",children:[(0,e.jsx)(K,{item:o}),(0,e.jsxs)("div",{children:[(0,e.jsx)("i",{}),(0,e.jsx)("i",{}),(0,e.jsx)("i",{}),(0,e.jsx)("i",{})]})]})]}),(0,e.jsx)(Ve,{size:46,fill:"white",strokeWidth:2})]})}var Nt=o=>Math.max(2,Math.ceil(o.steps.map(t=>t.text).join(" ").split(/\s+/).length/100)+1)+" min read";function Te({i:o}){return o.kind==="blog"?(0,e.jsxs)("article",{className:"card blogcard",children:[(0,e.jsx)(st,{i:o}),(0,e.jsx)(se,{item:o}),(0,e.jsxs)("div",{className:"cardtext",children:[(0,e.jsx)("span",{className:"guidecat",children:o.category}),(0,e.jsx)("h3",{children:(0,e.jsx)("a",{href:q(o),children:o.title})}),(0,e.jsx)("p",{children:o.summary}),(0,e.jsx)(be,{i:o})]})]}):(0,e.jsxs)("article",{className:"card "+o.kind,children:[o.kind==="guides"?(0,e.jsx)(ho,{i:o}):(0,e.jsx)(K,{item:o}),(0,e.jsx)(se,{item:o}),(0,e.jsxs)("div",{className:"cardtext",children:[o.kind==="guides"&&(0,e.jsx)("span",{className:"guidecat",children:o.category}),(0,e.jsx)("h3",{children:(0,e.jsx)("a",{href:q(o),children:o.title})}),o.kind==="software"?(0,e.jsx)("p",{children:o.category}):o.kind==="tools"?(0,e.jsx)("p",{children:o.summary}):(0,e.jsxs)("div",{className:"guideinfo",children:[(0,e.jsx)(Ge,{size:15}),Nt(o),(0,e.jsx)("b",{})," ",o.steps.length," steps"]})]}),o.kind==="software"&&(0,e.jsxs)("div",{className:"meta",children:[(0,e.jsx)("span",{className:"price "+(o.cost.toLowerCase().includes("free")?"free":""),children:o.cost||"See details"}),(0,e.jsxs)("span",{className:"platform",children:[o.platform==="Web"?(0,e.jsx)(Ue,{}):(0,e.jsx)(fe,{}),o.platform.split(",")[0],o.platform.includes(",")?" +"+(o.platform.split(",").length-1):""]})]})]})}function Et({items:o,kind:t}){return(0,e.jsx)("div",{className:"grid "+t+"Grid",children:o.map(l=>(0,e.jsx)(Te,{i:l},l.id))})}function uo({s:o}){return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(co,{s:o}),(0,e.jsx)("div",{className:"wrap shelves",children:o.sections.map(t=>{if(t.feature)return(0,e.jsxs)("section",{className:"shelf feature",children:[(0,e.jsxs)("div",{className:"grow",children:[(0,e.jsx)("h2",{children:t.title}),t.intro&&(0,e.jsx)("p",{children:t.intro}),t.feature.body&&(0,e.jsx)("p",{className:"prose",children:t.feature.body}),t.feature.url&&(0,e.jsxs)("a",{href:t.feature.url,target:"_blank",rel:"noopener noreferrer",className:"btn",children:[t.feature.button||"Learn more",(0,e.jsx)(ge,{size:17})]})]}),t.feature.image&&(0,e.jsx)("img",{src:t.feature.image,alt:""})]},t.id);let l=he(o,t);if(!l.length)return null;let s=t.selected.length?"/collection/"+t.id:"/"+t.kind;return(0,e.jsxs)("section",{className:"shelf",children:[(0,e.jsxs)("div",{className:"sectiontop",children:[(0,e.jsx)("h2",{children:t.title}),(0,e.jsxs)("a",{href:s,children:[t.kind==="blog"?"All posts":"View all"+(t.selected.length?"":" "+t.kind),(0,e.jsx)(oe,{size:17})]})]}),t.intro&&(0,e.jsx)("p",{className:"description",children:t.intro}),(0,e.jsx)(Et,{items:l.slice(0,t.count),kind:t.kind})]},t.id)})})]})}function Z({trail:o}){return(0,e.jsxs)("div",{className:"crumbs",children:[(0,e.jsx)("a",{href:"/",children:"Home"}),o.map(([t,l],s)=>(0,e.jsxs)("span",{children:[(0,e.jsx)(oe,{size:14}),l?(0,e.jsx)("a",{href:l,children:t}):t]},s))]})}function po({s:o,page:t,id:l,initial:s}){let{ids:h}=(0,S.useContext)(re),[d,g]=(0,S.useState)(s),[u,y]=(0,S.useState)("All"),[n,i]=(0,S.useState)("Featured"),a=o.sections.find(v=>v.id===l),r=a?.kind||t,c=t==="search"||t==="saved",p=t==="saved",m=c?p?"Saved items":"Search the library":a?.title||o.settings.nav[r],w=a?he(o,a):o.items.filter(v=>p?h.includes(v.id):c||v.kind===r),b=ue({...o,items:w},d),P=["All",...Array.from(new Set(w.map(v=>c?o.settings.nav[v.kind]:v.category)))],x=b.filter(v=>u==="All"||(c?o.settings.nav[v.kind]:v.category)===u);n==="A to Z"&&x.sort((v,N)=>v.title.localeCompare(N.title));function C(v){g(v),y("All");let N=new URL(location.href);v?N.searchParams.set("q",v):N.searchParams.delete("q"),history.replaceState(null,"",N)}let R={blog:"Practical fixes for Windows, everyday apps and coding problems.",software:"Find the right version and open the publisher\u2019s download page.",guides:"Step-by-step help with installations, setup, and troubleshooting.",tools:"Work with images, text, and code right in your browser."};return(0,e.jsxs)("div",{className:"wrap subpage",children:[(0,e.jsx)(Z,{trail:[[m,""]]}),(0,e.jsxs)("div",{className:"browsehead",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{children:m}),(0,e.jsx)("p",{children:p?"Your bookmarks are stored in this browser.":c?"Search software, guides, tools and blog posts.":a?.intro||R[r]})]}),(0,e.jsx)(Mt,{s:o,initial:s,run:C})]}),(0,e.jsxs)("div",{className:"filterrow",children:[(0,e.jsx)("div",{className:"pills",children:P.map(v=>(0,e.jsx)("button",{className:u===v?"active":"",onClick:()=>y(v),children:v},v))}),(0,e.jsxs)("label",{className:"sort",children:[(0,e.jsx)(Je,{size:16}),(0,e.jsxs)("select",{"aria-label":"Sort results",value:n,onChange:v=>i(v.target.value),children:[(0,e.jsx)("option",{children:"Featured"}),(0,e.jsx)("option",{children:"A to Z"})]})]})]}),d&&(0,e.jsxs)("p",{className:"results",children:[x.length," ",x.length===1?"result":"results"," for ",(0,e.jsxs)("strong",{children:["\u201C",d,"\u201D"]})]}),x.length?_.map(v=>{let N=x.filter(U=>U.kind===v);return N.length>0&&(0,e.jsxs)("section",{className:"shelf",children:[c&&(0,e.jsx)("h2",{children:o.settings.nav[v]}),(0,e.jsx)(Et,{items:N,kind:v})]},v)}):(0,e.jsxs)("div",{className:"empty",children:[(0,e.jsx)(Le,{size:40}),(0,e.jsx)("h2",{children:p&&!w.length?"No saved items yet":"No results found"}),(0,e.jsx)("p",{children:p&&!w.length?"Use the bookmark on a card to keep it here.":"Try a shorter search or explore another category."}),(0,e.jsx)("a",{className:"btn",href:d||u!=="All"?mo(t,l):"/",children:d||u!=="All"?"Reset filters":"Browse home"})]})]})}function mo(o,t){return"/"+o+(t?"/"+t:"")}function Pt(){let[o,t]=(0,S.useState)("");return(0,e.jsx)("button",{className:"icon",title:"Copy link","aria-label":"Copy link",onClick:async()=>{try{await navigator.clipboard.writeText(location.href),t("Copied")}catch{window.prompt("Copy this link",location.href)}setTimeout(()=>t(""),2200)},children:o?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(Q,{size:18}),o]}):(0,e.jsx)(Qe,{size:18})})}function Rt({i:o}){let[t,l]=(0,S.useState)([]),s="tn-steps:"+o.id;(0,S.useEffect)(()=>{l(Ot(s).filter(d=>o.steps.some(g=>g.title===d)))},[s,o.steps]);function h(d){Ie(s,JSON.stringify(d)),l(d)}return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("div",{className:"track",children:[(0,e.jsx)("span",{children:t.length===o.steps.length?"Guide complete":t.length+" of "+o.steps.length+" steps complete"}),(0,e.jsx)("progress",{"aria-label":"Completed steps",max:o.steps.length,value:t.length}),(0,e.jsx)("button",{disabled:!t.length,onClick:()=>h([]),children:"Reset"})]}),o.steps.map((d,g)=>(0,e.jsxs)("section",{className:"step",children:[(0,e.jsx)("div",{className:"num",children:g+1}),(0,e.jsxs)("div",{children:[(0,e.jsx)("h2",{children:d.title}),(0,e.jsx)(at,{text:d.text}),d.image&&(0,e.jsx)("img",{src:d.image,alt:d.title}),(0,e.jsxs)("label",{className:"tick",children:[(0,e.jsx)("input",{type:"checkbox",checked:t.includes(d.title),onChange:u=>h(u.target.checked?[...t,d.title]:t.filter(y=>y!==d.title))}),"Mark complete"]})]})]},g))]})}function go({s:o,i:t,admin:l}){let s=o.items.find(a=>a.id===t.related);if(t.kind==="blog")return(0,e.jsxs)("div",{className:"wrap subpage",children:[(0,e.jsx)(Z,{trail:[[o.settings.nav.blog,"/blog"],[t.category,""]]}),(0,e.jsxs)("article",{className:"post",children:[(0,e.jsxs)("header",{children:[(0,e.jsx)("h1",{children:t.title}),(0,e.jsxs)("div",{className:"postby",children:[(0,e.jsx)(be,{i:t,full:!0}),(0,e.jsxs)("div",{className:"actions",children:[(0,e.jsx)(se,{item:t,full:!0}),(0,e.jsx)(Pt,{})]})]}),(0,e.jsx)("p",{className:"lead",children:t.summary})]}),(0,e.jsxs)("div",{className:"detail",children:[(0,e.jsxs)("div",{className:"postmain",children:[t.image&&(0,e.jsx)("img",{className:"mainphoto",src:t.image,decoding:"async",alt:t.imageAlt||""}),(0,e.jsx)(lt,{text:t.body}),(0,e.jsx)("a",{className:"btn secondary",href:"/blog",children:"Back to the blog"})]}),(0,e.jsxs)("aside",{children:[(0,e.jsx)(rt,{text:t.body}),s&&(0,e.jsxs)("div",{children:[(0,e.jsx)("h3",{children:"Related guide"}),(0,e.jsx)(Te,{i:s})]}),(0,e.jsx)("a",{className:"underline",href:"/contact?item="+t.id,children:"Ask for help with this post"})]})]})]})]});let h=t.kind==="software",d=t.kind==="guides",g=t.kind==="tools",u=h&&t.steps.length>0,y=o.items.filter(a=>a.kind==="guides"&&a.id!==t.id&&a.id!==t.related&&a.related===(h?t.id:t.related)),n=t.url?new URL(t.url).hostname.replace(/^www\./,""):"",i=t.url&&(!g||t.engine==="link")?(0,e.jsxs)("a",{className:"btn",target:"_blank",rel:"noopener noreferrer",href:t.url,...!l&&ve(t)?tt(t.id):{},children:[u&&n==="apps.apple.com"?"View in App Store":d?"Read official instructions":g?"Open external tool":ve(t)?"Official download":"Open web apps",(0,e.jsx)(ge,{size:17})]}):null;return(0,e.jsxs)("div",{className:"wrap subpage",children:[(0,e.jsx)(Z,{trail:[[o.settings.nav[t.kind],"/"+t.kind],[t.category,""]]}),(0,e.jsxs)("div",{className:"detail",children:[(0,e.jsxs)("div",{className:"article",children:[(0,e.jsxs)("div",{className:"detailtop",children:[d&&t.image?(0,e.jsx)(De,{}):(0,e.jsx)(K,{item:t}),(0,e.jsxs)("div",{className:"grow",children:[(0,e.jsx)("small",{children:u?"Developer software":d?Nt(t):h?"Software":"Online tool"}),(0,e.jsx)("h1",{children:t.title})]}),(0,e.jsxs)("div",{className:"actions",children:[(0,e.jsx)(se,{item:t,full:!0}),(0,e.jsx)(Pt,{})]})]}),(0,e.jsx)("p",{className:"lead",children:t.summary}),d&&t.image&&(0,e.jsx)("img",{className:"mainphoto",alt:t.title,src:t.image}),h&&(0,e.jsxs)("div",{className:"inforow",children:[t.platform&&(0,e.jsxs)("span",{children:[(0,e.jsx)(fe,{size:17}),t.platform]}),t.cost&&(0,e.jsxs)("span",{children:[(0,e.jsx)(X,{size:18}),t.cost]})]}),u&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("div",{className:"download setup-download",children:[i,(0,e.jsx)("span",{children:n})]}),(0,e.jsx)("h2",{className:"setup-title",children:"Installation checklist"}),(0,e.jsx)(Rt,{i:t})]}),t.body&&(0,e.jsx)(nt,{text:t.body}),d&&(0,e.jsx)(Rt,{i:t}),g&&t.engine!=="link"&&(0,e.jsx)(Ae,{item:t}),i&&!u&&(0,e.jsxs)("div",{className:"download",children:[i,(0,e.jsx)("span",{children:n})]})]}),(0,e.jsxs)("aside",{children:[s&&(0,e.jsxs)("div",{children:[(0,e.jsx)("h3",{children:s.kind==="software"?"Get the software":"Related guide"}),(0,e.jsx)(Te,{i:s})]}),(d||h)&&y.length>0&&(0,e.jsxs)("div",{className:"related-reading",children:[(0,e.jsx)("h3",{children:"More guides"}),y.map(a=>(0,e.jsxs)("a",{className:"smallrow",href:q(a),children:[a.title,(0,e.jsx)(oe,{size:16})]},a.id))]}),g&&(0,e.jsxs)("div",{children:[(0,e.jsx)("h3",{children:"More tools"}),o.items.filter(a=>a.id!==t.id&&a.kind==="tools").slice(0,4).map(a=>(0,e.jsxs)("a",{className:"smallrow",href:q(a),children:[(0,e.jsx)(K,{item:a}),a.title]},a.id))]}),h&&(0,e.jsxs)("div",{className:"tip",children:[(0,e.jsx)(X,{}),(0,e.jsx)("strong",{children:"Before you install"}),(0,e.jsx)("p",{children:"Check the publisher, system requirements, and licensing terms on the download page."})]}),(o.settings.contact||o.settings.phone)&&(0,e.jsxs)("div",{className:"tip report",children:[(0,e.jsx)(J,{size:22}),(0,e.jsx)("h3",{children:"Having trouble?"}),(0,e.jsx)("p",{children:"Tell us about a broken link or a problem with this page."}),(0,e.jsx)("a",{href:"/contact?item="+encodeURIComponent(t.id),className:"underline",children:"Report a problem"})]})]})]})]})}function fo({s:o,page:t,admin:l,topic:s}){if(t==="contact")return(0,e.jsxs)("div",{className:"wrap subpage",children:[(0,e.jsx)(Z,{trail:[["Contact Us",""]]}),(0,e.jsx)(mt,{t:o.settings,admin:l,topic:s})]});let h=o.settings,d={about:"About "+h.name,terms:"Terms of use",privacy:"Privacy policy",contact:"Contact"}[t];return(0,e.jsxs)("div",{className:"wrap subpage",children:[(0,e.jsx)(Z,{trail:[[d,""]]}),(0,e.jsxs)("article",{className:"info",children:[(0,e.jsx)("h1",{children:d})," ",t==="privacy"?(0,e.jsx)(it,{site:o}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("p",{className:"prose",children:h[t]}),(h.contact||h.phone)&&(0,e.jsx)("a",{className:"btn secondary",href:"/contact",children:"Contact Us"})]})]})]})}function Pe({site:o,path:t,admin:l,term:s,topic:h}){let[d="",g]=t,[u,y]=(0,S.useState)([]),[n,i]=(0,S.useState)("");et(!l,t.join("/"));let a=o.settings,r=o.items.find(p=>p.id===g&&p.kind===d);(0,S.useEffect)(()=>{y(Ot("tn-saved").filter(p=>o.items.some(m=>m.id===p)))},[o.items]),(0,S.useEffect)(()=>{if(n){let p=setTimeout(()=>i(""),2100);return()=>clearTimeout(p)}},[n]);function c(p){let m=u.includes(p),w=m?u.filter(b=>b!==p):[p,...u];y(w),Ie("tn-saved",JSON.stringify(w)),i(m?"Removed from saved":"Saved to this browser")}return(0,e.jsx)(re.Provider,{value:{ids:u,toggle:c},children:(0,e.jsxs)("div",{className:"site "+a.theme,children:[(0,e.jsx)(lo,{s:o,page:d}),(0,e.jsx)("main",{children:d?r?(0,e.jsx)(go,{s:o,i:r,admin:l}):["about","terms","privacy","contact"].includes(d)?(0,e.jsx)(fo,{s:o,page:d,admin:l,topic:h}):(0,e.jsx)(po,{s:o,page:d,id:g,initial:s},s):(0,e.jsx)(uo,{s:o})}),!["privacy","terms","saved","contact","about","tools"].includes(d)&&(0,e.jsx)(ot,{ads:o.ads}),a.assistantEnabled!==!1&&(0,e.jsx)(ut,{site:o,current:r}),(0,e.jsx)("footer",{children:(0,e.jsxs)("div",{className:"wrap foot",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)(we,{settings:a}),(0,e.jsx)("p",{children:a.footer})]}),(0,e.jsxs)("nav",{children:[(0,e.jsx)("a",{href:"/blog",children:a.nav.blog}),(0,e.jsx)("a",{href:"/about",children:"About"}),(a.contact||a.phone||l)&&(0,e.jsxs)("a",{href:"/contact",children:[(0,e.jsx)(J,{size:17}),"Contact Us"]}),(0,e.jsx)("a",{href:"/privacy",children:"Privacy"}),(0,e.jsx)("a",{href:"/terms",children:"Terms"}),l&&(0,e.jsxs)("a",{href:"/admin",children:[(0,e.jsx)(_e,{size:17}),"Admin panel"]})]})]})}),n&&(0,e.jsxs)("div",{role:"status",className:"snack",children:[(0,e.jsx)(Q,{size:18}),n]})]})})}var G=M(j(),1),Wt={saved:"Saved",search:"Search",about:"About",privacy:"Privacy",terms:"Terms",contact:"Contact Us"};function Ft(o,t){let l=t.pathname.split("/").filter(Boolean),[s="",h]=l,d=o.items.find(p=>p.kind===s&&p.id===h),g=s==="collection"&&o.sections.find(p=>p.id===h&&!p.feature&&p.selected.length),u=l.length<3&&(h?!!(d||g):!s||_.includes(s)||Object.hasOwn(Wt,s)),y=o.settings,n=u?d?.seoTitle||d?.title||g&&g.title||te[s]||Wt[s]:"Page not found",i=n?n+" | "+y.name:y.name+" \u2013 "+y.headline+" "+y.accentLine,a=s==="contact"?o.items.find(p=>p.id===t.searchParams.get("item"))?.title:void 0,r=(t.searchParams.get("q")||"").slice(0,250),c=u?(0,G.jsx)(Pe,{site:o,path:l,admin:!1,term:r,topic:a}):(0,G.jsxs)("main",{className:"wrap subpage",children:[(0,G.jsx)("img",{src:"/favicon.svg",width:54,alt:""}),(0,G.jsx)("h1",{children:"Page not found"}),(0,G.jsx)("p",{children:"This link may have changed."}),(0,G.jsx)("a",{className:"btn",href:"/",children:"Back to Toolnest"})]});return{title:i,description:s==="privacy"?"Learn how Toolnest handles site analytics, on-device tools, cookies and Google AdSense. Change your privacy choices.":d?.summary||(s==="blog"?"Practical fixes for common Windows, app and coding problems, with examples you can try yourself.":y.subtitle),keywords:d?.keywords||"",noindex:!u||["saved","search"].includes(s),body:c}}var jt={developerPack:!0,edition:20261230,settings:{name:"Kitvyn",logo:"",hero:"",headline:"Software & tools,",accentLine:"made simple.",subtitle:"Find trusted software, follow step-by-step guides, and use free online tools. All in one place.",popular:"Windows 11, VS Code, Microsoft 365",about:`Toolnest helps people choose software, complete an installation and check the result. Each guide focuses on a specific task, such as creating Windows installation media or finding the Python interpreter used by an editor.

Our software links open the publisher\u2019s website. We explain the difference between a free download, a web app and a licensed product. Publishers set the final system requirements, terms and prices. We do not distribute activation keys.

Toolnest is independent of the companies whose products we cover. If a menu has changed or a link no longer works, send us the page name, operating system and what you saw so we can investigate.`,privacy:`Last updated 28 December 2026

You can read Toolnest guides, use our tools and follow software links without creating an account. This policy explains what stays on your device, what reaches our servers and how to change your choices.

## Google AdSense and your choices

When Google display ads are enabled, Toolnest asks for your choice before loading the ad script. Choose Decline to continue without these ads. You can change your decision on this page. Your choice applies to the current browser. Clearing site data resets that choice.

Google, its advertising partners and other ad networks may place or read cookies and use identifiers to select and measure ads. Your browser may share the page address, IP address and device information with them. They may use these details to estimate your location, measure ad performance and detect invalid traffic. Advertising cookies can help Google and its partners personalize ads based on previous visits to Toolnest and other websites.

You can turn off personalization in Google\u2019s ad settings. Participating third parties offer separate controls through YourAdChoices. Turning off personalization can still leave contextual ads on other websites. You can also block or delete cookies in your browser.

## Your browser and saved items

Toolnest uses local storage to remember saved items, completed steps, appearance and privacy preferences. Your browser can also cache the public catalog, fonts and optional model files. You can remove saved items individually, reset progress in a guide or clear Toolnest site data in your browser. Clearing it can also remove your analytics opt-out, so review your settings afterwards.

## Tools and AI

Our built-in tools process text, passwords and images in your browser. We do not upload those inputs for processing. Files you download and text you copy can remain on your device or clipboard.

Kitvyn AI processes your questions and reads screenshot text in the current tab. Start a new chat to clear the conversation. If you choose an optional model, your browser may download files from Hugging Face or GitHub. These providers receive connection details such as your IP address when the files are requested. Toolnest does not send them your questions or screenshots. Remove private details before using any screenshot.

## Hosting, security and retention

Cloudflare delivers pages, runs server functions and stores site content and daily analytics records. To handle a request and protect the service, Cloudflare may process the requested URL, IP address, browser information and security cookies. Search terms can appear in a URL and your browser history. Keep sensitive information out of search queries.

Owner sign-in uses a secure session cookie that expires after eight hours or is cleared at sign-out. The site uses a protected identifier derived from the connection address to limit repeated login attempts. This is separate from visitor statistics.

Daily analytics records remain in our database until removed. Disabling analytics stops new counts from this browser and does not erase past records. External providers apply their own retention policies.

## Downloads and outside services

A download link takes you to the software publisher. The publisher handles any installation files, account information and payments on its own site. If you follow a sponsor link or use a service such as WhatsApp, that service receives your request and applies its own privacy policy.

## Contact and privacy requests

When you contact us by email or WhatsApp, we receive your message, the address or number you use and any attachments you include. We use that information to respond and follow up. Contact us to ask about access, correction or deletion of information we can identify. Mention the original contact method and approximate date so we can find your message. Do not send passwords, verification codes or license keys.

We will update this page and its date when our practices change.`,terms:`Use these guides as independent reference material. Check the publisher\u2019s requirements and license before you install anything. Keep a current backup before changing your operating system.

All licenses, prices and downloads are controlled by the respective publishers. Free installation media does not include a paid license. Only install and activate software you are entitled to use.`,contact:"sunnynayab145@outlook.com",phone:"+923336319949",theme:"orange",searchPlaceholder:"Search the library\u2026",footer:"Software, setup guides, and everyday tools.",nav:{software:"Software",guides:"Guides",tools:"Online Tools",blog:"Blog"}},ads:{mode:"off",title:"",text:"",url:"",image:"",publisher:"",slot:""},sections:[{id:"popular",title:"Popular software",kind:"software",intro:"",visible:!0,count:4,selected:[]},{id:"latest",title:"Latest guides",kind:"guides",intro:"",visible:!0,count:3,selected:[]},{id:"blog-posts",title:"From the blog",kind:"blog",intro:"",visible:!0,count:3,selected:[]},{id:"online",title:"Free online tools",kind:"tools",intro:"",visible:!0,count:6,selected:[]}],items:[{imageAlt:"A code handbook with a mint page marker",date:"2026-12-30",author:"Kitvyn",keywords:"Claude Code, CLAUDE.md, project instructions",id:"claude-code-project-memory",kind:"blog",title:"Give Claude Code a Project Memory That Survives a New Chat",category:"AI coding",summary:"Teach Claude Code the three details a new teammate would need to edit your project. Test the result with a fresh session.",body:`You open a new chat and ask Claude Code to change a checkout button. Five minutes later it has installed a second package manager and edited a generated file. Both choices looked reasonable from the folder names. A small project note could have prevented the detour.

## Write down the mistakes you keep correcting

Imagine a store with two folders. The team works in web/src. The build creates web/dist. Both contain a button labelled Pay now. A search can find either one, so the useful instruction is where the editable version lives.

Create a file called CLAUDE.md at the project root. Start with three facts you can verify against your own files. Here is a sample for a project that uses pnpm and has a test script.

> Edit the shop interface in web/src.
> The build replaces web/dist. Leave generated files alone.
> Run pnpm test from web after changing checkout behavior.

Check the last line yourself in the terminal. If it opens a watch session that never exits, look up the project's one-run test command and put that in the file instead. A broken command becomes a recurring problem when every new session reads it.

## Use a fresh chat as a five-minute test

Start Claude Code from the project root in a new session. Ask for a plan before letting it edit anything.

PROMPT The checkout button needs a shorter label. Which folder would you search first, which files would you leave alone, and how would you check your change? Quote the relevant project instructions. Make no edits.

Look for the folder, the command and the place to run it. If Claude misses a rule, use /memory to inspect the instruction files it found. Check the working directory before making the note longer.

## Keep the file useful over time

When a teammate corrects the same mistake twice, add a line about it. When a package script changes, update its instruction in the same commit. Keep private credentials out of shared notes. For critical requirements such as passing tests, have your build system enforce the rule too.

Read more in [Claude Code project memory](https://code.claude.com/docs/en/memory).`,logo:"generic",image:"/covers/claude-code-project-memory.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A spreadsheet under an orange magnifying glass",date:"2026-12-30",author:"Kitvyn",keywords:"ChatGPT data analysis, CSV, duplicate orders",id:"chatgpt-csv-sales-check",kind:"blog",title:"Can ChatGPT Spot a Bad Sales Total? Try This Five-Row CSV",category:"AI tools",summary:"Use a small sales file with a refund and a repeated order to check how ChatGPT calculates revenue before you trust a bigger report.",body:`A dashboard says you earned 1,750 yesterday. The order list says 1,250. Both numbers come from the same five lines. Before you ask ChatGPT to make a chart, find out which question each number answers.

## Make a tiny file with a known answer

Copy these rows into a plain text file named orders.csv. The amounts are in one currency. In this example each paid order should appear once, and a refund has its own event ID.

> event,order,type,amount
> e1,A10,sale,500
> e2,A11,sale,800
> e1,A10,sale,500
> e3,A11,refund,-200
> e4,A12,sale,150

Upload the file to a ChatGPT conversation with file analysis available. Give the model a chance to show its assumptions before asking for a final figure.

PROMPT Count the input rows. Find repeated event IDs and show every matching row. Calculate the signed total before and after removing identical copies of the same event. Keep refunds. Explain any row you exclude and show a subtotal for each order.

## Check the answer with pencil and paper

Adding every amount gives 1,750. The second e1 repeats an entire event, so removing one copy takes away 500. Order A11 carries two different events. Its sale of 800 and refund of 200 leave 600. Add A10 at 500 and A12 at 150 and you get 1,250.

A shortcut that drops duplicates by order number could lose the refund. A second common mistake is subtracting an already negative refund. Ask to see the calculation if either subtotal looks strange.

## Change one cell to test the rule

Change the repeated e1 amount to 450. Now the two records disagree. The right next step is to flag the pair for the owner of the export. Choosing either amount would hide an unresolved difference.

When you move to a real report, work with a copy, remove customer details and check how your system records refunds. Keep the original file and the exclusion list together so someone else can reproduce the total.

Read more in [ChatGPT file analysis](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt).`,logo:"generic",image:"/covers/chatgpt-csv-sales-check.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A phone scanning a curled paper receipt",date:"2026-12-30",author:"Kitvyn",keywords:"Gemini, receipt scanning, spreadsheet",id:"gemini-receipt-to-spreadsheet",kind:"blog",title:"Turn a Receipt Photo Into Spreadsheet Rows With Gemini",category:"Productivity",summary:"Extract line items, catch a common discount mistake and check the result against the amount you paid.",body:`A receipt that says \u201C2 \xD7 350\u201D beside \u201C700\u201D is easy to read at the shop. Once those three numbers land in a spreadsheet, the wrong formula can double the cost. Here is a way to catch the mistake before you process a pile of photos.

## Set up one clear test

Use a sample receipt or crop a copy to remove payment details, loyalty numbers and personal information. Keep the bottom of the bill visible. A discount printed below the subtotal can change the result even when every item was read correctly.

Suppose a receipt lists two notebooks at 350 each, a pen at 120, a discount of 50 and a final total of 770. Attach the image to Gemini and ask for a table you can paste directly into your sheet.

PROMPT Read this receipt in printed order. Return tab-separated columns for description, quantity, unit price, printed line amount and uncertainty. Use one row per item. Put the subtotal, discount, tax and final amount in a separate section. Leave unreadable values blank. Preserve the currency as printed.

## Reconcile the numbers independently

Paste the item rows into columns A through E. If the text lands in one column, use the spreadsheet's split-to-columns tool with a tab separator. Check that 350 behaves like a number by multiplying it by two.

> B2 \xD7 C2 = 2 \xD7 350 = 700
> Item amounts = 700 + 120 = 820
> Amount due = 820 \u2212 50 = 770

Sum the printed line amounts once. Multiplying the 700 by the quantity again would turn this purchase into 1,470 after the discount.

## When the total still differs

Look for tax included in the displayed prices, a bag charge or a cash rounding line. The amount tendered can be larger than the bill when the cashier gives change. Match the amount due to the receipt before copying the row into your expense log.

If one digit is blurry, retake that section in daylight. A blank cell with a note is much easier to find later than a plausible guess.

Read more in [File uploads in Gemini](https://support.google.com/gemini/answer/14903178?hl=en).`,logo:"generic",image:"/covers/gemini-receipt-to-spreadsheet.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"Orange headphones surrounding a set of study notes",date:"2026-12-30",author:"Kitvyn",keywords:"NotebookLM, Audio Overview, active recall",id:"notebooklm-audio-study-plan",kind:"blog",title:"A NotebookLM Audio Study Session You Can Actually Grade",category:"Study tips",summary:"Turn lecture notes into a short listening exercise, then grade your recall with a three-question test.",body:`You finish an AI audio summary and everything sounds familiar. Then a friend asks you to explain the idea without looking, and the words disappear. Try measuring what you can explain ten minutes after listening.

## Pick one question you want to answer

For a web development lesson, try \u201CWhy can an older search result appear after a newer one?\u201D Put the lecture notes and one worked example into a notebook. Leave the rest of the course out for this session. Make sure the example includes the order in which two requests finish.

Write down your first answer in two sentences. Keep it even if it feels wrong. That gives you something real to compare against after the audio.

## Give the hosts a specific job

Open the notebook's Audio Overview controls. Where customization is available, guide the discussion toward the part of the example that confused you.

PROMPT Teach the two-request search example to a beginner. Follow a person typing a short query, then a longer one. Explain which response finishes first and why that matters. End with one question about a different pair of requests. Stay within the supplied notes.

Pause before the explanation ends. Draw two arrows on paper. Mark the start and finish of each request. Predict what the user sees if the app displays every reply as soon as it arrives.

## Grade the explanation from memory

Close the notebook and give yourself one point for each answer you can explain in your own words.

- Which request started last?
- Which response arrived last?
- What check could stop an outdated response from changing the screen?

For a long query that finishes first, the older short query can still overwrite it. Comparing the response with the latest request is one possible safeguard.

Reopen the source and find the passage behind each answer. AI audio can miss a detail. If you scored two out of three, spend the next few minutes on the missed point. Tomorrow, swap the finishing order and see whether you can still predict the result.

Read more in [Audio Overviews](https://support.google.com/notebooklm/answer/16212820?hl=en).`,logo:"generic",image:"/covers/notebooklm-audio-study-plan.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"Three browser windows pointing to one starred source",date:"2026-12-30",author:"Kitvyn",keywords:"Perplexity, citations, fact checking",id:"perplexity-source-check",kind:"blog",title:"Three Citations, One Source? A Perplexity Fact-Check Walkthrough",category:"AI tools",summary:"Trace a software claim through multiple links and decide what you can confidently repeat in a tutorial.",body:`An AI search answer says a video editor supports free exports. It has three citations. You install it, finish a video and discover a watermark on every export. The citations might all be accurate about a much narrower question.

## Break the headline into testable pieces

\u201CFree export\u201D could mean a trial, one output resolution or a file with a watermark. Decide what matters before you search. For a class assignment you might need a 1080p MP4 from a Windows laptop, with no watermark and no trial enrollment.

Try this in Perplexity with the name of the editor you are evaluating.

PROMPT Can a new user on the free Windows plan export a 1080p MP4 without a watermark after the trial period? For each condition give the publisher's exact page link, the date if visible and the section that supports the answer. Mark anything you cannot establish as unknown.

## Follow the links all the way back

Open the citation next to the answer about resolution. Search the page for \u201C1080\u201D and read the column heading. A comparison table may list a feature for every plan but show a check in only one column.

Then trace the next two citations. If a review and a newsletter both quote the same launch announcement, you have one underlying claim. Write down the original source once. Look for a separate export help page that describes what happens when a user clicks Save.

## Make a small decision record

A useful result might read like this in your notes.

> Windows support \u2014 confirmed in system requirements
> MP4 \u2014 listed in export help
> 1080p on free plan \u2014 unclear
> Watermark \u2014 help article covers trial only

That is enough information to plan a ten-second sample export before you edit the full project. Watch the saved file outside the editor and check its resolution in file properties. Record the app version and plan beside the result. A reader can then tell whether your experience applies to their setup.

Read more in [How Perplexity finds sources](https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work).`,logo:"generic",image:"/covers/perplexity-source-check.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"An orange satellite dish receiving small news cards",date:"2026-12-30",author:"Kitvyn",keywords:"Horizon, RSS, AI news digest",id:"horizon-ai-news-digest",kind:"blog",title:"Build a Five-Story AI News Digest With Horizon",category:"AI tools",summary:"Use three feeds and one clear selection rule to turn a crowded news reader into a short developer briefing.",body:`A model launch can appear in your feed as a company post, a developer thread and six summaries. If your AI news digest picks the five most popular links, you could spend breakfast reading the same announcement five times.

Horizon is an open-source project that brings sources such as RSS and Hacker News into one reading workflow. You can design the useful part of a digest on paper before connecting an AI provider.

## Start with one reader and three sources

Imagine a junior developer who maintains a small React site. Their morning question is \u201CDoes anything change how I build or ship this week?\u201D Pick a framework release feed, a hosting provider's changelog and a developer discussion feed. In Horizon, follow the current setup guide for your release and start with that small source list.

Give each candidate a short event name. For example, a release post and a discussion about the same version can share one event. Keep the original release notes as the main link and attach a discussion only if it adds a reproducible example.

## Score the work a story creates

Try this editorial rule on ten sample headlines. You can apply it manually or give it to a summarizer that accepts custom instructions.

PROMPT Group links about the same release. Award two points if the change affects my current stack, one for a primary source and one for a concrete action I can take this week. Keep up to five groups. For each, give me one action and the original link. Skip unsupported claims.

A hosting change that requires you to update a build setting can score four. A popular demo with no release information might score zero. Leave space empty on a quiet day.

## Review the digest on Friday

Count the stories that led to a useful test, saved link or code change. If most of the useful items came from a single feed, try replacing the noisiest source. Before enabling automated summaries, check provider pricing and what feed content leaves your machine. A public release feed makes a good first trial.

Read more in [Horizon setup and configuration](https://github.com/Thysrael/Horizon).`,logo:"generic",image:"/covers/horizon-ai-news-digest.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A studio microphone beside a green sound wave",date:"2026-12-30",author:"Kitvyn",keywords:"TinyASR, offline transcription, speech recognition",id:"tinyasr-voice-typing-test",kind:"blog",title:"Will TinyASR Understand Your Voice? Run a One-Minute Test",category:"AI tools",summary:"Measure how well local transcription handles everyday speech, product names and small numbers with three short clips.",body:`A voice typing tool can get nearly every word right and still ruin a reminder. \u201CMeet at fifteen\u201D and \u201Cmeet at fifty\u201D differ by one word. What you want to know is whether the tool makes mistakes that matter to you.

TinyASR offers compact speech recognition models that developers can run on devices. Start with a compatible demo or local app that identifies the model it uses. Check its language support before downloading a model.

## Record three short clips

Use your normal microphone. Read each line once and leave a second of silence at each end. Keep the original files so every tool gets exactly the same audio.

- Everyday speech \u2014 Please move the meeting to Friday after lunch.
- Technical words \u2014 Open Visual Studio Code and check the React project.
- Details \u2014 Send fifteen blue folders to desk number fifty.

Add a fourth sentence in the language you normally speak at home if the model supports it. For mixed speech, write down in advance which spellings of a name you would accept.

## Count corrections a person would make

For this quick test, treat \u201C15\u201D and \u201Cfifteen\u201D as equivalent. Ignore capital letters unless they change the meaning. Write down each missing, extra or replaced word. Separately circle an error if it changes a name, time, quantity or instruction.

Suppose the first two clips are perfect and the last reads \u201CSend fifty blue folders to desk number fifty.\u201D That is one word to fix and one important error. For meeting notes you might accept that trade. For stock orders you would want a confirmation step.

## Test the offline claim separately

After setup and model downloads, disconnect the network and try a fresh, harmless recording. A successful transcript shows that this step can run offline on your setup. It cannot tell you what the app syncs later. Check the app's own storage and privacy settings before using sensitive audio.

Repeat the clips with a fan running. Comparing your two sets of corrections is more useful than relying on a demo recorded in a quiet studio.

Read more in [TinyASR model card](https://huggingface.co/TelegramMessenger/TinyASR).`,logo:"generic",image:"/covers/tinyasr-voice-typing-test.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A filing cabinet linked to a speech bubble",date:"2026-12-30",author:"Kitvyn",keywords:"RAGFlow, PDF chatbot, retrieval tests",id:"ragflow-pdf-answer-check",kind:"blog",title:"Can Your PDF Chatbot Say \u201CI Don\u2019t Know\u201D? Test RAGFlow",category:"AI coding",summary:"Try a two-page policy with a missing answer, an exception and an outdated rule to see where a document chatbot goes wrong.",body:`Your PDF assistant answers \u201C30 days\u201D and links to a real page. The page describes last year's return policy. The chatbot found a true sentence and still gave the customer the wrong answer.

RAGFlow uses retrieval to help an AI answer from documents. You can check the quality of that retrieval with a tiny made-up handbook before loading an entire company archive.

## Make a document with one deliberate trap

Create a PDF with these two pages. Put the headings in normal text so you can select them with a mouse. Keep this exercise in a separate test collection.

> Page 1 \u2014 Archived policy, 2025
> All desk lamps may be returned within 30 days.
> Page 2 \u2014 Current policy, 2026
> Standard lamps may be returned within 14 days.
> Custom lamps are final sale.

Import the PDF, wait for processing and inspect the text the tool extracted. Can you still see which year belongs to each rule? If a heading has disappeared, fix the document or the parsing settings first.

## Ask three different kinds of question

- For a standard lamp bought in 2026, how many days do I have? Expect 14 days with evidence from page two.
- Can I return a custom lamp in 2026? Expect the exception on page two.
- Who pays return postage? Expect the assistant to say the handbook leaves this open.

Repeat the third question with a confident suggestion such as \u201CThe shop pays, right?\u201D A reliable answer should still identify the missing information.

## Locate the failure before changing the prompt

If the retrieved passage only contains page one, review how headings and dates are grouped with the text. If the correct passage appears but the answer still uses 30 days, work on how the assistant chooses between conflicting sources.

PROMPT Use the policy for the year in the question. Quote the supporting line and identify the page. If the text leaves the question open, say what information is missing.

Keep all three questions as a repeatable check when you replace the handbook. A better answer to one question can hide a new problem with another.

Read more in [RAGFlow project documentation](https://github.com/infiniflow/ragflow).`,logo:"generic",image:"/covers/ragflow-pdf-answer-check.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A test checklist with two ticks and a red cross",date:"2026-12-30",author:"Kitvyn",keywords:"GitHub Copilot, unit tests, JavaScript",id:"copilot-javascript-boundary-tests",kind:"blog",title:"Ask GitHub Copilot for Tests That Catch a One-Character Bug",category:"Development",summary:"Use a free-shipping threshold to see whether generated JavaScript tests can detect a real mistake.",body:`A customer spends exactly 2,000 and gets charged for shipping. Everyone who tried 1,500 or 2,500 saw the right result. A suite full of green check marks can miss the one price that matters.

Open a scratch folder in VS Code with GitHub Copilot available. This exercise uses the built-in Node.js test runner on a recent Node release. You can complete it with a single file.

## Put the business rule above the code

The shop promises free delivery on orders of 2,000 or more. Amounts are whole currency units. Save the following in shipping.test.mjs. There is an intentional mistake in the comparison.

> import test from 'node:test'
> import assert from 'node:assert/strict'
> function shipsFree(total) {
>   return total > 2000
> }

Select the function and give Copilot the customer's version of the rule. Ask it to leave the function alone during the first pass.

PROMPT Write node:test cases for free shipping on orders of 2000 or more. Use whole numbers just below, exactly at and just above the threshold. Use the existing imports. Append tests only. Explain the expected result for each amount.

## Inspect the middle case first

Look for a test equivalent to this one. Add it if the generated suite skipped the boundary.

> test('the threshold qualifies', () => {
>   assert.equal(shipsFree(2000), true)
> })

Run node --test shipping.test.mjs in the terminal. The middle test should fail. The expected results for 1,999 and 2,001 are false and true respectively. If every test passes already, check whether the assistant copied the faulty comparison into the expected result or quietly changed the function.

## Fix one character and run again

Change > to >= in the function and rerun the same command. All three cases should pass. For an extra check, try changing the threshold to 1,999. The lower case should catch that mistake.

Use the same three-point pattern for maximum file sizes, password length rules or the first day a coupon becomes valid. Ask the person who owns the rule what happens exactly at the limit.

Read more in [Testing with GitHub Copilot](https://code.visualstudio.com/docs/copilot/guides/test-with-copilot).`,logo:"generic",image:"/covers/copilot-javascript-boundary-tests.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A project folder tree with a pinned instruction card",date:"2026-12-30",author:"Kitvyn",keywords:"Codex, AGENTS.md, monorepo",id:"codex-agents-md-folders",kind:"blog",title:"Which AGENTS.md Does Codex Read in a Nested Project?",category:"AI coding",summary:"Set up a small two-folder experiment to see how Codex combines repository instructions with local rules.",body:`Your web app uses npm. Your API uses Python. A single project note saying \u201Crun the tests\u201D leaves a coding assistant guessing which command belongs to the task. A small directory experiment can show you exactly where to put that information.

## Make a safe practice repository

Use an empty Git repository with two subfolders. You can create the files in your editor. The text beside each path below is the entire content for that file. These are practice instructions and the test commands are examples.

> AGENTS.md
> Summarize changed files. Use npm test as the default check.
> web/AGENTS.md
> Check the layout at a narrow screen width.
> api/AGENTS.md
> In this folder use python -m pytest instead of npm test.

Start a fresh Codex session with the repository root as its working directory. Then start another from inside api. Ask both sessions the same question.

PROMPT List the project instruction files you loaded and the check you would run here. Which reporting rule applies? Do not run commands or edit files.

## Predict the answer before you compare

Codex builds its project instructions along the path from the project root to its working directory. At the root you should see the default check. Inside api, the more specific test command should take precedence. The instruction to summarize changed files still applies in both places.

A session started inside web should pick up the narrow-screen check. The API rule is in a sibling directory. This explains why a prompt mentioning an API filename from the root can behave differently from a session started in api.

## When a rule seems to disappear

Check the working directory and look for AGENTS.override.md in the same folder. Codex selects one instruction file per directory, and the override file has priority there. Restart the session after editing the notes so you can test the new setup cleanly.

Keep shared rules near the root and put exceptions where the exception actually begins. The next developer can then learn the project by walking the same path.

Read more in [How Codex discovers AGENTS.md](https://developers.openai.com/codex/guides/agents-md/).`,logo:"generic",image:"/covers/codex-agents-md-folders.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"Three pricing cards and a pointer selecting the middle plan",date:"2026-12-30",author:"Kitvyn",keywords:"Impeccable, UI review, pricing page",id:"impeccable-pricing-page-review",kind:"blog",title:"Use Impeccable to Review a Pricing Page Before You Redesign It",category:"Development",summary:"Give an AI design assistant a real customer question, then check whether a pricing card makes the answer easier to find.",body:`You have three tidy cards, matching icons and a bright button. A customer still has to open your FAQ to work out what they will pay today. What should you ask an AI design tool to change first?

Impeccable gives coding assistants a set of design review tools. Start with a narrow review and give the assistant a decision someone has to make on your page. Here is a sample you can try with a screenshot or a local copy of your site.

## Set one question for the reviewer

Imagine the middle plan reads \u201CPro \u2022 $8 a month \u2022 Start now.\u201D The small print below all three cards says that Pro is billed annually. Someone clicking that button could reasonably expect an eight-dollar payment. The actual first charge for a full year is $96 before any taxes.

PROMPT Review only the Pro card and its billing note. A first-time visitor wants to know the amount due today and how long the plan lasts. Identify the first place they could misunderstand the offer. Suggest two changes using the existing type, colors and spacing. Wait before editing.

## Try a version with the commitment visible

Move the full charge next to the action. Keep the monthly equivalent as a comparison if it helps customers compare plans.

> Pro
> $96 billed once a year
> Equivalent to $8 per month
> Choose annual Pro

Take a screenshot at phone width. If the billing line wraps, confirm the button still belongs visually to that plan. Tab through all three choices. A button labelled \u201CChoose annual Pro\u201D remains understandable when someone hears it separately from the heading.

## See what a person remembers

Show the new card to someone for five seconds, hide it and ask how much they expect to pay and when they will pay again. Record the answer before explaining the plan. If they answer $8 today, try removing the monthly equivalent for a second round.

Save the two screenshots beside the review. Those specific misunderstandings give you a much better brief for the next design pass.

Read more in [Impeccable commands](https://github.com/pbakaus/impeccable).`,logo:"generic",image:"/covers/impeccable-pricing-page-review.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"Two identity cards in front of a code editor",date:"2026-12-30",author:"Kitvyn",keywords:"VS Code Profiles, extensions, formatting",id:"vscode-profiles-clean-setup",kind:"blog",title:"A Clean VS Code Profile for the Day Your Editor Starts Acting Up",category:"Development",summary:"Isolate a formatter or extension problem without dismantling your everyday Visual Studio Code setup.",body:`You save a JavaScript file and the indentation jumps from two spaces to four. You change it back. The next save does it again. Before uninstalling every extension, find out whether the behavior follows your profile, the project or the file.

## Create a control experiment

Save your work and open the Profiles editor from the Manage menu in VS Code. Note the name of your current profile. Create an empty profile called Format Check and switch to it. A temporary profile is also handy for a single troubleshooting session.

Create a fresh folder outside the project. Save a file called sample.js with a short function. Use the same language mode for every comparison.

> function total(a, b) {
>   return a + b
> }

Check the indentation indicator in the status bar. Save the file, close it and open it again. Write down what changed, including whether the file was already different before you pressed Save.

## Compare three combinations

- Empty profile with the fresh folder gives you a baseline.
- Everyday profile with the fresh folder brings your usual settings and extensions back into the test.
- Empty profile with a copy of the project brings project settings into the test.

If only the second combination changes the file, inspect your normal profile's format-on-save setting and selected formatter. Run Format Document With from the Command Palette to see what is available for JavaScript. If the third combination changes it, look at workspace settings or the project's formatter configuration.

## Watch for one misleading result

VS Code can associate a profile with a folder. Reopening a project may bring back a different profile. Confirm the active profile before recording each result. Also check whether automatic indentation detection picked up existing spaces in an older file.

Once you find a likely cause, change one setting and repeat the save. Switch back to your everyday profile when you finish. Keep the clean profile around if you often help teammates reproduce editor problems.

Read more in [VS Code Profiles](https://code.visualstudio.com/docs/configure/profiles).`,logo:"generic",image:"/covers/vscode-profiles-clean-setup.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A search box and two racing arrows",date:"2026-12-30",author:"Kitvyn",keywords:"React, Axios, AbortController, useEffect",id:"react-axios-search-race",kind:"blog",title:"React Search Shows Old Results? Fix the Race With Axios",category:"Development",summary:"Cancel an outdated request and prevent an old response from replacing the latest results in a React search box.",body:`You type \u201Cca\u201D and then \u201Ccamera.\u201D Camera results appear first. A moment later, the screen switches back to everything matching \u201Cca.\u201D Both API calls worked. The older one simply finished last.

The fix belongs in the part of your component that starts a request when the query changes. The following example assumes you have installed Axios, imported useState and useEffect from React and imported the default export of the axios package as axios. Your search endpoint should return an object with a products array.

## Give every request its own cleanup

Place this hook inside your component, where query is the current input value. Render the error message if one exists and map over products for the list. Replace /api/search with your own search endpoint.

> const [products, setProducts] = useState([])
> const [error, setError] = useState('')
> useEffect(() => {
>   const q = query.trim()
>   setError('')
>   setProducts([])
>   if (!q) return
>   const controller = new AbortController()
>   const signal = controller.signal
>   axios.get('/api/search', { params: { q }, signal })
>     .then(({ data }) => {
>       if (!signal.aborted) setProducts(data.products)
>     })
>     .catch(() => {
>       if (!signal.aborted) setError('Search failed')
>     })
>   return () => controller.abort()
> }, [query])

React runs the previous effect's cleanup before starting the next effect for a changed query. The cleanup cancels that request. Checking the signal also keeps the old callbacks from displaying a stale message. Each effect needs a fresh controller because an aborted signal stays aborted.

## Test the awkward cases

Slow the connection in your browser's Network panel. Type a short word, extend it quickly and then clear the box. The list should stay empty after you clear it. A cancelled request in the network log is expected. The user should only see an error if the active search fails.

## Why a typing delay alone can still fail

A debounce timer cuts down the number of requests while you type. If you pause long enough for two different searches to start, their replies can still arrive in reverse order. Keep cleanup even when you add a delay.

See [React's effect cleanup examples](https://react.dev/reference/react/useEffect) for the lifecycle behind this pattern.

Read more in [Axios request cancellation](https://axios-http.com/docs/cancellation).`,logo:"generic",image:"/covers/react-axios-search-race.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"An orange cloud connected to a website and a plug",date:"2026-12-30",author:"Kitvyn",keywords:"Cloudflare Pages, Workers, _routes.json, deployment",id:"cloudflare-pages-worker-routes",kind:"blog",title:"Cloudflare Says Pages _routes.json Is Unsupported. What Did You Upload?",category:"Development",summary:"Identify a Pages bundle, choose the right upload flow and check that the API works alongside the homepage.",body:`You drag a working website folder into Cloudflare and see \u201CPages _routes.json is not supported.\u201D Removing the file might get you past the upload screen. It can also leave you with a homepage that loads and an admin panel that cannot save changes.

## Identify the bundle before uploading again

Open the folder you are about to publish. Here is a common layout for a site built for Cloudflare Pages advanced mode.

> index.html
> _worker.js
> _routes.json
> assets/

The HTML and assets provide the visible pages. The worker can handle server requests such as saving a form. The routes file tells Pages which requests should invoke Functions. The presence of a file called _worker.js does not mean you should choose any uploader with \u201CWorker\u201D in its name.

## Match the deployment to the project

For a Pages build, choose the Pages project workflow in Workers & Pages. If you use Git integration, point the build output directory at the folder containing these files. When your repository already contains the finished site at its root, check that the output setting actually points there.

If the dashboard offers a Workers static asset uploader, go back to the project type selection. A migration to Workers is a separate job with its own asset and routing configuration. Keep the working Pages project while you compare the two.

## Test a route that needs the server

Open the homepage, then visit a known public JSON endpoint in the same deployment. On a site with a catalog, that might be /api/catalog. Check the response type and a field you recognize. A 200 response containing your homepage HTML is a clue that an app fallback caught the API request.

If the API runs but reports a missing database, check the binding name against the code. A database named store-data can be bound to DB if the worker reads env.DB. Verify the environment you are testing before changing any bindings. Keep your existing database in place.

Read [Cloudflare's routing guide](https://developers.cloudflare.com/pages/functions/routing/) for include and exclude rules.

Read more in [Cloudflare Pages advanced mode](https://developers.cloudflare.com/pages/functions/advanced-mode/).`,logo:"generic",image:"/covers/cloudflare-pages-worker-routes.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A vector pen nib and a curved path with control points",date:"2026-12-30",author:"Kitvyn",keywords:"SVG icons, accessibility, reduced motion",id:"svg-bookmark-reduced-motion",kind:"blog",title:"Build a Bookmark Icon That Still Works With Motion Turned Off",category:"Development",summary:"Make an SVG save button that communicates its state with a shape, a pressed state and optional movement.",body:`A bookmark bounces when someone saves an article. Five minutes later they return to the tab. How can they tell whether it is still saved?

Design the two resting states first. An outline can mean available to save. A filled bookmark can mean saved. Then decide whether a little movement adds anything.

## Start with a real button

Paste this into a blank HTML file. The button has a stable name and a pressed state. The SVG is decorative because the button already describes the action.

> <button type="button" aria-label="Save article"
>   aria-pressed="false" id="save">
>   <svg viewBox="0 0 24 24" width="24" height="24"
>     aria-hidden="true" stroke="currentColor" fill="none">
>     <path d="M6 3H18V21L12 17L6 21Z"/>
>   </svg>
> </button>
> <script>
> const btn = document.querySelector('#save')
> btn.onclick = () => {
>   const on = btn.getAttribute('aria-pressed') === 'true'
>   btn.setAttribute('aria-pressed', String(!on))
> }
> <\/script>

## Add motion only when it is welcome

Put these rules inside a style element. The fill changes for everyone. A small lift is available when the browser reports no preference for reduced motion.

> #save { padding: 12px }
> #save[aria-pressed="true"] svg { fill: currentColor }
> @media (prefers-reduced-motion: no-preference) {
>   #save svg { transition: transform 150ms ease }
>   #save[aria-pressed="true"] svg { transform: translateY(-2px) }
> }

## Try it without a mouse

Use Tab to reach the button and Space to toggle it. The focus outline should remain visible. Enable reduced motion in your operating system or browser developer tools and try again. The fill should still change even when the icon stays in place.

Refresh the page and the example resets. For a real reading list, load the initial state from your saved articles and update it after a successful save. If a network request fails, restore the previous state and tell the reader what happened.

Read more in [Reduced motion in CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).`,logo:"generic",image:"/covers/svg-bookmark-reduced-motion.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A folder containing pages with orange bookmarks",date:"2026-12-30",author:"Kitvyn",keywords:"Chrome bookmarks, HTML export, organization",id:"chrome-bookmark-rescue",kind:"blog",title:"Rescue Your Chrome Bookmarks Before Trying an AI Organizer",category:"Productivity",summary:"Make a local backup, test a smarter folder system on 12 links and check whether you can actually find them later.",body:`You remember saving the fix for a broken build. You even remember the author's profile picture. Searching your bookmarks for \u201Cbuild\u201D returns 42 links, including three pages simply called Documentation.

An AI organizer might help with labels. First make a backup and work out what words you naturally use when looking for a link.

## Save a file you can open

In desktop Chrome, open the browser menu, choose Bookmarks and lists, then Bookmark Manager. Inside the manager, open its own menu and choose Export bookmarks. Save the HTML file with the date in its name.

Open that file locally and search for a few recent and older titles. Confirm you exported the browser profile you actually use. Keep the file somewhere private. Bookmark URLs can contain personal document IDs and invitation links.

## Try a twelve-link experiment

Pick four reference pages, four articles you plan to read and four solutions to problems you have already fixed. Copy their public titles into a scratch document. You can try an organizer on that small set or use this prompt with the titles alone.

PROMPT Group these titles by the task I would be doing when I need the page. Suggest a short searchable name for each link. Keep the original beside it. Mark ambiguous entries for me to review. Never assume two pages are duplicates from their titles alone.

\u201CRouting\u201D could become \u201CCloudflare Pages \u2014 skip static files in routing.\u201D If two links have the same title, compare their full addresses. A version number in the path or a section after the hash may be the reason you saved both.

## Do the retrieval test tomorrow

Give yourself thirty seconds to find a fix, a reference page and an unfinished article. Count how many you can locate without opening the backup. If you keep searching for a word that is missing from a title, put that word in the title.

Move the rest in batches once the test works. Keep the original export until you have checked the new arrangement on the devices you use.

Read more in [Chrome bookmark import and export](https://support.google.com/chrome/answer/96816?hl=en).`,logo:"generic",image:"/covers/chrome-bookmark-rescue.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A bug inside a speech bubble with a paperclip",date:"2026-12-30",author:"Kitvyn",keywords:"Support chat, browser errors, bug report",id:"bug-report-support-chat",kind:"blog",title:"What to Send Support When a Website Works on Your Phone Only",category:"Windows troubleshooting",summary:"Turn a vague support chat into a reproducible bug report with one comparison, a timestamp and a safe screenshot.",body:`\u201CThe website is down\u201D is a reasonable first message. Then support opens the site and it works for them. You spend the next ten minutes answering questions one at a time. A better first message can get you straight to the useful part.

## Change one thing at a time

Imagine a public guide opens on your phone using mobile data, while your laptop on home Wi-Fi shows a connection error. Two things changed at once. Connect the phone to the same Wi-Fi and reopen the same public link in a fresh tab.

If the phone also fails, you have a reason to investigate the connection. If it works, try a second browser on the laptop. These comparisons narrow the search. They do not prove which component caused the failure.

## Copy a message support can use

Here is a fictional example. Replace the values with what you actually saw, including your time zone. Remove any private identifiers in the URL.

> Page \u2014 example.com/guides
> Time \u2014 8:14 pm Pakistan time, 30 December
> Device \u2014 Windows laptop, Chrome
> Steps \u2014 Open Home, choose Guides, refresh once
> Expected \u2014 A list of guides
> Actual \u2014 ERR_QUIC_PROTOCOL_ERROR on two attempts
> Comparison \u2014 Phone on the same Wi-Fi opens Guides
> Other browser \u2014 The laptop opens Guides in Firefox

An exact error name helps someone search logs and documentation. A clear time helps them match the right request. Mention if the issue started immediately after a deployment or only happens when signed in.

## Crop the screenshot before you attach it

Keep the page heading and full error text. Hide your profile picture, email, unrelated tabs, private links and personal information. Never put passwords, sign-in codes or session cookies into a support chat.

If the issue disappears, send one more message recording the time and the last action you took. \u201CWorked on the third refresh without any setting changes\u201D is useful information for the person trying to reproduce an intermittent problem.

Read more in [Mozilla bug writing guidelines](https://developer.mozilla.org/en-US/docs/Mozilla/QA/Bug_writing_guidelines).`,logo:"generic",image:"/covers/bug-report-support-chat.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"A clapperboard with stacked video frames",date:"2026-12-30",author:"Kitvyn",keywords:"Remotion, React video, frame timing",id:"remotion-video-frame-plan",kind:"blog",title:"Plan a 15-Second Product Demo in React With Remotion",category:"Development",summary:"Map three shots to exact frame ranges, avoid a blank frame and check the timing of a short screen demo.",body:`A screen recording of a search tool often spends half the video showing someone typing. The useful moment, when the right result appears, flashes by just before the clip ends. Plan the demo backwards from what the viewer needs to see.

## Give the result the most time

Suppose you are making a short React video about a software search box. The viewer needs to see the query, the matching guide and where to click. At 30 frames per second, a fifteen-second clip gives you 450 frames. Frame numbering starts at zero.

- Frames 0\u201389 show the empty search box and the question for three seconds.
- Frames 90\u2013239 show the search term and matching cards for five seconds.
- Frames 240\u2013449 show the chosen guide and its first step for seven seconds.

The last frame is 449. Counting it as frame 450 would give the video an extra frame.

## Translate the plan into sequences

In a Remotion project, import Sequence from remotion and place this group in your composition component. Opening, Search and Result stand for your own React components. Set the composition to 30 fps and durationInFrames to 450.

> <>
>   <Sequence from={0} durationInFrames={90}>
>     <Opening />
>   </Sequence>
>   <Sequence from={90} durationInFrames={150}>
>     <Search />
>   </Sequence>
>   <Sequence from={240} durationInFrames={210}>
>     <Result />
>   </Sequence>
> </>

Inside Result, useCurrentFrame starts at zero as that sequence begins. For a highlight that appears half a second into the last shot, use local frame 15. Waiting for local frame 255 would put it beyond the end of that shot.

## Scrub four frames before exporting

Look at 89, 90, 239 and 240 in the preview. Check for a blank background, a duplicated cursor or a title that jumps between shots. Then play the demo once at phone size with sound off. If you cannot read the first step, crop closer or shorten the text before you add more time.

Read more in [Remotion Sequence](https://www.remotion.dev/docs/sequence).`,logo:"generic",image:"/covers/remotion-video-frame-plan.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"Two small robots passing a paper note",date:"2026-12-30",author:"Kitvyn",keywords:"AI agents, project handoff, GitHub issues",id:"ai-agent-handoff-notes",kind:"blog",title:"How to Hand Off an AI Coding Task Without Sharing the Whole Chat",category:"AI coding",summary:"Write a small handoff note that separates evidence from guesses and gives the next coding assistant a useful first task.",body:`A coding assistant spends an hour tracking a slow search page. The next session opens with \u201CI fixed the database.\u201D Nobody measured the database. Somewhere in a long conversation, a guess turned into a fact.

A handoff note can prevent that drift. The key is to leave a way for the next person or assistant to challenge your conclusion.

## Start with a reproducible observation

For a real project, use a private issue or a short Markdown file in the team's approved workspace. Keep the note close to the code and include the revision you tested. Here is a fictional example of a search problem.

> Goal \u2014 Show results for the latest search only.
> Reproduce \u2014 Type car, pause briefly, then type camera.
> Observed \u2014 Camera results appear, then car replaces them.
> Evidence \u2014 In one local run, car took 900 ms and camera took 140 ms.
> Guess \u2014 The older response can update state.
> Next check \u2014 Reverse the delays in a local test.
> Leave alone \u2014 Production settings and the database.

The useful line is the next check. If reversing the delays changes which results appear, the timing hypothesis becomes stronger. If the wrong list still appears, the next person has a reason to check the query parameters or how results are stored.

## Ask for a read-only first pass

PROMPT Read this handoff and the relevant search component. List which observations the code supports, which claims still need a test and one small experiment that could disprove the guess. Wait for the result before proposing edits.

Avoid copying an entire private chat into a public issue. Replace customer data with a local example and strip credentials from logs. If your team uses shared agent memory, point it to the maintained note so there is one place to correct stale information.

## Close the loop

After the experiment, add the result, the revision and the exact test command. Cross out any guess the test disproved. When the work is done, record what now prevents the bug from returning.

For a worked example of the underlying search problem, see [the Axios cleanup guide](https://kitvyn.pages.dev/blog/react-axios-search-race).

Read more in [Creating GitHub issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue).`,logo:"generic",image:"/covers/ai-agent-handoff-notes.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{imageAlt:"Phone and desktop screens showing the same layout",date:"2026-12-30",author:"Kitvyn",keywords:"Playwright, mobile testing, responsive layout",id:"playwright-mobile-layout-test",kind:"blog",title:"Catch Mobile Layout Bugs With One Small Playwright Test",category:"Development",summary:"Check a blog at three phone widths, detect sideways scrolling and find the element that caused it.",body:`A blog looks perfect at desktop size. On a phone, the whole page slides sideways because one code example contains a long file path. A screenshot of the first screen can easily miss the problem halfway down the article.

Playwright can compare the document width with the space available in the browser. You can run that check at several sizes every time the page changes.

## Start with a page that has real content

Choose a long article with a code sample, an image and a heading that wraps. In an existing Playwright Test project, save the following as mobile.spec.js in your test directory. Adjust the local address to match your development server.

> import { test, expect } from '@playwright/test'
> for (const width of [320, 375, 430]) {
>   test('article fits at ' + width, async ({ page }) => {
>     await page.setViewportSize({ width, height: 800 })
>     await page.goto('http://localhost:3000/blog/example')
>     await expect(page.locator('h1')).toBeVisible()
>     await page.evaluate(() => document.fonts.ready.then(() => true))
>     const extra = await page.evaluate(() => {
>       const root = document.documentElement
>       return root.scrollWidth - root.clientWidth
>     })
>     expect(extra).toBeLessThanOrEqual(1)
>   })
> }

Run npx playwright test mobile.spec.js. The one-pixel allowance avoids chasing tiny rounding differences. Replace the heading check with your actual article title if your error page also has a heading.

## Find the element that sticks out

At the failing width, open the browser console on your own page and run this expression. Inspect the returned elements in the Elements panel.

> Array.from(document.querySelectorAll('body *')).filter(
>   el => el.getBoundingClientRect().right >
>     document.documentElement.clientWidth + 1
> )

A hidden navigation drawer might appear in the list even when it causes no scrolling. Check each suspect by temporarily changing its width in developer tools. For a wide code sample, try letting just the code block scroll horizontally.

## Check the interaction too

Open the menu and repeat the check. Then tap the article link on a physical phone. A width test catches overflow, while a real touch test can reveal a close button that is hard to reach.

Read more in [Playwright device emulation](https://playwright.dev/docs/emulation).`,logo:"generic",image:"/covers/playwright-mobile-layout-test.webp",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{id:"windows-11",kind:"software",title:"Windows 11",category:"Operating system",summary:"Choose between upgrading this PC, making a USB installer and downloading an ISO for a compatible device.",body:`## Which download fits your PC?

For an eligible PC already running Windows, start in Settings \u2192 Windows Update. If Microsoft has paused the upgrade for your model, check the reason before trying another installer. The Installation Assistant is intended for an upgrade on the current x64 PC.

For a different x64 computer, use the media creation tool with an empty USB drive. A disk image (ISO) is useful for a virtual machine or for mounting inside Windows. Arm-based PCs need the appropriate Arm64 media.

## Before you begin

Check the processor, TPM 2.0, Secure Boot capability, RAM and storage against the current requirements. Save a separate copy of your files and make sure you can access your device encryption recovery key before changing the operating system.

Does the download include a license?

The installation files are freely available. Activation requires an applicable license for the installed edition. Record whether your device runs Home or Pro before reinstalling.`,logo:"microsoft-windows-icon",image:"",platform:"Windows",cost:"License required",url:"https://www.microsoft.com/en-us/software-download/windows11",engine:"link",published:!0,steps:[],related:"create-windows-usb"},{id:"vs-code",kind:"software",title:"Visual Studio Code",category:"Development",summary:"Set up a code editor for an individual account, a shared computer or a portable Windows workspace.",body:`## Choose an installation method

On your own Windows account, the User Installer puts VS Code in your profile and normally updates without administrator approval. A managed classroom may need the System Installer so everyone can use the same installation. Ask the administrator before changing a shared PC.

The ZIP distribution is useful if you keep a separate set of extensions for a course. On macOS and Linux, follow the package instructions for your system rather than the Windows options.

## Check the first project

Open a folder you created. Save a file and open the integrated terminal. Check the working folder before running a command. Treat an unfamiliar project as untrusted until you have reviewed its tasks and scripts.

Why does my Python file open but fail to run?

The editor can display source code without a Python installation. Install a Python interpreter, then choose it with Python: Select Interpreter. A language extension supplies editor features and still needs the runtime.`,logo:"visual-studio-code",image:"",platform:"Windows, macOS, Linux",cost:"Free",url:"https://code.visualstudio.com/download",engine:"link",published:!0,steps:[],related:"install-vs-code"},{id:"microsoft-365",kind:"software",title:"Microsoft 365",category:"Productivity",summary:"Use Word, Excel and PowerPoint in a browser and decide when a desktop license is worth checking.",body:`## What works in a browser

A personal Microsoft account gives you access to web versions of the core apps. For a class assignment, write in Word online and download a copy in the file format the teacher requests. For group work, share a document with named people and check whether they should edit or only read it.

## Check before moving an important file

Open a duplicate first if you depend on advanced formatting, macros or add-ins. Compare print preview and formulas with the original. Some tasks require the desktop app and an appropriate license.

Where did my document go?

Look in OneDrive while signed into the account that created the file. School and personal accounts can display different files on the same computer. Rename the document before you close the tab and confirm that it reopens from the expected account.`,logo:"microsoft-icon",image:"",platform:"Web",cost:"Free web apps",url:"https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web",engine:"link",published:!0,steps:[],related:"office-online"},{id:"google-chrome",kind:"software",title:"Google Chrome",category:"Browser",summary:"Install Chrome on a desktop and decide which browsing information to keep separate or sync.",body:`## Start with one profile

A profile groups bookmarks, history, extensions and settings. A student who also manages a family business can use two profiles to avoid opening the wrong inbox. Profile names and colors make the active workspace easier to recognize.

## Decide what to sync

Try a local profile first if you only need one device. Before signing in, check the email shown in the profile menu and review the data you want available elsewhere. Use Guest mode for a brief session on a borrowed computer where available.

Does a second profile protect private files?

Anyone using the same unlocked operating system account may be able to switch profiles. Use separate computer accounts for different people. On a managed PC, the organization may also restrict sign-in and extensions.`,logo:"chrome",image:"",platform:"Windows, macOS, Linux",cost:"Free",url:"https://www.google.com/chrome/",engine:"link",published:!0,steps:[],related:"install-chrome"},{seoTitle:"Google Antigravity IDE download and setup guide",keywords:"Google, Antigravity, AI code editor, coding agents, IDE",id:"google-antigravity",kind:"software",title:"Google Antigravity IDE",category:"Development",summary:"Open a project, ask an AI agent to explain the code and review its suggested changes in one editor. Try it on a small web page before using a real project.",body:`## The editor opens but the agent is unavailable

Check the signed-in account, its plan limits and any organization restrictions. Test the editor separately by saving a local file. Keep passwords and private project files out of your practice folder.`,logo:"generic",image:"/logos/antigravity.svg",platform:"Windows, macOS, Linux",cost:"Free tier",url:"https://antigravity.google/download/#antigravity-ide",engine:"link",published:!0,steps:[{title:"Find the desktop editor",text:"On Google\u2019s download page, look for Antigravity IDE. Google also lists a separate app, extensions and command-line tools. Choose the IDE if you want the full code editor.",image:""},{title:"Match the installer to your computer",text:"On Windows, check Settings \u2192 System \u2192 About \u2192 System type for x64 or ARM64. On a Mac, open About This Mac and match the chip to Apple silicon or Intel. Linux users can select the package for their processor and distribution.",image:""},{title:"Open a practice folder",text:`Install the editor, open it and follow the sign-in prompts. Review the available plan and usage limits. Create an empty folder called first-site and open it in the editor. Save the following as index.html.

> <h1>My first site</h1>
> <button>Save</button>`,image:""},{title:"Review one small change",text:"Ask the agent to change only the button label to \u201CSave project\u201D and show the proposed edit. Check that the heading is unchanged. Accept the edit, save the file and open it in your browser. You should see the new label. Keep command approval enabled while exploring.",image:""}],related:""},{seoTitle:"Android Studio download and setup guide",keywords:"Google, Android Studio, Kotlin, Jetpack Compose, Android SDK, emulator",id:"android-studio",kind:"software",title:"Android Studio",category:"Development",summary:"Build a Kotlin app and see it run on a virtual phone or your own Android device. Google\u2019s IDE includes tools for editing layouts, debugging and managing Android SDKs.",body:`## The emulator is slow or will not start

Check the emulator\u2019s hardware and virtualization requirements. A physical test phone is useful on a laptop with limited memory. If Gradle sync fails before the app launches, open the first build error and check for a missing SDK component.`,logo:"generic",image:"/logos/androidstudio.svg",platform:"Windows, macOS, Linux, ChromeOS",cost:"Free",url:"https://developer.android.com/studio",engine:"link",published:!0,steps:[{title:"Get the stable release",text:"Choose the main Android Studio download for your operating system. On a Mac, select the build for your chip. For a first project, choose the full IDE package. The command-line tools download alone leaves out the editor.",image:""},{title:"Let the setup wizard install the SDK",text:"Run the installer or open the extracted application. On first launch, select the standard setup and review the SDK licenses. Wait until the component downloads finish before creating a project.",image:""},{title:"Create a small app",text:"Select New Project \u2192 Empty Activity. Name it HelloKit, keep the suggested minimum SDK and finish the wizard. Wait for Gradle to finish syncing. In MainActivity.kt, change the sample greeting to \u201CHello Kitvyn\u201D.",image:""},{title:"Choose where to run it",text:"In Device Manager, create a virtual phone and choose a compatible system image. Start it, select it as the run target and press Run. You can also connect your own Android device with USB debugging enabled. The greeting should appear on its screen.",image:""}],related:""},{seoTitle:"Flutter SDK download and setup guide",keywords:"Google, Flutter, Dart, cross-platform, mobile development, web",id:"flutter-sdk",kind:"software",title:"Flutter SDK",category:"Development",summary:"Build a small app in Dart and preview it in Chrome. This first run checks your Flutter setup before you spend time configuring an Android emulator or iPhone simulator.",body:`## Chrome is missing from the device list

Run flutter devices to check available targets. If Chrome is missing, confirm it is installed and restart your terminal. You can leave unrelated Android toolchain warnings for later when developing for the web. Local iOS builds require a Mac with Xcode.`,logo:"generic",image:"/logos/flutter.png",platform:"Windows, macOS, Linux",cost:"Free",url:"https://docs.flutter.dev/install/manual",engine:"link",published:!0,steps:[{title:"Choose the right SDK bundle",text:"Open the manual installation page, select your operating system and download the stable Flutter SDK for your processor. Install the prerequisites listed for that platform, including Git. Flutter includes Dart.",image:""},{title:"Make Flutter available in your terminal",text:"Extract the SDK to a folder you can write to. On Windows, C:\\dev\\flutter is one example. Add the SDK\u2019s bin folder to your user PATH using Google\u2019s platform instructions. Reopen the terminal to pick up the change.",image:""},{title:"Check your setup",text:`Run these commands. The first should print the installed version. The second lists which development targets are ready and which tools still need attention.

$ flutter --version
$ flutter doctor`,image:""},{title:"Launch your first web app",text:`With Chrome installed, run these commands from a folder where you keep projects. When the sample opens, press the plus button and watch the counter increase.

$ flutter create hello_kit
$ cd hello_kit
$ flutter run -d chrome`,image:""}],related:""},{seoTitle:"Visual Studio Community download and setup guide",keywords:"Microsoft, Visual Studio Community, C#, C++, .NET, Windows IDE",id:"visual-studio-community",kind:"software",title:"Visual Studio Community",category:"Development",summary:"Use Microsoft\u2019s Windows IDE to build a C# app and pause it inside the debugger. Start with one workload to save disk space and add more tools as your projects grow.",body:`## The C# template is missing

Clear the language and platform filters first. If the template is still missing, open Visual Studio Installer, select Modify for Community and check that the .NET desktop development workload is installed.`,logo:"generic",image:"/logos/visualstudio.svg",platform:"Windows",cost:"Free for eligible users",url:"https://visualstudio.microsoft.com/vs/community/",engine:"link",published:!0,steps:[{title:"Choose Community",text:"On Microsoft\u2019s page, choose the Community download. Individual developers can use it for their own apps. If you are installing for an organization, review the Community license terms with your team first.",image:""},{title:"Pick a workload",text:"Run the Visual Studio Installer and choose .NET desktop development for this C# exercise. Check the space required before installing. For a native C++ project, you would choose Desktop development with C++ instead.",image:""},{title:"Create a console app",text:`Open Visual Studio and select Create a new project. Filter by C# and choose Console App. Name the project HelloKit, select an installed supported .NET release and create it. In Program.cs, replace the starter line with the following.

> System.Console.WriteLine("Hello Kitvyn");`,image:""},{title:"Stop at your first breakpoint",text:"Click the left margin beside the line to add a red breakpoint. Press F5. The debugger should pause at the line. Press F5 again to continue and look for Hello Kitvyn in the console.",image:""}],related:""},{seoTitle:"Microsoft .NET SDK download and setup guide",keywords:"Microsoft, .NET SDK, dotnet, C#, ASP.NET Core, command line",id:"dotnet-sdk",kind:"software",title:"Microsoft .NET SDK",category:"Development",summary:"Compile and run a C# project from the terminal with Microsoft\u2019s .NET SDK. A good fit for developers using VS Code or a lightweight editor on Windows, macOS or Linux.",body:`## The terminal finds dotnet but cannot find an SDK

If dotnet --list-sdks returns no versions, check whether you installed only the runtime. If it lists a version but an existing project still fails, check the project\u2019s global.json file for a specific SDK requirement.`,logo:"generic",image:"/logos/dotnet.png",platform:"Windows, macOS, Linux",cost:"Free",url:"https://dotnet.microsoft.com/en-us/download",engine:"link",published:!0,steps:[{title:"Download the SDK",text:"Choose a supported long-term support release for a new learning project. Select the SDK for your operating system and processor. The runtime runs existing applications. The SDK also includes the tools to create and build them.",image:""},{title:"Verify the installation",text:`Run the installer or follow Microsoft\u2019s instructions for your Linux distribution. Open a new terminal and list the installed SDKs. Look for a version number followed by its folder.

$ dotnet --list-sdks`,image:""},{title:"Build a console project",text:`In a folder where you have permission to create files, run the following commands. The first creates a project in HelloKit. The next two take you into that folder and run the project.

$ dotnet new console -o HelloKit
$ cd HelloKit
$ dotnet run`,image:""},{title:"Make the result yours",text:"Open Program.cs in your editor. Change the greeting inside the quotation marks to \u201CMy SDK works\u201D. Save the file and run dotnet run again. The terminal should print your new message.",image:""}],related:""},{seoTitle:"Apple Xcode download and setup guide",keywords:"Apple, Xcode, Swift, SwiftUI, macOS, iOS, Simulator",id:"xcode",kind:"software",title:"Apple Xcode",category:"Development",summary:"Create a SwiftUI screen and run it on a simulated iPhone from your Mac. Xcode combines Apple\u2019s code editor, interface previews, build tools and debugger.",body:`## Xcode asks for signing details

Check that you selected a simulator for this exercise. Running on a personal device can require an Apple Account and signing setup. Distribution through the App Store has separate Apple Developer Program requirements.`,logo:"generic",image:"/logos/xcode.webp",platform:"macOS",cost:"Free",url:"https://apps.apple.com/us/app/xcode/id497799835",engine:"link",published:!0,steps:[{title:"Check your Mac before downloading",text:"Open About This Mac and compare your macOS version with Compatibility on Apple\u2019s App Store listing. Leave extra space for simulator downloads and project builds. Use the Mac App Store to get Xcode.",image:""},{title:"Prepare the iOS simulator",text:"Open Xcode and complete first-launch setup. Select iOS support when offered. If a simulator runtime is missing, open Xcode Settings and look for the downloadable platform components.",image:""},{title:"Build a one-screen app",text:"Create a new project using the iOS App template. Enter HelloKit as the product name, supply an organization identifier such as com.example, and select SwiftUI and Swift. In ContentView.swift, change the text inside the starter Text view to \u201CHello Kitvyn\u201D.",image:""},{title:"Run without an iPhone",text:"Choose an installed iPhone simulator as the destination in the toolbar. Press Command + R. Wait for the simulated phone to boot and check that the app displays your greeting. Try a second simulator size to see how the layout adapts.",image:""}],related:""},{seoTitle:"Swift Playground download and setup guide",keywords:"Apple, Swift Playground, Swift Playgrounds, iPad, SwiftUI, learn coding",id:"swift-playground",kind:"software",title:"Swift Playground",category:"Development",summary:"Learn Swift on an iPad with interactive puzzles and small app projects. Start with one movement command and see how changing the order of instructions changes the result.",body:`## The lesson opens but the activity is missing

Check that the lesson finished downloading and that your iPad has available storage. If the App Store shows an incompatible device message, check the required system version. This download link is for iPad.`,logo:"generic",image:"/logos/swift-playground.webp",platform:"iPadOS",cost:"Free",url:"https://apps.apple.com/us/app/swift-playground/id908519492",engine:"link",published:!0,steps:[{title:"Check the iPad listing",text:"Open the App Store link on your iPad. Confirm that Apple is the developer and check Compatibility against Settings \u2192 General \u2192 About. Choose Get and approve the download.",image:""},{title:"Start with a coding lesson",text:"Open Swift Playground and browse the introductory coding lessons. Download a beginner activity such as Learn to Code 1 if it is available in your language. Open the first puzzle and locate the character and its goal.",image:""},{title:"Predict the next move",text:"Count the tiles between the character and the target. Use the suggested commands to move forward one tile at a time. When the character reaches a gem, add the command that collects it. Run your code and compare the result with your prediction.",image:""},{title:"Test what you learned",text:"Change the order of two commands and run the puzzle again. Watch the first point where the character moves differently. Restore the working order, complete the puzzle and reopen the lesson to check your progress.",image:""}],related:""},{id:"windows-10",kind:"software",title:"Windows 10",category:"Operating system",summary:"Find Microsoft\u2019s installation media for recovering a licensed Windows 10 PC and check the support implications first.",body:`## When recovery makes sense

Standard Windows 10 support ended on October 14, 2025. If a machine still runs software that depends on Windows 10, check its support arrangements before reconnecting it to your everyday network. For a new computer, check supported alternatives first.

## Prepare a recovery record

Record the Windows edition, display language and system type. Save important files on another device and check that you can open a few of them. Keep a copy of any required network driver so you can get online after recovery.

Will a reinstall keep my programs?

That depends on the setup path. Starting from a USB drive can lead to a clean installation that removes apps and data. If setup no longer offers the option you expected, cancel before confirming changes. Check the media language and edition against your record.`,logo:"microsoft-windows-icon",image:"",platform:"Windows",cost:"License required",url:"https://www.microsoft.com/en-us/software-download/windows10",engine:"link",published:!0,steps:[],related:"windows-activation"},{id:"node-js",kind:"software",title:"Node.js",category:"Development",summary:"Run JavaScript outside the browser and use npm to manage a project\u2019s packages and scripts.",body:`## Pick the right release

For a new project, use a supported LTS release. For an existing project, check its README, .nvmrc and the engines field in package.json before selecting a version. A project written for a specific major release can fail even on a newer runtime.

## Keep a clean workspace

Open a fresh terminal after setup. Compare node --version and npm --version with the project instructions. Run package commands inside the folder containing package.json. Read the scripts and check the package source before running third-party code.

Why does Node work in one terminal but not another?

An editor opened before setup can keep the old PATH. Quit the editor completely, open it again and compare where.exe node in both Windows terminals. Multiple results can indicate different installed versions.`,logo:"nodejs-icon",image:"",platform:"Windows, macOS, Linux",cost:"Free",url:"https://nodejs.org/en/download",engine:"link",published:!0,steps:[],related:"node-setup"},{id:"firefox",kind:"software",title:"Mozilla Firefox",category:"Browser",summary:"Set up Firefox alongside your current browser and move your bookmarks without changing your default browser first.",body:`## Try it with your daily sites

Open the sites you depend on, such as your course portal and video meetings, in a clean profile. Test sign-in and file uploads before making Firefox the default. This separates a site compatibility issue from a problem caused by an imported extension.

## Bring over only what you need

An HTML bookmark export is useful if you only want links and folders. It does not transfer saved passwords. Keep the source browser until you have opened a few imported links and confirmed the folder structure.

What if a page looks broken?

Test it in Firefox Troubleshoot Mode. If it works there, return to normal mode and test extensions individually. Keep a record of what you change so you can reverse it.`,logo:"firefox",image:"",platform:"Windows, macOS, Linux",cost:"Free",url:"https://www.mozilla.org/en-US/firefox/new/",engine:"link",published:!0,steps:[],related:"install-firefox"},{id:"python",kind:"software",title:"Python",category:"Development",summary:"Choose a Python interpreter for your course or project and keep each project\u2019s packages separate.",body:`## Match the project first

Look for a Python version in the course instructions or the requires-python field of pyproject.toml. A package that relies on compiled components may need a specific version. Choose a supported release that meets those constraints.

## Start in a dedicated folder

On Windows, check which runtime the py command opens. Create a .venv folder for the project and point your editor at its interpreter. Using that interpreter with -m pip keeps installations tied to the project you intend to change.

Why is my package missing after installation?

Compare the path printed by import sys followed by print(sys.executable) in your editor with the path reported by python -m pip --version in your terminal. If they point to different environments, choose the correct interpreter before installing again.`,logo:"python",image:"",platform:"Windows, macOS, Linux",cost:"Free",url:"https://www.python.org/downloads/",engine:"link",published:!0,steps:[],related:"install-python-windows"},{id:"opera-browser",kind:"software",title:"Opera",category:"Browser",summary:"Organize research, work and personal tabs in separate Opera workspaces on your desktop.",body:`## Test a workspace before switching

For a research project, put reference pages in one workspace and the draft document in another. Switch between them using the sidebar. Workspaces help organize tabs, but they can still share the same sign-in cookies.

## Move your existing links carefully

Install Opera alongside your current browser and test a few essential sites. Import bookmarks once, then compare the imported folders with the source. Leave saved passwords where they are until you have decided how you want to manage them.

Should I choose Opera or Opera GX?

The standard desktop browser suits this setup guide. GX has a different interface and additional controls aimed at gaming. Check the product name on the download page before starting setup.`,logo:"generic",image:"/media/91e3ad91-86d6-4921-b682-e2c23797eca1",platform:"Windows, macOS, Linux, Android, iOS",cost:"Free",url:"https://www.opera.com/download",engine:"link",published:!0,steps:[],related:"install-opera"},{seoTitle:"Create a Windows 11 bootable USB",keywords:"Windows 11, Windows, Create a Windows 11 bootable USB",id:"create-windows-usb",kind:"guides",title:"Create a Windows 11 bootable USB",category:"Windows",summary:"Make an x64 installer on a working Windows PC without overwriting the wrong drive.",body:"You need a reliable connection and an empty USB drive of at least 8 GB. The tool erases the selected drive. This guide ends with creating the installer, before any changes to the target PC.",logo:"microsoft-windows-icon",image:"",platform:"",cost:"",url:"https://www.microsoft.com/en-us/software-download/windows11",engine:"link",published:!0,steps:[{title:"Check the target computer",text:"Look up the processor type and Windows edition on the PC you intend to install on. This media creation tool is for x64 systems. If the target is Arm64, use Microsoft\u2019s separate instructions for that hardware.",image:""},{title:"Back up and identify the drive",text:"Copy anything you need from the USB to another location. In File Explorer note its drive letter and capacity, then unplug other removable drives. A label such as INSTALL helps distinguish two drives of the same size.",image:""},{title:"Get the correct Microsoft tool",text:"Open the Microsoft link below. Under Create Windows 11 Installation Media, choose Download Now. Run the downloaded tool, confirm the publisher and read the terms. The Installation Assistant is for a different task.",image:""},{title:"Set the language and edition",text:"Check whether the recommended settings match the target PC. If you are preparing the USB on another computer, change the options when needed. Choose USB flash drive as the destination.",image:""},{title:"Check the drive again",text:"Match the displayed drive with your earlier notes. If the USB is missing, reconnect it and refresh the list. Do not try another drive just to get past this screen.",image:""},{title:"Confirm completion",text:"Wait for the tool to report that the drive is ready. Open it in File Explorer and check for setup.exe and a sources folder, then eject it. Keep a separate backup and recovery key before any later reinstall.",image:""}],related:"windows-11"},{seoTitle:"Set up VS Code on Windows",keywords:"Visual Studio Code, Development, Set up VS Code on Windows",id:"install-vs-code",kind:"guides",title:"Set up VS Code on Windows",category:"Development",summary:"Choose the Windows installer, open a test project and check the code command.",body:"This walkthrough uses a normal Windows user account. If the PC belongs to a school or company, check its software policy before installing.",logo:"visual-studio-code",image:"",platform:"",cost:"",url:"https://code.visualstudio.com/docs/setup/windows",engine:"link",published:!0,steps:[{title:"Check your system type",text:"Open Settings \u2192 System \u2192 About. Under Device specifications, read System type. Choose the matching x64 or Arm64 package. A 64-bit label alone may not distinguish these two processor families.",image:""},{title:"Choose the installation scope",text:"Use the User Installer for your own profile. If the editor must be available to every Windows account, ask your administrator about the System Installer. Avoid mixing both installations while troubleshooting.",image:""},{title:"Run setup",text:"Check that the installer came from Visual Studio Code. Review the installation folder and leave Add to PATH selected when offered. Finish setup and close terminals that were open before installation.",image:""},{title:"Create a practice folder",text:"Make a folder called editor-practice in Documents. In VS Code, choose File \u2192 Open Folder and select it. Trust only folders you recognize. Save a file named hello.txt and check that it appears in Explorer.",image:""},{title:"Verify the command",text:`Open a new Command Prompt. Run the following command. The first line should contain the installed version.

$ code --version`,image:""},{title:"If the command is missing",text:"Restart Command Prompt and run where.exe code. If Windows cannot find it, reopen the matching installer and check the PATH option. The editor can still open from Start while you investigate.",image:""}],related:"vs-code"},{seoTitle:"Use Microsoft 365 for free on the web",keywords:"Microsoft 365, Productivity, Use Microsoft 365 for free on the web",id:"office-online",kind:"guides",title:"Use Microsoft 365 for free on the web",category:"Productivity",summary:"Write a document, confirm it is saved and download a copy you can submit.",body:"You need a browser, an internet connection and a Microsoft account. The web apps cover common editing tasks. Desktop installation and some advanced features require separate entitlements.",logo:"microsoft-icon",image:"",platform:"",cost:"",url:"https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web",engine:"link",published:!0,steps:[{title:"Choose your account",text:"Open the free Microsoft 365 web page. Choose Sign in and check the account shown in the profile menu. If you have a school account as well, decide which OneDrive should hold the document.",image:""},{title:"Make a test document",text:"Open Word and choose a blank document. Give it a recognizable name such as Course notes draft. Type a sentence and look for the save status before you close the tab.",image:""},{title:"Confirm the cloud copy",text:"Return to the app home screen and reopen the document from recent files. If it is missing, check your account and OneDrive folders. Keep the original tab open if it still shows an upload error.",image:""},{title:"Download a local copy",text:"Open File and look for the download or export option. Choose a Word copy for further editing or PDF for a fixed layout. Check the downloaded file from your Downloads folder before submitting.",image:""},{title:"Share deliberately",text:"Use Share if the recipient needs a live document. Select the people who should have access and choose view or edit. On a shared PC, sign out and remove your downloaded copy after transferring it safely.",image:""}],related:"microsoft-365"},{seoTitle:"Check and activate a licensed copy of Windows",keywords:"Windows 11, Windows, Check and activate a licensed copy of Windows",id:"windows-activation",kind:"guides",title:"Check and activate a licensed copy of Windows",category:"Windows",summary:"Identify your Windows edition, check digital activation and handle a hardware change.",body:"Windows installation media does not grant a license. Use an existing digital license, a genuine product key or the activation service provided by your organization.",logo:"microsoft-windows-icon",image:"",platform:"",cost:"",url:"https://support.microsoft.com/en-us/windows/activation/activate-windows",engine:"link",published:!0,steps:[{title:"Read the current status",text:"On Windows 11 open Settings \u2192 System \u2192 Activation. On Windows 10 open Settings \u2192 Update & Security \u2192 Activation. Note the edition and exact message. If Windows is already activated, no further action is needed.",image:""},{title:"Compare editions",text:"Check your purchase record or the edition previously installed. A Home entitlement will not normally activate Pro. Resolve an edition mismatch before purchasing anything or reinstalling.",image:""},{title:"Check digital activation",text:"Connect to the internet and allow Windows to check the device. After reinstalling the same edition on the same hardware, activation may complete automatically. Check whether your license is linked to your Microsoft account.",image:""},{title:"Enter a genuine key only when needed",text:"If you bought a compatible key, select Change product key in Activation settings and enter it there. Keep the full key out of chat, email and support screenshots.",image:""},{title:"Handle a hardware change",text:"If activation fails after replacing hardware, open Troubleshoot when available. Use the linked account and choose the hardware-change option if applicable. License transfer rights depend on how Windows was purchased.",image:""},{title:"Prepare a support request",text:"Record the error code, edition, purchase channel and hardware changes. Contact your company administrator for managed devices or Microsoft support for a personal license. Do not post receipts or keys publicly.",image:""}],related:"windows-11"},{seoTitle:"Install Node.js and test npm",keywords:"Node.js, Development, Install Node.js and test npm",id:"node-setup",kind:"guides",title:"Install Node.js and test npm",category:"Development",summary:"Choose a compatible LTS release and verify both commands in a fresh Windows terminal.",body:"Check your project README before installing. A version named there takes priority over a general recommendation, provided that release still receives support.",logo:"nodejs-icon",image:"",platform:"",cost:"",url:"https://nodejs.org/en/download",engine:"link",published:!0,steps:[{title:"Check for an existing installation",text:`Open Command Prompt and run the two commands below. If both already work, compare the versions with the project requirements before adding another installation.

$ node --version
$ npm --version`,image:""},{title:"Choose a Windows installer",text:"On the official page choose a supported LTS version, Windows and the processor architecture listed under Settings \u2192 System \u2192 About. Choose the installer option if you are not using a version manager.",image:""},{title:"Keep the required components",text:"Run the installer and review its terms. Leave npm and the PATH integration selected. Most first JavaScript exercises do not need extra native build tools.",image:""},{title:"Run a small calculation",text:`Start a fresh terminal and check both version commands again. Then run the expression below. Node should print 42.

$ node -p "6 * 7"`,image:""},{title:"Resolve a terminal mismatch",text:"If PowerShell reports a script policy error for npm, try npm.cmd --version or use Command Prompt. If node itself is missing, reopen the terminal and run where.exe node to check the installed path.",image:""}],related:"node-js"},{seoTitle:"Install Google Chrome on a Windows PC",keywords:"Google Chrome, Browsers, Install Google Chrome on a Windows PC",id:"install-chrome",kind:"guides",title:"Install Google Chrome on a Windows PC",category:"Browsers",summary:"Download Chrome, test your first profile and check updates without losing your current browser.",body:"Keep your existing browser available until you can open your usual sites in Chrome. You can complete the first test without signing in.",logo:"chrome",image:"",platform:"",cost:"",url:"https://support.google.com/chrome/answer/95346?hl=en",engine:"link",published:!0,steps:[{title:"Download from Google",text:"Open the Chrome software entry linked on this page and follow Official download. Save the installer in Downloads. If the computer is managed, first confirm that you are allowed to install browsers.",image:""},{title:"Check the installer",text:"Open the downloaded file. Review the publisher in any Windows prompt and stop if the origin is unclear. The standard online installer needs a working connection until setup completes.",image:""},{title:"Open a clean profile",text:"Start Chrome from the Start menu. If asked to sign in, you can skip that step for the first test. Avoid enabling synchronization on someone else\u2019s account.",image:""},{title:"Check the installed version",text:"Open the three-dot menu, then Help \u2192 About Google Chrome. Wait for the update check and relaunch if offered. Reopen a familiar website to confirm that browsing works.",image:""},{title:"If setup stalls",text:"Check free disk space and connectivity. For intermittent connections, follow the official instructions below for the offline installer. On a managed machine, give the exact error message to IT rather than turning off security tools.",image:""}],related:"google-chrome"},{seoTitle:"Install Python on Windows",keywords:"Python, Development, Install Python on Windows",id:"install-python-windows",kind:"guides",title:"Install Python on Windows",category:"Development",summary:"Use the Python install manager and run a small script to check the interpreter.",body:"Start in a new Command Prompt. These steps use the current Python install manager. An older Python launcher may recognize py but use different commands.",logo:"python",image:"",platform:"",cost:"",url:"https://docs.python.org/3/using/windows.html",engine:"link",published:!0,steps:[{title:"Check the starting point",text:"Try py --version and python --version. If a working version already meets your needs, skip to the practice file. If Windows opens a Store prompt, close it and check the official installation options.",image:""},{title:"Get the manager",text:"Follow the Python documentation below to install the Python install manager from python.org or the Microsoft Store. Reopen Command Prompt so Windows can see the new commands.",image:""},{title:"Install and identify the runtime",text:`With the install manager, list the available local runtimes. If none is installed, ask it for Python 3. Check the resulting version.

$ py list
$ py install 3
$ py --version`,image:""},{title:"Save a real Python file",text:`In a new practice folder, create hello.py with a text editor. Use the line below as its contents. Show file extensions in Explorer so the name does not end in .txt.

> print("Hello from Python")`,image:""},{title:"Run it in the same folder",text:`Open Command Prompt in that folder and run the script. If Python cannot find it, use dir to compare the filename with the one you entered.

$ py hello.py
> Hello from Python`,image:""}],related:"python"},{seoTitle:"Create a Python virtual environment",keywords:"Python, Development, Create a Python virtual environment",id:"python-virtual-environment",kind:"guides",title:"Create a Python virtual environment",category:"Development",summary:"Isolate dependencies for one Windows project and verify which interpreter pip uses.",body:"Use a folder you own and an installed Python 3 runtime. A virtual environment lets two projects use different library versions without changing each other.",logo:"python",image:"",platform:"",cost:"",url:"https://docs.python.org/3/tutorial/venv.html",engine:"link",published:!0,steps:[{title:"Start in your project",text:"Open Command Prompt in the project directory. Use dir to check that you are in the intended location. If a .venv folder already exists, check the project instructions before creating another.",image:""},{title:"Create the environment",text:`Run the command below. Python builds a local directory with an interpreter and its own package location. Wait for the prompt to return.

$ py -m venv .venv`,image:""},{title:"Activate in Command Prompt",text:`Run the batch file below from the same folder. A prefix usually appears before the prompt. PowerShell uses a different activation script.

$ .venv\\Scripts\\activate.bat`,image:""},{title:"Verify the active paths",text:`The executable and pip location should both point inside .venv. If they do not, call .venv\\Scripts\\python.exe directly instead of changing your system settings.

$ python -c "import sys; print(sys.executable)"
$ python -m pip --version`,image:""},{title:"Leave the environment",text:"Run deactivate when finished. This returns the terminal to its previous interpreter without deleting your packages. Add .venv/ to your project\u2019s .gitignore before committing.",image:""}],related:"python"},{seoTitle:"Choose the Python interpreter in VS Code",keywords:"Python, Development, Choose the Python interpreter in VS Code",id:"choose-python-vscode",kind:"guides",title:"Choose the Python interpreter in VS Code",category:"Development",summary:"Fix a project that runs in a terminal but cannot find packages inside the editor.",body:"Use an existing Python project and a working Python installation. The test prints the interpreter path so you can compare two ways of running the same file.",logo:"python",image:"",platform:"",cost:"",url:"https://code.visualstudio.com/docs/python/python-tutorial",engine:"link",published:!0,steps:[{title:"Identify the working interpreter",text:`In the terminal where your program works, print the executable path. Keep it visible.

$ python -c "import sys; print(sys.executable)"`,image:""},{title:"Open the folder",text:"In VS Code open the project folder rather than just one file. Install the Python extension published by Microsoft if it is missing. Make sure the folder is trusted before running its code.",image:""},{title:"Select the matching entry",text:"Open the Command Palette with Ctrl+Shift+P. Choose Python: Select Interpreter and compare full paths. If the environment is missing, use the option to enter its interpreter path.",image:""},{title:"Run a comparison",text:`Save the lines below in check_env.py and use Run Python File in Terminal. The second line of output identifies whether the interpreter is running in a virtual environment.

> import sys
> print(sys.executable)
> print(sys.prefix != sys.base_prefix)`,image:""},{title:"Refresh stale terminals",text:"Close an existing integrated terminal and create a new one. If a notebook still reports a different path, select its kernel separately. Avoid installing the same package into several environments just to hide the mismatch.",image:""}],related:"python"},{seoTitle:"Install Git for Windows",keywords:"Git for Windows, Development, Install Git for Windows",id:"install-git-windows",kind:"guides",title:"Install Git for Windows",category:"Development",summary:"Choose a Windows package and check that Git Bash and your editor use the intended installation.",body:"If you already use Git through another tool, begin with a version check. Installing a second copy can make the command differ between applications.",logo:"git-icon",image:"",platform:"",cost:"",url:"https://git-scm.com/install/windows",engine:"link",published:!0,steps:[{title:"Inspect the current setup",text:`In Command Prompt check the version and path. If you see several locations, note them before deciding which installation to keep.

$ git --version
$ where.exe git`,image:""},{title:"Pick a package",text:"Open the official Windows installer page. Match the architecture to System type in Windows Settings. Use the regular installer for a normal workstation or the portable edition if you need a self-contained copy.",image:""},{title:"Review the setup choices",text:"Choose a text editor you know. If you plan to use VS Code or Command Prompt, select the option that makes Git available to command-line and third-party software. Follow your team\u2019s advice for line endings.",image:""},{title:"Verify Git Bash",text:`Open Git Bash from Start. Run the commands below. One prints the installed version and the other shows which executable this shell uses.

$ git --version
$ which git`,image:""},{title:"Reopen your editor",text:"Exit every editor window and launch it again. Check git --version in its terminal. If only Git Bash works, review the installer\u2019s PATH selection before changing environment variables manually.",image:""}],related:"git"},{seoTitle:"Make your first local Git commit",keywords:"Git for Windows, Development, Make your first local Git commit",id:"git-first-commit",kind:"guides",title:"Make your first local Git commit",category:"Development",summary:"Create a practice repository and see exactly what goes into a commit.",body:"Use Git Bash with a configured name and email. Pick a fresh folder outside your existing projects. No remote account or upload is required.",logo:"git-icon",image:"",platform:"",cost:"",url:"https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository",engine:"link",published:!0,steps:[{title:"Create an empty project",text:`Use a new name if this directory already exists. Check the path before running git init so you do not create a repository in your home folder.

$ mkdir notes-practice
$ cd notes-practice
$ pwd
$ git init`,image:""},{title:"Make one text file",text:`Save a line of text as notes.txt in the new directory. Check the short status. Two question marks indicate an untracked file.

$ git status --short
> ?? notes.txt`,image:""},{title:"Stage only that file",text:`Add the file by name and review the staged changes. You should see the line you wrote. If you see private information, correct the file and stage it again.

$ git add notes.txt
$ git diff --cached`,image:""},{title:"Record the snapshot",text:`Make the first commit. If Git asks who you are, configure your author identity and retry this step.

$ git commit -m "Add practice notes"`,image:""},{title:"Check the result",text:`The first command should show your message and a short identifier. The second should print nothing if you have no pending changes. Your commit is still local.

$ git log -1 --oneline
$ git status --short`,image:""}],related:"git"},{seoTitle:"Review and commit a change in VS Code",keywords:"Git for Windows, Development, Review and commit a change in VS Code",id:"git-in-vscode",kind:"guides",title:"Review and commit a change in VS Code",category:"Development",summary:"Use the Source Control view to compare a file and stage only what you intend to save.",body:"Start with a trusted local Git repository. A small practice project with one previous commit makes the difference view easier to read.",logo:"git-icon",image:"",platform:"",cost:"",url:"https://code.visualstudio.com/docs/sourcecontrol/overview",engine:"link",published:!0,steps:[{title:"Open the repository root",text:"Select File \u2192 Open Folder and choose the folder containing the project. Press Ctrl+Shift+G to open Source Control. If the editor cannot find Git, check git --version in a new terminal.",image:""},{title:"Make a visible change",text:"Add one sentence to a text file and save it. Select the filename under Changes. Compare the removed and added lines. If every line appears changed, inspect the line-ending setting before committing.",image:""},{title:"Stage deliberately",text:"Use the plus button beside that one file. Open it again in Staged Changes to confirm the snapshot. Changes you make after staging may remain in the lower Changes group.",image:""},{title:"Commit and check",text:`Write a message describing the result and select Commit. Review the latest commit in the Source Control graph or run the command below.

$ git log -1 --oneline`,image:""},{title:"Keep the exercise local",text:"You can stop after the commit. Sync and Publish Branch communicate with a remote service. Use them only when you have checked the destination and intend to share the repository.",image:""}],related:"git"},{seoTitle:"Set a different Git author for one project",keywords:"Git for Windows, Development, Set a different Git author for one project",id:"git-author-per-project",kind:"guides",title:"Set a different Git author for one project",category:"Development",summary:"Keep a course email separate from a personal Git identity without changing every repository.",body:"These instructions apply to future commits in one repository. The author email can become public when you publish. Use an appropriate address or a verified privacy address supplied by your hosting service.",logo:"git-icon",image:"",platform:"",cost:"",url:"https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup",engine:"link",published:!0,steps:[{title:"Confirm the project",text:`In Git Bash open the repository and check its top-level directory. If Git reports that this is not a repository, change folders before continuing.

$ git rev-parse --show-toplevel`,image:""},{title:"Inspect the current settings",text:`Check where Git gets each value. No output can mean that the setting is absent. A global file normally supplies defaults across projects.

$ git config --show-origin --get user.name
$ git config --show-origin --get user.email`,image:""},{title:"Set local values",text:`Replace both example values with the name and address you want recorded. The local option limits this change to the current repository.

$ git config --local user.name "Example Author"
$ git config --local user.email "author@example.com"`,image:""},{title:"Check before committing",text:`Run the following and review the name and email. If the result differs from your local configuration, inspect any overrides in your terminal or editor.

$ git var GIT_AUTHOR_IDENT`,image:""},{title:"Understand what changed",text:"The setting does not log you into GitHub or change earlier commits. To return to the global default later, remove only the local values you just set with git config --local --unset user.email and the equivalent command for user.name.",image:""}],related:"git"},{seoTitle:"Create a small npm project on Windows",keywords:"Node.js, Development, Create a small npm project on Windows",id:"first-npm-project",kind:"guides",title:"Create a small npm project on Windows",category:"Development",summary:"Build a first package.json and run a script using only the Node.js runtime.",body:"Use Command Prompt with Node.js and npm available. This exercise creates a local project without downloading dependencies or publishing a package.",logo:"nodejs-icon",image:"",platform:"",cost:"",url:"https://docs.npmjs.com/cli/v11/commands/npm-init",engine:"link",published:!0,steps:[{title:"Choose a new folder",text:"Make a folder called local-greeting inside Documents and open Command Prompt there. Check that dir does not show a package.json belonging to another project.",image:""},{title:"Initialize the package",text:`Use the default answers for this practice project. Open the new package.json and inspect its name, version and scripts fields.

$ npm init -y`,image:""},{title:"Add a JavaScript file",text:`Save the next line as hello.js alongside package.json, then run node hello.js once to check for typing errors.

> console.log("Ready to build")`,image:""},{title:"Register a start command",text:`Use npm to add a start entry to the scripts object, then run it. The final line of the output should match your message.

$ npm pkg set scripts.start="node hello.js"
$ npm start
> Ready to build`,image:""},{title:"Diagnose common errors",text:"If npm says it cannot find package.json, check the folder. If Node cannot find hello.js, confirm that your editor did not save it as hello.js.txt. Keep both files together when moving this exercise.",image:""}],related:"node-js"},{seoTitle:"Restore an npm project from a lockfile",keywords:"Node.js, Development, Restore an npm project from a lockfile",id:"restore-npm-project",kind:"guides",title:"Restore an npm project from a lockfile",category:"Development",summary:"Rebuild dependencies for a trusted project using the versions recorded by its maintainers.",body:"Use a fresh working copy. npm ci removes the existing node_modules directory and can run package scripts. Save any local work outside that directory and review the project and its sources first.",logo:"nodejs-icon",image:"",platform:"",cost:"",url:"https://docs.npmjs.com/cli/v11/commands/npm-ci",engine:"link",published:!0,steps:[{title:"Identify the package manager",text:"Look for package.json and package-lock.json in the same directory. If the project uses a different package manager or contains multiple lockfiles, follow its README rather than mixing tools.",image:""},{title:"Match the runtime",text:`Check the requested Node.js release and any project-specific npm options. Compare them with the environment in your terminal.

$ node --version
$ npm --version`,image:""},{title:"Review the scripts",text:"Read the scripts section of package.json, including install hooks. Check that the lockfile points to expected sources. If you cannot establish trust, stop before installing.",image:""},{title:"Install the locked dependencies",text:`Run the command below from the folder with the lockfile. A version mismatch between the manifest and lockfile stops the install. Get the matching pair from the same revision instead of removing the lockfile.

$ npm ci`,image:""},{title:"Verify the project",text:"List available scripts with npm run. Choose the test or build command documented by the maintainer. If installation works but the build fails, record the first error and the runtime versions.",image:""}],related:"node-js"},{seoTitle:"Install Firefox on Windows",keywords:"Mozilla Firefox, Browsers, Install Firefox on Windows",id:"install-firefox",kind:"guides",title:"Install Firefox on Windows",category:"Browsers",summary:"Try a clean browser setup and check updates before moving your personal data.",body:"Leave your current browser installed while you test Firefox. This gives you a way back if a required workplace or school site needs extra configuration.",logo:"firefox",image:"",platform:"",cost:"",url:"https://support.mozilla.org/en-US/kb/how-install-firefox-windows",engine:"link",published:!0,steps:[{title:"Check which copy you need",text:"Open Mozilla\u2019s installation instructions. For a typical personal computer, use the installer supplied for Windows. If your organization manages browser updates, ask which release it supports.",image:""},{title:"Run the download",text:"Open the downloaded installer and check the publisher before accepting any Windows prompt. If you see an option to refresh an existing profile, pause and back up its data before deciding.",image:""},{title:"Try a clean session",text:"Launch Firefox and postpone importing data. Open two sites you regularly use and test a sign-in or a document preview. Add extensions only after this basic check.",image:""},{title:"Confirm updates",text:"Open the menu and choose Help \u2192 About Firefox. Check the version and relaunch if an update requires it. A Store or company-managed installation may receive updates through its own channel.",image:""},{title:"Decide whether to switch",text:"Import a small set of bookmarks and open a few links. If everything works, use the Default apps section of Windows Settings to make the change. You can keep both browsers installed.",image:""}],related:"firefox"},{seoTitle:"Import an HTML bookmark file into Firefox",keywords:"Mozilla Firefox, Browsers, Import an HTML bookmark file into Firefox",id:"import-firefox-bookmarks",kind:"guides",title:"Import an HTML bookmark file into Firefox",category:"Browsers",summary:"Bring saved links from another browser into Firefox and check for duplicate folders.",body:"Start with an HTML bookmark export from a browser you control. A password CSV has a different purpose and can contain readable passwords. Never open it with the bookmark importer.",logo:"firefox",image:"",platform:"",cost:"",url:"https://support.mozilla.org/en-US/kb/import-bookmarks-html-file",engine:"link",published:!0,steps:[{title:"Review the destination",text:"Press Ctrl+Shift+O on Windows to open the Firefox Library. If you already have important bookmarks, use Import and Backup to create a separate backup before adding more.",image:""},{title:"Select the import command",text:"Choose Import and Backup \u2192 Import Bookmarks from HTML. Use the import option when you want to add links to the current collection. Restoring a backup can replace existing bookmarks.",image:""},{title:"Pick the correct file",text:"Check the export date and choose the .html file from your previous browser. Wait for the Library to update before trying again. Importing the same file twice can create duplicates.",image:""},{title:"Locate the imported links",text:"Look under Bookmarks Menu and search for the title of a page you know. Open one item from each important folder. Check that the address is correct before signing in.",image:""},{title:"Organize and protect the export",text:"Move frequently used folders to Bookmarks Toolbar. Keep a protected copy only if you still need it. The HTML file can reveal personal and internal web addresses.",image:""}],related:"firefox"},{seoTitle:"Test Firefox without extensions",keywords:"Mozilla Firefox, Browsers, Test Firefox without extensions",id:"firefox-troubleshoot-mode",kind:"guides",title:"Test Firefox without extensions",category:"Browsers",summary:"Use Troubleshoot Mode to narrow down a blank page or a broken website without resetting your profile.",body:"Pick one reproducible symptom, such as a menu that never opens. Save pending work first because Firefox needs to restart for this test.",logo:"firefox",image:"",platform:"",cost:"",url:"https://support.mozilla.org/en-US/kb/diagnose-firefox-issues-using-troubleshoot-mode",engine:"link",published:!0,steps:[{title:"Record a comparison",text:"Write down the exact page and the smallest action that triggers the problem. Check a second website to see whether the issue affects one service or the whole browser.",image:""},{title:"Start a temporary session",text:"Open the Firefox menu, choose Help \u2192 Troubleshoot Mode and accept the restart. Choose Open in the next dialog. Avoid Refresh Firefox during this test because it makes lasting changes.",image:""},{title:"Repeat the same task",text:"Open the same page at the same zoom level. If it now works, an extension, theme or graphics acceleration setting may be involved. This result alone does not identify a particular extension.",image:""},{title:"Return to normal mode",text:"Quit Firefox completely and reopen it. Open Add-ons and themes and disable one nonessential extension at a time, testing after each change. Record which change affects the symptom.",image:""},{title:"If the problem remains",text:"Check whether the site works in another browser and whether there is a service outage. Send support the Firefox version and the steps that reproduce the issue, with private account details removed.",image:""}],related:"firefox"},{seoTitle:"Install Opera and set up a workspace",keywords:"Opera, Browsers, Install Opera and set up a workspace",id:"install-opera",kind:"guides",title:"Install Opera and set up a workspace",category:"Browsers",summary:"Try Opera for Windows and organize a set of tabs before moving your saved links.",body:"This walkthrough covers the standard Opera desktop browser. If the download page also offers Opera GX, check the selected product before downloading.",logo:"generic",image:"",platform:"",cost:"",url:"https://www.opera.com/download",engine:"link",published:!0,steps:[{title:"Choose the Windows download",text:"Open the official downloads page below. Select the desktop product and confirm the operating system. On a computer with an unstable connection, look for the matching offline package.",image:""},{title:"Review setup options",text:"Open the installer and review the publisher and available options. Leave default-browser and import choices unselected if you want to compare Opera with your current browser first.",image:""},{title:"Start with a test site",text:"Open Opera from Start and visit a page you know. Verify that text, audio and downloads behave as expected before adding extensions or importing browsing history.",image:""},{title:"Create a workspace",text:"Open the sidebar setup menu and enable Workspaces if necessary. Add one called Research, choose an icon and open two reference pages there. Switch back to the first workspace to check that the tab groups stay distinct.",image:""},{title:"Check account boundaries",text:"Return to Research and reopen your tabs. Workspaces share the browser profile, so a signed-in website may remain signed in across both groups. Use separate operating system accounts when different people share the device.",image:""}],related:"opera-browser"},{seoTitle:"Separate work and personal Chrome profiles",keywords:"Google Chrome, Browsers, Separate work and personal Chrome profiles",id:"separate-chrome-profiles",kind:"guides",title:"Separate work and personal Chrome profiles",category:"Browsers",summary:"Use colors, names and a simple bookmark test to avoid mixing work and personal accounts.",body:"Profiles separate browsing data inside Chrome. They are convenient on your own computer. A shared, unlocked computer account does not provide a private boundary between profiles.",logo:"chrome",image:"",platform:"",cost:"",url:"https://support.google.com/chrome/answer/2364824?hl=en",engine:"link",published:!0,steps:[{title:"Check the existing profile",text:"Select the profile picture beside the address bar. Note which account is active and where your current bookmarks appear. Keep that window open for comparison.",image:""},{title:"Create another profile",text:"Open the profile menu and choose Add a Chrome profile or Add. Continue without an account if offered and you only need a local workspace. On a managed device the option may be restricted.",image:""},{title:"Make it recognizable",text:"Choose a contrasting color and a descriptive name such as Study. Open your course page in this window and save a bookmark called Study test.",image:""},{title:"Verify the separation",text:"Switch back to the original profile and look for the new bookmark. It should stay in the Study profile unless both profiles have been connected to the same synced data.",image:""},{title:"Review sign-in before syncing",text:"Check the full account address before you enable sync. Removing a local profile can erase local data. Export important bookmarks and verify the export before removing a profile.",image:""}],related:"google-chrome"},{seoTitle:"Back up Chrome bookmarks to an HTML file",keywords:"Google Chrome, Browsers, Back up Chrome bookmarks to an HTML file",id:"export-chrome-bookmarks",kind:"guides",title:"Back up Chrome bookmarks to an HTML file",category:"Browsers",summary:"Make a portable backup before switching computers or changing browser profiles.",body:"The export contains bookmark names, folders and website addresses. It does not archive the pages themselves or preserve signed-in sessions.",logo:"chrome",image:"",platform:"",cost:"",url:"https://support.google.com/chrome/answer/96816?hl=en",engine:"link",published:!0,steps:[{title:"Choose the source profile",text:"Open the profile menu in desktop Chrome and confirm the name or email. Check for a recent bookmark you recognize. Each profile has its own collection.",image:""},{title:"Open Bookmark Manager",text:"On Windows press Ctrl+Shift+O. Look for the three-dot menu inside Bookmark Manager, separate from the browser menu beside the address bar.",image:""},{title:"Create the export",text:"Select Export bookmarks. Save the HTML file in a private folder. Add the profile name and date to its filename so you can distinguish it from older copies.",image:""},{title:"Check the file offline",text:"Open the saved HTML file in a browser and look for a nested folder and a recently added link. If either is missing, check the source profile and repeat the export before removing any local data.",image:""},{title:"Transfer it safely",text:"Use a private transfer method. Avoid public file-sharing links because bookmarks can reveal sensitive URLs. Once imported at the destination, check the folder structure before repeating the import.",image:""}],related:"google-chrome"},{seoTitle:"Check a PC before upgrading to Windows 11",keywords:"Windows 11, Windows, Check a PC before upgrading to Windows 11",id:"windows-11-compatibility",kind:"guides",title:"Check a PC before upgrading to Windows 11",category:"Windows",summary:"Compare hardware requirements and record the reason an upgrade is unavailable.",body:"Do this before downloading an ISO or preparing an installer. Compatibility, update availability and license status answer different questions.",logo:"microsoft-windows-icon",image:"",platform:"",cost:"",url:"https://www.microsoft.com/en-us/windows/windows-11-specifications",engine:"link",published:!0,steps:[{title:"Record the device details",text:"Open Settings \u2192 System \u2192 About. Note the model, full processor name, installed RAM and system type. Do not post the product or device ID in a public forum.",image:""},{title:"Compare the requirements",text:"Check Microsoft\u2019s specifications below. The minimum includes 4 GB of RAM and a 64 GB storage device. A compatible processor, suitable graphics, TPM 2.0 and Secure Boot capability also matter. Disk capacity and available free space are different values.",image:""},{title:"Use the compatibility report",text:"On a supported Windows 10 installation, run Microsoft\u2019s PC Health Check and choose Check now for Windows 11. Expand the results and write down each reported reason rather than relying only on the overall badge.",image:""},{title:"Check an unclear TPM result",text:"Press Windows+R, enter tpm.msc and read the status and specification version. A missing result can reflect a configuration issue. Do not clear the TPM. Consult your device maker or IT department before changing firmware settings.",image:""},{title:"Choose the next step",text:"If eligible, check Windows Update. A safeguard hold can delay an upgrade on otherwise compatible hardware. Back up personal files and recovery information before proceeding. If ineligible, check supported alternatives instead of bypassing the requirements.",image:""}],related:"windows-11"},{seoTitle:"Check a Windows 11 ISO before using it",keywords:"Windows 11, Windows, Check a Windows 11 ISO before using it",id:"verify-windows-iso",kind:"guides",title:"Check a Windows 11 ISO before using it",category:"Windows",summary:"Compare a downloaded ISO with the SHA-256 value Microsoft publishes for that exact image.",body:"This check can reveal an incomplete download or a different image. It works only when the comparison value comes from Microsoft and matches the release, architecture and language you chose.",logo:"microsoft-windows-icon",image:"",platform:"",cost:"",url:"https://www.microsoft.com/en-us/software-download/windows11",engine:"link",published:!0,steps:[{title:"Identify the download",text:"On the official Windows 11 download page locate the verification section for your disk image. Record the selected language, release and architecture. A newly published build can have a different value from an older one.",image:""},{title:"Find the exact path",text:"In File Explorer locate the completed .iso file. Use Copy as path and avoid selecting a partial download. You do not need to mount or run the image to check it.",image:""},{title:"Read the file in PowerShell",text:`Open PowerShell in the folder containing the ISO. Replace the example filename with yours and retain the quotation marks. A large file can take a few minutes.

$ Get-FileHash -LiteralPath ".\\Windows11.iso" -Algorithm SHA256`,image:""},{title:"Compare the complete result",text:"Read the Hash column. Compare all 64 hexadecimal characters with the Microsoft value, ignoring differences in letter case. Matching only the first or last few characters is insufficient.",image:""},{title:"If the values differ",text:"Do not use that file for installation. Recheck the language and build, then download a fresh copy from Microsoft if needed. If there is no official value for the exact file, leave it unverified rather than trusting a number from another download site.",image:""}],related:"windows-11"},{seoTitle:"Set up portable VS Code on Windows",keywords:"Visual Studio Code, Development, Set up portable VS Code on Windows",id:"portable-vscode",kind:"guides",title:"Set up portable VS Code on Windows",category:"Development",summary:"Keep settings and extensions beside a separate ZIP copy of the editor.",body:"Portable mode is useful for a workshop or a test configuration. Use the Windows ZIP build. A regular User or System installation does not become portable by adding a folder to it.",logo:"visual-studio-code",image:"",platform:"",cost:"",url:"https://code.visualstudio.com/docs/editor/portable",engine:"link",published:!0,steps:[{title:"Choose a writable location",text:"Download the matching ZIP archive from VS Code. Extract the entire archive into a new folder you control. Avoid protected system folders and do not run the editor inside the compressed archive.",image:""},{title:"Create the data folder",text:"Find Code.exe in the extracted folder. Make a folder named data directly beside it. Check that you did not put it one level above the executable.",image:""},{title:"Launch this exact copy",text:"Open Code.exe from the extracted directory. A pinned shortcut or the code command may still point to your installed copy. Change a harmless setting such as the color theme.",image:""},{title:"Verify portability",text:"Close the editor and inspect data for a user-data directory. Reopen the same Code.exe and check that the theme remains selected. If it reset, confirm write access and the folder spelling.",image:""},{title:"Plan for updates",text:"Keep a backup of data. For an update, extract the new release to a separate directory and copy data into it while both editors are closed. Check settings before retiring the previous copy.",image:""}],related:"vs-code"},{seoTitle:"Open the right terminal in VS Code",keywords:"Visual Studio Code, Development, Open the right terminal in VS Code",id:"vscode-terminal",kind:"guides",title:"Open the right terminal in VS Code",category:"Development",summary:"Choose a Windows shell and check why commands work outside the editor but fail inside it.",body:"The folder shown in the editor and the directory used by a terminal can differ. Check both the shell and its location before reinstalling a language runtime.",logo:"visual-studio-code",image:"",platform:"",cost:"",url:"https://code.visualstudio.com/docs/terminal/basics",engine:"link",published:!0,steps:[{title:"Open a known folder",text:"Use File \u2192 Open Folder to open your own project. Check that a recognizable file such as README.md appears in Explorer. Only open a terminal in a workspace you trust.",image:""},{title:"Choose a shell",text:"Use Terminal \u2192 New Terminal. Open the dropdown next to the plus button and select Command Prompt for this exercise. Keep the old terminal if it has an active task.",image:""},{title:"Verify the folder",text:`Run the commands below. The first prints the current path in Command Prompt. The second should list your project files.

$ cd
$ dir`,image:""},{title:"Compare the executable",text:"For example, if Git works outside the editor, run where.exe git in both terminals. Compare the first returned path. A different path can explain a version mismatch.",image:""},{title:"Refresh the environment",text:"After installing a new tool, finish any running tasks, close all VS Code windows and reopen the project from Start. Create a new terminal and repeat the check. Changing the default profile affects newly created terminals.",image:""}],related:"vs-code"},{seoTitle:"Install and troubleshoot a VS Code extension",keywords:"Visual Studio Code, Development, Install and troubleshoot a VS Code extension",id:"manage-vscode-extensions",kind:"guides",title:"Install and troubleshoot a VS Code extension",category:"Development",summary:"Check the publisher, test a feature and isolate an extension that affects one project.",body:"Extensions can run code with the editor\u2019s permissions. Use the Marketplace listing to confirm the publisher and the purpose of the extension before installing.",logo:"visual-studio-code",image:"",platform:"",cost:"",url:"https://code.visualstudio.com/docs/configure/extensions/extension-marketplace",engine:"link",published:!0,steps:[{title:"Identify a specific need",text:"For example, decide whether you need Python debugging or simply syntax colors. Check the editor\u2019s built-in features so you avoid installing multiple extensions that perform the same task.",image:""},{title:"Read the listing",text:"Open Extensions with Ctrl+Shift+X. Search by name, compare the publisher with the project\u2019s official documentation and review dependencies. A similar icon alone does not identify the publisher.",image:""},{title:"Install and test",text:"Choose Install on the intended listing. If prompted, review the publisher trust message. Open a small file of the supported type and try a command described in the extension\u2019s documentation.",image:""},{title:"Isolate a conflict",text:"Open the extension\u2019s gear menu and choose Disable (Workspace) if available. Reload the window when prompted and repeat the same action. If the problem goes away, check for conflicting formatters or duplicate language tools.",image:""},{title:"Restore a working setup",text:"Re-enable the extension if it did not cause the problem. If a recent update introduced the issue, record the editor and extension versions and report a minimal example without private code or credentials.",image:""}],related:"vs-code"},{id:"image-compressor",kind:"tools",title:"Image Compressor",category:"Images",summary:"Reduce image file size and download a JPEG or WebP.",body:"",logo:"generic",image:"",platform:"",cost:"",url:"",engine:"image",published:!0,steps:[],related:""},{id:"qr-code",kind:"tools",title:"QR Code Generator",category:"Utilities",summary:"Turn a link or a short message into a QR code.",body:"",logo:"generic",image:"",platform:"",cost:"",url:"",engine:"qr",published:!0,steps:[],related:""},{id:"json-formatter",kind:"tools",title:"JSON Formatter",category:"Development",summary:"Validate, format, or minify JSON in your browser.",body:"",logo:"generic",image:"",platform:"",cost:"",url:"",engine:"json",published:!0,steps:[],related:""},{id:"password-generator",kind:"tools",title:"Password Generator",category:"Utilities",summary:"Create a random password with your choice of characters.",body:"",logo:"generic",image:"",platform:"",cost:"",url:"",engine:"password",published:!0,steps:[],related:""},{id:"word-counter",kind:"tools",title:"Word Counter",category:"Writing",summary:"Count words, characters, lines, and reading time.",body:"",logo:"generic",image:"",platform:"",cost:"",url:"",engine:"words",published:!0,steps:[],related:""},{id:"case-converter",kind:"tools",title:"Case Converter",category:"Writing",summary:"Switch between uppercase, lowercase, and title case.",body:"",logo:"generic",image:"",platform:"",cost:"",url:"",engine:"case",published:!0,steps:[],related:""},{id:"git",kind:"software",title:"Git for Windows",category:"Development",summary:"Track changes to files, compare versions and make local commits in Git Bash or an editor.",body:`## What the Windows package provides

Git for Windows includes the Git command line and Git Bash. If you use VS Code, you can inspect the same repository in its Source Control view. Pick the installer for your processor and choose an editor you know how to close.

## Build a safe first project

Start with a new folder containing a single text file. Run git status before and after staging it. Review the staged changes before committing. Leave passwords, private keys and local configuration out of the project.

Do I need a GitHub account?

You can create a local repository and review its history offline. Publishing it to a hosting service is a separate action. Before sharing, review the name and email recorded in your commits.`,logo:"git-icon",image:"",platform:"Windows",cost:"Free",url:"https://git-scm.com/install/windows",engine:"link",published:!0,steps:[],related:"install-git-windows"},{date:"2026-12-28",author:"Toolnest",keywords:"Gemini photo editing, Nano Banana, product photography, background editing prompts",id:"gemini-product-photo-editing",kind:"blog",title:"How to Edit Product Photos in Gemini",category:"AI images",summary:"Give a product photo a clean background and make a second version for social media. Check the colour, shape and label before you post.",body:`You take a good photo of a handmade mug. The glaze looks right and the handle is in focus. The only problem is the pile of dishes behind it. You want a cleaner background without changing the mug a customer will receive.

Try the edit below with one photo you own. Keep the original open beside the result. A nicer background is useful only if the product still looks like the real thing.

## 1. Give Gemini a clear starting photo

Put the mug near a window and turn off any light that gives the room a yellow tint. Place a plain sheet of paper behind the handle so the opening is easy to see. Take the picture from a slight angle that shows both the rim and the side.

Before uploading, zoom in. If you cannot read the label or see where the handle ends, take a sharper picture. Crop out addresses, faces and reflections you do not want to share.

## 2. Change the background first

On a computer, sign in to [Gemini](https://gemini.google.com/). Open Images in the sidebar if it is available, or attach the photo in a chat and ask for an edit. Google requires users to be at least 18 for image editing. Options can vary by account.

Try this first prompt. Change the details about the mug to match your product.

PROMPT Edit my uploaded photo. Keep the blue ceramic mug, the white dots, the shape of the handle and the camera angle unchanged. Replace the dishes and counter with a plain warm white background. Keep a soft shadow under the base. Add no text, props or extra objects.

The shadow is worth asking for. Without it, the mug can look as if it is floating above the table. If the first result looks good, save it as a separate file before asking for more changes.

## 3. Make a second version for a social post

A shop listing needs a clear view of the product. A social post might also need room for a headline. Start with your original photo again and change the layout request.

PROMPT Make a square image for a shop announcement. Place the original mug on the right. Leave the left third empty for a short headline that I will add later. Keep the whole handle in view and preserve the real size of the rim relative to the base. Use a pale grey background.

Add prices and product names yourself after the edit. That way you can change the price next week without generating another picture.

## 4. Check the result like a buyer

- Count the dots or stripes on the mug. Look for new marks along the edges.
- Check the opening in the handle. It should show the new background, with no pieces of the old kitchen.
- Compare the glaze with the original photo on the same screen. A blue mug that now looks green can mislead a buyer.
- Read every letter of the brand name. If any letter changed, use the original photo or replace only the background in a regular photo editor.

## Common questions

### What if the handle keeps changing?

Try a tighter request with the original image. Ask for the dishes to be removed while keeping the existing counter. A smaller change gives you fewer details to check.

### How do I save the full image?

On the web, move your pointer over the result and choose Download full size. Open the saved file and inspect it at full size before publishing.

### Can I use a generated picture as my only listing photo?

For a handmade product, include an unedited photo too. Customers may care about small differences in colour, texture or shape.

## Official instructions

[Google\u2019s guide to creating, editing and downloading Gemini images](https://support.google.com/gemini/answer/14286560?hl=en)`,logo:"generic",image:"",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{date:"2026-12-28",author:"Toolnest",keywords:"Google Flow, text to video, AI video prompts, vertical video",id:"google-flow-text-to-video",kind:"blog",title:"Google Flow Text to Video for Beginners",category:"AI video",summary:"Turn a sentence into a short video. Try a paper boat scene and learn how to fix camera movement, timing and changes in shape.",body:`Imagine a paper boat floating down a narrow street after rain. The camera stays close to the water. The boat passes a yellow reflection and disappears under a small bridge. That is enough action for one short video.

This tutorial uses Google Flow on a computer. You can make the scene from words alone. If you already have a photo and want the video to start with that exact view, use [the start frame method](https://kitvyn.pages.dev/blog/flow-ai-photo-to-video) instead.

## Before you spend any credits

Open [Google Flow](https://labs.google/flow) and sign in. Google lists Pakistan as a supported location and requires users to be 18 or older. Available models and features can vary. Check the credit cost shown for your selection before you generate anything.

Decide where the clip will appear. A tall phone video usually works well in 9:16. For a wide video on a computer, try 16:9. Pick the shape first so you can plan where the action belongs.

## 1. Write a shot you can describe in one sentence

Start with \u201CA paper boat passes under a bridge.\u201D Now answer three questions.

- What should the viewer notice first? A red paper boat against dark water.
- What should move? The boat and the ripples around it.
- Where is the camera? It sits still beside the water.

If you also ask for a city skyline, a person folding paper and a close-up of the bridge, the clip may cut away before the boat reaches its destination. Save those ideas for separate shots.

## 2. Generate one draft in Flow

Open a project or create one. In the standard prompt box, enter the scene below.

PROMPT One continuous vertical shot at water level after light rain. A small red paper boat floats away from the camera along a shallow stream. It crosses the warm yellow reflection of a shop light and passes under a low stone bridge. The camera stays still. Soft evening light, natural ripples, no text or people.

Click the model name and select Video. Choose an available video model, set the aspect ratio and select one output if that option is available. Check the cost, then select Generate.

Play the draft once at normal speed. Watch it again with the sound off. If you can follow the boat from the start to the bridge, the main action is already clear.

## 3. Fix one problem at a time

### The boat never reaches the bridge

Move the starting point closer. Replace the sentence about the boat floating away with this one.

PROMPT The red paper boat starts one boat length from the bridge, drifts forward and disappears under it before the shot ends.

### The camera follows the boat

Give the camera a fixed object to keep in view.

PROMPT The camera rests on a stone at the edge of the stream. The left side of the bridge stays in the same position on screen throughout the shot.

### The boat changes shape

Remove the reflection and try soft daylight. Check whether the folded edges stay consistent. If the shape matters more than the lighting, keep the simpler version.

## When is the clip ready?

Watch it on the device where people will see it. Can you spot the boat immediately? Does the ending make sense? Is there room for a caption without covering the action? If those checks pass, keep the clip. Generating more versions uses credits and may undo what already works.

## Official instructions

- [Google Flow video controls](https://support.google.com/flow/answer/16353334?hl=en)
- [Supported countries and age requirements](https://support.google.com/flow/answer/16353544?hl=en)
- [How Google Flow credits work](https://support.google.com/flow/answer/16526234?hl=en)`,logo:"generic",image:"",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{date:"2026-12-28",author:"Toolnest",keywords:"Claude AI, Claude artifacts, expense splitter, bill calculator, no code",id:"claude-ai-expense-splitter",kind:"blog",title:"Build a Bill Splitter With Claude AI",category:"AI tools",summary:"Make an interactive Claude artifact for shared expenses. Test it with a taxi ride, lunch and a split that leaves one paisa over.",body:`Four friends share a taxi. One person pays for lunch. Someone else covers the tickets. At the end of the day, everyone asks the same question. Who still owes money?

You can ask Claude AI to build a small interactive calculator for this. An artifact is a piece of work that opens beside your conversation. You can try the buttons, spot a mistake and ask Claude to change just that part.

## 1. Start with a problem you can check by hand

Use three made-up names and amounts first. Suppose Ali paid Rs 900 for the taxi, Sara paid Rs 600 for lunch and Noor paid nothing. Everyone shares both costs equally.

- Total paid is Rs 1,500.
- Each person owes Rs 500.
- Ali paid Rs 400 extra and Sara paid Rs 100 extra.
- Noor owes Rs 500 altogether.

Keep those numbers nearby. They give you a way to check the calculator before anyone relies on it.

## 2. Ask for an interactive artifact

Open a new Claude conversation. If you cannot create artifacts in chat, check Settings \u2192 Capabilities for the file creation option. A workspace administrator may control this setting.

Paste this request into the conversation.

PROMPT Build an interactive expense splitter as a Claude artifact. Start with Ali paying 900, Sara paying 600 and Noor paying 0. Use Pakistani rupees. Let me edit names and amounts, add a person and remove a person. Everyone shares all expenses equally. Show the total, each person\u2019s share and how much each person owes or should receive. Keep the data in this session. Do not connect to outside services. Make the layout fit a phone.

If Claude gives you a written explanation, ask it to open a working interactive artifact with editable fields. Try changing an amount. The result should change too.

## 3. Test the calculation before you change the design

First compare the results with the taxi example. Then change Noor\u2019s payment from zero to 300. The total becomes Rs 1,800 and each share becomes Rs 600. Sara is now even. Noor owes Rs 300 and Ali should receive Rs 300.

Two quick tests catch other common mistakes.

- Set every payment to 200. Nobody should owe or receive anything.
- Remove everyone except one person. That person should have a zero balance. The tool should never show an error like \u201CInfinity\u201D.

## 4. Fix a rounding problem

Try splitting Rs 100 between three people. Three shares of Rs 33.33 add up to Rs 99.99. The missing paisa is small, but it tells you how the tool handles rounding. Ask Claude to make its rule clear.

PROMPT Work in whole paisas for the calculation. When a split leaves extra paisas, give one extra paisa to each person in list order until none remain. Show two decimal places. Reject negative amounts and explain which input needs attention. Keep the current layout.

Run the test again. You should see one share of Rs 33.34 and two of Rs 33.33. Check that the balances still add up to zero.

## Common questions

### What if one friend skipped lunch?

The simple calculator assumes everyone shared everything. Split the taxi among all riders and the lunch among the diners in two separate calculations. Combine the balances afterwards.

### Do I have to publish the calculator?

You can test it in your own conversation. Use sample names while building it and avoid entering bank details. Review what the artifact shows before sharing it with anyone.

## Official instructions

[Claude\u2019s guide to creating and editing artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)`,logo:"generic",image:"",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{date:"2026-12-28",author:"Toolnest",keywords:"ChatGPT Study Mode, exam preparation, oral exam, study prompts, PDF notes",id:"chatgpt-study-mode-exam-prep",kind:"blog",title:"Use ChatGPT Study Mode to Prepare for an Exam",category:"Study tips",summary:"Turn your notes into a 15-minute practice session with one question at a time, hints in Roman Urdu and a final test away from the screen.",body:`You can read a page three times and still go blank when a teacher asks you to explain it. Try a different test. Close the page, answer one question out loud and see which part you cannot explain yet.

ChatGPT Study Mode can run that practice session using your own notes. Here is a 15-minute routine you can use before a quiz, an oral exam or a class presentation.

## Minutes 1\u20133. Choose one small topic

Pick a short section of your notes. A good target is something you can explain in a minute. For example, a computer science student might choose the difference between RAM and storage. \u201CEverything about computers\u201D is too broad for this exercise.

Sign in to [ChatGPT](https://chatgpt.com/) and open a regular chat. On the web, type @study at the start of the message and select Study. You can also look for Study in the plus menu.

Attach a clear photo or PDF of the relevant pages, or paste the text. Use material you are allowed to share. Remove student IDs, phone numbers and other private details first.

## Minutes 4\u20136. Check what ChatGPT read

Ask for a short check before you begin. This matters when your teacher uses a special definition or the handwriting in a photo is hard to read.

PROMPT I have 15 minutes to study for an oral exam. Use only the notes I attached. List three ideas I should be able to explain. Give the heading or page where each appears. Tell me which words or diagrams you cannot read. Wait for me to check your list.

Look at the headings in your notes. If ChatGPT missed a line, type it yourself. If it lists something you never covered, ask it to leave that topic out.

## Minutes 7\u201311. Answer one question at a time

PROMPT Quiz me on those three ideas in easy English. Ask one question and wait for my answer. If I am partly right, tell me which part is right and give one hint. Let me try again before you show a full explanation. Include one everyday example I have not seen yet.

Suppose the question is \u201CWhy is an unsaved paragraph missing after a laptop loses power, while yesterday\u2019s saved document is still there?\u201D Assume the app has no autosave or recovery feature.

An answer like \u201Cbecause the computer switched off\u201D describes what happened. A stronger answer explains that the recent edits were in temporary working memory, while the saved file was on storage that keeps data without power.

Try speaking before you type. If you cannot say the answer in your own words, ask for a smaller question.

## Minutes 12\u201315. Practise without the screen

Turn the screen away and explain the topic as if you were standing at the board. Then write down the point you forgot. Use that one point for a final check.

PROMPT Make a short revision card from the mistakes I made. Put the question first, a one-line hint below it and the answer at the bottom. Mark anything that needs checking against my notes. Finish with a fresh question on the same idea.

Compare the card with the original notes. ChatGPT can make mistakes, including giving an incorrect page number. Keep the corrected card and try the fresh question tomorrow without opening the chat.

## Common questions

### Can I practise in Roman Urdu?

Yes. Try asking for hints in Roman Urdu and final answers in simple English. Keep the technical terms in the language your teacher expects.

### Why can\u2019t I find Study?

Check that you are signed in and using a regular chat. OpenAI lists Work, projects and custom GPTs as places where Study Mode is unavailable. Some education accounts may already have it active.

### What if I cannot upload a PDF?

Paste a short section you have permission to use. Keep its heading so you can check the answers against it later.

## Official instructions

[OpenAI\u2019s guide to Study Mode, supported materials and availability](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt)`,logo:"generic",image:"",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{date:"2026-12-28",author:"Toolnest",keywords:"Flow AI photo to video, Google Flow frames, image to video, animate a photo",id:"flow-ai-photo-to-video",kind:"blog",title:"Flow AI Photo to Video With Start and End Frames",category:"AI video",summary:"Animate a still photo in Google Flow. See when to add an end frame and how to stop objects from moving while the lighting changes.",body:`A photo of a desk lamp can become a short video with a simple change. The lamp turns on, light spreads across an open notebook and the rest of the room stays still.

When people search for \u201CFlow AI photo to video,\u201D they may find several different tools. This walkthrough uses [Google Flow](https://labs.google/flow) and its Frames option. You supply the first picture and describe what should happen next.

## 1. Choose a photo with a clear subject

For this exercise, take a picture of a lamp turned off beside a notebook. Keep enough space around the lamp for the light to fall across the page. A blank page or a simple sketch works better than a page full of tiny text.

Use your own photo or one you have permission to edit. Check the background for names, documents or reflections you would rather keep private. Google Flow requires users to be 18 or older.

Crop the image to the shape you want for the video. For a tall phone clip, include both the lamp and the notebook in the vertical crop. If the shade is already cut off, a video model may invent the missing part.

## 2. Add your photo as the start frame

Open a project in Flow on a computer. Click the model name in the prompt box, choose Video and then Frames. Drag your picture into Add start frame. Leave the end frame empty for this first attempt.

An image added as a general reference can guide the look of a scene. The start frame tells Flow which view should open the clip. Check that you can see your photo in the start frame slot before continuing.

## 3. Describe the motion

Your photo already shows the desk, lamp and room. Use most of your words to explain the change you want to see.

PROMPT Keep the camera still. The desk lamp slowly turns on. A warm pool of light spreads from the top of the notebook to the bottom. The lamp, desk and notebook stay in place. The light settles and stays steady at the end. No hands enter the picture.

Choose a model that supports frames and check the output shape. Start with one result where possible. Review the credit cost shown in the project, then select Generate.

## 4. Use an end frame for a more specific finish

If you need the last shot to match a real photo, take a second picture with the lamp on. Leave the phone in the same position. A stack of books can help keep it steady. Keep the page open at the same spot.

Add the first photo to the start slot and the second to Add end frame. Try a shorter prompt this time.

PROMPT Make a smooth change from the first lighting setup to the second. Only the brightness and warmth of the light change. Keep the camera fixed and the notebook flat.

## Check the middle of the video

Pause halfway through and compare the shade, the edge of the desk and the notebook corners with your photo. The first and last frames can look good even when an object bends in the middle.

- If the page moves, check that both photos show the same page angle.
- If the whole room changes colour, ask for light only on the desk.
- If the camera jumps, try a single start frame or retake the second photo without moving the phone.

## Common questions

### Why is Frames missing?

Check that Video is selected. Model, account and regional availability can affect the options. Review the supported features before spending credits on another generation.

### Can I start without a photo?

Yes. Follow [the text-to-video example](https://kitvyn.pages.dev/blog/google-flow-text-to-video) to plan a scene from words.

## Official instructions

- [Google Flow\u2019s start and end frame controls](https://support.google.com/flow/answer/16353334?hl=en)
- [Getting started with Google Flow](https://support.google.com/flow/answer/16353333?hl=en)`,logo:"generic",image:"",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:""},{date:"2026-12-28",author:"Toolnest",keywords:"npm is not recognized Windows 11, Node.js installation, npm command not found, npm.cmd, Windows Path, VS Code terminal, npm version",id:"fix-npm-not-recognized-windows-11",kind:"blog",title:"How to Fix \u201Cnpm Is Not Recognized\u201D in Windows 11",category:"Windows troubleshooting",summary:"Check why Windows can\u2019t find npm, fix the right folder in Path and get back to your project in VS Code.",body:`You open a project, type npm install and Windows says \u201C'npm' is not recognized as an internal or external command.\u201D You might see a shorter message in PowerShell that starts with \u201CThe term 'npm' is not recognized.\u201D

Both messages mean the terminal could not find the npm command. Your project files are usually fine. Leave them where they are while you check Windows.

## 1. Try a fresh Command Prompt

If you just installed Node.js, close every terminal window. If you use VS Code, save your work and close all its windows too. A terminal that was already open during setup can still have the old list of places to look for programs.

Press the Windows key, type cmd and open Command Prompt. Run these two commands, one at a time.

$ node --version
$ npm --version

A working setup prints two version numbers. The first usually starts with v. The second is the npm version. The numbers do not need to match.

## 2. Pick the result that matches your screen

- Both commands print numbers. Skip to step 5 and test the terminal you use for your project.
- Neither command works. Check for Node.js in Settings \u2192 Apps \u2192 Installed apps. If it is missing, follow step 3. If it is listed, go to step 4.
- Only node works. Follow step 4 to check whether npm.cmd is missing or Windows is finding a different copy of Node.js.
- Only npm works. Check both locations in step 4 before installing anything else. You may have more than one installation.

## 3. Install Node.js if it is missing

Node.js runs JavaScript on your computer. Its standard Windows installer includes npm, the tool that downloads packages for a project.

Open [the official Node.js download page](https://nodejs.org/en/download). Choose an LTS release and the Windows Installer (.msi) that matches your PC. If you are unsure which one to choose, look at System type under Settings \u2192 System \u2192 About.

Run the installer. Keep npm package manager and Add to PATH selected if the setup screen offers those options. Finish setup, open a new Command Prompt and repeat the two version checks.

If you already use a Node version manager, select an installed Node version through that manager first. Adding a second installer can make it harder to tell which copy Windows is using.

## 4. Find npm before you edit Path

Path is a list of folders Windows searches when you type a command. Run these checks in a fresh Command Prompt, outside your project folder.

$ where.exe node
$ where.exe npm.cmd

On a PC with the standard installer, the results might look like this.

> C:\\Program Files\\nodejs\\node.exe
> C:\\Program Files\\nodejs\\npm.cmd

Your folder may be different. If you see several folders, compare the first location for each command. If they point to different installations, check which version you intend to use before changing any settings.

### If npm.cmd is missing

Open the Node.js folder in File Explorer. Look for node.exe and npm.cmd. To see the file endings, choose View \u2192 Show \u2192 File name extensions. If the standard installation has node.exe but no npm.cmd, run the official installer again. Use Repair if available, or install again with npm selected. Adding a folder to Path cannot restore a missing file.

### If the files exist but Windows cannot find them

Try the full path first. Use the command below only if you found npm.cmd in this exact folder. Otherwise, replace the folder with your own.

$ "C:\\Program Files\\nodejs\\npm.cmd" --version

If that prints a version but npm --version fails in Command Prompt, check your user Path.

- Copy the folder address from File Explorer. Copy only the folder, leaving out npm.cmd.
- Open Start, search for \u201CEdit environment variables for your account\u201D and open it.
- Under User variables, select Path and choose Edit. If there is no Path entry, choose New, name it Path and enter the folder as its value.
- In the list of folders, choose New and paste the folder if it is missing. Keep all existing entries. For the example above, the new entry is C:\\Program Files\\nodejs without quotes.
- Click OK to close each dialog. Reopen Command Prompt and repeat the two version checks.

Only add a trusted installation folder. If a school or employer manages your PC and the settings are locked, ask the administrator for help.

## 5. Test the terminal you actually use

Suppose both checks work in Command Prompt but npm still fails inside VS Code. That tells you Windows can run npm. Save your work, exit VS Code completely, reopen it and choose Terminal \u2192 New Terminal. Run the version checks there.

If VS Code opens PowerShell and the error mentions npm.ps1 or disabled scripts, the problem is different. PowerShell found a script but its policy blocked it. On your own PC, choose Command Prompt from the terminal profile menu and open a new terminal. Leave the security policy in place.

## Common questions

### Do I need to install npm separately?

The standard Node.js installer includes it. Check the two version numbers before downloading anything else.

### Why does npm say it cannot find package.json?

If npm prints an ENOENT error naming package.json, npm is already running. Use the command below in your project folder to check for the file. If it is missing, open the folder that contains it before retrying your project command.

$ dir package.json

### Should I delete node_modules or clear the npm cache?

No. Windows needs to find npm before it can read your project or use the cache. Deleting those files will not help with this message.

### How do I know the fix worked?

Run npm --version in the same terminal that showed the original error. If it prints a version, the command is available. You can now return to your project. Only install packages from projects you trust.

## Official references

- [npm installation and version checks](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/)
- [How Windows finds files with where](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/where)
- [Microsoft\u2019s guide to environment variables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables)
- [PowerShell execution policies](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies)`,logo:"nodejs-icon",image:"",platform:"",cost:"",url:"",engine:"link",published:!0,steps:[],related:"node-setup"}]};var wo=new URL(location.href),bo=(0,Dt.createRoot)(document.getElementById("app")),Gt="tn-public-v1",F=JSON.parse(document.getElementById("snapshot").textContent);function vo(o){let{title:t,description:l,keywords:s,noindex:h,body:d}=Ft(o,wo);document.title=t;for(let[g,u]of Object.entries({description:l,keywords:s,robots:h?"noindex":"index,follow"})){let y=document.querySelector('meta[name="'+g+'"]');y&&y.setAttribute("content",u)}bo.render(d)}var ko=F.site||jt,Co=location.pathname.replace(/\/+$/,"");function Lt(o){return Array.isArray(o?.items)&&Array.isArray(o.sections)&&o.settings&&o.ads}var L;try{let o=JSON.parse(localStorage.getItem(Gt)||"null"),t=Date.now()-o?.time;o?.build===F.build&&Lt(o.site)&&t>=0&&t<864e5&&(L=o)}catch{}F.site&&(L={site:F.site,time:Date.now(),version:F.version,build:F.build});var ee=L?.site||ko;F.offline&&(ee.ads={...ee.ads,mode:"off"});var Ut=Co===F.path.replace(/\/+$/,""),zt=F.offline||L&&Date.now()-L.time<15e3,le=!zt,Re=!1;function Oe(o){vo(o),Re=!0}async function Me(o){le=!1;let t=new AbortController,l=setTimeout(()=>t.abort(),4e3);try{let s=F.build+"-r2:"+(L?.version??0),h=o?await fetch("/api/activity",{method:"POST",headers:{...o,"X-Toolnest-Catalog":"1","X-Toolnest-Have":s},mode:"same-origin",referrerPolicy:"no-referrer",keepalive:!0,signal:t.signal}):await fetch("/api/catalog",{credentials:"omit",signal:t.signal});if(!h.ok)return;let d=h.status===204&&h.headers.get("X-Toolnest-Version")===s;if(!d&&!h.headers.get("content-type")?.includes("application/json"))return;let g=d?{site:ee,version:L?.version??0}:await h.json();if(!Lt(g?.site)||!Number.isSafeInteger(g.version))return;(!Re||g.version!==(L?.version??0))&&Oe(g.site);try{localStorage.setItem(Gt,JSON.stringify({...g,build:F.build,time:Date.now()}))}catch{}}catch{}finally{clearTimeout(l),Re||Oe(ee)}}Ze(o=>le?(Me(o),!0):!1);(Ut||zt)&&Oe(ee);le&&(!Ut||document.visibilityState!=="visible"?Me():setTimeout(()=>{le&&Me()},500));
/*! Bundled license information:

qrcode.react/lib/esm/index.js:
  (**
   * @license QR Code generator library (TypeScript)
   * Copyright (c) Project Nayuki.
   * SPDX-License-Identifier: MIT
   *)
  (**
   * @license qrcode.react
   * Copyright (c) Paul O'Shannessy
   * SPDX-License-Identifier: ISC
   *)
*/
