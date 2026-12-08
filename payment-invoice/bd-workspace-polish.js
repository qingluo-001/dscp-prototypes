(function(){'use strict';
const classes=n=>{let c=n&&n.data&&n.data.class;return typeof c==='string'?c.split(/\s+/):Array.isArray(c)?c:[]},has=(n,c)=>classes(n).includes(c),text=n=>!n?'':n.text||((n.componentOptions&&n.componentOptions.children)||n.children||[]).map(text).join('');
window.BDWorkspacePolish=function(root,vm,h){
let workspace=null,heading=null;
function walk(n){if(!n||typeof n!=='object')return;if(has(n,'workspace-nav'))workspace=n;if(has(n,'heading')&&!heading)heading=n;(n.children||[]).forEach(walk)}walk(root);
if(!heading)return;
let nav=(workspace&&workspace.children||[]).filter(n=>n&&n.componentOptions&&(text(n)!=='Invoices')&&!(['invoices','companies'].includes(vm.tab)&&text(n)==='Invoice issuers')),original=heading.children||[],existing=[];
original.forEach(n=>{if(has(n,'actions'))existing.push(...(n.children||[]));else if(n&&n.componentOptions)existing.push(n)});
let primary=existing.filter(n=>text(n)==='Create invoice'),others=existing.filter(n=>text(n)!=='Create invoice');
heading.data=heading.data||{};if(vm.tab==='invoices')heading.data.class='heading invoice-list-actions-only';heading.children=[...original.filter(n=>!has(n,'actions')&&!(n&&n.componentOptions)),h('div',{class:'actions bd-page-actions',attrs:{'aria-label':'Invoice workspace actions'}},[...others,...nav,...primary].filter((n,index,arr)=>arr.findIndex(x=>text(x)===text(n))===index))];
function clean(n){if(!n||typeof n!=='object')return;if(n.children)n.children=n.children.filter(c=>!has(c,'workspace-nav')&&!has(c,'list-context')&&!(has(c,'notice')&&has(c,'warning')));(n.children||[]).forEach(clean)}clean(root);
root.data=root.data||{};root.data.class=[...classes(root),'bd-polished-workspace'];window.BDResponsive.transform(root,vm,h);
};})();
