addEventListener('load',()=>{
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),drop=s=>all(s).forEach(e=>e.remove()),html=(s,v)=>{if(q(s))q(s).innerHTML=v};
document.documentElement.classList.add('pv-dec');
const open='https://www.instagram.com/prayzvibes/reel/',sal='/images/artist-live-salzburg-13s55-e11f9305ea66.jpg';
const link=(url,label)=>'<a class="dec-link" href="'+url+'">'+label+'</a>';
const hero=q('#artist-intro'),sample=q('[data-native-preview]'), eden=q('#top');
if(!hero||!sample||!eden)return;
eden.before(hero);
hero.className='dec-hero';hero.innerHTML='<div class="dec-intro"><img class="dec-mark" src="/images/atelier-v29/hero-sprayed-original-palette-960.webp" alt="PRAYZVIBES"><p class="dec-eyebrow">Une voix, une guitare noire.<br>Le rythme sous les pas.</p><h1>Chez soi,<br>en chemin.</h1><p>Un indie folk né en Bavière, nourri par la rue. En anglais, en français et en allemand.</p><div class="dec-listen"></div><div class="dec-actions">'+link('https://listen.music-hub.com/rAGDlw','Écouter Transience')+link('#live-preview','Live')+'</div></div><figure class="dec-print"><img src="'+sal+'" alt="PRAYZ chante et joue de la guitare à Salzbourg"><figcaption>Salzbourg · dans la rue</figcaption></figure>';
hero.setAttribute('aria-label','PRAYZVIBES');hero.removeAttribute('aria-labelledby');q('.dec-listen').append(sample);
drop('#journey,.pv-room-rail,.pv-eden-artist,.pv-thailand-atelier,.pv-story__copy .av-memory,.pv-story__copy .pv-portrait-sign,.pv-story__copy .pv-graffiti');
for(const nav of all('.main-nav,#mobile-menu nav')){const a=document.createElement('a');a.href='/fr/wellbeing/';a.textContent='Bien-être';nav.insertBefore(a,[...nav.children].find(e=>e.getAttribute('href')==='#next-release')||null)}
q('#pv-eden-title')?.insertAdjacentHTML('afterend','<div class="dec-actions">'+link(open+'DgdZkN3N7qn/','Voir Chances en live au Sri Lanka')+'</div>');
html('#pv-mountain-title','Parfois, il suffit de changer de regard.');
html('#pv-story-title','De la cave à l’atelier sous les toits.');
html('.pv-story__copy h2 + p','Lors d’un pique-nique sur une colline, quelqu’un a mis <i>Redemption Song</i> de Bob Marley. Je me souviens encore de ce que j’ai ressenti ce jour-là.<br><br>Des années plus tard, j’ai écrit mes premières chansons à la cave, avec ma voix et une guitare. Aujourd’hui, j’enregistre dans mon atelier sous les toits.');
const story=q('.pv-story__portrait');if(story){story.className='dec-portrait';story.innerHTML='<img src="/images/strandnacht/laterne.webp" alt="Sur une plage du Sri Lanka, les bras ouverts, une lanterne à la main"><small>Sri Lanka · au bord de la mer</small>'}
q('#thought-listen-deeply .pv-thought__body')?.insertAdjacentHTML('beforeend',link(open+'DgdRUjgtPgN/','Jouer ensemble à l’ashram'));
q('#live-preview')?.insertAdjacentHTML('afterend','<section class="dec-well"><div><p class="dec-eyebrow">Sri Lanka</p><h2>Bien-être</h2><p>En parallèle de la musique, j’explore la méditation, le son et l’ayurvéda.</p>'+link('/fr/wellbeing/','Découvrir le bien-être')+'</div><a href="/fr/wellbeing/"><img src="/images/strandnacht/hand-aufs-herz.webp" loading="lazy" alt="Portrait au Sri Lanka, une main sur le cœur"></a></section>');
q('#pv-professional-title')?.insertAdjacentHTML('afterend','<blockquote lang="en">“You can hear the intended closeness between performer and listener, rather than a heavily mediated studio persona.”<br>'+link('https://avolamag.com/prayzvibes-finds-meaning-in-the-passing-on-transience/','AVOLA · Transience')+'</blockquote>');
 if(!q('a[href*="fourthwall"]'))q('.dec-well')?.insertAdjacentHTML('afterend','<section id="shop" class="dec-well"><div><p class="dec-eyebrow">Living Charge · collection</p><h2>Quatre signes à emporter.</h2>'+link('https://prayzvibes-shop.fourthwall.com/collections/all','Voir la collection sur Fourthwall')+'</div><img loading="lazy" src="/images/prayz-merch-detail-handlebar-2026.webp" alt="Détail de la casquette SEE CLEARLY"></section>');
 if(!q('#support'))q('#epk')?.insertAdjacentHTML('beforebegin','<section id="support" class="dec-support"><h2>Soutenir ma musique.</h2><p>Écouter un titre, le partager ou venir à un concert : chacun de ces gestes m’aide à rester indépendant.</p>'+link('/fr/pages/support.html','Soutenir PRAYZVIBES')+'</section>');
 if(!q('img[src*="louis-drum"]'))q('#support')?.insertAdjacentHTML('beforebegin','<aside class="dec-louis"><img src="/images/louis-drum-and-bass-2012-2022.webp" loading="lazy" alt="Louis"><div><small>Légende du studio</small><h3>Louis, dit « Drum and Bass »</h3><p>2012–2022 · toujours dans le rythme.</p></div></aside>');
 if(!q('#music a[href*="bandcamp"]'))q('#music .pv-actions')?.insertAdjacentHTML('beforeend',link('https://prayzvibes.bandcamp.com/album/prayzvibes-transience','Écouter sur Bandcamp'));
 all('a[href="#journey"]').forEach(a=>a.href='#artist-intro');
all('a[href="#top"]').forEach(a=>a.href='#artist-intro');
const media='/images/strandnacht/';
const mark=q('.dec-mark');if(mark&&q('#songbook .clarity-songbook__inside')){mark.alt='';q('#songbook .clarity-songbook__inside').append(mark)}else mark?.remove();
const film=(key,title,caption,reel)=>'<a id="film-'+key+'" class="dec-take" href="'+open+reel+'/" target="_blank" rel="noopener noreferrer" aria-label="'+title+' · '+caption+' – voir le reel sur Instagram"><span class="dec-still"><img src="'+media+key+'.webp" alt=""><i aria-hidden="true"></i></span><span class="dec-take-copy"><strong>'+title+'</strong><small>'+caption+'</small></span></a>';
q('.dec-print').outerHTML='<div class="dec-sessions"><p class="dec-takes-label">Reels sur Instagram</p>'+film('hangtime','Scène ouverte au Sri Lanka','Live au Hangtime','DgdZkN3N7qn')+film('ashram','À l’ashram','Session collective','DgdRUjgtPgN')+'</div>';
const lamp=q('.dec-portrait img');if(lamp)lamp.src=media+'laterne.webp?v=stoff-2';
q('#living-charge .pv-thoughts__windows')?.insertAdjacentHTML('afterend','<figure class="dec-shore-note"><img loading="lazy" src="'+media+'begegnung.webp?v=stoff-2" width="935" height="1210" alt="Deux personnes se font face au bord de l’eau, les paumes jointes."><figcaption>Une rencontre au bord de la mer · Sri Lanka</figcaption></figure>');
// Reuse the working track explorer, booking links and forms; compose one reading order.
const music=q('#music'), tracks=q('.pv-tracklist'), actions=q('#music .pv-actions'), listen=q('#watch .pv-social-video-links a'), releases=document.createElement('div');
hero.after(releases);releases.className='dec-records';
releases.append(music,eden);
const sleeve=(img,alt)=>'<img class="dec-sleeve" loading="lazy" src="'+img+'" alt="'+alt+'">';
const field=q('.pv-release__field'),songArt='/images/transience-logo-web.webp';
music.className='dec-record';music.innerHTML='<header>'+sleeve(songArt,'Transience · pochette de l’EP')+'<div><small>EP · disponible</small><h2 id="pv-release-title">Transience</h2></div></header><p>Quatre titres sur le regard, la mémoire, le courage et le lâcher-prise.</p>';
music.append(tracks,actions);
if(field){const art=document.createElement('details');art.className='dec-archive';art.innerHTML='<summary>La guitare noire dans le champ de blé</summary>';art.append(field);music.append(art)}
const video=q('#watch'),poster=q('#watch .video-consent img');if(poster&&listen){const clip=document.createElement('a');clip.id='watch';clip.className='dec-song-film';clip.href=listen.href;clip.innerHTML='<span>▶　Voir Mountain Day · 0:24</span>';clip.prepend(poster);music.append(clip);video.remove()}
const edenTracks=q('.pv-eden-tracklist');eden.className='dec-record';eden.innerHTML='<header>'+sleeve('/images/leden-cover-1600.jpg','L’ÉDEN · pochette originale')+'<div><small>EP · en préparation</small><h2 id="pv-eden-title">L’ÉDEN</h2></div></header><p>Quatre nouveaux titres et deux versions bonus en français.</p>';eden.append(edenTracks);eden.insertAdjacentHTML('beforeend','<div class="dec-actions">'+link(open+'DgdZkN3N7qn/','Chances · en live au Sri Lanka')+link('#next-release','Recevoir les nouvelles de l’EP')+'</div>');
drop('.pv-trust-strip,.clarity-newsletter-heading');
releases.after(q('#live-preview'));q('#live-preview .pv-actions')?.insertAdjacentHTML('beforeend',link('pages/epk.html','Dossier de presse'));
const well=q('.dec-well'),portrait=q('.dec-portrait');if(well&&portrait){well.before(portrait);portrait.classList.add('dec-shore');portrait.insertAdjacentHTML('afterbegin','<div><p class="dec-eyebrow">Sri Lanka · au bord de la mer</p><h2>En chemin.</h2>'+link(open+'Dgb_DsdoImP/','Depuis le tuk-tuk · voir la vidéo')+'</div>');portrait.querySelector('small')?.remove();q('#about').after(portrait);q('#living-charge').after(well);well.after(q('#shop'))}
html('#pv-next-release-title + p','Je t’écris quand une chanson sort ou qu’un concert se prépare.');
if(well){const copy=well.querySelector('div');copy.innerHTML='<p class="dec-eyebrow">Ebermannstadt · Suisse franconienne</p><h2>Bien-être</h2><p>À Ebermannstadt, je prépare un lieu pour le massage ayurvédique à l’huile, le son et la méditation. Mes instruments y auront leur place aux côtés de la table de massage.</p>'+link('/fr/wellbeing/','Découvrir ma pratique et me contacter');well.querySelector('img').src='/images/strandnacht/hand-aufs-herz.webp?v=abend3'}
html('#pv-thoughts-title','Charge vivante');
html('#living-charge .pv-thoughts__intro .pv-kicker','Living Charge');
html('#pv-thoughts-title + p','Même un signe discret peut toucher. Choisis l’un des quatre.');
q('#living-charge .pv-studio-draft-label')?.remove();
q('#living-charge')?.classList.add('dec-signs-spread');
if(well){well.querySelector('a>img')?.parentElement.remove();well.classList.add('dec-well-pause');const lead=well.querySelector('div'),text=lead.querySelector('p:not(.dec-eyebrow)'),action=lead.querySelector('a');const note=document.createElement('div');note.className='dec-well-note';note.append(text,action);well.append(note)}
// The two live takes sit inside the photograph, not in a separate feed.
const sessions=hero.querySelector('.dec-sessions');
if(lamp&&sessions&&portrait){
 const travel=portrait.querySelector('a');if(travel)q('.pv-story__copy')?.append(travel);
 lamp.className='dec-opening-photo';lamp.fetchPriority='high';lamp.alt='PRAYZ au bord de la mer au Sri Lanka, les bras ouverts, une lanterne allumée à la main.';
 hero.append(lamp);portrait.remove();hero.classList.add('dec-night');
 hero.querySelector('.dec-intro').before(sessions);sessions.classList.add('dec-live-takes');sessions.setAttribute('role','group');sessions.setAttribute('aria-label','Sessions live sur Instagram');
}
q('.site-footer .footer-brand + p:not(.pv-footer-signature)')?.remove();
const supportAction=q('#support a[href$="support.html"]');if(supportAction){supportAction.href='https://prayzvibes.bandcamp.com/album/prayzvibes-transience';supportAction.textContent='Soutenir Transience sur Bandcamp'}
q('#epk .pv-professional__intro .pv-actions')?.insertAdjacentHTML('beforeend',link('/downloads/PRAYZVIBES-One-Sheet-2026-09.pdf','Fiche artiste · PDF en anglais'));

});
