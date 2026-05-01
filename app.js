// FontPreview — Google Font Previewer
const FONTS = [
    {name:'Inter',cat:'Sans Serif'},{name:'Roboto',cat:'Sans Serif'},{name:'Open Sans',cat:'Sans Serif'},
    {name:'Lato',cat:'Sans Serif'},{name:'Montserrat',cat:'Sans Serif'},{name:'Poppins',cat:'Sans Serif'},
    {name:'Nunito',cat:'Sans Serif'},{name:'Raleway',cat:'Sans Serif'},{name:'Work Sans',cat:'Sans Serif'},
    {name:'DM Sans',cat:'Sans Serif'},{name:'Outfit',cat:'Sans Serif'},{name:'Manrope',cat:'Sans Serif'},
    {name:'Space Grotesk',cat:'Sans Serif'},{name:'Plus Jakarta Sans',cat:'Sans Serif'},
    {name:'Playfair Display',cat:'Serif'},{name:'Merriweather',cat:'Serif'},{name:'Lora',cat:'Serif'},
    {name:'Crimson Text',cat:'Serif'},{name:'Source Serif 4',cat:'Serif'},{name:'Libre Baskerville',cat:'Serif'},
    {name:'PT Serif',cat:'Serif'},{name:'Bitter',cat:'Serif'},{name:'EB Garamond',cat:'Serif'},
    {name:'JetBrains Mono',cat:'Monospace'},{name:'Fira Code',cat:'Monospace'},{name:'Source Code Pro',cat:'Monospace'},
    {name:'IBM Plex Mono',cat:'Monospace'},{name:'Roboto Mono',cat:'Monospace'},
    {name:'Pacifico',cat:'Handwriting'},{name:'Dancing Script',cat:'Handwriting'},{name:'Caveat',cat:'Handwriting'},
    {name:'Permanent Marker',cat:'Display'},{name:'Bebas Neue',cat:'Display'},{name:'Oswald',cat:'Sans Serif'},
    {name:'Archivo',cat:'Sans Serif'},{name:'Rubik',cat:'Sans Serif'},
];

let loaded = new Set();

function loadFont(name) {
    if (loaded.has(name)) return;
    loaded.add(name);
    const link = document.createElement('link');
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name)}:wght@100;300;400;500;600;700;800;900&display=swap`;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
}

function filter() {
    const q = document.getElementById('search').value.toLowerCase();
    const filtered = q ? FONTS.filter(f => f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q)) : FONTS;
    renderFonts(filtered);
}

function renderFonts(fonts) {
    const text = document.getElementById('custom-text').value || 'The quick brown fox jumps over the lazy dog';
    const size = document.getElementById('size').value;
    const weight = document.getElementById('weight').value;
    document.getElementById('size-val').textContent = size;
    document.getElementById('weight-val').textContent = weight;

    document.getElementById('font-list').innerHTML = fonts.map(f => {
        loadFont(f.name);
        return `<div class="font-card" onclick="navigator.clipboard.writeText('font-family: \\'${f.name}\\', ${f.cat.toLowerCase().replace(' ','-')};')">
            <div class="font-header"><span class="font-name">${f.name}</span><span class="font-cat">${f.cat}</span></div>
            <div class="font-preview" style="font-family:'${f.name}';font-size:${size}px;font-weight:${weight}">${text}</div>
            <a class="font-link" href="https://fonts.google.com/specimen/${encodeURIComponent(f.name)}" target="_blank">View on Google Fonts →</a>
        </div>`;
    }).join('');
}

function updatePreview() { filter(); }
document.addEventListener('DOMContentLoaded', filter);
