import { SampleCase } from '../types/cataract';

// High-fidelity clinical anterior segment / slit-lamp SVG data generators
// Zero external network dependencies, guaranteed to render reliably in all environments

function createNormalEyeSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
    <defs>
      <radialGradient id="sclera" cx="50%" cy="50%" r="50%">
        <stop offset="60%" stop-color="#ffffff"/>
        <stop offset="85%" stop-color="#f1f5f9"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </radialGradient>
      <radialGradient id="iris" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="35%" stop-color="#334155"/>
        <stop offset="70%" stop-color="#475569"/>
        <stop offset="92%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <radialGradient id="pupil" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#05070a"/>
        <stop offset="85%" stop-color="#090d14"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <linearGradient id="corneaGleam" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.7"/>
        <stop offset="30%" stop-color="#ffffff" stop-opacity="0.1"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <!-- Background / Clinical Slit-lamp dark field -->
    <rect width="600" height="450" fill="#090d14"/>
    
    <!-- Outer Palpebral Aperture & Sclera -->
    <path d="M 60 225 Q 300 90 540 225 Q 300 360 60 225 Z" fill="url(#sclera)"/>
    
    <!-- Microvasculature (ciliary injection lines) -->
    <path d="M 120 220 Q 180 215 220 223" stroke="#e11d48" stroke-width="0.8" opacity="0.35" fill="none"/>
    <path d="M 110 235 Q 170 230 215 228" stroke="#e11d48" stroke-width="0.6" opacity="0.25" fill="none"/>
    <path d="M 480 220 Q 420 215 380 223" stroke="#e11d48" stroke-width="0.8" opacity="0.35" fill="none"/>
    
    <!-- Iris -->
    <circle cx="300" cy="225" r="115" fill="url(#iris)"/>
    <!-- Iris trabeculae / stroma texture -->
    <g stroke="#64748b" stroke-width="0.75" opacity="0.4">
      ${Array.from({ length: 36 }).map((_, i) => {
        const rad = (i * 10 * Math.PI) / 180;
        const x1 = 300 + Math.cos(rad) * 55;
        const y1 = 225 + Math.sin(rad) * 55;
        const x2 = 300 + Math.cos(rad) * 112;
        const y2 = 225 + Math.sin(rad) * 112;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      }).join('')}
    </g>

    <!-- Limbal ring -->
    <circle cx="300" cy="225" r="115" fill="none" stroke="#0f172a" stroke-width="3" opacity="0.6"/>

    <!-- Clear Dilated Pupil (Deep black, zero crystalline opacity) -->
    <circle cx="300" cy="225" r="54" fill="url(#pupil)"/>

    <!-- Purkinje Glare reflex / Corneal flash -->
    <ellipse cx="275" cy="205" rx="14" ry="7" transform="rotate(-20 275 205)" fill="#ffffff" opacity="0.85"/>
    <circle cx="318" cy="245" r="3" fill="#ffffff" opacity="0.55"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createNuclearCataractSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
    <defs>
      <radialGradient id="scleraNC" cx="50%" cy="50%" r="50%">
        <stop offset="60%" stop-color="#ffffff"/>
        <stop offset="85%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </radialGradient>
      <radialGradient id="irisNC" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="40%" stop-color="#2d3748"/>
        <stop offset="85%" stop-color="#1a202c"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <!-- Nuclear Sclerosis: Dense amber-brown central opacification -->
      <radialGradient id="nuclearSclerosis" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#d97706" stop-opacity="0.95"/>
        <stop offset="35%" stop-color="#b45309" stop-opacity="0.9"/>
        <stop offset="65%" stop-color="#78350f" stop-opacity="0.8"/>
        <stop offset="88%" stop-color="#451a03" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#1c1917" stop-opacity="0.95"/>
      </radialGradient>
    </defs>
    <rect width="600" height="450" fill="#090d14"/>
    
    <!-- Outer Palpebral Aperture & Sclera -->
    <path d="M 60 225 Q 300 90 540 225 Q 300 360 60 225 Z" fill="url(#scleraNC)"/>
    
    <!-- Iris -->
    <circle cx="300" cy="225" r="115" fill="url(#irisNC)"/>
    <circle cx="300" cy="225" r="115" fill="none" stroke="#0f172a" stroke-width="3" opacity="0.6"/>

    <!-- Pupil Base -->
    <circle cx="300" cy="225" r="54" fill="#0c0a09"/>

    <!-- Nuclear Opacification core (Amber/Brown LOCS NO3/NC3) -->
    <circle cx="300" cy="225" r="50" fill="url(#nuclearSclerosis)"/>
    
    <!-- Slit-beam cross section showing central nuclear density -->
    <path d="M 292 175 Q 305 225 292 275 Q 308 225 308 175 Z" fill="#fef3c7" opacity="0.45"/>
    <ellipse cx="300" cy="225" rx="32" ry="26" fill="#f59e0b" opacity="0.4"/>

    <!-- Corneal reflex reflection -->
    <ellipse cx="272" cy="202" rx="13" ry="6" transform="rotate(-20 272 202)" fill="#ffffff" opacity="0.82"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createCorticalCataractSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
    <defs>
      <radialGradient id="irisCC" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="50%" stop-color="#3b4252"/>
        <stop offset="100%" stop-color="#181a1f"/>
      </radialGradient>
      <linearGradient id="spokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f1f5f9" stop-opacity="0.95"/>
        <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0.2"/>
      </linearGradient>
    </defs>
    <rect width="600" height="450" fill="#090d14"/>
    <path d="M 60 225 Q 300 90 540 225 Q 300 360 60 225 Z" fill="#f8fafc"/>
    <circle cx="300" cy="225" r="115" fill="url(#irisCC)"/>
    <circle cx="300" cy="225" r="115" fill="none" stroke="#0f172a" stroke-width="3" opacity="0.6"/>

    <!-- Pupil Aperture -->
    <circle cx="300" cy="225" r="54" fill="#090d16"/>

    <!-- Cortical Spokes (Wedge-shaped peripheral opacities penetrating axially) -->
    <!-- Spoke 1 (Top-Left) -->
    <polygon points="260,185 275,190 290,215 272,205" fill="url(#spokeGrad)"/>
    <!-- Spoke 2 (Top-Right) -->
    <polygon points="340,185 325,190 310,218 328,206" fill="url(#spokeGrad)"/>
    <!-- Spoke 3 (Right) -->
    <polygon points="352,222 348,235 315,228 322,220" fill="url(#spokeGrad)"/>
    <!-- Spoke 4 (Bottom-Right) -->
    <polygon points="338,262 322,258 308,235 324,242" fill="url(#spokeGrad)"/>
    <!-- Spoke 5 (Bottom-Left) -->
    <polygon points="262,260 278,255 292,232 276,242" fill="url(#spokeGrad)"/>
    <!-- Spoke 6 (Left) -->
    <polygon points="248,225 252,212 285,222 278,230" fill="url(#spokeGrad)"/>

    <!-- Diffuse Cortical Clefts -->
    <path d="M 280 200 Q 295 210 305 210" stroke="#f8fafc" stroke-width="2.5" opacity="0.75" fill="none"/>
    <path d="M 290 245 Q 305 240 318 245" stroke="#f8fafc" stroke-width="2" opacity="0.7" fill="none"/>

    <!-- Corneal reflex reflection -->
    <ellipse cx="270" cy="205" rx="12" ry="6" transform="rotate(-20 270 205)" fill="#ffffff" opacity="0.8"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createPSCCataractSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
    <defs>
      <radialGradient id="irisPSC" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="60%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <!-- Granular Posterior Subcapsular Plaque -->
      <radialGradient id="pscPlaque" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="40%" stop-color="#cbd5e1" stop-opacity="0.85"/>
        <stop offset="75%" stop-color="#94a3b8" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#475569" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="450" fill="#090d14"/>
    <path d="M 60 225 Q 300 90 540 225 Q 300 360 60 225 Z" fill="#f8fafc"/>
    <circle cx="300" cy="225" r="115" fill="url(#irisPSC)"/>
    <circle cx="300" cy="225" r="115" fill="none" stroke="#0f172a" stroke-width="3" opacity="0.6"/>

    <!-- Pupil Aperture -->
    <circle cx="300" cy="225" r="54" fill="#080b12"/>

    <!-- Posterior subcapsular central granular opacification (crucial visual axis plaque) -->
    <circle cx="298" cy="224" r="28" fill="url(#pscPlaque)"/>
    <!-- Micro-vacuoles & granular clusters -->
    <circle cx="290" cy="220" r="4.5" fill="#ffffff" opacity="0.9"/>
    <circle cx="302" cy="216" r="3.5" fill="#f1f5f9" opacity="0.85"/>
    <circle cx="295" cy="230" r="4" fill="#e2e8f0" opacity="0.8"/>
    <circle cx="308" cy="227" r="5" fill="#ffffff" opacity="0.9"/>
    <circle cx="284" cy="225" r="3" fill="#cbd5e1" opacity="0.75"/>
    <circle cx="304" cy="234" r="2.5" fill="#ffffff" opacity="0.8"/>

    <!-- Corneal reflex reflection -->
    <ellipse cx="272" cy="202" rx="12" ry="6" transform="rotate(-20 272 202)" fill="#ffffff" opacity="0.82"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_CASES: SampleCase[] = [
  {
    id: 'case-normal',
    title: 'Healthy Anterior Segment',
    category: 'Control / Baseline',
    description: 'Clear crystalline lens, deep black pupillary aperture, zero opacification or cortical clefting.',
    imageUrl: createNormalEyeSvg(),
    expectedVerdict: 'Not Cataract',
    severity: 'Clear',
  },
  {
    id: 'case-nuclear',
    title: 'Nuclear Sclerotic Cataract',
    category: 'LOCS III NO3 / NC3',
    description: 'Central golden-amber crystalline opacification causing significant light scatter and index myopia.',
    imageUrl: createNuclearCataractSvg(),
    expectedVerdict: 'Cataract',
    severity: 'Moderate',
  },
  {
    id: 'case-cortical',
    title: 'Cortical Spoking Cataract',
    category: 'LOCS III C3',
    description: 'Radial wedge-shaped peripheral opacities penetrating axially toward the visual center.',
    imageUrl: createCorticalCataractSvg(),
    expectedVerdict: 'Cataract',
    severity: 'Moderate',
  },
  {
    id: 'case-psc',
    title: 'Posterior Subcapsular Cataract',
    category: 'LOCS III P4',
    description: 'Granular plaque situated at the posterior nodal pole directly in the line of sight, causing glare disability.',
    imageUrl: createPSCCataractSvg(),
    expectedVerdict: 'Cataract',
    severity: 'Severe',
  },
];
