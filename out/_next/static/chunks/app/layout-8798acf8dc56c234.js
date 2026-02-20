(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[185],{64758:function(e,t,r){Promise.resolve().then(r.t.bind(r,58877,23)),Promise.resolve().then(r.bind(r,11691)),Promise.resolve().then(r.bind(r,37422)),Promise.resolve().then(r.t.bind(r,73247,23))},11691:function(e,t,r){"use strict";r.d(t,{Header:function(){return o}});var n=r(57437);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let a=(0,r(78030).Z)("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var i=r(52022),l=r(83102),s=r(2265),c=r(16463);function o(){let[e,t]=(0,s.useState)(""),r=(0,c.useRouter)();return(0,n.jsx)("header",{className:"sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",children:(0,n.jsxs)("div",{className:"container flex h-16 items-center gap-4 px-4 lg:px-8",children:[(0,n.jsx)("form",{onSubmit:t=>{t.preventDefault(),e.trim()&&r.push("/products?q=".concat(encodeURIComponent(e.trim())))},className:"flex-1 max-w-lg",children:(0,n.jsxs)("div",{className:"relative",children:[(0,n.jsx)(a,{className:"absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"}),(0,n.jsx)(l.I,{type:"search",placeholder:"搜索溯源码、批次号、产品名...",value:e,onChange:e=>t(e.target.value),className:"pl-10"})]})}),(0,n.jsx)("div",{className:"flex items-center gap-4",children:(0,n.jsxs)("div",{className:"flex items-center gap-2 text-sm text-muted-foreground",children:[(0,n.jsx)(i.Z,{className:"h-4 w-4"}),(0,n.jsx)("span",{children:"管理员"})]})})]})})}},37422:function(e,t,r){"use strict";r.d(t,{Sidebar:function(){return p}});var n=r(57437),a=r(87138),i=r(16463),l=r(78030);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let s=(0,l.Z)("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);var c=r(67524);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let o=(0,l.Z)("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]),d=(0,l.Z)("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);var u=r(74697);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let h=(0,l.Z)("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);var f=r(37440),m=r(2265);let x=[{href:"/dashboard",label:"总览",icon:s},{href:"/products",label:"产品批次",icon:c.Z},{href:"/map",label:"地图",icon:o},{href:"/analytics",label:"统计分析",icon:d}];function p(){let e=(0,i.usePathname)(),[t,r]=(0,m.useState)(!1);return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("button",{className:"lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-primary text-primary-foreground",onClick:()=>r(!t),children:t?(0,n.jsx)(u.Z,{className:"h-5 w-5"}):(0,n.jsx)(h,{className:"h-5 w-5"})}),(0,n.jsx)("aside",{className:(0,f.cn)("fixed left-0 top-0 z-40 h-screen w-64 bg-card border-r transition-transform lg:translate-x-0",t?"translate-x-0":"-translate-x-full lg:translate-x-0"),children:(0,n.jsxs)("div",{className:"h-full px-4 py-6",children:[(0,n.jsxs)("div",{className:"mb-8",children:[(0,n.jsx)("h1",{className:"text-xl font-bold text-primary",children:"农业溯源系统"}),(0,n.jsx)("p",{className:"text-sm text-muted-foreground mt-1",children:"Agricultural Traceability"})]}),(0,n.jsx)("nav",{className:"space-y-2",children:x.map(t=>{let i=t.icon,l=e===t.href||e.startsWith(t.href+"/");return(0,n.jsxs)(a.default,{href:t.href,onClick:()=>r(!1),className:(0,f.cn)("flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",l?"bg-primary text-primary-foreground":"text-muted-foreground hover:bg-accent hover:text-accent-foreground"),children:[(0,n.jsx)(i,{className:"h-5 w-5"}),(0,n.jsx)("span",{className:"font-medium",children:t.label})]},t.href)})})]})}),t&&(0,n.jsx)("div",{className:"lg:hidden fixed inset-0 bg-black/50 z-30",onClick:()=>r(!1)})]})}},83102:function(e,t,r){"use strict";r.d(t,{I:function(){return l}});var n=r(57437),a=r(2265),i=r(37440);let l=a.forwardRef((e,t)=>{let{className:r,type:a,...l}=e;return(0,n.jsx)("input",{type:a,className:(0,i.cn)("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",r),ref:t,...l})});l.displayName="Input"},37440:function(e,t,r){"use strict";r.d(t,{cn:function(){return i},o:function(){return s},p:function(){return l}});var n=r(44839),a=r(96164);function i(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];return(0,a.m6)((0,n.W)(t))}function l(e){return new Date(e).toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"})}function s(e){return new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}},78030:function(e,t,r){"use strict";r.d(t,{Z:function(){return c}});var n=r(2265);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let a=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),i=function(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];return t.filter((e,t,r)=>!!e&&r.indexOf(e)===t).join(" ")};/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let s=(0,n.forwardRef)((e,t)=>{let{color:r="currentColor",size:a=24,strokeWidth:s=2,absoluteStrokeWidth:c,className:o="",children:d,iconNode:u,...h}=e;return(0,n.createElement)("svg",{ref:t,...l,width:a,height:a,stroke:r,strokeWidth:c?24*Number(s)/Number(a):s,className:i("lucide",o),...h},[...u.map(e=>{let[t,r]=e;return(0,n.createElement)(t,r)}),...Array.isArray(d)?d:[d]])}),c=(e,t)=>{let r=(0,n.forwardRef)((r,l)=>{let{className:c,...o}=r;return(0,n.createElement)(s,{ref:l,iconNode:t,className:i("lucide-".concat(a(e)),c),...o})});return r.displayName="".concat(e),r}},67524:function(e,t,r){"use strict";r.d(t,{Z:function(){return n}});/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let n=(0,r(78030).Z)("Package",[["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]])},52022:function(e,t,r){"use strict";r.d(t,{Z:function(){return n}});/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let n=(0,r(78030).Z)("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]])},74697:function(e,t,r){"use strict";r.d(t,{Z:function(){return n}});/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let n=(0,r(78030).Z)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])},58877:function(){},73247:function(e){e.exports={style:{fontFamily:"'__Inter_892d80', '__Inter_Fallback_892d80'",fontStyle:"normal"},className:"__className_892d80"}}},function(e){e.O(0,[569,868,291,971,23,744],function(){return e(e.s=64758)}),_N_E=e.O()}]);