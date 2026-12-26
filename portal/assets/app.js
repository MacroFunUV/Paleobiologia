'use strict';
(() => {
  const script = document.currentScript;
  if (!script) return;
  const base = new URL('../', script.src);
  const isAppHome = !!document.querySelector('.mobile-app #published-blocks');
  const storageKey = 'paleobiologia:last-reading:' + base.pathname;
  const codes=['CAS','ENG','VAL'], pref='paleo.lang:'+base.pathname;
  let code=new URL(location.href).searchParams.get('lang');
  try{if(!codes.includes(code))code=localStorage.getItem(pref);else localStorage.setItem(pref,code)}catch{}
  const i=Math.max(0,codes.indexOf(code)), pick=(...items)=>items[i];
  const words={"Tu espacio de lectura · Paleobiología Esencial":["Your reading space · Essential Palaeobiology","El teu espai de lectura · Paleobiologia essencial"],"Paleobiología":["Essential","Paleobiologia"],"ESENCIAL · MACROFUNUV":["PALAEOBIOLOGY · MACROFUNUV","ESSENCIAL · MACROFUNUV"],"Web del libro ↗":["Book website ↗","Web del llibre ↗"],"Tu espacio de lectura":["Your reading space","El teu espai de lectura"],"La historia de la vida,":["The history of life,","La història de la vida,"],"siempre a mano.":["always to hand.","sempre a mà."],"Lee, vuelve a tus preguntas y conecta lo que aprendes con las evidencias del pasado.":["Read, revisit your questions and connect what you learn with evidence from the past.","Llig, reprén les teues preguntes i relaciona el que aprens amb les evidències del passat."],"Instalar en mi móvil":["Install on my phone","Instal·la al mòbil"],"Cómo instalarla":["How to install","Com s’instal·la"],"Empieza por aquí":["Start here","Comença ací"],"Introducción a la paleobiología":["Introduction to palaeobiology","Introducció a la paleobiologia"],"El registro fósil, las primeras interpretaciones y el desarrollo de las ideas evolutivas.":["The fossil record, its earliest interpretations and the development of evolutionary thought.","El registre fòssil, les primeres interpretacions i el desenvolupament de les idees evolutives."],"Comenzar la lectura":["Start reading","Comença la lectura"],"Explora y estudia":["Explore and study","Explora i estudia"],"A tu ritmo":["At your own pace","Al teu ritme"],"Conversar con el libro":["Ask the tutors","Pregunta als tutors"],"Tutores por temas, lecturas y fuentes.":["Browse tutors by topic, reading and source.","Consulta els tutors per temes, lectures i fonts."],"Con conexión y clave de aula":["Online with a class password","Amb connexió i clau d’aula"],"Prácticas y simulaciones":["Practicals and simulations","Pràctiques i simulacions"],"Simula la deriva genética y explora la rarefacción en R.":["Simulate genetic drift and explore rarefaction in R.","Simula la deriva genètica i explora la rarefacció en R."],"También en la lectura guardada":["Also available offline","També disponible sense connexió"],"Repaso interactivo":["Interactive revision","Repàs interactiu"],"Actividades y preguntas para repasar.":["Activities and questions to help you revise.","Activitats i preguntes per a repassar."],"Algunas actividades necesitan conexión":["Some activities require internet access","Algunes activitats necessiten connexió"],"Paleobiología en juego":["Palaeobiology games","Paleobiologia en joc"],"Cuatro juegos de mesa vinculados al libro.":["Four board games to accompany the book.","Quatre jocs de taula vinculats al llibre."],"Clave de aula · Requiere conexión":["Class password · Online only","Clau d’aula · Cal connexió"],"Otras formas de leer":["Other ways to read","Altres maneres de llegir"],"PDF y EPUB en los tres idiomas.":["PDF and EPUB in all three languages.","PDF i EPUB en els tres idiomes."],"Descarga independiente":["Separate download","Descàrrega independent"],"La lectura publicada":["Published sections","Apartats publicats"],"Edición en preparación":["Edition in progress","Edició en preparació"],"Abrir la Introducción":["Open the introduction","Obri la introducció"],"Los nuevos apartados aparecerán aquí cuando se incorporen al libro.":["New sections will appear here as they are published.","Els apartats nous apareixeran ací a mesura que es publiquen."],"Llévate la lectura":["Take the book with you","Emporta’t el llibre"],"Sin conexión":["Offline","Sense connexió"],"Guarda el libro en los tres idiomas y las dos prácticas. Las imágenes externas necesitan conexión.":["Save the book in all three languages and both practicals. External images require an internet connection.","Guarda el llibre en les tres llengües i les dues pràctiques. Les imatges externes necessiten connexió."],"Consultando el tamaño de la lectura…":["Checking download size…","Calculant la mida de la descàrrega…"],"Guardar lectura":["Save for offline reading","Guarda la lectura"],"Eliminar copia guardada":["Remove saved copy","Elimina la còpia guardada"],"Preparando el guardado en este navegador…":["Preparing offline storage…","Preparant el navegador per a guardar la lectura…"],"Los tutores, los vídeos y las aplicaciones externas necesitan conexión. Los PDF y EPUB se descargan aparte.":["Tutors, videos and external apps require internet access. Download PDF and EPUB files separately.","Els tutors, els vídeos i les aplicacions externes necessiten connexió. Els fitxers PDF i EPUB es descarreguen a banda."],"Cómo instalar la aplicación":["How to install the app","Com s’instal·la l’aplicació"],"En Android, abre esta página en Chrome y pulsa «Instalar en mi móvil». Si el navegador no muestra la instalación, abre su menú ⋮ y busca «Instalar aplicación» o «Añadir a pantalla de inicio».":["On Android, open this page in Chrome and tap ‘Install on my phone’. If the option does not appear, open the ⋮ menu and choose ‘Install app’ or ‘Add to Home screen’.","En Android, obri esta pàgina en Chrome i toca «Instal·la al mòbil». Si no apareix l’opció, obri el menú ⋮ i tria «Instal·la l’aplicació» o «Afig a la pantalla d’inici»."],"La app mostrará la edición más reciente al conectarte. Actualiza la copia sin conexión desde esta página.":["The app shows the latest edition when you’re online. Update your offline copy here.","L’aplicació mostrarà l’edició més recent quan et connectes. Actualitza la còpia sense connexió des d’ací."],"En el iPhone, abre la página en Safari y elige Compartir y Añadir a pantalla de inicio.":["On iPhone, open the page in Safari, tap Share and choose Add to Home Screen.","En l’iPhone, obri la pàgina en Safari, toca Compartir i tria Afig a la pantalla d’inici."],"Tu punto de lectura y la copia que guardes se conservan solo en este dispositivo.":["Your reading position and offline copy are stored only on this device.","El punt de lectura i la còpia que guardes es conserven només en este dispositiu."],"Licencia":["Licence","Llicència"],"Créditos":["Credits","Crèdits"],"Bibliografía":["References","Bibliografia"],"Inicio":["Home","Inici"],"Leer":["Read","Llig"],"Tutores":["Tutors","Tutors"],"Actividades":["Activities","Activitats"],"Obras citadas en el libro.":["Works cited in the book.","Obres citades en el llibre."],"Buscar en el libro":["Search the book","Busca en el llibre"],"Contacto":["Contact","Contacte"],"Instalar aplicación":["Install app","Instal·la l’aplicació"],"Estás usando tu aplicación de lectura.":["You’re using the installed app.","Estàs utilitzant l’aplicació instal·lada."],"Instalación confirmada. Encontrarás el icono entre tus aplicaciones.":["Installed. Look for the icon among your apps.","Instal·lació confirmada. Trobaràs la icona entre les aplicacions."],"Puedes volver a instalarla desde el menú del navegador.":["You can install it later from your browser menu.","Pots instal·lar-la més avant des del menú del navegador."],"Abre el menú del navegador para instalar la aplicación.":["Open your browser menu to install the app.","Obri el menú del navegador per a instal·lar l’aplicació."],"Abre el menú ⋮ de Chrome y busca «Instalar aplicación» o «Añadir a pantalla de inicio».":["In Chrome’s ⋮ menu, choose Install app or Add to Home screen.","En el menú ⋮ de Chrome, tria Instal·la l’aplicació o Afig a la pantalla d’inici."],"Estás sin conexión. Los tutores y los recursos externos necesitan Internet.":["You’re offline. Tutors and external resources need internet access.","Estàs sense connexió. Els tutors i els recursos externs necessiten internet."],"Abrir la lectura guardada":["Open saved reading","Obri la lectura guardada"],"Continuar la lectura →":["Resume reading →","Continua la lectura →"],"Donde lo dejaste":["Where you left off","On ho vas deixar"],"Tu punto de lectura está guardado en este dispositivo.":["Your place is saved on this device.","El punt de lectura està guardat en este dispositiu."],"Lectura guardada":["Saved for offline reading","Lectura guardada"],"La lectura publicada está lista para abrirse sin conexión en este dispositivo.":["The book is ready to read offline on this device.","Ja pots llegir el llibre sense connexió en este dispositiu."],"Actualizar lectura guardada":["Update offline copy","Actualitza la lectura guardada"],"Hay una nueva edición disponible para guardar.":["A new edition is available to save.","Hi ha una nova edició disponible per a guardar."],"Tu copia guardada sigue disponible. Podrás actualizarla cuando te conectes.":["Your saved copy is available. You can update it when you’re online.","La còpia guardada continua disponible. Podràs actualitzar-la quan et connectes."],"Puedes guardar la lectura antes de salir o viajar.":["Save the book before travelling.","Pots guardar el llibre abans de viatjar."],"Conéctate para guardar la lectura por primera vez.":["Connect to the internet to save the book for the first time.","Connecta’t per a guardar el llibre per primera vegada."],"Guardando el texto y las ilustraciones…":["Saving text and illustrations…","Guardant el text i les il·lustracions…"],"Abrir el libro publicado":["Open the published book","Obri el llibre publicat"],"El tamaño de la lectura se mostrará al conectarte.":["Connect to see the download size.","Veuràs la mida de la descàrrega quan et connectes."],"La copia sin conexión se ha eliminado de este dispositivo. Puedes volver a guardarla cuando quieras.":["Offline copy removed. Save it again at any time.","S’ha eliminat la còpia sense connexió. Pots tornar a guardar-la quan vulgues."],"Este navegador permite leer el libro, pero no ha podido preparar el guardado. Abre la página en Chrome para Android.":["Offline storage is unavailable in this browser. Try Chrome on Android.","Este navegador no ha pogut preparar la descàrrega. Prova Chrome en Android."],"Para instalar y guardar la lectura, abre esta página en Chrome para Android.":["Open this page in Chrome on Android to install the app and save the book.","Obri la pàgina en Chrome per a Android per a instal·lar l’aplicació i guardar el llibre."],"Paleobiología Esencial":["Essential Palaeobiology","Paleobiologia essencial"],"Lectura sin conexión · Paleobiología Esencial":["Offline reading · Essential Palaeobiology","Lectura sense connexió · Paleobiologia essencial"],"Ahora estás sin conexión.":["You’re offline.","Ara estàs sense connexió."],"Si guardaste la lectura en este dispositivo, puedes abrirla desde la aplicación. Los tutores, los vídeos, los PDF y las actividades externas necesitan conexión.":["Open your saved book from the app. Tutors, videos, PDFs and external activities require internet access.","Obri la lectura guardada des de l’aplicació. Els tutors, els vídeos, els PDF i les activitats externes necessiten connexió."],"Abrir mi espacio de lectura →":["Open my reading space →","Obri el meu espai de lectura →"],"Cuando vuelvas a conectarte, podrás guardar o actualizar la lectura publicada.":["You can save or update the book when you’re back online.","Quan tornes a connectar-te, podràs guardar o actualitzar la lectura."],"Navegación de la aplicación":["App navigation","Navegació de l’aplicació"],"Progreso de guardado de la lectura":["Download progress","Progrés de la descàrrega"]};
  function tr(s){return i && words[s.trim()] ? s.replace(s.trim(),words[s.trim()][i-1]) : s}
  function reader(id){
    const u=new URL('index.html',base);u.searchParams.set('lang',codes[i]);u.hash=id;return u;
  }
  if(document.body.classList.contains('mobile-app')){
    document.documentElement.lang=pick('es','en-GB','ca-valencia');
    document.title=tr(document.title);
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){const n=walker.currentNode;if(!n.parentElement.closest('script,style'))n.data=tr(n.data)}
    for(const n of document.querySelectorAll('[aria-label]'))n.setAttribute('aria-label',tr(n.getAttribute('aria-label')));
    for(const a of document.querySelectorAll('a[href]')){
      const url=new URL(a.href);
      if(url.pathname===base.pathname+'index.html')a.href=reader(url.searchParams.get('passage')||'inicio');
      if(a.closest('.app-languages')&&url.searchParams.get('lang')===codes[i])a.setAttribute('aria-current','page')
    }
  }
  const readingsUrl='https://desktop-tmccurk.tail0fac6b.ts.net/fuentes?lang=';
  const askLabel=pick('Pregunta a la fuente','Ask this source','Pregunta a la font');
  const libraryName=pick('Paleobiblioteca','Palaeolibrary','Paleobiblioteca');
  if(isAppHome){
    const card=document.createElement('section'), heading=document.createElement('h2'), icon=document.createElement('img'), info=document.createElement('p'), button=document.createElement('a');
    card.className='app-section';
    heading.style.cssText='display:flex;align-items:center;gap:12px';
    icon.src=new URL('asistentes/ammonite.svg',base);icon.width=44;icon.height=44;icon.alt='';
    heading.append(icon,libraryName);
    info.textContent=pick('Elige un artículo o libro y pregunta por sus métodos, resultados o conclusiones. Accede con la clave de aula.','Choose an article or book and ask about its methods, results or conclusions. Use your course key.','Tria un article o llibre i pregunta pels mètodes, resultats o conclusions. Entra amb la clau d’aula.');
    button.href=readingsUrl+codes[i];button.textContent=askLabel;button.className='app-button';
    card.append(heading,info,button);
    document.querySelector('.app-offline-card')?.before(card);
  }
  document.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(!a||!a.href.startsWith(readingsUrl)||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof HTMLDialogElement==='undefined')return;
    event.preventDefault();
    const modal=document.createElement('dialog'), bar=document.createElement('div'), icon=document.createElement('img'), name=document.createElement('strong'), back=document.createElement('button'), frame=document.createElement('iframe');
    modal.id='paleo-source';modal.setAttribute('aria-label',askLabel);
    modal.style.cssText='padding:0;border:0;border-radius:12px;background:#faf9f5;color:#243e37;width:min(100%,48rem);height:96vh;height:96dvh;max-height:100%;max-width:100%;margin:auto;overflow:hidden;box-shadow:0 12px 70px #122f2966;display:flex;flex-direction:column';
    bar.style.cssText='display:flex;align-items:center;gap:9px;flex:none;padding:8px 12px;background:#285d55;color:white;font:18px/1.2 Georgia,serif';
    icon.src=new URL('asistentes/ammonite.svg',base);icon.width=36;icon.height=36;icon.alt='';
    name.style.cssText='flex:1;min-width:0;font:inherit;overflow-wrap:anywhere;color:white';
    name.textContent=pick('Paleobiología','Palaeobiology','Paleobiologia');
    back.type='button';back.textContent='‹ '+pick('Volver','Back','Torna');
    back.style.cssText='min-height:44px;font:16px system-ui;color:white;background:transparent;border:1px solid #ffffff85;border-radius:7px;padding:6px 12px;cursor:pointer';
    frame.title=askLabel;frame.style.cssText='display:block;width:100%;flex:1;min-height:0;border:none;margin:0';frame.referrerPolicy='no-referrer';
    const old=document.documentElement.style.overflow;
    modal.onclose=()=>{modal.remove();document.documentElement.style.overflow=old;a.focus({preventScroll:true})};
    back.onclick=()=>modal.close();
    bar.append(icon,name,back);modal.append(bar,frame);document.body.append(modal);
    modal.showModal();document.documentElement.style.overflow='hidden';frame.src=a.href;
  });
  if(isAppHome){
    const mount=()=>{
      if(!navigator.onLine || document.getElementById('paleo-mascota'))return;
      const companion=document.createElement('script');
      companion.dataset.readerLang=codes[i];
      companion.src=new URL('asistentes/integracion.js?v=258',base);
      document.head.append(companion);
    };
    mount();
    window.addEventListener('online',mount);
    for(const a of document.querySelectorAll('a[href="../juegos/"], a[href="../creditos.html"],.app-bottom-nav a[href="./"]')){
      const url=new URL(a.href);url.searchParams.set('lang',codes[i]);a.href=url.href;
    }
  }
  if(isAppHome && typeof HTMLDialogElement!=='undefined'){
    const t=pick,el=(parent,tag,text)=>{const a=document.createElement(tag);if(text!=null)a.textContent=text;parent.append(a);return a};
    const contact=el(document.body,'dialog');
    contact.id='contacto';contact.setAttribute('aria-labelledby','titulo-contacto');
    el(document.head,'style',`
    #contacto{color:#243e37;background:#fcfbf7;border:1px solid #d6dfd0;border-radius:16px;padding:0 18px 18px;width:min(520px,94vw);max-height:88vh;max-height:88dvh;box-sizing:border-box;font:15px/1.45 system-ui;overscroll-behavior:contain}
    #contacto::backdrop{background:#102e28a8}
    #contacto>div{display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;background:#fcfbf7;padding:8px 0;border-bottom:1px solid #d6dfd0}
    #contacto h2{margin:0;font:26px Georgia}
    #contacto label{display:block;font-weight:600;margin:10px 0}
    #contacto input:not([hidden]),#contacto textarea{display:block;width:100%;padding:9px;box-sizing:border-box;margin-top:3px;border:1px solid #829c92;border-radius:6px;color:#243e37;background:white;font:16px/1.35 system-ui}
    #contacto button{background:transparent;color:#22594e;min-height:44px;border:0;text-decoration:underline;font:15px system-ui;cursor:pointer;padding:7px}
    #contacto button[type=submit]{width:100%;background:#285d55;color:white;text-decoration:none;border-radius:6px;font-weight:600}
    #contacto button:disabled{opacity:.6}
    #contacto p:empty{display:none}
    #contacto p[role=status]{overflow-wrap:anywhere;font-weight:bold}
    #contacto :focus-visible{outline:3px solid #b5802d;outline-offset:2px}
    `);
    const bar=el(contact,'div');
    el(bar,'h2',t('Contacto','Contact','Contacte')).id='titulo-contacto';
    const close=el(bar,'button',t('Cerrar','Close','Tanca'));close.type='button';close.onclick=()=>contact.close();
    const open=()=>{if(!contact.open){contact.showModal();contact.scrollTop=0}};
    const trigger=el(document.querySelector('.app-install-row')||document.querySelector('.app-welcome'),'button',t('Enviar consulta','Send an enquiry','Envia una consulta'));
    trigger.type='button';trigger.className='app-button';trigger.onclick=open;
    for(const a of document.querySelectorAll('.app-footer a'))if(new URL(a.href).hash==='#contacto'){
      a.href='#contacto';a.onclick=e=>{e.preventDefault();open()};
    }
    const mail='humberto.ferron@uv.es';
el(contact,'p',t('Tu nombre, correo y mensaje se enviarán a Humberto Ferrón para responder a tu consulta. Evita incluir datos sensibles.','Your name, email and message will be sent to Humberto Ferrón so he can reply. Please leave out sensitive information.','El nom, el correu i el missatge s’enviaran a Humberto Ferrón perquè puga respondre a la consulta. Evita incloure dades sensibles.'));
const form=el(contact,'form');
function field(label,tag='input'){const a=el(el(form,'label',label),tag);a.required=true;return a}
const name=field(t('Nombre','Name','Nom')),sender=field(t('Correo electrónico','Email','Correu electrònic'));sender.type='email';
const topic=field(t('Asunto','Subject','Assumpte')),msg=field(t('Mensaje','Message','Missatge'),'textarea');msg.rows=6;
name.autocomplete='name';sender.autocomplete='email';
const inputs=[name,sender,topic,msg];
inputs.forEach((v,i)=>{v.maxLength=[100,254,160,4000][i];v.oninput=()=>v.setCustomValidity('')});
const trap=el(form,'input');trap.name='website';trap.hidden=true;trap.autocomplete='off';trap.tabIndex=-1;
const send=el(form,'button',t('Enviar mensaje','Send message','Envia el missatge'));send.type='submit';
const status=el(form,'p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
const draft=el(form,'button',t('Abrir en mi correo','Open in my email app','Obri en el meu correu'));draft.type='button';
draft.onclick=()=>{location.href='mailto:'+mail+'?subject='+encodeURIComponent(topic.value)+'&body='+encodeURIComponent(msg.value+'\n\n'+name.value+'\n'+sender.value)};
form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled)return;
 for(const v of inputs)if(!v.value.trim()){v.setCustomValidity(t('Completa este campo.','Please fill in this field.','Ompli este camp.'));v.reportValidity();return}
 const body=JSON.stringify({name:name.value,email:sender.value,subject:topic.value,message:msg.value,website:trap.value});
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),35000);
 send.disabled=true;inputs.forEach(v=>v.readOnly=true);
 status.textContent=t('Enviando…','Sending…','Enviant…');
 try{
  const result=await fetch('https://desktop-tmccurk.tail0fac6b.ts.net/api/contacto',{method:'POST',headers:{'Content-Type':'application/json'},body,signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'});
  if(result.status===202){form.reset();feedback.replaceChildren();status.textContent=t('El servidor de correo ha aceptado tu mensaje. Gracias.','The mail server has accepted your message. Thank you.','El servidor de correu ha acceptat el missatge. Gràcies.')}
  else if(result.status===429)status.textContent=t('Se ha alcanzado el límite de envíos o el mensaje está repetido. Espera unos minutos.','Too many requests or a duplicate message. Please wait a few minutes.','S’ha arribat al límit d’enviaments o el missatge està repetit. Espera uns minuts.');
  else if([400,413].includes(result.status))status.textContent=t('Revisa el correo y los campos del formulario.','Check your email address and the form fields.','Revisa el correu i els camps del formulari.');
  else throw Error();
 }catch{status.textContent=t('No se pudo confirmar el envío. El texto sigue aquí. Puedes copiarlo o abrir tu correo.','We could not confirm submission. Your text is still here. Copy it or open your email app.','No s’ha pogut confirmar l’enviament. El text continua ací. Pots copiar-lo o obrir el correu.')}
 finally{clearTimeout(timer);send.disabled=false;inputs.forEach(v=>v.readOnly=false)}
};

const copy=el(form,'button',t('Copiar mensaje','Copy message','Copia el missatge'));copy.type='button';
const feedback=el(form,'p');feedback.setAttribute('role','status');
copy.onclick=async()=>{const text=[topic.value,msg.value,name.value,sender.value].join('\n\n');try{await navigator.clipboard.writeText(text);feedback.textContent=t('Mensaje copiado.','Message copied.','Missatge copiat.')}catch{feedback.replaceChildren();const a=el(feedback,'textarea');a.value=text;a.select()}};

    if(location.hash==='#contacto')open();
  }
  let installPrompt = null;
  let installed = matchMedia('(display-mode: standalone)').matches;
  let workerRegistration;
  let offlineManifest;
  let savedState;
  let downloading = false;
  const $ = id => document.getElementById(id);
  const element = (tag, text, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; };
  const sizeLabel = bytes => (bytes / 1048576).toLocaleString(pick('es','en-GB','ca'), {maximumFractionDigits: 1}) + ' MB';
  const safeURL = value => { try { const url = new URL(value, base); return url.origin === base.origin && url.pathname.startsWith(base.pathname) ? url : null; } catch { return null; } };

  function updateInstall() {
    document.querySelectorAll('[data-install-app]').forEach(button => {
      button.hidden = installed;
      button.textContent = installPrompt ? tr('Instalar aplicación') : tr('Instalar en mi móvil');
    });
    if (installed && $('install-status')) $('install-status').textContent = tr('Estás usando tu aplicación de lectura.');
  }
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; updateInstall(); });
  window.addEventListener('appinstalled', () => { installed = true; installPrompt = null; updateInstall(); });
  document.querySelectorAll('[data-install-app]').forEach(button => button.addEventListener('click', async () => {
    if (installPrompt) {
      const prompt = installPrompt; installPrompt = null;
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if ($('install-status')) $('install-status').textContent = choice.outcome === 'accepted' ? tr('Instalación confirmada. Encontrarás el icono entre tus aplicaciones.') : tr('Puedes volver a instalarla desde el menú del navegador.');
      } catch { if ($('install-status')) $('install-status').textContent = tr('Abre el menú del navegador para instalar la aplicación.'); }
    } else {
      const help = $('instalar');
      if (help) { help.open = true; help.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'}); }
      if ($('install-status')) $('install-status').textContent = /iPhone|iPad/.test(navigator.userAgent) ? tr('En el iPhone, abre la página en Safari y elige Compartir y Añadir a pantalla de inicio.') : tr('Abre el menú ⋮ de Chrome y busca «Instalar aplicación» o «Añadir a pantalla de inicio».');
    }
    updateInstall();
  }));
  updateInstall();
  document.querySelectorAll('a[href="#instalar"]').forEach(link => link.addEventListener('click', () => {
    const help = $('instalar'); if (help) help.open = true;
  }));

  function connectionNotice() {
    let notice = $('paleo-offline-notice');
    if (navigator.onLine) { notice?.remove(); return; }
    if (!notice) {
      notice = element('aside', undefined, 'paleo-offline-notice'); notice.id = 'paleo-offline-notice'; notice.setAttribute('role', 'status');
      notice.append(document.createTextNode(tr('Estás sin conexión. Los tutores y los recursos externos necesitan Internet.')+' '));
      const link = element('a', tr('Abrir la lectura guardada')); link.href = new URL('app/', base); notice.append(link);
      (document.querySelector('main') || document.body).prepend(notice);
    }
  }
  window.addEventListener('online', connectionNotice); window.addEventListener('offline', connectionNotice); connectionNotice();

  function trackReading() {
    const passages = [...document.querySelectorAll('.pasaje[data-passage-id]')].filter(node => /^C\d-B\d{2}\.P\d{3}[a-z]?$/.test(node.id));
    if (!passages.length || !('IntersectionObserver' in window)) return;
    const visible = new Map(); let timer;
    const remember = () => {
      const node = [...visible.values()].filter(node => node.getBoundingClientRect().bottom > 90).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
      if (!node) return;
      let title = node.querySelector('h2,h3,h4,h5')?.textContent;
      if (!title) {
        const headings = [...document.querySelectorAll('main h2,main h3,main h4,main h5')];
        title = headings.filter(h => h.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING).at(-1)?.textContent;
      }
      title = (title || 'Continuar la lectura').replace(/Anchor\s*$/,'').trim().slice(0,160);
      const url = new URL(location.href); url.hash = node.id; url.search = '';
      try { localStorage.setItem(storageKey, JSON.stringify({href: url.pathname + url.hash, title, saved: Date.now()})); } catch {}
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) { if (entry.isIntersecting) visible.set(entry.target.id, entry.target); else visible.delete(entry.target.id); }
      clearTimeout(timer); timer = setTimeout(remember, 1200);
    }, {rootMargin: '-15% 0px -35% 0px', threshold: 0});
    passages.forEach(node => observer.observe(node));
    window.addEventListener('pagehide', remember);
  }
  trackReading();

  async function loadContents() {
    const response = await fetch(new URL('app/app-data.json', base), {cache: 'no-cache'});
    if (!response.ok) throw new Error('No se ha podido abrir el índice.');
    const data = await response.json();
    const list = $('published-blocks'); list.replaceChildren();
    for (const block of data.blocks) {
      const url = reader(block.start);
      const item = element('li'); const link = element('a', block.labels[i]); link.href = url; item.append(link); list.append(item);
    }
    $('edition-label').textContent = data.blocks.length + pick(' apartados disponibles',' sections available',' apartats disponibles');
    try {
      const resume = JSON.parse(localStorage.getItem(storageKey) || 'null');
      const url = resume && safeURL(resume.href);
      if (url && data.blocks.some(b=>b.ids.includes(url.hash.slice(1))) && /^#C\d-B\d{2}\.P\d{3}[a-z]?$/.test(url.hash)) {
        $('continue-reading').href = reader(url.hash.slice(1)); $('continue-reading').textContent = tr('Continuar la lectura →');
        $('resume-title').textContent = data.blocks.find(b=>b.ids.includes(url.hash.slice(1))).labels[i];
        $('resume-label').textContent = tr('Donde lo dejaste'); $('resume-description').textContent = tr('Tu punto de lectura está guardado en este dispositivo.');
      }
    } catch {}
  }

  function messageWorker(type, onProgress) {
    return new Promise((resolve, reject) => {
      const worker = workerRegistration?.active || navigator.serviceWorker?.controller;
      if (!worker) { reject(new Error('El guardado aún no está preparado. Espera unos segundos y vuelve a intentarlo.')); return; }
      const channel = new MessageChannel();
      let timer;
      const resetTimer = () => { clearTimeout(timer); timer = setTimeout(() => { channel.port1.close(); reject(new Error('No se ha podido completar el guardado. Puedes intentarlo de nuevo.')); }, 90000); };
      channel.port1.onmessage = event => {
        const data = event.data;
        if (!data || typeof data.type !== 'string') return;
        if (data.type === 'progress') { resetTimer(); onProgress?.(data); return; }
        clearTimeout(timer); channel.port1.close();
        if (data.type === 'error') reject(new Error(data.message)); else resolve(data);
      };
      resetTimer(); worker.postMessage({type}, [channel.port2]);
    });
  }

  function updateSavedUI() {
    if (!isAppHome || downloading) return;
    const ready = savedState?.saved;
    $('delete-reading').hidden = !ready;
    $('save-reading').disabled = !workerRegistration || !offlineManifest || !navigator.onLine;
    if (ready && savedState.version === offlineManifest?.version) {
      $('save-reading').textContent = tr('Lectura guardada'); $('save-reading').disabled = true;
      $('offline-status').textContent = tr('La lectura publicada está lista para abrirse sin conexión en este dispositivo.');
    } else if (ready) {
      $('save-reading').textContent = tr('Actualizar lectura guardada');
      $('offline-status').textContent = navigator.onLine ? tr('Hay una nueva edición disponible para guardar.') : tr('Tu copia guardada sigue disponible. Podrás actualizarla cuando te conectes.');
    } else {
      $('save-reading').textContent = tr('Guardar lectura');
      $('offline-status').textContent = navigator.onLine ? tr('Puedes guardar la lectura antes de salir o viajar.') : tr('Conéctate para guardar la lectura por primera vez.');
    }
  }

  async function refreshSaved() { savedState = await messageWorker('STATUS'); updateSavedUI(); }
  async function downloadBook() {
    if (downloading) return;
    downloading = true; $('save-reading').disabled = true; $('delete-reading').disabled = true; $('download-progress').hidden = false;
    $('offline-status').textContent = tr('Guardando el texto y las ilustraciones…');
    try {
      savedState = await messageWorker('DOWNLOAD_BOOK', data => {
        $('download-progress').value = data.percent;
        $('offline-status').textContent = pick('Guardando la lectura… ','Saving… ','Guardant la lectura… ') + data.percent + ' %';
      });
      downloading = false; updateSavedUI();
    } catch (error) { downloading = false; $('offline-status').textContent = pick(error.message,'Could not update the offline copy. Check your connection and free space, then try again.','No s’ha pogut actualitzar la còpia. Comprova la connexió i l’espai disponible i torna-ho a provar.'); $('save-reading').disabled = !navigator.onLine; }
    finally { $('delete-reading').disabled = false; $('download-progress').hidden = true; }
  }

  async function prepareHome() {
    try { await loadContents(); } catch { $('edition-label').textContent = tr('Abrir el libro publicado'); }
    try {
      const response = await fetch(new URL('app/offline-book.json', base), {cache: 'no-store'});
      if (!response.ok) throw new Error('No disponible');
      offlineManifest = await response.json();
      $('offline-size').textContent = pick('Descarga aproximada','Estimated download','Descàrrega aproximada')+' · '+sizeLabel(offlineManifest.bytes);
    } catch { $('offline-size').textContent = tr('El tamaño de la lectura se mostrará al conectarte.'); }
    $('save-reading').addEventListener('click', downloadBook);
    $('delete-reading').addEventListener('click', async () => {
      if (downloading) return;
      try { await messageWorker('REMOVE_BOOK'); savedState = {saved:false}; updateSavedUI(); $('offline-status').textContent = tr('La copia sin conexión se ha eliminado de este dispositivo. Puedes volver a guardarla cuando quieras.'); }
      catch (error) { $('offline-status').textContent = pick(error.message,'Could not update the offline copy. Check your connection and free space, then try again.','No s’ha pogut actualitzar la còpia. Comprova la connexió i l’espai disponible i torna-ho a provar.'); }
    });
    window.addEventListener('online',async()=>{
      try{const response=await fetch(new URL('app/offline-book.json',base),{cache:'no-store'});if(response.ok){offlineManifest=await response.json();$('offline-size').textContent=sizeLabel(offlineManifest.bytes)}}catch{}
      updateSavedUI()
    }); window.addEventListener('offline', updateSavedUI);
    updateSavedUI();
  }

  if (isAppHome) prepareHome();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register(new URL('sw.js', base), {scope: base.pathname, updateViaCache:'none'})
      .then(() => navigator.serviceWorker.ready)
      .then(registration => { workerRegistration = registration; if (isAppHome) refreshSaved().catch(() => updateSavedUI()); })
      .catch(() => { if (isAppHome) $('offline-status').textContent = tr('Este navegador permite leer el libro, pero no ha podido preparar el guardado. Abre la página en Chrome para Android.'); });
  } else if (isAppHome) $('offline-status').textContent = tr('Para instalar y guardar la lectura, abre esta página en Chrome para Android.');
})();
