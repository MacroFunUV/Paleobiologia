'use strict';
(async () => {
  const script = document.currentScript || [...document.scripts].find(s => new URL(s.src, location.href).pathname.endsWith('/asistentes/integracion.js'));
  if (!script || document.getElementById('paleo-mascota')) return;
  const assets = new URL('.', script.src);
  const reader=script.dataset.readerLang;
  const requested=reader||new URLSearchParams(location.search).get('lang');
  const code=['CAS','ENG','VAL'].includes(requested)?requested:
    (/^en/i.test(document.documentElement.lang)?'ENG':/^(ca|val)/i.test(document.documentElement.lang)?'VAL':'CAS');
  const tr=(es,en,va)=>code==='ENG'?en:code==='VAL'?va:es;
  let config, registry;
  try {
    const results = await Promise.all([fetch(new URL('config.json', assets), {cache: 'no-store'}), fetch(new URL('tutores.json', assets), {cache: 'no-cache'})]);
    if (results.some(r => !r.ok)) return;
    [config, registry] = await Promise.all(results.map(r => r.json()));
  } catch { return; }
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('integracion.css', assets); document.head.append(css);
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el; };
  const docs = new Map(registry.documents.map(d => [d.key, d]));
  const transition = config.enabled ? null : config.transition;
  const connection = transition || config;
  const pending = new Set(transition?.pending_tutors || []);
  let endpoint;
  try { if (connection.endpoint) { endpoint = new URL(connection.endpoint); if (endpoint.protocol !== 'https:') endpoint = null; } } catch {}
  function information(tutor) {
    const footer = make('aside', 'paleo-information');
    footer.append(make('p', '', 'Este tutor utiliza inteligencia artificial. Contrasta sus respuestas con el manual y las fuentes citadas.'));
    const details = make('details'); details.append(make('summary', '', 'Leer más sobre este tutor'));
    for (const text of [
      'Este asistente acompaña tu estudio de la paleobiología y te ayuda a explorar conceptos, relacionar ideas y encontrar lecturas pertinentes.',
      'Utiliza un modelo de lenguaje ejecutado mediante Ollama. Su adaptación a la asignatura combina instrucciones docentes con la consulta de fragmentos del manual publicado y de los documentos habilitados para este tema. La selección de esos documentos no modifica el entrenamiento previo del modelo. El alcance de las respuestas depende de los materiales incorporados y de los fragmentos que consigue recuperar.',
      'Puede cometer errores, omitir matices, confundir conceptos o atribuir a una fuente algo que esta no sostiene. Una explicación convincente, extensa o acompañada de citas puede contener inexactitudes. Las respuestas se generan durante la conversación y requieren contraste con las fuentes originales.',
      'Úsalo como herramienta de apoyo y exploración. Para preparar el examen o elaborar trabajos, fundamenta tus conclusiones en el manual, las lecturas y las orientaciones del profesorado. Comprueba los pasajes originales, especialmente las fechas, las atribuciones y las cuestiones discutidas. Si detectas una respuesta dudosa, consúltala con el profesorado.',
      'Este recurso forma parte de PaleoBot-UV, proyecto de innovación educativa PIEE-4422537 de la Universitat de València, desarrollado en el marco de la convocatoria del Rectorado para el curso 2026–2027. Agradecemos al Servei de Formació Permanent i Innovació Educativa su labor de impulso y apoyo a la innovación docente.',
    ]) details.append(make('p', '', text));
    const references = make('details'); references.append(make('summary', '', 'Fuentes bibliográficas de este tutor'));
    references.append(make('p', '', transition && !pending.has(tutor?.id) ? transition.book_citation : registry.book_citation));
    if (tutor) {
      for (const [title, keys] of [['Lecturas principales del tema', tutor.priority_readings], ['Bibliografía complementaria', tutor.secondary_references], ['Libros generales de apoyo', tutor.background_documents]]) {
        if (!keys.length) continue;
        references.append(make('h4', '', title));
        for (const key of keys) { const doc = docs.get(key); if (doc) references.append(make('p', 'paleo-reference', doc.citation)); }
      }
      references.append(make('p', 'paleo-small', 'Biblioteca preparada para esta edición. El servicio debe confirmar la misma versión para permitir la conversación. Las referencias de una respuesta corresponden a los fragmentos recuperados en esa consulta.'));
    } else references.append(make('p', '', 'La mascota consulta el manual publicado. Los tutores temáticos añaden sus lecturas específicas.'));
    footer.append(details, references); return footer;
  }
  function frame(scope) {
    const holder = make('div', 'paleo-frame-holder');
    const status = make('p', 'paleo-status', tr("Conectando con el asistente…","Connecting to the assistant.","Connectant amb l’assistent.")); holder.append(status);
    if (pending.has(scope) || !connection.enabled || !endpoint) { status.textContent = tr("La conversación estará disponible cuando se actualice el equipo de oficina. Puedes explorar estas preguntas y consultar las fuentes.","The tutor is temporarily unavailable. You can still browse questions and sources.","El tutor no està disponible ara mateix. Pots consultar les preguntes i les fonts."); return holder; }
    if (transition?.covered_blocks?.length && scope === 'general') {
      const lastBlock = transition.covered_blocks.at(-1).split('-')[1];
      holder.prepend(make('p', 'paleo-small', `El asistente general consulta por ahora los bloques B1–B${Number(lastBlock.slice(1))}.`));
    }
    const iframe = make('iframe'); iframe.title = scope === 'general' ? tr("Asistente general de Paleobiología","General palaeobiology tutor","Assistent general de paleobiologia") : 'Tutor ' + scope;
    iframe.setAttribute('sandbox', 'allow-scripts allow-forms allow-same-origin allow-popups'); iframe.referrerPolicy = 'no-referrer';
    const url = new URL(scope==='general'?'/piloto-'+code+'.html':'/embed.html', endpoint); if(scope==='general')url.searchParams.set('lang',code); url.searchParams.set('scope', scope); url.searchParams.set('book', connection.book_fingerprint); url.searchParams.set('registry', connection.registry_fingerprint); if (scope !== 'general') url.searchParams.set('embedded', '1'); iframe.src = url.href; iframe.hidden = true;
    const direct = new URL(url.href);
    direct.searchParams.delete('embedded');
    const openTutor = make('a', '', tr("Abrir el tutor en otra pestaña","Open the tutor in a new tab","Obri el tutor en una altra pestanya"));
    openTutor.href = direct.href;
    openTutor.target = '_blank';
    openTutor.rel = 'noopener noreferrer';
    status.append(' ', openTutor);
    const listener = event => {
      if (event.origin !== endpoint.origin || event.source !== iframe.contentWindow || event.data?.type !== 'paleo-ready') return;
      if(scope==='general' && (event.data.scope!==scope || event.data.lang!==code)) return;
      clearTimeout(timer);
      if (event.data.book_fingerprint !== connection.book_fingerprint || event.data.registry_fingerprint !== connection.registry_fingerprint) { status.textContent = tr("El equipo de oficina necesita actualizar la biblioteca de esta edición antes de activar este tutor.","The tutor library needs updating for this edition.","Cal actualitzar la biblioteca del tutor per a esta edició."); window.removeEventListener('message', listener); return; }
      status.hidden = true; iframe.hidden = false; window.removeEventListener('message', listener);
    };
    const timer = setTimeout(() => { status.textContent = tr("El tutor no se ha cargado dentro del libro. ","The tutor could not load in the book. ","El tutor no s’ha pogut carregar dins del llibre. "); status.append(openTutor); window.removeEventListener('message', listener); }, 20000);
    window.addEventListener('message', listener); holder.append(iframe); return holder;
  }
  if (!reader) for (const tutor of registry.tutors) {
    const last = document.getElementById(tutor.after_passage); if (!last) continue;
    const section = make('section', 'paleo-tutor'); section.id = 'tutor-' + tutor.id;
    if (tutor.id === 'C1-T01') { const alias = make('span'); alias.id = 'tutor-C1-B01'; section.append(alias); }
    const details = make('details'); details.append(make('summary', '', 'Conversar sobre este tema · ' + tutor.title));
    details.append(make('p', 'paleo-intro', tutor.id + ' · ' + tutor.block + ' · Consulta el tema y sus lecturas. Puedes continuar la conversación o pedir una explicación más extensa. Acceso con la clave de aula.'));
    const footer = information(tutor); details.append(footer); let loaded = false;
    if (pending.has(tutor.id)) {
      const questions = make('ul', 'paleo-intro');
      for (const prompt of tutor.prompts) questions.append(make('li', '', prompt));
      footer.before(questions);
    }
    details.addEventListener('toggle', () => { if (details.open && !loaded) { loaded = true; footer.before(frame(tutor.id)); } });
    section.append(details); last.insertAdjacentElement('afterend', section);
    if (location.hash === '#' + section.id || (tutor.id === 'C1-T01' && location.hash === '#tutor-C1-B01')) { details.open = true; requestAnimationFrame(() => section.scrollIntoView({block: 'start'})); }
  }
  const toggle = make('button', 'paleo-mascota'); toggle.id = 'paleo-mascota'; toggle.type = 'button'; toggle.setAttribute('aria-label', tr("Abrir el asistente del libro","Open the book assistant","Obri l’assistent del llibre")); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-controls', 'paleo-panel');
  const icon = make('img'); icon.src = new URL('ammonite.svg', assets); icon.alt = ''; toggle.append(icon, make('span', '', tr("Pregunta al libro","Ask the book","Pregunta al llibre")));
  const panel = make('section', 'paleo-panel'); panel.id = 'paleo-panel'; panel.setAttribute('aria-label', tr("Asistente del libro","Book assistant","Assistent del llibre")); panel.hidden = true;
  panel.lang=toggle.lang=tr('es','en-GB','ca-valencia');
  const bar = make('div', 'paleo-panel-bar'); bar.append(make('span', '', tr("Tu acompañante de lectura","Your reading companion","El teu company de lectura")));
  const close = make('button', '', '×'); close.type = 'button'; close.setAttribute('aria-label', tr("Cerrar el asistente del libro","Close the book assistant","Tanca l’assistent del llibre")); bar.append(close); panel.append(bar); let loaded = false;
  function open(value) { panel.hidden = !value; toggle.setAttribute('aria-expanded', String(value)); if (value && !loaded) { loaded = true; panel.append(frame('general')); } if (value) close.focus(); else toggle.focus(); }
  toggle.addEventListener('click', () => open(panel.hidden)); close.addEventListener('click', () => open(false)); document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) open(false); }); document.body.append(panel, toggle);
})();
