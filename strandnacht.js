addEventListener('load',()=>{
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),drop=s=>all(s).forEach(e=>e.remove()),html=(s,v)=>{if(q(s))q(s).innerHTML=v};
document.documentElement.classList.add('pv-dec');
const open='https://www.instagram.com/prayzvibes/reel/',sal='/images/artist-live-salzburg-13s55-e11f9305ea66.jpg';
const link=(url,label)=>'<a class="dec-link" href="'+url+'">'+label+'</a>';
const hero=q('#artist-intro'),sample=q('[data-native-preview]'), eden=q('#top');
if(!hero||!sample||!eden)return;
eden.before(hero);
hero.className='dec-hero';hero.innerHTML='<div class="dec-intro"><img class="dec-mark" src="/images/atelier-v29/hero-sprayed-original-palette-960.webp" alt="PRAYZVIBES"><p class="dec-eyebrow">Eine Stimme, eine schwarze Gitarre.<br>Rhythmus unter den Füßen.</p><h1>Zuhause im<br>Unterwegssein.</h1><p>Indie-Folk aus Bayern, auf der Straße gewachsen – auf Englisch, Französisch und Deutsch.</p><div class="dec-listen"></div><div class="dec-actions">'+link('https://listen.music-hub.com/rAGDlw','Transience anhören')+link('#live-preview','Live')+'</div></div><figure class="dec-print"><img src="'+sal+'" alt="PRAYZ singt und spielt Gitarre in Salzburg"><figcaption>Salzburg · Straßenaufnahme</figcaption></figure>';
hero.setAttribute('aria-label','PRAYZVIBES');hero.removeAttribute('aria-labelledby');q('.dec-listen').append(sample);
drop('#journey,.pv-room-rail,.pv-eden-artist,.pv-thailand-atelier,.pv-story__copy .av-memory,.pv-story__copy .pv-portrait-sign,.pv-story__copy .pv-graffiti');
for(const nav of all('.main-nav,nav[aria-label="Mobile Navigation"]')){const a=document.createElement('a');a.href='/de/wellbeing/';a.textContent='Wellbeing';nav.insertBefore(a,[...nav.children].find(e=>e.textContent.includes('Dabeibleiben'))||null)}
q('#pv-eden-title')?.insertAdjacentHTML('afterend','<div class="dec-actions">'+link(open+'DgdZkN3N7qn/','Chances · live in Sri Lanka ansehen')+'</div>');
html('#pv-mountain-title','Manchmal braucht es einfach einen anderen Blick.');
html('#pv-story-title','Vom Keller bis unter die Dachbalken.');
html('.pv-story__copy h2 + p','Bei einem Picknick auf einem Hügel lief Bob Marleys <i>Redemption Song</i>. Das Gefühl, das ich damals hatte, ist mir bis heute geblieben.<br><br>Jahre später entstanden meine ersten Songs im Keller, nur mit Stimme und Gitarre. Heute nehme ich meine Musik im eigenen Atelier unter dem Dach auf.');
const story=q('.pv-story__portrait');if(story){story.className='dec-portrait';story.innerHTML='<img src="/images/strandnacht/laterne.webp" alt="Am Strand von Sri Lanka, mit offenen Armen und der Laterne in der Hand"><small>Sri Lanka · am Meer</small>'}
q('#thought-listen-deeply .pv-thought__body')?.insertAdjacentHTML('beforeend',link(open+'DgdRUjgtPgN/','Gemeinsames Musizieren im Ashram'));
q('#live-preview')?.insertAdjacentHTML('afterend','<section class="dec-well"><div><p class="dec-eyebrow">Sri Lanka</p><h2>Wellbeing</h2><p>Neben der Musik beschäftige ich mich mit Meditation, Klang und Ayurveda.</p>'+link('/de/wellbeing/','Wellbeing entdecken')+'</div><a href="/de/wellbeing/"><img src="/images/strandnacht/hand-aufs-herz.webp" loading="lazy" alt="Porträt in Sri Lanka, eine Hand auf dem Herzen"></a></section>');
q('#pv-professional-title')?.insertAdjacentHTML('afterend','<blockquote lang="en">“You can hear the intended closeness between performer and listener, rather than a heavily mediated studio persona.”<br>'+link('https://avolamag.com/prayzvibes-finds-meaning-in-the-passing-on-transience/','AVOLA · Transience')+'</blockquote>');
 if(!q('a[href*="fourthwall"]'))q('.dec-well')?.insertAdjacentHTML('afterend','<section id="shop" class="dec-well"><div><p class="dec-eyebrow">Living Charge · Kollektion</p><h2>Vier Zeichen zum Mitnehmen.</h2>'+link('https://prayzvibes-shop.fourthwall.com/collections/all','Kollektion bei Fourthwall entdecken')+'</div><img loading="lazy" src="/images/prayz-merch-detail-handlebar-2026.webp" alt="Detail der SEE CLEARLY Cap"></section>');
 if(!q('#support'))q('#epk')?.insertAdjacentHTML('beforebegin','<section id="support" class="dec-support"><h2>Unterstütze meine Musik.</h2><p>Zuhören, einen Song teilen oder bei einem Konzert vorbeikommen – all das hilft mir, unabhängig Musik zu machen.</p>'+link('/de/pages/support.html','PRAYZVIBES unterstützen')+'</section>');
 if(!q('img[src*="louis-drum"]'))q('#support')?.insertAdjacentHTML('beforebegin','<aside class="dec-louis"><img src="/images/louis-drum-and-bass-2012-2022.webp" loading="lazy" alt="Louis"><div><small>Studio-Legende</small><h3>Louis aka „Drum and Bass“</h3><p>2012–2022 · bleibt Teil des Rhythmus.</p></div></aside>');
 if(!q('#music a[href*="bandcamp"]'))q('#music .pv-actions')?.insertAdjacentHTML('beforeend',link('https://prayzvibes.bandcamp.com/album/prayzvibes-transience','Auf Bandcamp entdecken'));
 all('a[href="#journey"]').forEach(a=>a.href='#artist-intro');
all('a[href="#top"]').forEach(a=>a.href='#artist-intro');
const media='/images/strandnacht/';
const mark=q('.dec-mark');if(mark&&q('#songbook .clarity-songbook__inside')){mark.alt='';q('#songbook .clarity-songbook__inside').append(mark)}else mark?.remove();
const film=(key,title,caption,reel)=>'<a id="film-'+key+'" class="dec-take" href="'+open+reel+'/" target="_blank" rel="noopener noreferrer" aria-label="'+title+' · '+caption+' – Reel auf Instagram ansehen"><span class="dec-still"><img src="'+media+key+'.webp" alt=""><i aria-hidden="true"></i></span><span class="dec-take-copy"><strong>'+title+'</strong><small>'+caption+'</small></span></a>';
q('.dec-print').outerHTML='<div class="dec-sessions"><p class="dec-takes-label">Reels auf Instagram</p>'+film('hangtime','Open Mic Sri Lanka','Live im Hangtime','DgdZkN3N7qn')+film('ashram','Im Ashram','Gemeinsame Session','DgdRUjgtPgN')+'</div>';
const lamp=q('.dec-portrait img');if(lamp)lamp.src=media+'laterne.webp?v=stoff-2';
q('#living-charge .pv-thoughts__windows')?.insertAdjacentHTML('afterend','<figure class="dec-shore-note"><img loading="lazy" src="'+media+'begegnung.webp?v=stoff-2" width="935" height="1210" alt="Zwei Menschen stehen einander am Ufer mit gefalteten Händen gegenüber."><figcaption>Eine Begegnung am Meer · Sri Lanka</figcaption></figure>');
// Reuse the working track explorer, booking links and forms; compose one reading order.
const music=q('#music'), tracks=q('.pv-tracklist'), actions=q('#music .pv-actions'), listen=q('#watch .pv-social-video-links a'), releases=document.createElement('div');
hero.after(releases);releases.className='dec-records';
releases.append(music,eden);
const sleeve=(img,alt)=>'<img class="dec-sleeve" loading="lazy" src="'+img+'" alt="'+alt+'">';
const field=q('.pv-release__field'),songArt='/images/transience-logo-web.webp';
music.className='dec-record';music.innerHTML='<header>'+sleeve(songArt,'Transience · EP-Cover')+'<div><small>EP · jetzt hören</small><h2 id="pv-release-title">Transience</h2></div></header><p>Vier Songs über Perspektive, Erinnerung, Mut und Loslassen.</p>';
music.append(tracks,actions);
if(field){const art=document.createElement('details');art.className='dec-archive';art.innerHTML='<summary>Die schwarze Gitarre im Kornfeld</summary>';art.append(field);music.append(art)}
const video=q('#watch'),poster=q('#watch .video-consent img');if(poster&&listen){const clip=document.createElement('a');clip.id='watch';clip.className='dec-song-film';clip.href=listen.href;clip.innerHTML='<span>▶　Mountain Day ansehen · 0:24</span>';clip.prepend(poster);music.append(clip);video.remove()}
const edenTracks=q('.pv-eden-tracklist');eden.className='dec-record';eden.innerHTML='<header>'+sleeve('/images/leden-cover-1600.jpg','L’ÉDEN · Originalcover')+'<div><small>EP · in Arbeit</small><h2 id="pv-eden-title">L’ÉDEN</h2></div></header><p>Vier neue Songs und zwei Bonusversionen auf Französisch.</p>';eden.append(edenTracks);eden.insertAdjacentHTML('beforeend','<div class="dec-actions">'+link(open+'DgdZkN3N7qn/','Chances · live in Sri Lanka')+link('#next-release','Release-Update erhalten')+'</div>');
drop('.pv-trust-strip,.clarity-newsletter-heading');
releases.after(q('#live-preview'));q('#live-preview .pv-actions')?.insertAdjacentHTML('beforeend',link('pages/epk.html','Presse & EPK'));
const well=q('.dec-well'),portrait=q('.dec-portrait');if(well&&portrait){well.before(portrait);portrait.classList.add('dec-shore');portrait.insertAdjacentHTML('afterbegin','<div><p class="dec-eyebrow">Sri Lanka · am Meer</p><h2>Unterwegs.</h2>'+link(open+'Dgb_DsdoImP/','Aus dem Tuk-Tuk · Reisebeitrag ansehen')+'</div>');portrait.querySelector('small')?.remove();q('#about').after(portrait);q('#living-charge').after(well);well.after(q('#shop'))}
html('#pv-next-release-title + p','Neue Songs und Live-Termine schicke ich dir gerne per Mail.');
if(well){const copy=well.querySelector('div');copy.innerHTML='<p class="dec-eyebrow">Ebermannstadt · Fränkische Schweiz</p><h2>Wellbeing</h2><p>In Ebermannstadt plane ich einen Raum für ayurvedische Ölmassage, Klang und Meditation. Dort sollen meine Instrumente neben der Massageliege Platz finden.</p>'+link('/de/wellbeing/','Zum Angebot und zur persönlichen Anfrage');well.querySelector('img').src='/images/strandnacht/hand-aufs-herz.webp?v=abend3'}
html('#pv-thoughts-title','Lebende Ladung');
html('#living-charge .pv-thoughts__intro .pv-kicker','Living Charge');
html('#pv-thoughts-title + p','Auch ein leises Zeichen kann durchdringen. Öffne eines der vier Zeichen.');
q('#living-charge .pv-studio-draft-label')?.remove();
q('#living-charge')?.classList.add('dec-signs-spread');
if(well){well.querySelector('a>img')?.parentElement.remove();well.classList.add('dec-well-pause');const lead=well.querySelector('div'),text=lead.querySelector('p:not(.dec-eyebrow)'),action=lead.querySelector('a');const note=document.createElement('div');note.className='dec-well-note';note.append(text,action);well.append(note)}
// The two live takes sit inside the photograph, not in a separate feed.
const sessions=hero.querySelector('.dec-sessions');
if(lamp&&sessions&&portrait){
 const travel=portrait.querySelector('a');if(travel)q('.pv-story__copy')?.append(travel);
 lamp.className='dec-opening-photo';lamp.fetchPriority='high';lamp.alt='PRAYZ am Meer in Sri Lanka, die Arme geöffnet, eine leuchtende Laterne in der Hand.';
 hero.append(lamp);portrait.remove();hero.classList.add('dec-night');
 hero.querySelector('.dec-intro').before(sessions);sessions.classList.add('dec-live-takes');sessions.setAttribute('role','group');sessions.setAttribute('aria-label','Live-Aufnahmen auf Instagram');
}
q('.site-footer .footer-brand + p:not(.pv-footer-signature)')?.remove();
const supportAction=q('#support a[href$="support.html"]');if(supportAction){supportAction.href='https://prayzvibes.bandcamp.com/album/prayzvibes-transience';supportAction.textContent='Transience auf Bandcamp unterstützen'}
q('#epk .pv-professional__intro .pv-actions')?.insertAdjacentHTML('beforeend',link('/downloads/PRAYZVIBES-One-Sheet-2026-09.pdf','Kurzprofil als PDF · Englisch'));

});
