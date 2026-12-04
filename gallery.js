(() => {
 const items = [...document.querySelectorAll('.gallery-tile')];
 const panel = document.querySelector('#gallery-viewer');
 if (!items.length || typeof panel?.showModal !== 'function') return;
 const full = document.querySelector('#gallery-full');
 const title = document.querySelector('#gallery-caption');
 let index = 0, start = null, opener = null;
 function select(n) {
   index = (n + items.length) % items.length;
   const a = items[index];
   full.alt = a.querySelector('img').alt;
   full.src = a.href;
   title.textContent = a.dataset.caption + ' · ' + (index + 1) + ' / ' + items.length;
 }
 items.forEach((item, i) => item.addEventListener('click', (event) => {
   if(event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
   event.preventDefault();opener = item;select(i);panel.showModal();
 }));
 document.querySelector('#gallery-next').addEventListener('click', () => select(index + 1));
 document.querySelector('#gallery-prev').addEventListener('click', () => select(index - 1));
 document.querySelector('#gallery-close').addEventListener('click', () => panel.close());
 panel.addEventListener('close', () => {start = null;opener?.focus();});
 panel.addEventListener('click', e => {if(e.target === panel) panel.close();});
 panel.addEventListener('keydown', e => {
   if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
     e.preventDefault();select(index + (e.key === 'ArrowLeft' ? -1 : 1));
   }
 });
 full.addEventListener('touchstart', e => {
   start = e.touches.length === 1 ? e.touches[0].clientX : null;
 }, {passive:true});
 full.addEventListener('touchend', e => {
   if(start === null || !e.changedTouches.length) return;
   const dx = e.changedTouches[0].clientX - start;start = null;
   if(Math.abs(dx) >= 42) select(index + (dx < 0 ? 1 : -1));
 }, {passive:true});
})();
