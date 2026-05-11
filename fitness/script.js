// --- NAVEGACIÓN ---
function switchView(view) {
    document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
    document.getElementById(view + 'View').classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}

// --- LÓGICA GENERADOR DE IDEAS ---
const contentDB = {
    tecnica: [
        {h: "«EL ERROR QUE MATA TU PROGRESO»", c: "Muestra la ejecución incorrecta vs la correcta de un ejercicio básico."},
        {h: "«DEJA DE HACER ESTO EN TU REMO»", c: "Corrige el balanceo excesivo para aislar mejor el dorsal."},
        {h: "«EL TRUCO PARA SENTIR MÁS EL PECHO»", c: "Ajuste de la retracción escapular en press banca."}
    ],
    grasa: [
        {h: "«EL CARDIO NO ES LO MÁS IMPORTANTE»", c: "Explica por qué el entrenamiento de fuerza manda en déficit."},
        {h: "«COMO PERDER GRASA SIN PASAR HAMBRE»", c: "Enfócate en alimentos de alta densidad nutricional y bajo aporte calórico."},
        {h: "«3 MITOS SOBRE PERDER BARRIGA»", c: "Desmiente que hacer mil abdominales queme grasa localizada."}
    ],
    musculo: [
        {h: "«EL SECRETO DE LA HIPERTROFIA REAL»", c: "Habla sobre la tensión mecánica y el fallo técnico."},
        {h: "«3 CLAVES PARA BÍCEPS MÁS ANCHOS»", c: "Enfócate en el braquial y la cabeza larga del bíceps."},
        {h: "«LA RUTINA PERFECTA NO EXISTE»", c: "Habla sobre la adherencia y la progresión de cargas."}
    ],
    nutricion: [
        {h: "«MI CENA FAVORITA PARA VOLUMEN»", c: "Receta rápida, barata y alta en proteína."},
        {h: "«LO QUE NADIE TE DICE DE LA CREATINA»", c: "Cómo y cuándo tomarla para maximizar resultados."},
        {h: "«ESTO TIENE MÁS PROTEÍNA QUE EL POLLO»", c: "Muestra fuentes alternativas y sorprendentes de proteína."}
    ],
    errores: [
        {h: "«NO ESTÁS CRECIENDO POR ESTO»", c: "Falta de sueño o sobreentrenamiento evidente."},
        {h: "«EL EGO-LIFTING TE VA A LESIONAR»", c: "Muestra por qué el rango de movimiento completo es superior al peso excesivo."},
        {h: "«COPIAR RUTINAS DE PROS ES UN ERROR»", c: "Habla sobre la individualización del entrenamiento."}
    ]
};

function generate(cat) {
    const list = contentDB[cat];
    const item = list[Math.floor(Math.random() * list.length)];
    
    const hook = document.getElementById('hook-text');
    const concept = document.getElementById('concept-text');
    const card = document.getElementById('output-card');

    hook.innerText = item.h;
    concept.innerText = item.c;
    card.classList.remove('hidden');
}

function copyToClipboard() {
    const text = document.getElementById('hook-text').innerText;
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);

    const toast = document.getElementById('toast');
    toast.style.opacity = '1';
    setTimeout(() => toast.style.opacity = '0', 2000);
}

// --- LÓGICA CALCULADORA TMB ---
let currentGender = 'male';

function setGender(g) {
    currentGender = g;
    document.getElementById('btn-male').classList.toggle('active', g === 'male');
    document.getElementById('btn-female').classList.toggle('active', g === 'female');
}

function calculateTMB() {
    const w = parseFloat(document.getElementById('weight').value);
    const h = parseFloat(document.getElementById('height').value);
    const a = parseFloat(document.getElementById('age').value);

    if (!w || !h || !a) return;

    // Fórmula Mifflin-St Jeor
    let res = (10 * w) + (6.25 * h) - (5 * a);
    res += (currentGender === 'male') ? 5 : -161;

    const display = document.getElementById('tmb-value');
    display.innerText = Math.round(res).toLocaleString();
    document.getElementById('tmb-result').classList.remove('hidden');
    
    window.scrollTo({
        top: document.getElementById('tmb-result').offsetTop + 200,
        behavior: 'smooth'
    });
}