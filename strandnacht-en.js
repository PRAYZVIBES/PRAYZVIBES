addEventListener('load',()=>{
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),drop=s=>all(s).forEach(e=>e.remove()),html=(s,v)=>{if(q(s))q(s).innerHTML=v};
document.documentElement.classList.add('pv-dec');
const open='https://www.instagram.com/prayzvibes/reel/',sal='/images/artist-live-salzburg-13s55-e11f9305ea66.jpg';
const link=(url,label)=>'<a class="dec-link" href="'+url+'">'+label+'</a>';
const hero=q('#artist-intro'),sample=q('[data-native-preview]'), eden=q('#top');
if(!hero||!sample||!eden)return;
eden.before(hero);
hero.className='dec-hero';hero.innerHTML='<div class="dec-intro"><img class="dec-mark" src="/images/atelier-v29/hero-sprayed-original-palette-960.webp" alt="PRAYZVIBES"><p class="dec-eyebrow">One voice. A black guitar.<br>A rhythm underfoot.</p><h1>At home<br>along the way.</h1><p>Indie folk from Bavaria, shaped by playing on the street. Sung in English, French and German.</p><div class="dec-listen"></div><div class="dec-actions">'+link('https://listen.music-hub.com/rAGDlw','Listen to Transience')+link('#live-preview','Live')+'</div></div><figure class="dec-print"><img src="'+sal+'" alt="PRAYZ singing and playing guitar in Salzburg"><figcaption>Salzburg · street recording</figcaption></figure>';
hero.setAttribute('aria-label','PRAYZVIBES');hero.removeAttribute('aria-labelledby');q('.dec-listen').append(sample);
drop('#journey,.pv-room-rail,.pv-eden-artist,.pv-thailand-atelier,.pv-story__copy .av-memory,.pv-story__copy .pv-portrait-sign,.pv-story__copy .pv-graffiti');
for(const nav of all('.main-nav,#mobile-menu nav')){const a=document.createElement('a');a.href='/wellbeing/';a.textContent='Wellbeing';nav.insertBefore(a,[...nav.children].find(e=>e.getAttribute('href')==='#next-release')||null)}
q('#pv-eden-title')?.insertAdjacentHTML('afterend','<div class="dec-actions">'+link(open+'DgdZkN3N7qn/','Watch Chances live in Sri Lanka')+'</div>');
html('#pv-mountain-title','Sometimes a different view is enough.');
html('#pv-story-title','From the cellar to the rafters.');
html('.pv-story__copy h2 + p','Someone put on Bob Marley’s <i>Redemption Song</i> at a picnic on a hill. I still remember how I felt hearing it there.<br><br>Years later I wrote my first songs in the cellar, just my voice and a guitar. These days I record in my own studio up in the rafters.');
const story=q('.pv-story__portrait');if(story){story.className='dec-portrait';story.innerHTML='<img src="/images/strandnacht/laterne.webp" alt="On a beach in Sri Lanka, arms open, lantern in hand"><small>Sri Lanka · by the sea</small>'}
q('#thought-listen-deeply .pv-thought__body')?.insertAdjacentHTML('beforeend',link(open+'DgdRUjgtPgN/','Playing together at the ashram'));
q('#live-preview')?.insertAdjacentHTML('afterend','<section class="dec-well"><div><p class="dec-eyebrow">Sri Lanka</p><h2>Wellbeing</h2><p>Alongside music, I spend time exploring meditation, sound and Ayurveda.</p>'+link('/wellbeing/','Explore wellbeing')+'</div><a href="/wellbeing/"><img src="/images/strandnacht/hand-aufs-herz.webp" loading="lazy" alt="Portrait in Sri Lanka, one hand over my heart"></a></section>');
q('#pv-professional-title')?.insertAdjacentHTML('afterend','<blockquote lang="en">“You can hear the intended closeness between performer and listener, rather than a heavily mediated studio persona.”<br>'+link('https://avolamag.com/prayzvibes-finds-meaning-in-the-passing-on-transience/','AVOLA · Transience')+'</blockquote>');
 if(!q('a[href*="fourthwall"]'))q('.dec-well')?.insertAdjacentHTML('afterend','<section id="shop" class="dec-well"><div><p class="dec-eyebrow">Living Charge · collection</p><h2>Four signs to carry with you.</h2>'+link('https://prayzvibes-shop.fourthwall.com/collections/all','See the collection on Fourthwall')+'</div><img loading="lazy" src="/images/prayz-merch-detail-handlebar-2026.webp" alt="Detail of the SEE CLEARLY cap"></section>');
 if(!q('#support'))q('#epk')?.insertAdjacentHTML('beforebegin','<section id="support" class="dec-support"><h2>Support my music.</h2><p>Listening, sharing a song or coming to a show helps me keep making music independently.</p>'+link('/pages/support.html','Support PRAYZVIBES')+'</section>');
 if(!q('img[src*="louis-drum"]'))q('#support')?.insertAdjacentHTML('beforebegin','<aside class="dec-louis"><img src="/images/louis-drum-and-bass-2012-2022.webp" loading="lazy" alt="Louis"><div><small>Studio legend</small><h3>Louis, aka “Drum and Bass”</h3><p>2012–2022 · still part of the rhythm.</p></div></aside>');
 if(!q('#music a[href*="bandcamp"]'))q('#music .pv-actions')?.insertAdjacentHTML('beforeend',link('https://prayzvibes.bandcamp.com/album/prayzvibes-transience','Listen on Bandcamp'));
 all('a[href="#journey"]').forEach(a=>a.href='#artist-intro');
all('a[href="#top"]').forEach(a=>a.href='#artist-intro');
const media='/images/strandnacht/';
const mark=q('.dec-mark');if(mark&&q('#songbook .clarity-songbook__inside')){mark.alt='';q('#songbook .clarity-songbook__inside').append(mark)}else mark?.remove();
const film=(key,title,caption,reel)=>'<a id="film-'+key+'" class="dec-take" href="'+open+reel+'/" target="_blank" rel="noopener noreferrer" aria-label="'+title+' · '+caption+' – watch the reel on Instagram"><span class="dec-still"><img src="'+media+key+'.webp" alt=""><i aria-hidden="true"></i></span><span class="dec-take-copy"><strong>'+title+'</strong><small>'+caption+'</small></span></a>';
q('.dec-print').outerHTML='<div class="dec-sessions"><p class="dec-takes-label">Reels on Instagram</p>'+film('hangtime','Open Mic Sri Lanka','Live at Hangtime','DgdZkN3N7qn')+film('ashram','At the ashram','Playing together','DgdRUjgtPgN')+'</div>';
const lamp=q('.dec-portrait img');if(lamp)lamp.src=media+'laterne.webp?v=stoff-2';
q('#living-charge .pv-thoughts__windows')?.insertAdjacentHTML('afterend','<figure class="dec-shore-note"><img loading="lazy" src="'+media+'begegnung.webp?v=stoff-2" width="935" height="1210" alt="Two people facing each other at the water’s edge, palms together."><figcaption>A meeting by the sea · Sri Lanka</figcaption></figure>');
// Reuse the working track explorer, booking links and forms; compose one reading order.
const music=q('#music'), tracks=q('.pv-tracklist'), actions=q('#music .pv-actions'), listen=q('#watch .pv-social-video-links a'), releases=document.createElement('div');
hero.after(releases);releases.className='dec-records';
releases.append(music,eden);
const sleeve=(img,alt)=>'<img class="dec-sleeve" loading="lazy" src="'+img+'" alt="'+alt+'">';
const field=q('.pv-release__field'),songArt='/images/transience-logo-web.webp';
music.className='dec-record';music.innerHTML='<header>'+sleeve(songArt,'Transience · EP cover')+'<div><small>EP · out now</small><h2 id="pv-release-title">Transience</h2></div></header><p>Four songs about perspective, memory, courage and letting go.</p>';
music.append(tracks,actions);
if(field){const art=document.createElement('details');art.className='dec-archive';art.innerHTML='<summary>The black guitar in the cornfield</summary>';art.append(field);music.append(art)}
const video=q('#watch'),poster=q('#watch .video-consent img');if(poster&&listen){const clip=document.createElement('a');clip.id='watch';clip.className='dec-song-film';clip.href=listen.href;clip.innerHTML='<span>▶　Watch Mountain Day · 0:24</span>';clip.prepend(poster);music.append(clip);video.remove()}
const edenTracks=q('.pv-eden-tracklist');eden.className='dec-record';eden.innerHTML='<header>'+sleeve('/images/leden-cover-1600.jpg','L’ÉDEN · original artwork')+'<div><small>EP · in the making</small><h2 id="pv-eden-title">L’ÉDEN</h2></div></header><p>Four new songs and two bonus versions in French.</p>';eden.append(edenTracks);eden.insertAdjacentHTML('beforeend','<div class="dec-actions">'+link(open+'DgdZkN3N7qn/','Chances · live in Sri Lanka')+link('#next-release','Get release updates')+'</div>');
drop('.pv-trust-strip,.clarity-newsletter-heading');
releases.after(q('#live-preview'));q('#live-preview .pv-actions')?.insertAdjacentHTML('beforeend',link('pages/epk.html','Press kit'));
const well=q('.dec-well'),portrait=q('.dec-portrait');if(well&&portrait){well.before(portrait);portrait.classList.add('dec-shore');portrait.insertAdjacentHTML('afterbegin','<div><p class="dec-eyebrow">Sri Lanka · by the sea</p><h2>On the road.</h2>'+link(open+'Dgb_DsdoImP/','From the tuk-tuk · watch the travel clip')+'</div>');portrait.querySelector('small')?.remove();q('#about').after(portrait);q('#living-charge').after(well);well.after(q('#shop'))}
html('#pv-next-release-title + p','I’ll email you when there’s a new song or a show coming up.');
if(well){const copy=well.querySelector('div');copy.innerHTML='<p class="dec-eyebrow">Ebermannstadt · Franconian Switzerland</p><h2>Wellbeing</h2><p>I’m planning a space in Ebermannstadt for Ayurvedic oil massage, sound and meditation. There’ll be room for my instruments alongside the massage table.</p>'+link('/wellbeing/','Explore wellbeing and get in touch');well.querySelector('img').src='/images/strandnacht/hand-aufs-herz.webp?v=abend3'}
html('#pv-thoughts-title','Living Charge');
html('#living-charge .pv-thoughts__intro .pv-kicker','Living Charge');
html('#pv-thoughts-title + p','Even a quiet sign can reach you. Open one of the four.');
q('#living-charge .pv-studio-draft-label')?.remove();
q('#living-charge')?.classList.add('dec-signs-spread');
if(well){well.querySelector('a>img')?.parentElement.remove();well.classList.add('dec-well-pause');const lead=well.querySelector('div'),text=lead.querySelector('p:not(.dec-eyebrow)'),action=lead.querySelector('a');const note=document.createElement('div');note.className='dec-well-note';note.append(text,action);well.append(note)}
// The two live takes sit inside the photograph, not in a separate feed.
const sessions=hero.querySelector('.dec-sessions');
if(lamp&&sessions&&portrait){
 const travel=portrait.querySelector('a');if(travel)q('.pv-story__copy')?.append(travel);
 lamp.className='dec-opening-photo';lamp.fetchPriority='high';lamp.alt='PRAYZ by the sea in Sri Lanka, arms open, holding a glowing lantern.';
 hero.append(lamp);portrait.remove();hero.classList.add('dec-night');
 hero.querySelector('.dec-intro').before(sessions);sessions.classList.add('dec-live-takes');sessions.setAttribute('role','group');sessions.setAttribute('aria-label','Live performances on Instagram');
}
q('.site-footer .footer-brand + p:not(.pv-footer-signature)')?.remove();
const supportAction=q('#support a[href$="support.html"]');if(supportAction){supportAction.href='https://prayzvibes.bandcamp.com/album/prayzvibes-transience';supportAction.textContent='Support Transience on Bandcamp'}
q('#epk .pv-professional__intro .pv-actions')?.insertAdjacentHTML('beforeend',link('/downloads/PRAYZVIBES-One-Sheet-2026-09.pdf','Artist one-sheet · PDF'));

});
