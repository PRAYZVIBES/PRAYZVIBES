// Keep the selected language when the visitor goes back to the music.
document.querySelectorAll('header a, footer a').forEach(a=>a.addEventListener('click',()=>{
 try{localStorage.setItem('prayzvibes-language',a.hreflang||document.documentElement.lang)}catch{}
}));
