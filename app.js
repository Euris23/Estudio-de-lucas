// Presentación de 27 diapositivas agrupadas en 8 Temas (1 slide = 1 página)
let currentIndex = 0;
let revealStep = 0;
let slides = [];

const THEME_META = [
    { id: 1, name: 'Tema 1', title: 'Introducción al Evangelio de Lucas', ref: 'Lucas 1:1-4', accent: '#2563eb', accentSoft: '#dbeafe', startSlide: 2 },
    { id: 2, name: 'Tema 2', title: 'El nacimiento y la preparación de Jesús', ref: 'Lucas 1–3', accent: '#0d9488', accentSoft: '#ccfbf1', startSlide: 3 },
    { id: 3, name: 'Tema 3', title: 'El inicio del ministerio de Jesús', ref: 'Lucas 4–6', accent: '#7c3aed', accentSoft: '#ede9fe', startSlide: 6 },
    { id: 4, name: 'Tema 4', title: 'Los milagros y el poder de Jesús', ref: 'Lucas 7–9', accent: '#db2777', accentSoft: '#fce7f3', startSlide: 9 },
    { id: 5, name: 'Tema 5', title: 'El verdadero significado de seguir a Cristo', ref: 'Lucas 9–12', accent: '#ea580c', accentSoft: '#ffedd5', startSlide: 12 },
    { id: 6, name: 'Tema 6', title: 'El arrepentimiento y la misericordia', ref: 'Lucas 13–15', accent: '#059669', accentSoft: '#d1fae5', startSlide: 15 },
    { id: 7, name: 'Tema 7', title: 'La fe, la oración y la salvación', ref: 'Lucas 16–19', accent: '#4f46e5', accentSoft: '#e0e7ff', startSlide: 18 },
    { id: 8, name: 'Tema 8', title: 'La muerte y resurrección de Jesús', ref: 'Lucas 20–24', accent: '#dc2626', accentSoft: '#fee2e2', startSlide: 22 }
];

function getThemeForChapter(chId) {
    if (chId <= 3) return 2;
    if (chId <= 6) return 3;
    if (chId <= 9) return 4;
    if (chId <= 12) return 5;
    if (chId <= 15) return 6;
    if (chId <= 18) return 7;
    return 8;
}

function getBibleIllustration(themeId) {
    const svgs = {
        1: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#1e3a8a"/><rect x="65" y="42" width="110" height="86" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/><line x1="120" y1="42" x2="120" y2="128" stroke="#f59e0b" stroke-width="2"/><line x1="78" y1="65" x2="108" y2="65" stroke="#1e3a8a" stroke-width="2"/><line x1="78" y1="82" x2="108" y2="82" stroke="#1e3a8a" stroke-width="2"/><line x1="132" y1="65" x2="162" y2="65" stroke="#1e3a8a" stroke-width="2"/><line x1="132" y1="82" x2="162" y2="82" stroke="#1e3a8a" stroke-width="2"/></svg>`,
        2: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#134e4a"/><circle cx="120" cy="45" r="18" fill="#fde68a"/><path d="M120 15 L124 35 L144 39 L124 43 L120 63 L116 43 L96 39 L116 35 Z" fill="#f59e0b"/><path d="M20 150 Q120 110 220 150 Z" fill="#b45309"/><rect x="95" y="108" width="50" height="28" rx="4" fill="#fbbf24"/><circle cx="120" cy="105" r="9" fill="#fef3c7"/></svg>`,
        3: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#4c1d95"/><path d="M0 130 L70 70 L130 115 L185 60 L240 130 Z" fill="#6d28d9"/><path d="M0 130 Q60 120 120 135 T240 130 L240 170 L0 170 Z" fill="#38bdf8" opacity="0.7"/><circle cx="185" cy="36" r="16" fill="#fde68a"/></svg>`,
        4: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#831843"/><path d="M0 115 Q60 95 120 115 T240 115 L240 170 L0 170 Z" fill="#2563eb"/><path d="M75 110 L165 110 L150 130 L90 130 Z" fill="#f59e0b"/><line x1="120" y1="55" x2="120" y2="110" stroke="#fef3c7" stroke-width="3"/><path d="M120 58 L155 95 L120 95 Z" fill="#ffffff"/></svg>`,
        5: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#7c2d12"/><circle cx="120" cy="85" r="45" fill="#fde68a" opacity="0.25"/><path d="M40 145 Q120 115 200 145" stroke="#fbbf24" stroke-width="4" fill="none"/><circle cx="105" cy="85" r="14" fill="#fef3c7"/><circle cx="135" cy="92" r="12" fill="#fde68a"/></svg>`,
        6: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#064e3b"/><rect x="70" y="55" width="100" height="90" fill="#ecfdf5"/><polygon points="60,55 120,25 180,55" fill="#10b981"/><rect x="108" y="95" width="24" height="50" rx="12" fill="#064e3b"/></svg>`,
        7: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#312e81"/><rect x="45" y="75" width="150" height="75" fill="#e0e7ff"/><rect x="65" y="95" width="20" height="55" fill="#6366f1"/><rect x="110" y="95" width="20" height="55" fill="#6366f1"/><rect x="155" y="95" width="20" height="55" fill="#6366f1"/><polygon points="35,75 120,35 205,75" fill="#f59e0b"/></svg>`,
        8: `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="170" rx="10" fill="#7f1d1d"/><circle cx="120" cy="70" r="42" fill="#fbbf24" opacity="0.35"/><rect x="115" y="28" width="10" height="95" fill="#fef3c7"/><rect x="85" y="52" width="70" height="10" fill="#fef3c7"/><path d="M20 145 Q120 120 220 145 L220 170 L20 170 Z" fill="#450a0a"/></svg>`
    };
    return svgs[themeId] || svgs[1];
}

function buildSlides() {
    const data = window.LUCAS_DATA;
    slides = [];

    slides.push({
        type: 'cover',
        themeId: 1,
        label: 'Portada',
        kicker: 'ESTUDIO BÍBLICO',
        title: 'EL EVANGELIO DE LUCAS',
        subtitle: 'Un recorrido por la vida, las enseñanzas, la muerte y la resurrección de Jesús.'
    });

    // Slide 2: Los 8 Temas que veremos
    slides.push({
        type: 'agenda',
        themeId: 1,
        label: 'Los 8 Temas del Estudio',
        kicker: 'Ruta del Estudio Bíblico',
        title: '¿Qué vamos a descubrir en estos 8 temas?'
    });

    slides.push({
        type: 'content',
        themeId: 1,
        label: 'Tema 1 • Introducción',
        kicker: 'Tema 1 • Lucas 1:1-4',
        title: 'Introducción al Evangelio de Lucas',
        points: [
            { title: 'Médico y colaborador de Pablo', reflection: 'Aportó una mirada cuidadosa y humana al relato.' },
            { title: 'Investigación ordenada', reflection: 'Verificó los hechos desde su origen con testigos.' },
            { title: 'Certeza de la fe', reflection: 'Escribió para dar seguridad sobre lo aprendido.' }
        ],
        verseRef: 'Lucas 1:3-4',
        verseText: '«Me ha parecido también a mí, después de haber investigado con diligencia todas las cosas desde su origen, escribírtelas por orden... para que conozcas bien la verdad.»',
        caption: 'El relato ordenado de Lucas'
    });

    data.chapters.forEach(ch => {
        const themeId = getThemeForChapter(ch.id);
        const theme = THEME_META.find(t => t.id === themeId);
        const firstVerse = ch.verses[0];
        slides.push({
            type: 'content',
            themeId,
            label: `${theme.name} • Lucas ${ch.id}`,
            kicker: `${theme.name}: ${theme.title} • Lucas ${ch.id}`,
            title: `Lucas ${ch.id}: ${ch.title}`,
            points: ch.events.slice(0, 3).map(e => ({ title: e.title, reflection: e.teaching })),
            verseRef: firstVerse.ref.replace(/\s*\(RVR1960\)/gi, ''),
            verseText: firstVerse.text,
            caption: ch.title
        });
    });

    // Slide 28: Último slide de cierre con una sola pregunta en grande
    slides.push({
        type: 'closing',
        themeId: 8,
        label: 'Reflexión Final',
        kicker: 'REFLEXIÓN FINAL • CIERRE DEL ESTUDIO',
        question: '¿Solo repito lo que escucho, o investigo y escudriño las Escrituras por mí mismo?',
        verseRef: 'Lucas 1:3-4',
        verseText: '«...después de haber investigado con diligencia todas las cosas desde su origen, escribírtelas por orden... para que conozcas bien la verdad de las cosas en las cuales has sido instruido.»'
    });
}

function renderJourneyPath() {
    const pathEl = document.getElementById('journeyPath');
    const activeTheme = slides[currentIndex].themeId || 1;
    const progress = currentIndex === 0 ? 0 : Math.round(((activeTheme - 1) / (THEME_META.length - 1)) * 960);

    const nodes = THEME_META.map(t => {
        const isActive = activeTheme === t.id && currentIndex > 0;
        const isDone = activeTheme > t.id;
        return `<button class="path-node ${isActive ? 'active' : isDone ? 'done' : ''}" onclick="goToSlide(${t.startSlide})" title="${t.title} (${t.ref})">
            ${isDone ? '✓ ' : isActive ? '★ ' : ''}${t.name}
        </button>`;
    }).join('');

    pathEl.innerHTML = `
        <div class="road-wrapper">
            <svg class="road-svg" viewBox="0 0 1000 48" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="roadGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#10b981"/>
                        <stop offset="100%" stop-color="#fbbf24"/>
                    </linearGradient>
                </defs>
                <path d="M 20 24 Q 250 10, 500 24 T 980 24" fill="none" stroke="#334155" stroke-width="12" stroke-linecap="round"/>
                <path d="M 20 24 Q 250 10, 500 24 T 980 24" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="10 8"/>
                <line x1="20" y1="24" x2="${20 + progress}" y2="24" stroke="url(#roadGrad)" stroke-width="10" stroke-linecap="round"/>
            </svg>
            ${nodes}
        </div>
    `;
}

const VERSE_KEYWORDS = [
    'conozcas bien la verdad',
    'nada hay imposible para Dios',
    'un Salvador, que es CRISTO el Señor',
    'bautismo del arrepentimiento',
    'No sólo de pan vivirá el hombre',
    'pescador de hombres',
    'Amad a vuestros enemigos',
    'se compadeció de ella',
    '¿Dónde está vuestra fe?',
    'El Cristo de Dios',
    'Amarás al Señor tu Dios',
    'Pedid, y se os dará',
    'donde está vuestro tesoro',
    'si no os arrepentís',
    'el que se humilla, será enaltecido',
    'más gozo en el cielo',
    'No podéis servir a Dios y a las riquezas',
    'Auméntanos la fe',
    'orad siempre, y no desmayar',
    'buscar y a salvar lo que se había perdido',
    'a Dios lo que es de Dios',
    'de su pobreza echó todo',
    'no se haga mi voluntad, sino la tuya',
    'hoy estarás conmigo en el paraíso',
    'ha resucitado',
    'tome su cruz cada día, y sígame'
];

function highlightVerse(text) {
    let out = text;
    VERSE_KEYWORDS.forEach(kw => {
        if (out.includes(kw)) {
            out = out.replace(kw, `<span class="verse-highlight">${kw}</span>`);
        }
    });
    return out;
}

function renderSlide() {
    const s = slides[currentIndex];
    const total = slides.length;
    const theme = THEME_META.find(t => t.id === s.themeId) || THEME_META[0];
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--accent-soft', theme.accentSoft);

    const stageEl = document.getElementById('slideStage');
    if (s.type === 'cover') {
        stageEl.innerHTML = `
            <div class="slide-card slide-cover">
                <span class="kicker">${s.kicker}</span>
                <h1>${s.title}</h1>
                <p>${s.subtitle}</p>
            </div>
        `;
    } else if (s.type === 'closing') {
        stageEl.innerHTML = `
            <div class="slide-card slide-closing">
                <span class="closing-kicker">${s.kicker}</span>
                <h2 class="closing-question">${s.question}</h2>
                <div class="closing-verse">
                    <div style="font-size:0.85rem; font-style:normal; font-weight:800; color:#fbbf24; margin-bottom:0.3rem;">${s.verseRef}</div>
                    ${s.verseText}
                </div>
            </div>
        `;
    } else if (s.type === 'agenda') {
        stageEl.innerHTML = `
            <div class="slide-card">
                <div class="slide-head">
                    <div>
                        <span class="slide-kicker">${s.kicker}</span>
                        <h2 class="slide-title">${s.title}</h2>
                    </div>
                    <span class="slide-num">02 / ${total}</span>
                </div>
                <div class="agenda-grid">
                    ${THEME_META.map(t => `
                        <div class="agenda-item" style="--item-color:${t.accent};" onclick="goToSlide(${t.startSlide})">
                            <div class="agenda-item-num">${t.name}</div>
                            <div class="agenda-item-title">${t.title}</div>
                            <div class="agenda-item-ref">${t.ref}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        stageEl.innerHTML = `
            <div class="slide-card">
                <div>
                    <div class="slide-head">
                        <div>
                            <span class="slide-kicker">${s.kicker}</span>
                            <h2 class="slide-title">${s.title}</h2>
                        </div>
                        <span class="slide-num">${String(currentIndex + 1).padStart(2, '0')} / ${total}</span>
                    </div>

                    <div class="slide-grid">
                        <ul class="slide-points">
                            ${s.points.map((p, idx) => `
                                <li>
                                    <span class="point-title">${p.title}</span>
                                    ${p.reflection ? `<span class="point-reflection ${idx < revealStep ? 'visible' : ''}">${p.reflection}</span>` : ''}
                                </li>
                            `).join('')}
                        </ul>
                        <div class="slide-image-box">
                            ${getBibleIllustration(s.themeId)}
                            <div class="slide-image-caption">${s.caption}</div>
                        </div>
                    </div>
                </div>

                <div class="verse-box">
                    <div class="verse-box-ref">${s.verseRef}</div>
                    <div class="verse-box-text">${highlightVerse(s.verseText)}</div>
                </div>
            </div>
        `;
    }

    renderJourneyPath();
    document.getElementById('slideSelect').value = String(currentIndex);
    document.getElementById('btnPrev').disabled = currentIndex === 0;
    document.getElementById('btnNext').disabled = currentIndex === total - 1;
}

function populateSelect() {
    const sel = document.getElementById('slideSelect');
    sel.innerHTML = slides.map((s, i) => `<option value="${i}">${String(i + 1).padStart(2, '0')}. ${s.label}</option>`).join('');
}

function goToSlide(idx) {
    if (idx < 0 || idx >= slides.length) return;
    currentIndex = idx;
    revealStep = 0;
    renderSlide();
}

function nextSlide() {
    const s = slides[currentIndex];
    const maxSteps = s.points ? s.points.filter(p => p.reflection).length : 0;
    if (s.type === 'content' && revealStep < maxSteps) {
        revealStep++;
        renderSlide();
        return;
    }
    goToSlide(currentIndex + 1);
}

function prevSlide() {
    if (revealStep > 0) {
        revealStep--;
        renderSlide();
        return;
    }
    goToSlide(currentIndex - 1);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); nextSlide(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
});

document.addEventListener('DOMContentLoaded', () => {
    buildSlides();
    populateSelect();
    renderSlide();
});
