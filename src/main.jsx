import React, {useEffect, useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const source='https://congolobilelo.com';
function textFromHtml(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent?.trim() || '';
}
const posts=[
 {type:'Livre · Essai',title:'Ce n’est pas un luxe',desc:'Un livre original qui explore les défis africains contemporains à travers le prisme de la pensée critique.',image:'https://congolobilelo.com/wp-content/uploads/2025/12/Ce-nest-pas-un-luxe-Web-1200x1200.jpg',tone:'ochre',slug:'/projet/cnpl/'},
 {type:'Livre · Mémoire',title:'Lumumba & Nous',desc:'L’héritage de Lumumba, en débat et en chantier : pourquoi et comment le penser aujourd’hui.',image:'https://congolobilelo.com/wp-content/uploads/2025/07/Visuel-LumumbaNous-1200x1200.jpg',tone:'forest',slug:'/projet/lumumba-nous/'},
 {type:'Essai · Stratégie',title:'Chaque mot est un acte politique',desc:'Patrick Esimba Ifonge place la communication au cœur de la souveraineté et de l’action collective.',image:'https://congolobilelo.com/wp-content/uploads/2026/11/Visuels-Couverture-1200x1200.jpg',tone:'plum',slug:'/projet/chaque-mot/'},
 {type:'Livre · Géopolitique',title:'Promised Land',desc:'Jean-Pierre Mbelu décrypte les mécanismes du néocolonialisme en Kongo-Kinshasa.',image:'https://congolobilelo.com/wp-content/uploads/2026/06/Couverture-PromisedLand-1200x1200.jpg',tone:'blue',slug:'/projet/promised-land/'}
];
const articles=[
 {title:'Le Journal Ingeta #53',date:'29 novembre 2026',cat:'Géopolitique & prospectives',excerpt:'Lorsqu’une ville tombe, la question la plus pressante n’est pas seulement qui l’a prise, mais ce qui devient possible ensuite.',image:'https://congolobilelo.com/wp-content/uploads/2026/11/IJ53-1200x800.jpg'},
 {title:'Le pouvoir des mots',date:'21 novembre 2026',cat:'Idées · Communication',excerpt:'Qualifier une situation de « crise humanitaire » plutôt que de « guerre de prédation » change la réponse internationale.',image:'https://congolobilelo.com/wp-content/uploads/2026/11/Chaque-mot-livre-6-e1795266435219-1200x800.jpeg'},
 {title:'Le jour d’après…',date:'3 août 2026',cat:'Culture & société',excerpt:'Chaque année, la marche du Genocost rappelle l’urgence de la mémoire, de la justice et de la paix.',image:'https://congolobilelo.com/wp-content/uploads/2026/08/Genocost-SLKNews-scaled-1200x800.jpg'}
];
const podcasts=[
 ['La frontière a deux visages','Il existe deux sortes de murs : ceux qui protègent une identité et ceux qui enferment.'],
 ['Le Canada dit non. Et nous ?','Une réflexion sur la capacité diplomatique de dire non, et sur notre propre marge de décision.'],
 ['Trois mots','De quelle paix parle-t-on, quand le pays saigne depuis trente ans ?']
];
const Icon=({children})=><span className="icon" aria-hidden="true">{children}</span>;
function Cover({item,large=false}){return <div className={`cover ${item.tone} ${large?'cover-large':''}`} style={{'--cover-img':`url("${item.image}")`}}><div className="cover-shade"/><div className="cover-brand">CONGO<br/>LOBI LELO</div><div className="cover-title">{item.title}</div><div className="cover-rule"/><div className="cover-foot">SAVOIRS · EXPÉRIENCES · IDÉES</div></div>}
function Header({onAdmin,cart,setCart}){
 const [menu,setMenu]=useState('');const [mobile,setMobile]=useState(false);const [search,setSearch]=useState(false);const [query,setQuery]=useState('');
 const menus={Publications:['Tous les livres','Essais & analyses','Journal Ingeta','Podcasts','Nos auteurs'],Thématiques:['Géopolitique & prospectives','Dynamiques sociétales & culturelles','Leadership & communication','Intelligence artificielle & gouvernance'],'À propos':['La plateforme','Notre manifeste','Notre approche','Collaborer avec nous']};
 return <><div className="topline"><span>Une maison d’édition indépendante, tournée vers demain.</span><span>Kinshasa · Paris · Partout</span></div><header className="header"><button className="brand" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Accueil"><span className="brand-mark">CLL</span><span className="brand-name">CONGO<br/>LOBI LELO</span></button><button className="hamb" onClick={()=>setMobile(!mobile)} aria-label="Menu">☰</button><nav className={mobile?'nav open':'nav'}>{Object.keys(menus).map(label=><button key={label} className={menu===label?'navlink active':'navlink'} onMouseEnter={()=>setMenu(label)} onClick={()=>setMenu(menu===label?'':label)}>{label}<span className="chev">⌄</span></button>)}<a className="navlink" href="#actualites" onMouseEnter={()=>setMenu('')}>Actualités</a></nav><div className="header-actions"><button onClick={()=>setSearch(!search)} title="Rechercher"><Icon>⌕</Icon></button><button className="lang">FR <span>⌄</span></button><button className="cart-btn" onClick={()=>setCart(cart+1)} title="Panier"><Icon>♧</Icon><i>{cart}</i></button><a href="#livres" className="header-cta">La librairie <span>↗</span></a></div>
 {menu&&<div className="mega" onMouseLeave={()=>setMenu('')}><div className="mega-intro"><span className="eyebrow">Explorer CLL</span><h3>{menu==='À propos'?'Une plateforme pour penser et agir.':menu==='Publications'?'Des idées faites pour circuler.':'Les grands enjeux de notre temps.'}</h3><p>La pensée critique n’est pas un luxe. Découvrez nos ressources, nos voix et nos perspectives.</p><a href="#plateforme" className="underlink">Découvrir notre démarche ↗</a></div><div className="mega-links">{menus[menu].map((x,i)=><a key={x} href={menu==='Publications'?'#livres':'#plateforme'}><small>0{i+1}</small>{x}<span>↗</span></a>)}</div><div className="mega-feature"><div className="feature-art">✳</div><span className="eyebrow">À la une</span><b>Le sens de nos publications vient de demain.</b><a href="#manifeste">Lire notre manifeste →</a></div></div>}
 {search&&<div className="searchbar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un livre, une idée, un auteur…" autoFocus/><button onClick={()=>{document.getElementById('actualites')?.scrollIntoView({behavior:'smooth'});setSearch(false)}}>Rechercher ↗</button><button onClick={()=>setSearch(false)}>✕</button></div>}
 </header></>;
}
function Footer({onAdmin}){return <footer className="footer"><div className="footer-top"><div><span className="brand-mark light">CLL</span><h2>Le sens de nos<br/>publications vient<br/>de demain.</h2></div><div className="footer-note"><span className="eyebrow">Rejoindre la conversation</span><p>Une lettre pour nourrir la réflexion. Pas de bruit, seulement des idées qui comptent.</p><form onSubmit={e=>{e.preventDefault();alert('Merci, votre inscription est enregistrée dans cette démonstration.')}}><input placeholder="Votre adresse e-mail" type="email" required/><button>Je m’inscris <span>↗</span></button></form><small>En vous inscrivant, vous acceptez de recevoir la lettre CLL.</small></div></div><div className="footer-bottom"><span>© 2026 Congo Lobi Lelo · La pensée critique n’est pas un luxe.</span><div><a href="#plateforme">La plateforme</a><a href="#livres">Publications</a><a href="mailto:info@congolobilelo.com">Contact</a><button className="studio-link" onClick={onAdmin}>Studio ↗</button></div></div></footer>}
function Home({onAdmin,cart,setCart}){
  const [wpArticles, setWpArticles] = useState([]);

 useEffect(() => {
   const api =
  import.meta.env.VITE_WP_API_URL ||
  'https://congolobilelo.com/CSA/wp-json/wp/v2';

   let cancelled = false;

   async function loadArticles() {
     try {
       const response = await fetch(`${api}/posts?per_page=6&_embed=1`);
       if (!response.ok) throw new Error(`WordPress : ${response.status}`);

       const data = await response.json();
       if (!cancelled && Array.isArray(data)) setWpArticles(data);
     } catch (error) {
       console.error('Impossible de charger les articles WordPress :', error);
     }
   }

   loadArticles();
   return () => { cancelled = true; };
 }, []);

 const displayArticles = wpArticles.length
   ? wpArticles.map((post, index) => {
       const terms = (post._embedded?.['wp:term'] || []).flat();
       const image =
         post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
         articles[index % articles.length].image;

       return {
         id: post.id,
         title: textFromHtml(post.title?.rendered || ''),
         date: new Intl.DateTimeFormat('fr-FR', {
           day: 'numeric',
           month: 'long',
           year: 'numeric'
         }).format(new Date(post.date)),
         cat: terms.slice(0, 2).map(term => term.name).join(' · ') || 'Actualités',
         excerpt: textFromHtml(post.excerpt?.rendered || ''),
         image,
         slug: post.slug,
         link: post.link
       };
     })
   : articles;
 const [active,setActive]=useState('Tout');const [showToast,setShowToast]=useState(false);const filtered=active==='Tout'?posts:posts.filter(p=>p.type.includes(active));
 return <><Header onAdmin={onAdmin} cart={cart} setCart={setCart}/><main><section className="hero"><div className="hero-text"><div className="eyebrow"><span className="eyebrow-line"/>Maison d’édition · Plateforme d’idées</div><h1>Le sens de nos<br/><em>publications</em><br/>vient de demain.</h1><p className="hero-lead">Savoirs, expériences & idées pour réinventer l’avenir congolais et africain.</p><div className="hero-buttons"><a href="#plateforme" className="button-dark">Découvrir la plateforme <span>↗</span></a><a href="#manifeste" className="button-text">Lire notre manifeste <span>↗</span></a></div><div className="hero-index"><span>01 — 03</span><div className="index-line"><i/></div><span>Une pensée en mouvement</span></div></div><div className="hero-art"><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-sun">lobi<br/><small>demain / hier</small></div><div className="hero-art-text">PENSER<br/>LE CONGO<br/><span>RÉINVENTER</span><br/>NOS FUTURS</div><div className="hero-stamp">LA PENSÉE<br/>CRITIQUE<br/>N’EST PAS<br/>UN LUXE <b>✳</b></div><div className="hero-art-bottom">KINSHASA · 2015 — AUJOURD’HUI</div></div><div className="hero-scroll">DÉFILER <span>↓</span></div></section>
 <div className="ticker"><div>LA PENSÉE CRITIQUE N’EST PAS UN LUXE <b>✳</b> LIRE · COMPRENDRE · AGIR <b>✳</b> LE FUTUR SE FABRIQUE MAINTENANT <b>✳</b> </div></div>
 <section className="section books" id="livres"><div className="section-head"><div><div className="eyebrow">01 / Nos publications</div><h2>Des idées qui<br/><em>font leur chemin.</em></h2></div><p>Des livres, des revues et des formats audio pour éclairer les enjeux qui nous concernent — et ouvrir des chemins nouveaux.</p></div><div className="filter-row">{['Tout','Essai','Livre','Journal'].map(x=><button className={active===x?'filter active':'filter'} key={x} onClick={()=>setActive(x)}>{x}<span>{x==='Tout'?'04':x==='Essai'?'02':'01'}</span></button>)}<a href="#actualites">Tout le catalogue <span>↗</span></a></div><div className="book-grid">{filtered.map((p,i)=><article className="book-card" key={p.title}><a href={source+p.slug} target="_blank" rel="noreferrer" className="book-art"><Cover item={p}/><span className="round-arrow">↗</span><span className="book-number">0{i+1}</span></a><div className="book-meta"><span>{p.type}</span><button onClick={()=>{setCart(cart+1);setShowToast(true);setTimeout(()=>setShowToast(false),2400)}}>Ajouter au panier +</button></div><a href={source+p.slug} target="_blank" rel="noreferrer" className="book-title">{p.title}</a><p>{p.desc}</p></article>)}</div><div className="book-bottom"><span>Une bibliothèque vivante, ouverte sur le monde.</span><a className="button-outline" href="https://www.bod.fr/librairie/catalogsearch/result/?q=Congo+Lobi+Lelo" target="_blank" rel="noreferrer">Acheter nos livres <span>↗</span></a></div></section>
 <section className="manifesto" id="manifeste"><div className="manifesto-mark">“</div><div className="manifesto-content"><div className="eyebrow">02 / Notre conviction</div><h2>La pensée critique<br/>n’est pas <em>un luxe.</em></h2><p>Congo Lobi Lelo est né d’une conviction : penser librement est une condition de survie, et une manière de rester debout. Nous créons un espace où la parole congolaise et africaine produit du sens, des solutions et de nouveaux imaginaires.</p><a href="#plateforme" className="button-light">Notre manifeste <span>↗</span></a></div><div className="manifesto-side"><div className="manifesto-circle">PENSER<br/>LE CONGO<br/><span>✳</span><br/>RÉINVENTER<br/>NOS FUTURS</div><small>Kinshasa · Depuis 2015</small></div></section>
 <section className="approach" id="plateforme"><div className="section-head"><div><div className="eyebrow">03 / Ce qui nous anime</div><h2>Comprendre,<br/><em>c’est déjà agir.</em></h2></div><p>Nous pensons le Congo comme un laboratoire des défis africains, et l’Afrique comme l’horizon naturel de ses combats.</p></div><div className="approach-grid"><div className="approach-lead"><span className="big-index">01</span><h3>Une plateforme<br/>pour le commun.</h3><p>Plus qu’éditer des livres, nous proposons des outils, des ressources et des idées pour faire avancer les conversations.</p><a href="#actualites">Notre ambition ↗</a></div>{[['02','Communication stratégique & leadership','Transformer la parole en levier de puissance et d’action.'],['03','Géopolitique & paix','Décrypter les enjeux pour éclairer l’action. Comprendre, c’est déjà résister.'],['04','Dynamiques sociétales & culturelles','Explorer la richesse de nos identités et de nos imaginaires.'],['05','IA, gouvernance & transformations','Réclamer une souveraineté numérique et une éthique de la responsabilité.']].map(x=><div className="approach-item" key={x[0]}><span>{x[0]} <b>↗</b></span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div><div className="stats"><div><b>2015</b><span>Année de création</span></div><div><b>04</b><span>Axes de réflexion</span></div><div><b>∞</b><span>Possibles à inventer</span></div><a href="mailto:info@congolobilelo.com">Travailler avec nous <span>↗</span></a></div></section>
 <section className="journal" id="actualites"><div className="section-head"><div><div className="eyebrow">04 / Le journal</div><h2>Lire le présent.<br/><em>Préparer demain.</em></h2></div><a href={source} target="_blank" rel="noreferrer" className="button-outline">Toute l’actualité <span>↗</span></a></div><div className="journal-grid">{displayArticles.map((a,i)=><a key={a.title} href={a.slug ? `/article/${a.slug}` : a.link || source+(i===0?'/le-journal-ingeta-53/':i===1?'/le-pouvoir-des-mots/':'/le-jour-dapres/')} target="_blank" rel="noreferrer" className="article-card"><div className={`article-image img${i}`} style={{'--article-img':`url("${a.image}")`}}><span className="article-arrow">↗</span><span className="article-num">0{i+1}</span></div><div className="article-info"><span>{a.date} <i>·</i> {a.cat}</span><h3>{a.title}</h3><p>{a.excerpt}</p><b>Lire l’article <span>↗</span></b></div></a>)}</div></section>
 <section className="podcast"><div className="podcast-left"><div className="eyebrow">05 / À écouter</div><h2>La voix des idées.<br/><em>À portée d’oreille.</em></h2><p>Des conversations et des formats courts pour prolonger les réflexions, partout où vous êtes.</p><a href={source} target="_blank" rel="noreferrer" className="button-dark">Tous les podcasts <span>↗</span></a></div><div className="podcast-list">{podcasts.map((p,i)=><div className="podcast-row" key={p[0]}><button onClick={()=>setShowToast(true)} className="play">▶</button><div><small>CNPL · ÉPISODE 0{i+1}</small><h3>{p[0]}</h3><p>{p[1]}</p></div><span className="duration">0{i+4}:2{i}</span></div>)}</div></section>
 <section className="quote"><div className="quote-top"><span className="eyebrow">Une idée à garder</span><span>✳</span></div><blockquote>« Le sens de nos publications<br/>vient de <em>demain.</em> »</blockquote><div className="quote-foot"><span>— Congo Lobi Lelo</span><a href="#manifeste">En savoir plus ↗</a></div></section>
 </main><Footer onAdmin={onAdmin}/>{showToast&&<div className="toast">✳ &nbsp; Ajouté à votre sélection <button onClick={()=>setShowToast(false)}>×</button></div>}</>
}
const defaultSettings={siteTitle:'Congo Lobi Lelo',tagline:'Le sens de nos publications vient de demain.',accent:'#d97742',font:'Editorial serif',language:'Français',announcement:'La pensée critique n’est pas un luxe.'};
function Admin({exit}){
 const [tab,setTab]=useState('Vue d’ensemble');const [settings,setSettings]=useState(()=>JSON.parse(localStorage.getItem('cll-settings')||'null')||defaultSettings);const [saved,setSaved]=useState(false);const [postsState,setPostsState]=useState(()=>JSON.parse(localStorage.getItem('cll-posts')||'null')||posts.map((p,i)=>({title:p.title,status:i===1?'Brouillon':'Publié',type:p.type,updated:['29 nov. 2026','21 nov. 2026','03 août 2026','12 juin 2026'][i]})));
 const tabs=[['Vue d’ensemble','◫'],['Pages & blocs','▤'],['Publications','▧'],['Médiathèque','▧'],['Navigation','☷'],['Boutique','◇'],['Formulaires','✉'],['SEO','⌕'],['Langues','◎'],['Sauvegardes','⟳'],['Apparence','◈'],['Réglages','⚙']];
 const save=()=>{localStorage.setItem('cll-settings',JSON.stringify(settings));localStorage.setItem('cll-posts',JSON.stringify(postsState));setSaved(true);setTimeout(()=>setSaved(false),2200)};
 return <div className="admin-shell"><aside className="admin-sidebar"><button className="admin-logo" onClick={exit}><span className="brand-mark">CLL</span><span>STUDIO<br/><small>ÉDITION & CMS</small></span></button><div className="admin-site"><span className="site-avatar">C</span><div><b>Congo Lobi Lelo</b><small>Production · v1.0</small></div><span>⌄</span></div><div className="admin-nav-label">ESPACE DE TRAVAIL</div><nav>{tabs.map(([name,icon])=><button className={tab===name?'selected':''} onClick={()=>setTab(name)} key={name}><span>{icon}</span>{name}{name==='Publications'&&<i>4</i>}</button>)}</nav><div className="sidebar-bottom"><div className="health"><span className="green-dot"/><div><b>Tout est en ordre</b><small>Dernière sauvegarde aujourd’hui</small></div></div><button className="profile"><span className="profile-pic">AM</span><span><b>Admin CLL</b><small>Administrateur</small></span><span>···</span></button></div></aside><main className="admin-main"><header className="admin-top"><div><button className="back-site" onClick={exit}>← <span>Voir le site</span></button><span className="admin-divider">/</span><span>Studio</span><span className="admin-divider">/</span><b>{tab}</b></div><div><button className="admin-icon">⌕</button><button className="admin-icon">♧</button><span className="admin-live"><i/> Site en ligne</span><button className="admin-view" onClick={exit}>↗ Voir le site</button></div></header><div className="admin-content"><div className="admin-heading"><div><span className="eyebrow">MERCREDI 9 DÉCEMBRE 2026</span><h1>{tab==='Vue d’ensemble'?'Bonjour, équipe CLL 👋':tab}</h1><p>{tab==='Vue d’ensemble'?'Voici ce qui se passe sur votre plateforme aujourd’hui.':'Gérez les paramètres et le contenu de votre plateforme.'}</p></div><button className="admin-save" onClick={save}>{saved?'✓ Enregistré':'Enregistrer les modifications'}</button></div>
 {tab==='Vue d’ensemble'?<><div className="admin-stats">{[['Visites ce mois','12 840','↑ 18,4%'],['Publications','24','↑ 3 cette semaine'],['Abonnés newsletter','1 248','↑ 8,2%'],['Commandes','36','↑ 12,5%']].map(x=><div className="admin-stat" key={x[0]}><span>{x[0]} <i>ⓘ</i></span><b>{x[1]}</b><small>↗ {x[2]}</small></div>)}</div><div className="admin-columns"><section className="panel analytics"><div className="panel-title"><div><h3>Activité du site</h3><p>Visiteurs uniques · 30 derniers jours</p></div><button className="period">30 derniers jours ⌄</button></div><div className="chart"><div className="chart-y"><span>1 000</span><span>750</span><span>500</span><span>250</span><span>0</span></div><div className="chart-area"><div className="chart-gridlines"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 680 210" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d97742" stopOpacity=".22"/><stop offset="1" stopColor="#d97742" stopOpacity="0"/></linearGradient></defs><path d="M0 174 C35 164 38 151 68 160 S111 143 137 148 S178 110 205 126 S248 136 275 108 S311 121 340 91 S376 115 405 85 S440 97 472 74 S508 92 538 53 S575 76 600 51 S649 37 680 18 V210 H0Z" fill="url(#fill)"/><path d="M0 174 C35 164 38 151 68 160 S111 143 137 148 S178 110 205 126 S248 136 275 108 S311 121 340 91 S376 115 405 85 S440 97 472 74 S508 92 538 53 S575 76 600 51 S649 37 680 18" fill="none" stroke="#d97742" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg><div className="chart-x"><span>10 nov.</span><span>15 nov.</span><span>20 nov.</span><span>25 nov.</span><span>30 nov.</span><span>05 déc.</span><span>09 déc.</span></div></div></div></section><section className="panel quick"><div className="panel-title"><div><h3>Raccourcis</h3><p>Les outils les plus utilisés</p></div></div>{[['＋','Nouvelle publication','Créer un article ou une page'],['▧','Ajouter un média','Image, audio ou document'],['☷','Modifier le menu','Gérer la navigation'],['✉','Voir les formulaires','Messages et inscriptions']].map(x=><button key={x[1]} onClick={()=>setTab(x[1].includes('publication')?'Publications':x[1].includes('média')?'Médiathèque':x[1].includes('menu')?'Navigation':'Formulaires')} className="quick-row"><span>{x[0]}</span><div><b>{x[1]}</b><small>{x[2]}</small></div><i>↗</i></button>)}</section></div><section className="panel recent"><div className="panel-title"><div><h3>Publications récentes</h3><p>Gérez vos contenus en un clin d’œil.</p></div><button className="small-outline" onClick={()=>setTab('Publications')}>Voir toutes les publications ↗</button></div><table><thead><tr><th>TITRE</th><th>TYPE</th><th>STATUT</th><th>MODIFIÉ</th><th></th></tr></thead><tbody>{postsState.slice(0,4).map((p,i)=><tr key={p.title}><td><span className="tiny-thumb">{['✳','◉','▤','◒'][i]}</span><b>{p.title}</b></td><td>{p.type}</td><td><span className={p.status==='Publié'?'status published':'status draft'}>{p.status}</span></td><td>{p.updated}</td><td><button className="dots">···</button></td></tr>)}</tbody></table></section></>:<section className="panel settings-panel">{tab==='Réglages'||tab==='Apparence'?<><div className="panel-title"><div><h3>{tab==='Apparence'?'Identité visuelle':'Général'}</h3><p>Les paramètres principaux du site et de son apparence.</p></div></div><div className="settings-grid"><label>Nom du site<input value={settings.siteTitle} onChange={e=>setSettings({...settings,siteTitle:e.target.value})}/></label><label>Slogan<input value={settings.tagline} onChange={e=>setSettings({...settings,tagline:e.target.value})}/></label><label>Message d’annonce<input value={settings.announcement} onChange={e=>setSettings({...settings,announcement:e.target.value})}/></label><label>Couleur d’accent<div className="color-input"><input type="color" value={settings.accent} onChange={e=>setSettings({...settings,accent:e.target.value})}/><span>{settings.accent}</span></div></label><label>Typographie<select value={settings.font} onChange={e=>setSettings({...settings,font:e.target.value})}><option>Editorial serif</option><option>Classique</option><option>Sans-serif</option></select></label><label>Langue principale<select value={settings.language} onChange={e=>setSettings({...settings,language:e.target.value})}><option>Français</option><option>English</option><option>Lingála</option></select></label></div></>:tab==='Publications'?<><div className="panel-title"><div><h3>Bibliothèque éditoriale</h3><p>4 publications · 3 publiées</p></div><button className="admin-save" onClick={()=>setPostsState([...postsState,{title:'Nouvelle publication',status:'Brouillon',type:'Article',updated:'À l’instant'}])}>＋ Nouvelle publication</button></div><div className="admin-post-list">{postsState.map((p,i)=><div key={i}><span className="tiny-thumb">✳</span><b>{p.title}</b><small>{p.type}</small><span className={p.status==='Publié'?'status published':'status draft'}>{p.status}</span><button onClick={()=>setPostsState(postsState.map((v,j)=>i===j?{...v,status:v.status==='Publié'?'Brouillon':'Publié'}:v))}>Basculer statut</button></div>)}</div></>:<GenericAdmin tab={tab}/> }</section>}
 <div className="admin-help">Besoin d’aide ? <a href="mailto:info@congolobilelo.com">Consulter le guide du studio ↗</a><span>Prototype CMS · données locales de démonstration</span></div></div></main></div>
}
function GenericAdmin({tab}){
 const content={
 'Pages & blocs':['Éditeur visuel','Construisez les pages par sections, réorganisez les blocs et ajustez la mise en page responsive.','Hero · grille éditoriale · citation · formulaire','Modifier les pages ↗'],
 'Médiathèque':['Médiathèque','Centralisez vos images, couvertures de livres, fichiers audio et documents.','Bibliothèque organisée · 128 éléments','Ouvrir la médiathèque ↗'],
 'Navigation':['Menus & navigation','Configurez le mega menu, ses rubriques et ses liens depuis une seule interface.','Menu principal · 3 rubriques · 14 liens','Gérer le mega menu ↗'],
 'Boutique':['WooCommerce · boutique','Catalogue de livres, panier, commandes et gestion des stocks. Connectez un fournisseur de paiement pour vendre en ligne.','4 produits · 36 commandes · Paiement non connecté','Gérer les produits ↗'],
 'Formulaires':['Formulaires & inscriptions','Créez des formulaires de contact, de contribution et d’inscription à la newsletter.','Contact · Proposer un manuscrit · Newsletter','Configurer les formulaires ↗'],
 'SEO':['Référencement & partage','Contrôlez les titres SEO, descriptions, URL canoniques et aperçus sociaux.','Score SEO moyen : 86/100 · Sitemap prêt','Ouvrir les réglages SEO ↗'],
 'Langues':['Traductions & langues','Préparez des versions localisées en français, anglais et lingála.','FR actif · EN en préparation · LN en préparation','Gérer les langues ↗'],
 'Sauvegardes':['Sauvegardes & restauration','Planifiez des copies du site et exportez vos données avant toute mise à jour.','Dernière copie locale : aujourd’hui · stockage distant non connecté','Créer une sauvegarde ↗']};const c=content[tab]||['Espace de gestion',tab,'Gérez cette partie de votre plateforme.','Ouvrir ↗'];return <div className="module-card"><div className="module-symbol">{tab==='Boutique'?'◇':tab==='SEO'?'⌕':tab==='Sauvegardes'?'⟳':'✳'}</div><div><span className="eyebrow">MODULE STUDIO</span><h2>{c[0]}</h2><p>{c[1]}</p><div className="module-meta"><span className="green-dot"/>{c[2]}</div><button className="button-dark" onClick={e=>e.currentTarget.textContent='Module prêt à configurer ↗'}>{c[3]}</button></div><div className="module-side"><b>Connecteurs prévus</b><span>WPBakery · éditeur visuel</span><span>Slider · blocs immersifs</span><span>WPML · localisation</span><span>WooCommerce · commerce</span><span>Yoast SEO · visibilité</span><span>Forms · collecte</span><span>UpdraftPlus · sauvegardes</span></div></div>}
function ArticlePage({ slug, onAdmin, cart, setCart }) {
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const api =
      import.meta.env.VITE_WP_API_URL ||
      'https://congolobilelo.com/CSA/wp-json/wp/v2';

    let cancelled = false;
    setPost(null);
    setError('');

    fetch(`${api}/posts?slug=${encodeURIComponent(slug)}&_embed=1`)
      .then(response => {
        if (!response.ok) throw new Error(`Erreur WordPress : ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (cancelled) return;
        if (data.length) setPost(data[0]);
        else setError('Article introuvable.');
      })
      .catch(() => {
        if (!cancelled) setError('Impossible de charger cet article.');
      });

    return () => { cancelled = true; };
  }, [slug]);

  const image = post?._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const date = post
    ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date(post.date))
    : '';

  return (
    <>
      <Header onAdmin={onAdmin} cart={cart} setCart={setCart} />
      <main className="article-page">
        {!post ? (
          <p className="article-message">{error || 'Chargement de l’article…'}</p>
        ) : (
          <article className="article-detail">
            <a className="article-back" href="/#actualites">← Retour aux actualités</a>
            <div className="eyebrow">{date}</div>
            <h1>{textFromHtml(post.title.rendered)}</h1>
            {image && <img className="article-image-full" src={image} alt="" />}
            <div
              className="article-copy"
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />
          </article>
        )}
      </main>
      <Footer onAdmin={onAdmin} />
    </>
  );
}
function App() {
  const [admin, setAdmin] = useState(location.pathname === '/admin');
  const [cart, setCart] = useState(0);

  useEffect(() => {
    const updateAdmin = () => setAdmin(location.pathname === '/admin');
    window.addEventListener('popstate', updateAdmin);
    return () => window.removeEventListener('popstate', updateAdmin);
  }, []);

  const openAdmin = () => {
    history.pushState({}, '', '/admin');
    setAdmin(true);
    window.scrollTo(0, 0);
  };

  const exit = () => {
    history.pushState({}, '', '/');
    setAdmin(false);
    window.scrollTo(0, 0);
  };

  const match = location.pathname.match(/^\/article\/([^/]+)\/?$/);

  if (match && !admin) {
    return (
      <ArticlePage
        slug={decodeURIComponent(match[1])}
        onAdmin={openAdmin}
        cart={cart}
        setCart={setCart}
      />
    );
  }

  return admin
    ? <Admin exit={exit} />
    : <Home onAdmin={openAdmin} cart={cart} setCart={setCart} />;
}

createRoot(document.getElementById('root')).render(<App/>);
