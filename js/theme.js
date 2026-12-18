'use strict';
(()=>{
 const key='cookmate:theme', root=document.documentElement;
 let theme='light';
 try{theme=localStorage.getItem(key)==='dark'?'dark':'light'}catch{}
 function apply(next){
  theme=next;
  root.dataset.theme=theme;
  root.style.colorScheme=theme;
  const toggle=document.querySelector('[data-theme-toggle]');
  if(toggle){
   toggle.setAttribute('aria-checked',String(theme==='dark'));
   toggle.querySelector('.theme-icon').textContent=theme==='dark'?'☀':'☾';
  }
 }
 apply(theme);
 document.addEventListener('click',e=>{
  const toggle=e.target.closest?.('[data-theme-toggle]');
  if(!toggle)return;
  const next=theme==='dark'?'light':'dark';
  apply(next);
  localStorage.setItem(key,next);
 });
})();
