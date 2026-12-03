// Generate the EN/FR shoreline editions from the approved German layout,
// retaining each homepage's own catalogue, bookings, forms and four original signs.
const fs=require('node:fs'),path=require('node:path');const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const save=(f,s)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),s)};
const phrases=`
Eine Stimme, eine schwarze Gitarre.<br>Rhythmus unter den Füßen.|One voice. A black guitar.<br>A rhythm underfoot.|Une voix, une guitare noire.<br>Le rythme sous les pas.
Zuhause im<br>Unterwegssein.|At home<br>along the way.|Chez soi,<br>en chemin.
Indie-Folk aus Bayern, auf der Straße gewachsen – auf Englisch, Französisch und Deutsch.|Indie folk from Bavaria, shaped by playing on the street. Sung in English, French and German.|Un indie folk né en Bavière, nourri par la rue. En anglais, en français et en allemand.
Transience anhören|Listen to Transience|Écouter Transience
PRAYZ singt und spielt Gitarre in Salzburg|PRAYZ singing and playing guitar in Salzburg|PRAYZ chante et joue de la guitare à Salzbourg
Salzburg · Straßenaufnahme|Salzburg · street recording|Salzbourg · dans la rue
Dabeibleiben|Stay connected|Rester en lien
Chances · live in Sri Lanka ansehen|Watch Chances live in Sri Lanka|Voir Chances en live au Sri Lanka
Manchmal braucht es einfach einen anderen Blick.|Sometimes a different view is enough.|Parfois, il suffit de changer de regard.
Vom Keller bis unter die Dachbalken.|From the cellar to the rafters.|De la cave à l’atelier sous les toits.
Bei einem Picknick auf einem Hügel lief Bob Marleys <i>Redemption Song</i>. Das Gefühl, das ich damals hatte, ist mir bis heute geblieben.<br><br>Jahre später entstanden meine ersten Songs im Keller, nur mit Stimme und Gitarre. Heute nehme ich meine Musik im eigenen Atelier unter dem Dach auf.|Someone put on Bob Marley’s <i>Redemption Song</i> at a picnic on a hill. I still remember how I felt hearing it there.<br><br>Years later I wrote my first songs in the cellar, just my voice and a guitar. These days I record in my own studio up in the rafters.|Lors d’un pique-nique sur une colline, quelqu’un a mis <i>Redemption Song</i> de Bob Marley. Je me souviens encore de ce que j’ai ressenti ce jour-là.<br><br>Des années plus tard, j’ai écrit mes premières chansons à la cave, avec ma voix et une guitare. Aujourd’hui, j’enregistre dans mon atelier sous les toits.
Am Strand von Sri Lanka, mit offenen Armen und der Laterne in der Hand|On a beach in Sri Lanka, arms open, lantern in hand|Sur une plage du Sri Lanka, les bras ouverts, une lanterne à la main
Sri Lanka · am Meer|Sri Lanka · by the sea|Sri Lanka · au bord de la mer
Gemeinsames Musizieren im Ashram|Playing together at the ashram|Jouer ensemble à l’ashram
Neben der Musik beschäftige ich mich mit Meditation, Klang und Ayurveda.|Alongside music, I spend time exploring meditation, sound and Ayurveda.|En parallèle de la musique, j’explore la méditation, le son et l’ayurvéda.
Wellbeing entdecken|Explore wellbeing|Découvrir le bien-être
Porträt in Sri Lanka, eine Hand auf dem Herzen|Portrait in Sri Lanka, one hand over my heart|Portrait au Sri Lanka, une main sur le cœur
Living Charge · Kollektion|Living Charge · collection|Living Charge · collection
Vier Zeichen zum Mitnehmen.|Four signs to carry with you.|Quatre signes à emporter.
Kollektion bei Fourthwall entdecken|See the collection on Fourthwall|Voir la collection sur Fourthwall
Detail der SEE CLEARLY Cap|Detail of the SEE CLEARLY cap|Détail de la casquette SEE CLEARLY
Unterstütze meine Musik.|Support my music.|Soutenir ma musique.
Zuhören, einen Song teilen oder bei einem Konzert vorbeikommen – all das hilft mir, unabhängig Musik zu machen.|Listening, sharing a song or coming to a show helps me keep making music independently.|Écouter un titre, le partager ou venir à un concert : chacun de ces gestes m’aide à rester indépendant.
PRAYZVIBES unterstützen|Support PRAYZVIBES|Soutenir PRAYZVIBES
Studio-Legende|Studio legend|Légende du studio
Louis aka „Drum and Bass“|Louis, aka “Drum and Bass”|Louis, dit « Drum and Bass »
bleibt Teil des Rhythmus.|still part of the rhythm.|toujours dans le rythme.
Auf Bandcamp entdecken|Listen on Bandcamp|Écouter sur Bandcamp
Reel auf Instagram ansehen|watch the reel on Instagram|voir le reel sur Instagram
Reels auf Instagram|Reels on Instagram|Reels sur Instagram
Open Mic Sri Lanka|Open Mic Sri Lanka|Scène ouverte au Sri Lanka
Live im Hangtime|Live at Hangtime|Live au Hangtime
Im Ashram|At the ashram|À l’ashram
Gemeinsame Session|Playing together|Session collective
Zwei Menschen stehen einander am Ufer mit gefalteten Händen gegenüber.|Two people facing each other at the water’s edge, palms together.|Deux personnes se font face au bord de l’eau, les paumes jointes.
Eine Begegnung am Meer · Sri Lanka|A meeting by the sea · Sri Lanka|Une rencontre au bord de la mer · Sri Lanka
Transience · EP-Cover|Transience · EP cover|Transience · pochette de l’EP
EP · jetzt hören|EP · out now|EP · disponible
Vier Songs über Perspektive, Erinnerung, Mut und Loslassen.|Four songs about perspective, memory, courage and letting go.|Quatre titres sur le regard, la mémoire, le courage et le lâcher-prise.
Die schwarze Gitarre im Kornfeld|The black guitar in the cornfield|La guitare noire dans le champ de blé
Mountain Day ansehen|Watch Mountain Day|Voir Mountain Day
L’ÉDEN · Originalcover|L’ÉDEN · original artwork|L’ÉDEN · pochette originale
EP · in Arbeit|EP · in the making|EP · en préparation
Vier neue Songs und zwei Bonusversionen auf Französisch.|Four new songs and two bonus versions in French.|Quatre nouveaux titres et deux versions bonus en français.
Chances · live in Sri Lanka|Chances · live in Sri Lanka|Chances · en live au Sri Lanka
Release-Update erhalten|Get release updates|Recevoir les nouvelles de l’EP
Presse & EPK|Press kit|Dossier de presse
Unterwegs.|On the road.|En chemin.
Aus dem Tuk-Tuk · Reisebeitrag ansehen|From the tuk-tuk · watch the travel clip|Depuis le tuk-tuk · voir la vidéo
Neue Songs und Live-Termine schicke ich dir gerne per Mail.|I’ll email you when there’s a new song or a show coming up.|Je t’écris quand une chanson sort ou qu’un concert se prépare.
Ebermannstadt · Fränkische Schweiz|Ebermannstadt · Franconian Switzerland|Ebermannstadt · Suisse franconienne
In Ebermannstadt plane ich einen Raum für ayurvedische Ölmassage, Klang und Meditation. Dort sollen meine Instrumente neben der Massageliege Platz finden.|I’m planning a space in Ebermannstadt for Ayurvedic oil massage, sound and meditation. There’ll be room for my instruments alongside the massage table.|À Ebermannstadt, je prépare un lieu pour le massage ayurvédique à l’huile, le son et la méditation. Mes instruments y auront leur place aux côtés de la table de massage.
Zum Angebot und zur persönlichen Anfrage|Explore wellbeing and get in touch|Découvrir ma pratique et me contacter
Lebende Ladung|Living Charge|Charge vivante
Auch ein leises Zeichen kann durchdringen. Öffne eines der vier Zeichen.|Even a quiet sign can reach you. Open one of the four.|Même un signe discret peut toucher. Choisis l’un des quatre.
PRAYZ am Meer in Sri Lanka, die Arme geöffnet, eine leuchtende Laterne in der Hand.|PRAYZ by the sea in Sri Lanka, arms open, holding a glowing lantern.|PRAYZ au bord de la mer au Sri Lanka, les bras ouverts, une lanterne allumée à la main.
Live-Aufnahmen auf Instagram|Live performances on Instagram|Sessions live sur Instagram
Transience auf Bandcamp unterstützen|Support Transience on Bandcamp|Soutenir Transience sur Bandcamp
Kurzprofil als PDF · Englisch|Artist one-sheet · PDF|Fiche artiste · PDF en anglais
Zur Musik|Back to the music|Retour à la musique
Wellbeing in der Fränkischen Schweiz|Wellbeing in Franconian Switzerland|Bien-être en Suisse franconienne
In Ebermannstadt plane ich einen eigenen Raum für ayurvedische Ölmassage, Klangarbeit und Meditation. Eine Massageliege soll dort ebenso ihren Platz haben wie meine Instrumente.|I’m planning a room in Ebermannstadt for Ayurvedic oil massage, sound work and meditation. My instruments will have a place there alongside the massage table.|À Ebermannstadt, je prépare un espace pour le massage ayurvédique à l’huile, la pratique sonore et la méditation. Il y aura de la place pour mes instruments comme pour la table de massage.
Du kannst für eine Massage kommen oder dir Zeit für Klang und Stille nehmen. Beides muss nicht Teil desselben Termins sein.|You can come for a massage, or take time for sound and silence. They needn’t be part of the same session.|Tu peux venir pour un massage ou prendre un moment pour le son et le silence. Les deux ne sont pas forcément liés.
Geplanter Beginn: Februar 2027|Planned start: February 2027|Début prévu : février 2027
Ablauf und Anfrage|What to expect and how to enquire|En pratique et contact
PRAYZ mit einer Hand auf dem Herzen|PRAYZ with one hand over his heart|PRAYZ, une main sur le cœur
Meine Ausbildung in Sri Lanka|My training in Sri Lanka|Ma formation au Sri Lanka
Ayurvedische Massage|Ayurvedic massage|Massage ayurvédique
<p>Am <a|<p>At the <a|<p>C’est à l’<a
</a> habe ich das <a|</a> in Sri Lanka, I earned the <a|</a> que j’ai obtenu le <a
</a> erworben. Was ich dort gelernt habe, bringe ich in meine Ölmassagen ein.|</a>. I draw on what I learnt there in my oil massage practice.|</a>. Ce que j’y ai appris guide aujourd’hui ma pratique du massage à l’huile.
Danke an Dinushi für ihre Geduld beim Üben, an die Gründerin|My thanks to Dinushi for her patience as I practised, and to the founder,|Merci à Dinushi pour sa patience pendant les exercices, ainsi qu’à la fondatrice,
Dr. Sara und ihr ganzes Team|Dr. Sara, and her whole team|Dr. Sara, et à toute son équipe
Mit Dinushi beim Üben · Instagram|Practising with Dinushi · Instagram|En formation avec Dinushi · Instagram
Klang und Meditation|Sound and meditation|Son et méditation
Als Musiker kenne ich den Moment, in dem ein Ton ausklingt und alle noch zuhören. Diesem Hören möchte ich auch abseits der Bühne Zeit geben – mit Instrumenten, in der Meditation oder in Stille.|As a musician, I know that moment when a note fades and everyone is still listening. I want to make room for that offstage too – with instruments, in meditation or in silence.|Je connais ce moment où une note s’éteint mais où tout le monde écoute encore. J’aime retrouver cette écoute hors de la scène, avec des instruments, dans la méditation ou en silence.
Gemeinsames Musizieren im Ashram ansehen|Watch us play together at the ashram|Voir la session à l’ashram
Tantrische Achtsamkeit|Tantric mindfulness|Présence et tantra
Für mich beginnt sie damit, die eigenen Grenzen wahrzunehmen. Berührung ist keine Voraussetzung. Bei einer Massage besprechen wir vorher, womit du dich wohlfühlst. Du kannst jederzeit etwas ändern oder aufhören.|For me, it starts with noticing my own boundaries. Touch is optional. Before a massage we talk about what feels comfortable for you. You can ask for a change or stop at any point.|Pour moi, tout commence par l’écoute de ses propres limites. Le toucher n’est pas une obligation. Avant un massage, nous parlons de ce qui te convient. Tu peux demander un changement ou arrêter à tout moment.
Ort und Vereinbarung|Place and arrangements|Lieu et modalités
Vor dem ersten Termin|Before your first visit|Avant le premier rendez-vous
Der Raum ist noch in Planung. Wenn du Interesse hast, kannst du mir schon jetzt schreiben. Eine Anfrage ist keine feste Buchung.|The room is still in the planning stage. If you’re interested, you’re welcome to write to me now. An enquiry isn’t a booking.|Le lieu est encore en préparation. Si la démarche t’intéresse, tu peux déjà m’écrire. Un premier contact ne vaut pas réservation.
PRAYZ eine Anfrage schicken|Send PRAYZ an enquiry|Écrire à PRAYZ
Wo?|Where?|Où ?
Geplant in Ebermannstadt. Nach Absprache auch mobil in der Fränkischen Schweiz sowie in Bamberg, Erlangen, Nürnberg und Fürth.|The space is planned for Ebermannstadt. Visits elsewhere in Franconian Switzerland, Bamberg, Erlangen, Nuremberg and Fürth can also be arranged.|Le lieu est prévu à Ebermannstadt. Des déplacements sont aussi envisageables sur demande en Suisse franconienne ainsi qu’à Bamberg, Erlangen, Nuremberg et Fürth.
Was klären wir vorher?|What do we agree on beforehand?|De quoi parle-t-on avant ?
Was dich interessiert, wie viel Zeit wir einplanen und welcher Energieausgleich für den Termin gilt. Das vereinbaren wir persönlich.|We talk about what brings you here, how much time to set aside and what you’ll offer in exchange for the session. We agree on that together.|Nous parlons de ce qui t’amène, du temps à prévoir et de la contribution pour la séance. Nous en convenons ensemble.
Zurück zu Living Charge|Back to Living Charge|Retour à Living Charge
`.trim().split('\n').map(l=>l.split('|'));
const languages=['de','en','fr'],pref=l=>l==='en'?'/':'/'+l+'/',domain='https://www.prayzvibes.com';
function convert(s,lang){const rows=phrases.concat([['/de/wellbeing/','/wellbeing/','/fr/wellbeing/'],['/de/index.html','/index.html','/fr/index.html'],['/de/pages/','/pages/','/fr/pages/'],['Anfrage%20Wellbeing','Wellbeing%20enquiry','Contact%20bien-être'],['Wellbeing','Wellbeing','Bien-être'],['<html lang="de">','<html lang="en">','<html lang="fr">']]);const i=languages.indexOf(lang),map=new Map(rows.map(row=>[row[0],row[i]]));const re=new RegExp([...map.keys()].sort((a,b)=>b.length-a.length).map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');return s.replace(re,k=>map.get(k))}
const attr=l=>'href="'+pref(l)+'wellbeing/"',alts=[...languages,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+domain+pref(l==='x-default'?'en':l)+'wellbeing/">').join('');
const de=read('de/wellbeing/index.html').replace(/<!-- locale-head -->[\s\S]*?<!-- end-locale-head -->/,'').replace(/<!-- locale-nav -->[\s\S]*?<!-- end-locale-nav -->/,'');
for(const lang of languages){
 const dir=pref(lang).slice(1), n=languages.indexOf(lang),nav='<nav class="wb-langs" aria-label="'+['Sprachauswahl','Language','Langue'][n]+'">'+['en','de','fr'].map(l=>'<a '+attr(l)+' lang="'+l+'" hreflang="'+l+'"'+(l===lang?' aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('')+'</nav>';
 let wb=lang==='de'?de:convert(de,lang);
 wb=wb.replace('</header>','<!-- locale-nav -->'+nav+'<!-- end-locale-nav --></header>').replace('</head>','<!-- locale-head -->'+alts+'<style>header{flex-wrap:wrap}.wb-langs{display:flex;gap:.6rem}.wb-langs a,.wb-langs a:first-child{font:600 1rem/1.4 DecBody,sans-serif;color:inherit;padding:.4em;text-decoration:none}.wb-langs [aria-current]{border-bottom:1px solid #ddba82}</style><script defer src="/wellbeing-language.js"></script><!-- end-locale-head --></head>');
 save(dir+'wellbeing/index.html',wb);
 if(lang==='de')continue;
 const script='strandnacht-'+lang+'.js';
 save(script,convert(read('strandnacht.js'),lang).replace('nav[aria-label="Mobile Navigation"]','#mobile-menu nav').replace(".find(e=>e.textContent.includes('"+(lang==='en'?'Stay connected':'Rester en lien')+"'))",".find(e=>e.getAttribute('href')==='#next-release')"));
 const file=dir+'index.html';let h=read(file);if(!h.includes('/'+script))h=h.replace('</head>','<link rel="stylesheet" href="/strandnacht.css?v=1"></head>').replace('</body>','<script src="/'+script+'?v=1"></script></body>');save(file,h);
}
const sitemap=read('sitemap.xml');if(!sitemap.includes('/wellbeing/')){const variants=[...languages,'x-default'].map(l=>'<xhtml:link rel="alternate" hreflang="'+l+'" href="'+domain+pref(l==='x-default'?'en':l)+'wellbeing/"/>').join('');save('sitemap.xml',sitemap.replace('</urlset>',languages.map(l=>'  <url><loc>'+domain+pref(l)+'wellbeing/</loc>'+variants+'</url>').join('\n')+'\n</urlset>'))}
