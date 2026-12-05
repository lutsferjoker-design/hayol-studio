/**
 * Hayol Studio • 4 original SVG animated backgrounds • 1280×720.
 * No external images, fonts, dependencies, or character sprites required.
 * Every scene mounts a new prefixed SVG group to avoid ID collisions.
 */
type DrawContext = unknown;

let livingSceneInstance = 0;
const random01 = (seed: number): number => {
  const n = Math.sin(seed * 125.317 + 19.287) * 48479.219;
  return n - Math.floor(n);
};
const r = (seed: number, min: number, max: number): number => min + random01(seed) * (max - min);
const fmt = (n: number) => n.toFixed(1);

function createLivingScene(ctx: DrawContext, width: number, height: number, name: string, makeMarkup: (p: string) => string): string {
 const p = `hayol_${name}_${++livingSceneInstance}_`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${name}">${makeMarkup(p)}</svg>`;
}

function floatingDots(count: number, color: string, index: number, low: number, high: number): string {
  return Array.from({ length: count }, (_, i) => {
    const cx = fmt(r(i + index, 10, 1270));
    const cy = fmt(r(i + index + 200, low, high));
    const rad = fmt(r(i + index + 500, 1.0, 3.2));
    const dx = fmt(r(i + index + 800, 12, 34));
    const dy = fmt(r(i + index + 950, -38, -12));
    const dur = fmt(r(i + index + 1200, 4.5, 9.8));
    return `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${color}" opacity=".34">
      <animateTransform attributeName="transform" type="translate" values="0,0;${dx},${dy};0,0" dur="${dur}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".08;.48;.08" dur="${dur}s" repeatCount="indefinite"/>
    </circle>`;
  }).join('');
}

/** 1) Spring Garden: fluttering blossoms, drifting clouds, moving river and a bridge. */
export function drawSpringGardenBg(ctx: DrawContext, width: number, height: number): string {
  return createLivingScene(ctx, width, height, 'springGarden', p => `
    <defs>
      <linearGradient id="${p}sky" x2="0" y2="1"><stop stop-color="#78c9ed"/><stop offset=".75" stop-color="#c4edf0"/><stop offset="1" stop-color="#fff1c9"/></linearGradient>
      <linearGradient id="${p}grass" x2="0" y2="1"><stop stop-color="#75b578"/><stop offset="1" stop-color="#235e4d"/></linearGradient>
      <linearGradient id="${p}water" x2="0" y2="1"><stop stop-color="#71bacc"/><stop offset=".55" stop-color="#4b9fad"/><stop offset="1" stop-color="#246e83"/></linearGradient>
      <linearGradient id="${p}bridge" x2="0" y2="1"><stop stop-color="#f1d6a8"/><stop offset="1" stop-color="#b8916e"/></linearGradient>
      <radialGradient id="${p}sun"><stop stop-color="#fff8bd" stop-opacity=".76"/><stop offset="1" stop-color="#fff8bd" stop-opacity="0"/></radialGradient>
    </defs>
    <g data-depth="0.1"><rect width="1280" height="720" fill="url(#${p}sky)"/>
      <circle cx="1045" cy="120" r="120" fill="url(#${p}sun)"/><circle cx="1045" cy="120" r="47" fill="#fff1b0"/>
      <g fill="#fff" opacity=".55"><g><path d="M-60,150Q-40,112 16,126Q68,96 112,128Q158,118 175,146Z"/><animateTransform attributeName="transform" type="translate" values="0,0;310,0;0,0" dur="52s" repeatCount="indefinite"/></g>
      <g><path d="M510,105Q540,65 594,88Q635,52 681,83Q714,79 739,108Z"/><animateTransform attributeName="transform" type="translate" values="-110,0;180,0;-110,0" dur="58s" repeatCount="indefinite"/></g></g>
      <path d="M0,330L120,285 215,314 367,248 540,321 721,252 890,311 1031,259 1180,306 1280,282V480H0Z" fill="#87b1a8" opacity=".67"/>
      <path d="M0,375L210,323 390,362 548,302 703,363 886,325 1090,354 1280,302V490H0Z" fill="#649989" opacity=".72"/>
    </g>
    <g data-depth=".32">
      <path d="M0,353Q175,340 300,364T626,359T940,366T1280,352V522H0Z" fill="#6da56d"/>
      <path d="M0,414Q168,389 350,420T640,404T960,412T1280,399V542H0Z" fill="#8fbd72"/>
      <path d="M290,389L340,315L380,389Z" fill="#b87557" opacity=".87"/><rect x="312" y="389" width="48" height="31" fill="#e3c7a0"/>
      <path d="M885,394L935,322L984,395Z" fill="#9e7767"/><rect x="905" y="390" width="64" height="37" fill="#dbc2a1"/>
      <g fill="#f0f5e8" opacity=".8">${Array.from({ length: 24 }, (_, i) => `<circle cx="${48+i*52}" cy="${398+(i%3)*12}" r="${2+(i%2)*2}"/>`).join('')}</g>
    </g>
    <g data-depth=".47">
      <path d="M0,459Q175,443 355,464T730,464T1280,450V720H0Z" fill="url(#${p}water)"/>
      ${Array.from({ length: 26 }, (_, i) => {
        const y = 470 + (i%7)*28;
        const x = (i*79+16)%1260;
        return `<path d="M${x},${y} q18,-5 36,0 t60,0" stroke="${i%2?'#dbf8e9':'#a6eced'}" stroke-width="${(i%3)+1}" opacity=".30" fill="none">
          <animateTransform attributeName="transform" type="translate" values="-35,0;45,0;-35,0" dur="${3+i%7}s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values=".16;.50;.16" dur="${2+i%5}s" repeatCount="indefinite"/></path>`;
      }).join('')}
      <path d="M0,650Q200,616 370,651T730,654T1280,636V720H0Z" fill="#3b8068" opacity=".74"/>
    </g>
    <g data-depth=".65">
      <path d="M350,491 Q640,315 929,491 L929,540 Q640,370 350,540Z" fill="url(#${p}bridge)" stroke="#987253" stroke-width="6"/>
      <path d="M421,511 Q640,380 860,511 L860,536 Q640,410 421,536Z" fill="#3d8b96"/>
      <path d="M350,491 Q640,315 929,491" fill="none" stroke="#f9dfb6" stroke-width="9"/>
      <path d="M344,482 Q640,298 935,482" fill="none" stroke="#845c47" stroke-width="8"/>
      ${Array.from({ length: 11 }, (_, i) => {
        const x=369+i*54; const y=478-125*Math.sin(Math.PI*i/10);
        return `<path d="M${x},${fmt(y)}V${fmt(y+39)}" stroke="#9f7254" stroke-width="7"/>`;
      }).join('')}
      <path d="M320,510L350,489V551H320Z M930,489L960,510V552H930Z" fill="#9f8063"/>
    </g>
    <g data-depth=".85">
      <path d="M0,552Q150,537 335,572L260,720H0Z" fill="url(#${p}grass)"/>
      <path d="M1280,548Q1120,544 960,576L1010,720H1280Z" fill="url(#${p}grass)"/>
      <path d="M0,596Q140,577 310,596 M990,588Q1140,566 1280,590" stroke="#c6d59a" stroke-width="5" opacity=".32" fill="none"/>
      <g transform="translate(82,530)"><path d="M0,120Q-8,12 22,-100" fill="none" stroke="#6f4a3d" stroke-width="27" stroke-linecap="round"/>
        <path d="M8,30Q65,-35 126,-64" fill="none" stroke="#745044" stroke-width="13" stroke-linecap="round"/>
        <g><animateTransform attributeName="transform" type="rotate" values="-1.8 10 -75;1.8 10 -75;-1.8 10 -75" dur="6s" repeatCount="indefinite"/>
          <ellipse cx="28" cy="-105" rx="110" ry="91" fill="#568c67"/><ellipse cx="100" cy="-90" rx="86" ry="72" fill="#6da77c"/>
          ${Array.from({length:32},(_,i)=>`<circle cx="${fmt(r(i+10,-72,169))}" cy="${fmt(r(i+260,-172,-48))}" r="${fmt(r(i+510,4,8))}" fill="${i%3===0?'#fff5f3':'#f4b5c7'}" opacity=".95"/>`).join('')}
        </g></g>
      <g transform="translate(1192,560)"><path d="M0,133Q8,12 -28,-120" fill="none" stroke="#694a36" stroke-width="27" stroke-linecap="round"/>
        <g><animateTransform attributeName="transform" type="rotate" values="1.8 -30 -120;-2 -30 -120;1.8 -30 -120" dur="7.6s" repeatCount="indefinite"/>
          <ellipse cx="-35" cy="-126" rx="117" ry="89" fill="#638b6c"/><ellipse cx="-99" cy="-135" rx="83" ry="67" fill="#7aab79"/>
          ${Array.from({length:34},(_,i)=>`<circle cx="${fmt(r(i+810,-172,69))}" cy="${fmt(r(i+1000,-193,-62))}" r="${fmt(r(i+1400,4,7))}" fill="${i%2===0?'#f7bed2':'#ffe2e6'}" opacity=".90"/>`).join('')}
        </g></g>
      <g transform="translate(177,608)" stroke="#5b664d" stroke-width="7" fill="#926e52"><rect x="0" y="0" width="110" height="15" rx="4"/><rect x="5" y="-37" width="100" height="27" rx="3"/><path d="M15,15L10,54M94,15L100,54"/></g>
      <g transform="translate(1074,610)" stroke="#5b664d" stroke-width="7" fill="#926e52"><rect x="0" y="0" width="100" height="15" rx="4"/><rect x="4" y="-35" width="92" height="25" rx="3"/><path d="M13,15L10,54M89,15L93,54"/></g>
    </g>
    <g data-depth="1.1" pointer-events="none">
      ${Array.from({length:30},(_,i)=>{
        const x=fmt(r(i+1130,0,1280)), y=fmt(r(i+2230,20,610));
        return `<ellipse cx="${x}" cy="${y}" rx="${fmt(r(i+3300,3,6))}" ry="2.4" fill="${i%2?'#fee5eb':'#f6c0d0'}" opacity=".8" transform="rotate(${i*23%360} ${x} ${y})">
          <animateTransform attributeName="transform" additive="sum" type="translate" values="0,-300;${fmt(r(i+114,38,100))},730" dur="${fmt(r(i+201,8,17))}s" begin="-${fmt(r(i+303,0,14))}s" repeatCount="indefinite"/>
        </ellipse>`;
      }).join('')}
      ${floatingDots(12,'#fff3c8',520,110,540)}
    </g>
  `);
}

/** 2) Moon Harbor: sea waves, boats rocking, a moving lighthouse beam, twinkling windows. */
export function drawMoonHarborBg(ctx: DrawContext, width: number, height: number): string {
  return createLivingScene(ctx,width,height,'moonHarbor',p=>`
    <defs>
      <linearGradient id="${p}night" x2="0" y2="1"><stop stop-color="#07162c"/><stop offset=".6" stop-color="#18354d"/><stop offset="1" stop-color="#56737b"/></linearGradient>
      <linearGradient id="${p}sea" x2="0" y2="1"><stop stop-color="#2c637b"/><stop offset="1" stop-color="#091d35"/></linearGradient>
      <linearGradient id="${p}wood" x2="0" y2="1"><stop stop-color="#776354"/><stop offset="1" stop-color="#352d32"/></linearGradient>
      <radialGradient id="${p}moonGlow"><stop stop-color="#eaf5d3" stop-opacity=".58"/><stop offset="1" stop-color="#dbe4cb" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}beam"><stop stop-color="#ffefac" stop-opacity=".45"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></linearGradient>
    </defs>
    <g data-depth=".1"><rect width="1280" height="720" fill="url(#${p}night)"/>
      <circle cx="303" cy="134" r="111" fill="url(#${p}moonGlow)"/>
      <circle cx="303" cy="134" r="43" fill="#e1edcf"/><circle cx="289" cy="125" r="10" fill="#a8c1ba" opacity=".22"/>
      ${Array.from({length:75},(_,i)=>`<circle cx="${fmt(r(i+100,0,1280))}" cy="${fmt(r(i+300,5,300))}" r="${fmt(r(i+500,.6,1.8))}" fill="#d5f2ff" opacity=".65"><animate attributeName="opacity" values=".12;.85;.12" dur="${fmt(r(i+600,2.5,7))}s" repeatCount="indefinite"/></circle>`).join('')}
      <g fill="#94b5bd" opacity=".12"><path d="M-200,255Q60,170 265,232T550,252Z"><animateTransform attributeName="transform" type="translate" values="-70,0;230,0;-70,0" dur="31s" repeatCount="indefinite"/></path></g>
      <path d="M0,372Q120,335 256,360T550,364T880,348T1280,360V475H0Z" fill="#233c54"/>
    </g>
    <g data-depth=".28">
      <path d="M0,427H1280V555H0Z" fill="#152b41"/>
      ${Array.from({length:27},(_,i)=>{const x=i*49; const h=Math.round(r(i+1100,46,130)); const w=Math.round(r(i+1101,36,48));return `<rect x="${x}" y="${438-h}" width="${w}" height="${h}" fill="${i%2?'#263d54':'#1c3449'}"/><rect x="${x+9}" y="${445-h}" width="7" height="10" fill="${i%3?'#f6d69c':'#94bbce'}" opacity=".7"><animate attributeName="opacity" values=".25;.82;.48" dur="${3+i%6}s" repeatCount="indefinite"/></rect>`;}).join('')}
      <g transform="translate(1020,202)">
        <path d="M-58,266L-41,45L41,45L58,266Z" fill="#d7d3c4" stroke="#718899" stroke-width="7"/>
        <path d="M-49,98H48M-55,198H54" stroke="#b65e59" stroke-width="29"/>
        <path d="M-53,44L0,-12L53,44Z" fill="#293d55" stroke="#7794aa" stroke-width="5"/>
        <rect x="-41" y="27" width="82" height="28" rx="3" fill="#d5b36a" stroke="#6e5b42" stroke-width="5"/>
        <rect x="-21" y="86" width="42" height="37" fill="#213a50"/>
        <rect x="-21" y="166" width="42" height="37" fill="#213a50"/>
        <circle cx="0" cy="41" r="12" fill="#fff3b7"><animate attributeName="opacity" values=".75;1;.7;1" dur="3.5s" repeatCount="indefinite"/></circle>
        <g><animateTransform attributeName="transform" type="rotate" values="-42 0 41;42 0 41;-42 0 41" dur="12s" repeatCount="indefinite"/>
          <path d="M-13,32L-830,-177L-830,275L-13,51Z" fill="url(#${p}beam)" opacity=".75"/>
        </g>
      </g>
    </g>
    <g data-depth=".43">
      <rect x="0" y="442" width="1280" height="278" fill="url(#${p}sea)"/>
      ${Array.from({length:37},(_,i)=>{const x=(i*89)%1240,y=460+(i%9)*27;return `<path d="M${x},${y}q18,-4 36,0t48,0" stroke="${i%4?'#5b9ab2':'#cedaca'}" stroke-width="${1+i%3}" opacity=".27" fill="none">
        <animateTransform attributeName="transform" type="translate" values="-25,0;38,0;-25,0" dur="${4+i%6}s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values=".10;.5;.10" dur="${2+i%4}s" repeatCount="indefinite"/></path>`;}).join('')}
      <path d="M297,455 Q290,520 258,600Q295,583 320,605Q294,520 297,455Z" fill="#d8e9c5" opacity=".12"><animate attributeName="opacity" values=".08;.2;.08" dur="5s" repeatCount="indefinite"/></path>
    </g>
    <g data-depth=".55"><g><animateTransform attributeName="transform" type="translate" values="-14,2;22,-4;-14,2" dur="11s" repeatCount="indefinite"/>
      <g><animateTransform attributeName="transform" type="rotate" values="-1.5 608 492;1.5 608 492;-1.5 608 492" dur="5.4s" repeatCount="indefinite"/>
        <path d="M457,470L757,470L709,516L510,516Z" fill="#bd8b63" stroke="#3d3940" stroke-width="6"/>
        <path d="M474,474H741" stroke="#f1c39b" stroke-width="6"/><path d="M484,459H718" stroke="#39465c" stroke-width="6"/>
        <path d="M586,470V301" stroke="#b9ac97" stroke-width="8"/>
        <path d="M579,316 L578,456 L461,457Z" fill="#f1dcad" stroke="#d8c093" stroke-width="3"/>
        <path d="M594,321 L709,457 L594,457Z" fill="#b0c7bd" opacity=".91"/>
        <path d="M605,455H654" stroke="#e8d5aa" stroke-width="3"/><path d="M587,299v25" stroke="#a9b5b8" stroke-width="3"/>
      </g></g>
      <g transform="translate(211,445)"><g><animateTransform attributeName="transform" type="translate" values="0,2;8,-2;0,2" dur="6.8s" repeatCount="indefinite"/>
        <path d="M-90,0H89L52,30H-58Z" fill="#53616d" stroke="#222f3c" stroke-width="5"/>
        <path d="M-10,0V-90" stroke="#9fabae" stroke-width="6"/><path d="M-10,-88L65,-10H-10Z" fill="#e1cab4"/>
      </g></g>
    </g>
    <g data-depth=".85">
      <path d="M0,594H1280V720H0Z" fill="url(#${p}wood)"/>
      ${Array.from({length:18},(_,i)=>`<path d="M${i*76},594L${i*88-30},720" stroke="#302c35" stroke-width="4" opacity=".55"/>`).join('')}
      <path d="M0,597H1280" stroke="#b7a286" stroke-width="15"/>
      <path d="M0,656H1280" stroke="#987b65" stroke-width="6" opacity=".45"/>
      ${[55,245,1010,1210].map(x=>`<g><rect x="${x}" y="535" width="28" height="132" rx="4" fill="#655649" stroke="#252935" stroke-width="6"/><path d="M${x+14},544v-62" stroke="#aba28e" stroke-width="4"/></g>`).join('')}
      <path d="M65,480Q295,504 525,486M765,488Q995,512 1222,477" stroke="#8c999b" stroke-width="5" fill="none"/>
      <g transform="translate(118,650)"><ellipse rx="60" ry="15" fill="#1d2832" opacity=".6"/><rect x="-18" y="-84" width="36" height="75" rx="7" fill="#324756"/><rect x="-30" y="-102" width="60" height="20" rx="5" fill="#b78962"/></g>
      <g transform="translate(1109,650)"><ellipse rx="60" ry="15" fill="#1d2832" opacity=".6"/><rect x="-18" y="-84" width="36" height="75" rx="7" fill="#324756"/><rect x="-30" y="-102" width="60" height="20" rx="5" fill="#b78962"/></g>
    </g>
    <g data-depth="1.05" pointer-events="none">
      ${floatingDots(16,'#a3e9e4',915,350,590)}
      <g fill="#e6edec" opacity=".5"><path d="M790,197q20,-18 40,0q-19,-6 -20,7q-2,-14 -20,-7"/><animateTransform attributeName="transform" type="translate" values="0,0;140,-30;0,0" dur="24s" repeatCount="indefinite"/></g>
    </g>
  `);
}

/** 3) Old Library: warm lamps, animated rain outside, fireplace, clock and dust motes. */
export function drawOldLibraryBg(ctx: DrawContext, width: number, height: number): string {
  return createLivingScene(ctx,width,height,'oldLibrary',p=>`
    <defs>
      <linearGradient id="${p}wall" x2="0" y2="1"><stop stop-color="#3a303a"/><stop offset="1" stop-color="#52433b"/></linearGradient>
      <linearGradient id="${p}wood" x2="0" y2="1"><stop stop-color="#936847"/><stop offset="1" stop-color="#392d30"/></linearGradient>
      <linearGradient id="${p}floor" x2="0" y2="1"><stop stop-color="#977557"/><stop offset="1" stop-color="#4f3e36"/></linearGradient>
      <radialGradient id="${p}lamp"><stop stop-color="#ffd987" stop-opacity=".8"/><stop offset=".45" stop-color="#ffda8c" stop-opacity=".26"/><stop offset="1" stop-color="#ffd987" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}window" x2="0" y2="1"><stop stop-color="#102439"/><stop offset="1" stop-color="#395269"/></linearGradient>
    </defs>
    <g data-depth=".1"><rect width="1280" height="720" fill="url(#${p}wall)"/>
      <path d="M0,0H1280V45H0Z" fill="#251f28"/>
      ${Array.from({length:10},(_,i)=>`<path d="M${i*140},0V530" stroke="#755643" stroke-width="5" opacity=".18"/>`).join('')}
      <rect x="0" y="526" width="1280" height="194" fill="url(#${p}floor)"/>
      ${Array.from({length:19},(_,i)=>`<path d="M${i*90-120},526L${i*130-200},720" stroke="#d4a477" opacity=".16" stroke-width="3"/>`).join('')}
      ${[570,625,685].map(y=>`<path d="M0,${y}H1280" stroke="#e2b585" stroke-width="2" opacity=".2"/>`).join('')}
    </g>
    <g data-depth=".31">
      <path d="M427,470V158Q640,-12 853,158V470Z" fill="#805d44" stroke="#301f22" stroke-width="21"/>
      <path d="M451,463V167Q640,21 829,167V463Z" fill="url(#${p}window)" stroke="#ac7e57" stroke-width="8"/>
      <circle cx="712" cy="165" r="51" fill="#b7d7ea" opacity=".19"/>
      <path d="M454,394Q625,350 827,393" fill="none" stroke="#7a96ae" stroke-width="7" opacity=".5"/>
      <path d="M640,69V465" stroke="#c29c72" stroke-width="14"/>
      <path d="M465,266H819" stroke="#c29c72" stroke-width="12"/>
      <g stroke="#a9d2df" stroke-width="2" opacity=".45">
        ${Array.from({length:28},(_,i)=>{
          const x=Math.round(r(i+550,463,815));const y=Math.round(r(i+840,200,438));return `<line x1="${x}" y1="${y}" x2="${x-9}" y2="${y+20}"><animateTransform attributeName="transform" type="translate" values="0,-90;0,180" dur="${fmt(r(i+1000,.6,1.3))}s" begin="-${fmt(r(i+1100,0,4))}s" repeatCount="indefinite"/></line>`;
        }).join('')}
      </g>
      <path d="M411,158Q435,275 418,466" stroke="#9c705a" stroke-width="34" opacity=".75" fill="none"/>
      <path d="M869,156Q844,275 864,466" stroke="#9c705a" stroke-width="34" opacity=".75" fill="none"/>
      <path d="M415,160Q482,266 424,464" stroke="#6c4650" stroke-width="24" fill="none" opacity=".83">
        <animate attributeName="d" values="M415,160Q482,266 424,464;M415,160Q470,266 424,464;M415,160Q482,266 424,464" dur="7.4s" repeatCount="indefinite"/></path>
      <path d="M865,160Q800,266 854,464" stroke="#6c4650" stroke-width="24" fill="none" opacity=".83">
        <animate attributeName="d" values="M865,160Q800,266 854,464;M865,160Q811,266 854,464;M865,160Q800,266 854,464" dur="6.6s" repeatCount="indefinite"/></path>
    </g>
    <g data-depth=".55">
      ${[24,884].map((shelfX,si)=>`<g transform="translate(${shelfX},65)">
        <rect x="0" y="0" width="375" height="465" fill="#2f2529" stroke="#b38962" stroke-width="15"/>
        ${[92,182,272,362].map(y=>`<rect x="7" y="${y}" width="361" height="16" fill="#9f6d46" stroke="#5c3e30" stroke-width="5"/>`).join('')}
        ${Array.from({length:4},(_,row)=>Array.from({length:19},(_,i)=>{
          const x=13+i*18.5;const y=row*90+14;const h=Math.round(r(i+row*21+si*100,57,75));
          const colors=['#8b5345','#b39b63','#5f787c','#ab7054','#65717c','#7d5c66','#9a825f'];const col=colors[(i+row*3)%colors.length];
          return `<rect x="${fmt(x)}" y="${y+78-h}" width="${fmt(r(i+row+si*13,10,16))}" height="${h}" rx="1.6" fill="${col}" stroke="#25212a" stroke-width="1.5"/><path d="M${fmt(x+3)},${y+81-h}v${h-9}" stroke="#eadbc1" opacity=".35" stroke-width="2"/>`;
        }).join('')).join('')}
        <path d="M-12,460H387" stroke="#5a3b31" stroke-width="25"/>
      </g>`).join('')}
      <path d="M30,534H1250" stroke="#b58b65" stroke-width="12"/>
    </g>
    <g data-depth=".69">
      <path d="M0,550H1280V720H0Z" fill="url(#${p}floor)" opacity=".5"/>
      <path d="M477,525H804L935,720H340Z" fill="#6b3849" opacity=".68"/><path d="M505,533H774L886,710H390Z" fill="none" stroke="#d5af77" stroke-width="11" opacity=".44"/>
      <g transform="translate(1034,508)">
        <rect x="-102" y="0" width="193" height="27" rx="3" fill="#956944" stroke="#4c3430" stroke-width="6"/>
        <path d="M-85,27L-92,158M78,27L91,158" stroke="#694836" stroke-width="18"/>
        <path d="M-59,-8L-3,-21L54,-6L0,7Z" fill="#e5d0a9" stroke="#855d45" stroke-width="2"/>
        <path d="M0,-5V7" stroke="#ae8a63" stroke-width="2"/>
        <g transform="translate(57,-12)"><rect x="-4" y="-66" width="8" height="56" fill="#b59663"/>
          <ellipse cy="-69" rx="25" ry="18" fill="#e9d192"/>
          <ellipse cy="-72" rx="73" ry="68" fill="url(#${p}lamp)" opacity=".57"><animate attributeName="opacity" values=".37;.75;.4" dur="3.5s" repeatCount="indefinite"/></ellipse>
        </g>
      </g>
      <g transform="translate(242,590)">
        <path d="M-85,-36H80V24H-85Z" fill="#4f3734" stroke="#ad8061" stroke-width="7"/>
        <rect x="-64" y="-30" width="126" height="44" fill="#301f22"/>
        <g transform="translate(0,-7)"><path d="M-32,0Q-41,-25 -13,-31Q-4,-55 4,-34Q18,-59 24,-30Q43,-17 27,3Z" fill="#f7a447">
          <animate attributeName="d" values="M-32,0Q-41,-25 -13,-31Q-4,-55 4,-34Q18,-59 24,-30Q43,-17 27,3Z;M-32,0Q-30,-32 -14,-20Q-6,-61 4,-38Q24,-49 27,-24Q39,-14 27,3Z;M-32,0Q-41,-25 -13,-31Q-4,-55 4,-34Q18,-59 24,-30Q43,-17 27,3Z" dur="1.7s" repeatCount="indefinite"/></path>
          <path d="M-20,4Q-30,-9 -6,-25Q0,-41 10,-23Q29,-4 20,4Z" fill="#fff0a0" opacity=".85"/></g>
        <ellipse cx="0" cy="-13" rx="108" ry="66" fill="url(#${p}lamp)" opacity=".3"><animate attributeName="opacity" values=".18;.42;.2" dur="2.6s" repeatCount="indefinite"/></ellipse>
      </g>
    </g>
    <g data-depth=".90">
      <path d="M0,40H1280" stroke="#b58a65" stroke-width="13"/>
      <g transform="translate(645,40)">
        <line x1="0" y1="0" x2="0" y2="111" stroke="#9e7b58" stroke-width="10"/>
        <g><animateTransform attributeName="transform" type="rotate" values="-2 0 0;2 0 0;-2 0 0" dur="6s" repeatCount="indefinite"/>
          <ellipse cy="111" rx="58" ry="24" fill="#ad8459"/><ellipse cy="117" rx="44" ry="13" fill="#ffe4a1"/>
          <ellipse cy="120" rx="135" ry="94" fill="url(#${p}lamp)" opacity=".50"><animate attributeName="opacity" values=".4;.75;.47" dur="3.7s" repeatCount="indefinite"/></ellipse>
        </g>
      </g>
      <g transform="translate(1099,123)"><circle r="53" fill="#825c44" stroke="#d5b183" stroke-width="7"/>
        <circle r="45" fill="#eee0b7" stroke="#5f4639" stroke-width="2"/>
        ${Array.from({length:12},(_,i)=>`<path d="M0,-40V-32" stroke="#644c3c" stroke-width="2" transform="rotate(${i*30})"/>`).join('')}
        <path d="M0,0V-23M0,0L18,12" stroke="#534034" stroke-width="4" stroke-linecap="round"/>
        <g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="60s" repeatCount="indefinite"/><path d="M0,8V-34" stroke="#b73e3b" stroke-width="2"/></g><circle r="5" fill="#533e36"/>
      </g>
    </g>
    <g data-depth="1.1" pointer-events="none">${floatingDots(30,'#ffe8a7',1400,145,560)}</g>
  `);
}

/** 4) Crystal Cave: glowing crystals, underground waterfall, falling droplets and bats. */
export function drawCrystalCaveBg(ctx: DrawContext, width: number, height: number): string {
  return createLivingScene(ctx,width,height,'crystalCave',p=>`
    <defs>
      <linearGradient id="${p}stone" x2="0" y2="1"><stop stop-color="#11182b"/><stop offset=".58" stop-color="#263a51"/><stop offset="1" stop-color="#111c2b"/></linearGradient>
      <linearGradient id="${p}pool" x2="0" y2="1"><stop stop-color="#278e9a"/><stop offset="1" stop-color="#0b344e"/></linearGradient>
      <linearGradient id="${p}floor" x2="0" y2="1"><stop stop-color="#7d8789"/><stop offset="1" stop-color="#333d52"/></linearGradient>
      <linearGradient id="${p}crystal" x2="0" y2="1"><stop stop-color="#d8b7ff"/><stop offset=".45" stop-color="#7e94ef"/><stop offset="1" stop-color="#2c4f8d"/></linearGradient>
      <radialGradient id="${p}glow"><stop stop-color="#8fe4ee" stop-opacity=".55"/><stop offset="1" stop-color="#5abfe7" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}fall" x2="1" y2="0"><stop stop-color="#9beff1" stop-opacity="0"/><stop offset=".5" stop-color="#aafaff" stop-opacity=".55"/><stop offset="1" stop-color="#9beff1" stop-opacity="0"/></linearGradient>
    </defs>
    <g data-depth=".1"><rect width="1280" height="720" fill="url(#${p}stone)"/>
      <path d="M0,0L85,74 167,35 265,150 350,62 471,116 593,24 710,124 834,43 941,122 1113,46 1206,121 1280,18V0Z" fill="#0b1729"/>
      <path d="M0,0V516L118,400 166,473 242,392 332,470 440,405 521,466 642,377 724,428 866,379 960,454 1078,392 1164,444 1280,354V0Z" fill="#1d2c40" opacity=".62"/>
      <path d="M0,0L81,218 118,0M280,0L320,167 365,0M622,0L681,212 743,0M1015,0L1065,180 1120,0" fill="#37485d" stroke="#101d32" stroke-width="8"/>
      <path d="M0,442Q200,360 420,433T835,411T1280,436V560H0Z" fill="#355d67" opacity=".38"/>
      <ellipse cx="701" cy="382" rx="290" ry="176" fill="url(#${p}glow)" opacity=".45"><animate attributeName="opacity" values=".24;.52;.28" dur="9s" repeatCount="indefinite"/></ellipse>
    </g>
    <g data-depth=".33">
      <path d="M0,444 Q160,420 317,442 T680,435 T1007,450 T1280,438V620H0Z" fill="url(#${p}pool)"/>
      ${Array.from({length:26},(_,i)=>{
        const x=15+(i*53)%1250;const y=455+(i%6)*22;
        return `<path d="M${x},${y}q17,-3 37,0t48,0" fill="none" stroke="#b0eced" stroke-width="${1+i%2}" opacity=".23"><animateTransform attributeName="transform" type="translate" values="-28,0;35,0;-28,0" dur="${3+i%7}s" repeatCount="indefinite"/></path>`;
      }).join('')}
      <path d="M851,272Q920,245 981,272V461H851Z" fill="#31586c" opacity=".78"/>
      <rect x="894" y="275" width="37" height="217" fill="url(#${p}fall)" opacity=".82"><animate attributeName="opacity" values=".38;.78;.45" dur="2.4s" repeatCount="indefinite"/></rect>
      <rect x="880" y="275" width="8" height="205" fill="#95ecf5" opacity=".5"><animateTransform attributeName="transform" type="translate" values="0,-20;0,20;0,-20" dur="1.5s" repeatCount="indefinite"/></rect>
      <rect x="939" y="275" width="7" height="205" fill="#95ecf5" opacity=".36"><animateTransform attributeName="transform" type="translate" values="0,-20;0,20;0,-20" dur="1.8s" repeatCount="indefinite"/></rect>
      <ellipse cx="914" cy="479" rx="75" ry="14" fill="#8ae2ea" opacity=".34"><animate attributeName="rx" values="60;85;60" dur="3s" repeatCount="indefinite"/></ellipse>
      <ellipse cx="914" cy="491" rx="105" ry="16" fill="none" stroke="#91dde3" stroke-width="3" opacity=".22"><animate attributeName="rx" values="72;116;72" dur="3.2s" repeatCount="indefinite"/></ellipse>
    </g>
    <g data-depth=".58">
      <path d="M0,582L196,523 362,577 524,520 660,578 800,534 961,580 1117,528 1280,567V720H0Z" fill="url(#${p}floor)"/>
      <path d="M160,690L338,572 490,592 640,558 795,596 939,579 1115,690Z" fill="#6f7c81" opacity=".8"/>
      <path d="M417,720L525,594 650,581 768,592 875,720Z" fill="#9ca59b" opacity=".44"/>
      <path d="M0,620L178,580 301,603 394,578 M889,584L1012,617 1182,585 1280,602" stroke="#a1b7b2" stroke-width="5" opacity=".32" fill="none"/>
    </g>
    <g data-depth=".82">
      <g transform="translate(156,586)"><ellipse cy="-16" rx="154" ry="142" fill="url(#${p}glow)" opacity=".52"><animate attributeName="opacity" values=".3;.67;.3" dur="4.2s" repeatCount="indefinite"/></ellipse>
        <path d="M-77,4L-53,-134 -20,2Z" fill="#588cc9" stroke="#8fdff0" stroke-width="4"/>
        <path d="M-39,4L4,-208 45,4Z" fill="url(#${p}crystal)" stroke="#adf3f1" stroke-width="5"/>
        <path d="M18,8L73,-141 106,7Z" fill="#6f70c8" stroke="#b5b3f4" stroke-width="4"/>
        <path d="M4,-208L4,-6M4,-208L-14,-4" stroke="#ecfafa" stroke-width="3" opacity=".65"/>
        <path d="M-53,-134L-51,0M73,-141L71,5" stroke="#d1effe" stroke-width="3" opacity=".56"/>
      </g>
      <g transform="translate(1140,585)"><ellipse cy="-16" rx="149" ry="138" fill="url(#${p}glow)" opacity=".45"><animate attributeName="opacity" values=".36;.61;.36" dur="5.1s" repeatCount="indefinite"/></ellipse>
        <path d="M-97,7L-50,-153 0,8Z" fill="#6783d0" stroke="#b4e6fb" stroke-width="4"/>
        <path d="M-25,8L33,-224 88,8Z" fill="url(#${p}crystal)" stroke="#a7e8f2" stroke-width="5"/>
        <path d="M58,8L113,-123 147,8Z" fill="#527cae" stroke="#8fdaed" stroke-width="4"/>
        <path d="M33,-224L33,8M33,-224L18,8" stroke="#e3f9ff" stroke-width="3" opacity=".62"/>
      </g>
      <g transform="translate(60,708)" fill="#90c9be"><rect x="-14" y="-36" width="12" height="40" fill="#678b81"/>
        <ellipse cx="-10" cy="-35" rx="29" ry="13" fill="#8ddfcf"><animate attributeName="opacity" values=".35;1;.35" dur="3.2s" repeatCount="indefinite"/></ellipse>
        <rect x="57" y="-23" width="9" height="28" fill="#678b81"/><ellipse cx="62" cy="-23" rx="22" ry="10" fill="#9ddadd"/>
      </g>
      <g transform="translate(1200,703)" fill="#90c9be"><rect x="-14" y="-36" width="12" height="40" fill="#678b81"/>
        <ellipse cx="-10" cy="-35" rx="29" ry="13" fill="#8ddfcf"><animate attributeName="opacity" values=".35;1;.35" dur="4.1s" repeatCount="indefinite"/></ellipse>
        <rect x="40" y="-25" width="9" height="30" fill="#678b81"/><ellipse cx="44" cy="-25" rx="22" ry="10" fill="#9ddadd"/>
      </g>
    </g>
    <g data-depth="1.1" pointer-events="none">
      ${floatingDots(33,'#b7f6f2',2500,150,610)}
      ${Array.from({length:19},(_,i)=>{
        const x=fmt(r(i+3100,15,1260)); const y=fmt(r(i+3350,22,275));
        return `<circle cx="${x}" cy="${y}" r="${fmt(r(i+3600,1,2.2))}" fill="#a8f5ff" opacity=".58">
          <animateTransform attributeName="transform" type="translate" values="0,0;0,290" dur="${fmt(r(i+3900,1.8,4.5))}s" begin="-${fmt(r(i+4100,0,4.5))}s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values=".5;.1;.5" dur="3s" repeatCount="indefinite"/></circle>`;
      }).join('')}
      <g fill="#0b1423" opacity=".55"><path d="M495,198q20,-13 40,0q-18,-2 -20,13q-4,-13 -20,-13z"/>
        <path d="M563,188q17,-13 36,0q-18,-2 -18,10q-3,-10 -18,-10z"/>
        <animateTransform attributeName="transform" type="translate" values="0,0;140,-27;0,0" dur="14s" repeatCount="indefinite"/>
      </g>
    </g>
  `);
}
