import{f as r,u as l,a,j as e,X as o}from"./index-C1nBiEin.js";import{S as n}from"./sparkles-CxMRNcNL.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],m=r("circle-alert",d);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],p=r("circle-check",x);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],y=r("info",h),b=()=>{const{t}=l(),{toasts:c,dismissToast:i}=a();return e.jsx("div",{className:"fixed top-24 right-3 z-50 flex flex-col space-y-3 w-[calc(100vw-1.5rem)] max-w-sm pointer-events-none sm:top-32 sm:right-6 sm:w-full",children:e.jsx("div",{role:"status",children:c.map(s=>e.jsxs("div",{className:`pointer-events-none p-4 rounded-xl shadow-2xl backdrop-blur-md border flex items-start gap-3.5 ${s.type==="gold"?"bg-[#1D1D1D]/95 text-white border-[#C6A56B]/40 gold-border-glow":s.type==="success"?"bg-[#1D1D1D]/95 text-white border-emerald-500/40":s.type==="error"?"bg-[#1D1D1D]/95 text-white border-rose-500/40":"bg-[#1D1D1D]/95 text-white border-neutral-700/50"}`,children:[e.jsxs("div",{className:"mt-0.5 shrink-0",children:[s.type==="gold"&&e.jsx(n,{className:"w-5 h-5 text-[#C6A56B]"}),s.type==="success"&&e.jsx(p,{className:"w-5 h-5 text-emerald-400"}),s.type==="error"&&e.jsx(m,{className:"w-5 h-5 text-rose-400"}),s.type==="info"&&e.jsx(y,{className:"w-5 h-5 text-amber-300"})]}),e.jsxs("div",{className:"flex-1 min-w-0 pr-1",children:[e.jsx("h4",{className:"text-xs font-semibold uppercase tracking-widest text-[#C6A56B] mb-0.5",children:t(s.title)}),e.jsx("p",{className:"text-sm text-neutral-200 leading-snug line-clamp-2",children:t(s.message)})]}),e.jsx("button",{onClick:()=>i(s.id),className:"pointer-events-auto text-neutral-400 hover:text-white transition-colors p-1 -mr-1 -mt-1 rounded-lg","aria-label":t("Dismiss notification"),children:e.jsx(o,{className:"w-4 h-4"})})]},s.id))})})};export{b as ToastContainer};
