import * as THREE from 'three';
import {
  MainUniversityLayout,
  computeMainUniversityLayout,
} from '../utils/campusModel';

function createSeededRng(seed: number): () => number {
  let sd = seed | 0;
  return () => {
    sd = (sd + 0x6d2b79f5) | 0;
    let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvasTex(
  w: number,
  h: number,
  draw: (g: CanvasRenderingContext2D) => void,
  maxAnisotropy: number,
  repeat?: [number, number],
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAnisotropy;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

/**
 * Draws the iconic East-facing front facade of the Main Building:
 * warm cream corner piers, crisp white neoclassical bays, central tall arched doorway,
 * and framed "UNIVERSITY OF EAST CAPITAL" entablature sign.
 */
function createCentralFrontMaterial(maxAnisotropy: number): THREE.MeshLambertMaterial {
  const tex = makeCanvasTex(
    1520,
    620,
    (g) => {
      const r = (x: number, y: number, w: number, h: number, c: string) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, h);
      };

      // Warm cream sandstone base
      r(0, 0, 1520, 620, '#ebdab1');
      // Top cornice & attic band
      r(0, 0, 1520, 34, '#f7f3e8');
      r(0, 34, 1520, 8, '#cbb88d');
      // Plinth base
      r(0, 588, 1520, 32, '#d5c49b');

      // Outer cream corner piers with subtle relief frames & decorative shields
      for (const px of [0, 1365]) {
        r(px, 36, 155, 552, '#ebdab1');
        r(px + 12, 54, 131, 514, '#e2cf9e');
        r(px + 22, 66, 111, 490, '#efe1bc');
        // Medallion crest near top of pier
        g.fillStyle = '#c8b07b';
        g.beginPath();
        g.arc(px + 77, 130, 26, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#f5ecd4';
        g.beginPath();
        g.arc(px + 77, 130, 18, 0, Math.PI * 2);
        g.fill();
      }

      // Symmetrical white neoclassical flanking wings (left & right of central arch)
      for (const wx of [165, 925]) {
        r(wx, 48, 430, 540, '#f5f2e8');
        // Horizontal entablature & mid belt cornice
        r(wx - 6, 48, 442, 32, '#fbf9f2');
        r(wx - 6, 80, 442, 7, '#d1c8b4');
        r(wx - 4, 316, 438, 22, '#fbf9f2');
        r(wx - 4, 338, 438, 6, '#d1c8b4');

        // Vertical classical pilasters
        for (const px of [0, 110, 315, 405]) {
          r(wx + px, 84, 24, 502, '#fbf9f2');
          r(wx + px + 24, 84, 4, 502, '#d8d0be');
        }

        // 2-story dark multi-pane windows across each wing
        const winCols = [
          [wx + 38, 56],
          [wx + 150, 62],
          [wx + 236, 62],
          [wx + 344, 50],
        ];
        for (const [cx, cw] of winCols) {
          for (const wy of [132, 396]) {
            const wh = wy < 200 ? 136 : 138;
            // White outer casing & lintel
            r(cx - 5, wy - 8, cw + 10, 10, '#ded7c5');
            r(cx - 4, wy, cw + 8, wh + 6, '#e7e2d4');
            // Dark glass pane
            r(cx, wy + 2, cw, wh, '#232c33');
            // Subtle sky reflection gradient
            const gr = g.createLinearGradient(cx, wy, cx, wy + wh);
            gr.addColorStop(0, 'rgba(130,165,195,0.22)');
            gr.addColorStop(1, 'rgba(20,25,30,0.05)');
            g.fillStyle = gr;
            g.fillRect(cx, wy + 2, cw, wh);
            // Crisp white mullions
            r(cx + cw / 2 - 2, wy + 2, 4, wh, '#edeae0');
            r(cx, wy + wh * 0.42, cw, 4, '#edeae0');
            // Sill
            r(cx - 6, wy + wh + 2, cw + 12, 8, '#cfc7b2');
          }
        }
      }

      // Central Grand Recessed Entrance Portico (x = 605..915)
      r(605, 42, 310, 546, '#f6f3e9');
      // Deep arched entrance bay
      r(642, 185, 236, 403, '#d7ceb8');
      g.fillStyle = '#3c342b';
      g.beginPath();
      g.arc(760, 290, 102, Math.PI, 0);
      g.lineTo(862, 588);
      g.lineTo(658, 588);
      g.closePath();
      g.fill();

      // Glazed upper arch fanlight + dark mahogany double doors
      g.fillStyle = '#24313b';
      g.beginPath();
      g.arc(760, 290, 88, Math.PI, 0);
      g.lineTo(848, 360);
      g.lineTo(672, 360);
      g.closePath();
      g.fill();
      // White arch frame & transom bar
      g.strokeStyle = '#efeadd';
      g.lineWidth = 7;
      g.beginPath();
      g.arc(760, 290, 92, Math.PI, 0);
      g.stroke();
      r(664, 354, 192, 12, '#efeadd');

      // Warm dark wood grand double entrance doors
      r(688, 380, 144, 208, '#3f2618');
      r(696, 388, 60, 196, '#523220');
      r(764, 388, 60, 196, '#523220');
      for (const dx of [706, 774]) {
        r(dx, 404, 40, 68, '#28180f');
        r(dx, 488, 40, 74, '#3d2417');
      }
      // Brass handles
      r(750, 486, 4, 22, '#e0c068');
      r(766, 486, 4, 22, '#e0c068');

      // Subtle recessed arch top frame behind the projecting 3D sign box
      r(600, 46, 320, 126, '#f6f3e9');
    },
    maxAnisotropy,
  );
  return new THREE.MeshLambertMaterial({ map: tex });
}

/**
 * Dedicated high-resolution material for the projecting 3D "UNIVERSITY OF EAST CAPITAL"
 * entablature sign plaque above the central entrance portal (matching Images 1 & 3).
 */
function createUniversitySignPlaqueMaterial(
  maxAnisotropy: number,
): THREE.MeshLambertMaterial {
  const tex = makeCanvasTex(
    640,
    256,
    (g) => {
      g.fillStyle = '#f7f3e8';
      g.fillRect(0, 0, 640, 256);
      g.fillStyle = '#a89066';
      g.fillRect(14, 14, 612, 228);
      g.fillStyle = '#7e6847';
      g.fillRect(24, 24, 592, 208);
      g.strokeStyle = '#efe2be';
      g.lineWidth = 4;
      g.strokeRect(32, 32, 576, 192);

      g.fillStyle = '#fff9e8';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = 'bold 54px Georgia, serif';
      g.fillText('UNIVERSITY OF', 320, 96, 540);
      g.font = 'bold 60px Georgia, serif';
      g.fillText('EAST CAPITAL', 320, 166, 540);
    },
    maxAnisotropy,
  );
  return new THREE.MeshLambertMaterial({ map: tex });
}

/**
 * Draws the neoclassical 2-story side facade of the Central Building (6 pilaster bays,
 * matching Image 2).
 */
function createCentralSideMaterial(maxAnisotropy: number): THREE.MeshLambertMaterial {
  const tex = makeCanvasTex(
    1400,
    560,
    (g) => {
      const r = (x: number, y: number, w: number, h: number, c: string) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, h);
      };
      r(0, 0, 1400, 560, '#ebdab1');
      r(0, 0, 1400, 34, '#f7f4eb');
      r(0, 34, 1400, 8, '#c9b68c');
      r(110, 46, 1180, 514, '#f6f3ea');
      r(104, 272, 1192, 24, '#fbf9f2');
      r(104, 296, 1192, 6, '#cfc6b1');

      const bays = 6;
      const bw = 1140 / bays;
      for (let i = 0; i <= bays; i++) {
        const px = 130 + i * bw;
        r(px - 14, 46, 28, 514, '#fbf9f2');
        r(px + 14, 46, 4, 514, '#d6cebc');
        if (i < bays) {
          const cx = px + bw / 2;
          // Upper window
          r(cx - 42, 118, 84, 118, '#232c33');
          r(cx - 2, 118, 4, 118, '#edeae0');
          r(cx - 42, 174, 84, 4, '#edeae0');
          // Lower window + classical stone apron panel
          r(cx - 42, 344, 84, 112, '#232c33');
          r(cx - 2, 344, 4, 112, '#edeae0');
          r(cx - 42, 396, 84, 4, '#edeae0');
          r(cx - 38, 474, 76, 56, '#e5decb');
          r(cx - 30, 482, 60, 40, '#f3efe4');
        }
      }
    },
    maxAnisotropy,
  );
  return new THREE.MeshLambertMaterial({ map: tex });
}

/**
 * Repeatable neoclassical 2-story sandstone facade used on the Academic Spine & 7 Domed Pavilions.
 */
function createNeoclassicalWingMaterial(
  maxAnisotropy: number,
  repeatX = 1,
): THREE.MeshLambertMaterial {
  const tex = makeCanvasTex(
    512,
    256,
    (g) => {
      const r = (x: number, y: number, w: number, h: number, c: string) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, h);
      };
      r(0, 0, 512, 256, '#e9d8ad');
      // Crisp white cornice & parapet band
      r(0, 0, 512, 16, '#f6f2e6');
      r(0, 16, 512, 5, '#c2ae82');
      // Mid-story belt course
      r(0, 126, 512, 10, '#f3ecd8');
      r(0, 136, 512, 3, '#c4b186');
      // Base stone plinth
      r(0, 236, 512, 20, '#d0bd93');

      // Subtle vertical stone pilasters + 4 rhythmic window bays
      for (let i = 0; i < 4; i++) {
        const bx = i * 128;
        r(bx, 20, 10, 216, '#f2e8cc');
        const wx = bx + 38;
        for (const wy of [44, 156]) {
          r(wx - 4, wy - 5, 62, 66, '#f5eed9');
          r(wx, wy, 54, 56, '#262f36');
          r(wx + 25, wy, 4, 56, '#e9e4d5');
          r(wx, wy + 26, 54, 3, '#e9e4d5');
          r(wx - 5, wy + 56, 64, 5, '#cbb88d');
        }
      }
    },
    maxAnisotropy,
    [repeatX, 1],
  );
  return new THREE.MeshLambertMaterial({ map: tex });
}

/**
 * East-facing arched portal facade for each spine wing entrance (matching Image 1 left & right).
 */
function createWingPortalMaterial(maxAnisotropy: number): THREE.MeshLambertMaterial {
  const tex = makeCanvasTex(
    512,
    380,
    (g) => {
      const r = (x: number, y: number, w: number, h: number, c: string) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, h);
      };
      r(0, 0, 512, 380, '#f3ecd8');
      r(0, 0, 512, 24, '#fbf9f2');
      r(0, 24, 512, 6, '#cbb98f');

      // Twin tall arched side glass bays
      for (const ax of [84, 428]) {
        g.fillStyle = '#25323a';
        g.beginPath();
        g.arc(ax, 124, 38, Math.PI, 0);
        g.lineTo(ax + 38, 344);
        g.lineTo(ax - 38, 344);
        g.closePath();
        g.fill();
        g.strokeStyle = '#fbf9f2';
        g.lineWidth = 6;
        g.beginPath();
        g.arc(ax, 124, 38, Math.PI, 0);
        g.stroke();
        for (let y = 155; y < 330; y += 52) {
          r(ax - 38, y, 76, 4, '#ede8da');
        }
        r(ax - 2, 92, 4, 252, '#ede8da');
      }

      // Central recessed arched entrance doorway
      g.fillStyle = '#2c2925';
      g.beginPath();
      g.arc(256, 152, 72, Math.PI, 0);
      g.lineTo(328, 380);
      g.lineTo(184, 380);
      g.closePath();
      g.fill();
      g.fillStyle = '#33414a';
      r(206, 232, 100, 148, '#232c33');
      r(254, 232, 4, 148, '#efeadd');
      r(206, 274, 100, 4, '#efeadd');

      // White classical columns flanking central arch
      for (const cx of [146, 352]) {
        r(cx, 36, 18, 344, '#fbf9f2');
      }
    },
    maxAnisotropy,
  );
  return new THREE.MeshLambertMaterial({ map: tex });
}

/**
 * Draws the entire masterplan ground west of the West Avenue (`x = -1150 .. -292`,
 * `z = -587 .. +1840`), faithfully matching Image 4's roads, teardrop roundabout,
 * twin oval botanical gardens, western promenade, parking bays, and forecourt lawns.
 */
function createUniversityGroundTexture(
  layout: MainUniversityLayout,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const { minX, maxX, minZ, maxZ } = layout.siteBounds;
  const spanX = maxX - minX;
  const spanZ = maxZ - minZ;

  return makeCanvasTex(
    1024,
    2400,
    (g) => {
      const px = (wx: number) => ((wx - minX) / spanX) * 1024;
      const py = (wz: number) => ((wz - minZ) / spanZ) * 2400;
      const pw = (dx: number) => (dx / spanX) * 1024;
      const ph = (dz: number) => (dz / spanZ) * 2400;

      // 1. Desert sand base outside western campus wall
      g.fillStyle = '#c99774';
      g.fillRect(0, 0, 1024, 2400);

      // 2. Campus compound polygon (angled SW perimeter matching Image 4!)
      const traceCampus = () => {
        g.beginPath();
        g.moveTo(px(-1045), py(-520));
        g.lineTo(px(-292), py(-520));
        g.lineTo(px(-292), py(1800));
        g.lineTo(px(-875), py(1800));
        g.lineTo(px(-1115), py(1310));
        g.closePath();
      };

      g.save();
      traceCampus();
      g.fillStyle = '#7e7369'; // Outer ring asphalt base
      g.fill();
      g.clip();

      // Inner landscaped green zone & paved courts
      g.fillStyle = '#4c6137'; // Lush dark botanical lawn matching Image 4
      g.fillRect(px(-1085), py(-475), pw(765), ph(2235));

      // East forecourt, parking bays & driveways between Spine (-552) and West Avenue (-292)
      g.fillStyle = '#978b80';
      g.fillRect(px(-556), py(-475), pw(264), ph(2235));

      // North manicured green lawn blocks east of spine (matching Image 1 & 4)
      for (const [z0, z1] of [
        [-310, 45],
        [95, 480],
        [840, 1025],
      ]) {
        g.fillStyle = '#536c39';
        g.fillRect(px(-525), py(z0), pw(198), ph(z1 - z0));
        g.strokeStyle = '#d8ccb7';
        g.lineWidth = 3;
        g.strokeRect(px(-525), py(z0), pw(198), ph(z1 - z0));
      }

      // South grand paved parking plaza east of spine (z = 1045..1650) with stall stripes
      g.fillStyle = '#8b8077';
      g.fillRect(px(-525), py(1045), pw(205), ph(570));
      g.strokeStyle = 'rgba(245,240,228,0.45)';
      g.lineWidth = 1.5;
      for (let z = 1070; z < 1590; z += 22) {
        g.beginPath();
        g.moveTo(px(-490), py(z));
        g.lineTo(px(-445), py(z));
        g.moveTo(px(-395), py(z));
        g.lineTo(px(-350), py(z));
        g.stroke();
      }

      // North parking court (z = -475..-335) with stall stripes
      g.fillStyle = '#8b8077';
      g.fillRect(px(-530), py(-465), pw(215), ph(130));

      // Central Forecourt Driveway & Patterned Plaza directly east of Central Building (z = 500..820)
      g.fillStyle = '#847970';
      g.fillRect(px(-525), py(495), pw(235), ph(330));
      // Decorative granite carpet right in front of stairs
      g.fillStyle = '#6f6660';
      g.fillRect(px(-368), py(618), pw(76), ph(84));
      // Symmetrical green forecourt gardens north & south of central entrance
      for (const side of [-1, 1]) {
        const gz = 660 + side * 124;
        g.fillStyle = '#4e6c34';
        g.fillRect(px(-475), py(gz - 26), pw(142), ph(52));
        g.strokeStyle = '#e5dcc8';
        g.lineWidth = 3;
        g.strokeRect(px(-475), py(gz - 26), pw(142), ph(52));
      }

      // Dark paved service driveway running under the 7 arched bridges (-646..-608)
      g.fillStyle = '#3c3b3d';
      g.fillRect(px(-648), py(-435), pw(44), ph(2190));

      // Wide warm brick/sandstone Western Promenade along the 7 pavilions (-792..-738, Image 2!)
      g.fillStyle = '#c9b498';
      g.fillRect(px(-794), py(-475), pw(60), ph(2235));
      g.strokeStyle = 'rgba(120,98,74,0.35)';
      g.lineWidth = 2;
      for (let z = -460; z < 1750; z += 45) {
        g.beginPath();
        g.moveTo(px(-794), py(z));
        g.lineTo(px(-734), py(z));
        g.stroke();
      }

      // Lush green courtyard gardens between the 7 pavilions + radiating garden footpaths
      for (const pz of layout.pavilionZs) {
        // Cross path west into the formal garden
        g.fillStyle = '#c4b196';
        g.fillRect(px(-895), py(pz - 8), pw(105), ph(16));
      }

      // Iconic Western Formal Park: Teardrop Roundabout + Twin Elongated Oval Botanical Walks (Image 4!)
      const gardenCx = -945;
      // North & South elongated oval rings
      for (const oz of [125, 1195]) {
        g.strokeStyle = '#b4a38d';
        g.lineWidth = 10;
        g.beginPath();
        g.ellipse(px(gardenCx), py(oz), pw(76), ph(430), 0, 0, Math.PI * 2);
        g.stroke();

        // Circular ornamental medallion plaza inside each oval
        g.strokeStyle = '#c8b8a2';
        g.lineWidth = 9;
        g.beginPath();
        g.ellipse(px(gardenCx), py(oz + (oz < 660 ? -50 : 50)), pw(66), ph(92), 0, 0, Math.PI * 2);
        g.stroke();
        g.fillStyle = '#625b52';
        g.beginPath();
        g.ellipse(px(gardenCx), py(oz + (oz < 660 ? -50 : 50)), pw(56), ph(78), 0, 0, Math.PI * 2);
        g.fill();
      }

      // Central Teardrop Roundabout leading straight to West Gate (z = 660)
      g.fillStyle = '#736a63';
      g.fillRect(px(-1150), py(638), pw(170), ph(44));
      g.strokeStyle = '#736a63';
      g.lineWidth = 24;
      g.beginPath();
      g.ellipse(px(-915), py(660), pw(92), ph(64), 0, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#4e6937';
      g.beginPath();
      g.ellipse(px(-915), py(660), pw(70), ph(44), 0, 0, Math.PI * 2);
      g.fill();

      // Perimeter ring road border inside the campus wall
      g.strokeStyle = '#6c635c';
      g.lineWidth = 26;
      traceCampus();
      g.stroke();
      g.strokeStyle = 'rgba(240,235,222,0.55)';
      g.lineWidth = 2;
      g.setLineDash([12, 12]);
      traceCampus();
      g.stroke();
      g.setLineDash([]);

      g.restore();

      // Crisp cream perimeter campus boundary curb
      g.strokeStyle = '#dfd3b7';
      g.lineWidth = 6;
      traceCampus();
      g.stroke();

      // West entry boulevard approaching the gate from the far west
      g.fillStyle = '#6e655f';
      g.fillRect(0, py(632), px(-1065), ph(56));
      g.fillStyle = '#f2ede0';
      g.fillRect(0, py(658), px(-1065), ph(4));
    },
    maxAnisotropy,
  );
}

/**
 * Draws the South Ornamental Baroque Scroll Garden (`z = +1340 .. +1800`, east of West Avenue)
 * visible at the bottom-right of Image 4 directly south of the Park's Large Asphalt Plaza.
 */
function createSouthBaroqueGardenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  return makeCanvasTex(
    512,
    512,
    (g) => {
      // Sandy outer frame
      g.fillStyle = '#b9967a';
      g.fillRect(0, 0, 512, 512);
      // West avenue strip continuation on left edge (x = -330..-224 mapped inside this panel)
      g.fillStyle = '#7a6c62';
      g.fillRect(36, 0, 54, 512);
      g.fillStyle = '#536836';
      g.fillRect(10, 0, 22, 512);
      g.fillStyle = '#f0ece0';
      for (let y = 14; y < 512; y += 36) g.fillRect(61, y, 3, 16);

      // Framed rectangular Baroque scroll parterre garden (matching Image 4 bottom-right!)
      g.fillStyle = '#9b8a77';
      g.fillRect(128, 28, 336, 440);
      g.strokeStyle = '#3f572e';
      g.lineWidth = 14;
      g.strokeRect(142, 42, 308, 412);

      // Symmetrical dark-green ornamental scrollwork rings & central fountain ring
      g.strokeStyle = '#354b27';
      g.lineWidth = 12;
      const cx = 296;
      const cy = 248;
      g.beginPath();
      g.arc(cx, cy, 42, 0, Math.PI * 2);
      g.stroke();
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          g.beginPath();
          g.arc(cx + sx * 76, cy + sy * 108, 46, 0, Math.PI * 2);
          g.stroke();
          g.beginPath();
          g.arc(cx + sx * 42, cy + sy * 54, 22, 0, Math.PI * 2);
          g.stroke();
        }
      }
      g.fillStyle = '#d7cab4';
      g.beginPath();
      g.arc(cx, cy, 22, 0, Math.PI * 2);
      g.fill();
    },
    maxAnisotropy,
  );
}

/**
 * Builds the sculptural 3D silver-white "UEC" rooftop emblem facing East (+X),
 * faithfully matching Images 1, 2, and 3.
 */
function buildUecRooftopSculpture(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  hitMeshes: THREE.Object3D[],
) {
  const logoGroup = new THREE.Group();
  logoGroup.position.set(x, y, z);
  // Rotate so the 2D shapes drawn in XY plane face East (+X) cleanly
  logoGroup.rotation.y = Math.PI / 2;

  const metalMat = new THREE.MeshStandardMaterial({
    color: '#eef2f6',
    metalness: 0.35,
    roughness: 0.35,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: '#cfd7e0',
    metalness: 0.4,
    roughness: 0.4,
  });

  const extrudeOpts: THREE.ExtrudeGeometryOptions = {
    depth: 2.6,
    bevelEnabled: true,
    bevelThickness: 0.4,
    bevelSize: 0.35,
    bevelSegments: 2,
  };

  const addShape = (shape: THREE.Shape, mat: THREE.Material, dz = 0) => {
    const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = dz;
    mesh.castShadow = true;
    mesh.userData.parkName = 'المبنى الرئيسي للجامعة (UEC)';
    mesh.userData.n = 'المبنى الرئيسي للجامعة (UEC)';
    logoGroup.add(mesh);
    hitMeshes.push(mesh);
  };

  // Outer sweeping ribbon "U"
  const uOuter = new THREE.Shape();
  uOuter.moveTo(-21, 38);
  uOuter.lineTo(-16, 38);
  uOuter.lineTo(-16, 15);
  uOuter.quadraticCurveTo(-16, 5, -2, 4.5);
  uOuter.quadraticCurveTo(14, 4.5, 22, 11);
  uOuter.lineTo(22, 5.5);
  uOuter.quadraticCurveTo(13, 0, -3, 0);
  uOuter.quadraticCurveTo(-21, 0, -21, 15);
  uOuter.closePath();
  addShape(uOuter, metalMat, 0);

  // Inner curved ribbon accent
  const uInner = new THREE.Shape();
  uInner.moveTo(-13, 35);
  uInner.lineTo(-9.5, 35);
  uInner.lineTo(-9.5, 16);
  uInner.quadraticCurveTo(-9.5, 9, 1, 8.8);
  uInner.quadraticCurveTo(12, 8.8, 19, 13.5);
  uInner.lineTo(19, 10);
  uInner.quadraticCurveTo(11, 6, 0, 6);
  uInner.quadraticCurveTo(-13, 6.2, -13, 16);
  uInner.closePath();
  addShape(uInner, trimMat, -0.5);

  // Bold architectural "E" cradled inside U
  const eShape = new THREE.Shape();
  eShape.moveTo(-5, 13);
  eShape.lineTo(7, 13);
  eShape.lineTo(7, 17);
  eShape.lineTo(-0.5, 17);
  eShape.lineTo(-0.5, 21.5);
  eShape.lineTo(5.8, 21.5);
  eShape.lineTo(5.8, 25.2);
  eShape.lineTo(-0.5, 25.2);
  eShape.lineTo(-0.5, 29.5);
  eShape.lineTo(7, 29.5);
  eShape.lineTo(7, 33.5);
  eShape.lineTo(-5, 33.5);
  eShape.closePath();
  addShape(eShape, metalMat, 0.4);

  // Bold architectural "C" beside E
  const cShape = new THREE.Shape();
  cShape.moveTo(21, 13);
  cShape.lineTo(10, 13);
  cShape.lineTo(10, 33.5);
  cShape.lineTo(21, 33.5);
  cShape.lineTo(21, 29.5);
  cShape.lineTo(14.5, 29.5);
  cShape.lineTo(14.5, 17);
  cShape.lineTo(21, 17);
  cShape.closePath();
  addShape(cShape, metalMat, 0.4);

  // Structural mounting pedestals
  const baseMat = new THREE.MeshLambertMaterial({ color: '#c4b89d' });
  for (const bx of [-16, 2, 16]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4, 3.2), baseMat);
    leg.position.set(bx, -1, 1.3);
    logoGroup.add(leg);
  }

  parent.add(logoGroup);
}

export function buildMainUniversity(
  scene: THREE.Scene,
  maxAnisotropy: number,
  hitMeshes: THREE.Object3D[],
): MainUniversityLayout {
  const layout = computeMainUniversityLayout();
  const uniGroup = new THREE.Group();
  uniGroup.name = 'MainUniversityComplex';
  scene.add(uniGroup);

  const lamCache: Record<string, THREE.MeshLambertMaterial> = {};
  const lam = (color: string) =>
    lamCache[color] ||
    (lamCache[color] = new THREE.MeshLambertMaterial({ color }));

  const whiteStone = lam('#f5f1e6');
  const creamStone = lam('#e8d8af');
  const warmStone = lam('#d6c49a');
  const domeMat = new THREE.MeshStandardMaterial({
    color: '#f3efe4',
    roughness: 0.55,
    metalness: 0.08,
  });
  const roofMat = lam('#cfc3a8');
  const darkStepMat = lam('#484644');
  const glassMat = new THREE.MeshPhongMaterial({
    color: '#23343e',
    shininess: 95,
    specular: '#b9cad8',
  });
  const hvacMat = lam('#a6a9ac');
  const hedgeMat = lam('#3c5c2d');
  const trunkMat = lam('#6e533b');
  const frondMat = lam('#456b30');

  const tagUniHit = (obj: THREE.Object3D, label: string) => {
    obj.userData.parkName = label;
    obj.userData.n = label;
    hitMeshes.push(obj);
  };

  const addBox = (
    x: number,
    yBase: number,
    z: number,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material | THREE.Material[],
    label?: string,
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, yBase + h / 2, z);
    m.castShadow = true;
    m.receiveShadow = true;
    uniGroup.add(m);
    if (label) tagUniHit(m, label);
    return m;
  };

  // Shared dome builder (drum + ribbed hemispherical dome + finial)
  const addDome = (
    x: number,
    yBase: number,
    z: number,
    radius: number,
    drumHeight: number,
    label?: string,
    withWindows = true,
  ) => {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);

    // Square/octagonal plinth + cylindrical clerestory drum
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 2.25, drumHeight * 0.42, radius * 2.25),
      creamStone,
    );
    plinth.position.y = drumHeight * 0.21;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    g.add(plinth);

    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.02, radius * 1.06, drumHeight, 20),
      whiteStone,
    );
    drum.position.y = drumHeight * 0.52;
    drum.castShadow = true;
    g.add(drum);

    // Clerestory arched drum windows
    if (withWindows) {
      const winCount = 12;
      const winGeo = new THREE.BoxGeometry(radius * 0.22, drumHeight * 0.48, 1.4);
      for (let i = 0; i < winCount; i++) {
        const ang = (i / winCount) * Math.PI * 2;
        const wMesh = new THREE.Mesh(winGeo, glassMat);
        wMesh.position.set(
          Math.sin(ang) * radius * 1.01,
          drumHeight * 0.55,
          Math.cos(ang) * radius * 1.01,
        );
        wMesh.rotation.y = ang;
        g.add(wMesh);
      }
    }

    // Cornice ring
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.12, radius * 1.1, 2.2, 20),
      whiteStone,
    );
    ring.position.y = drumHeight + 0.8;
    g.add(ring);

    // Hemispherical white dome
    const domeGeo = new THREE.SphereGeometry(
      radius,
      20,
      12,
      0,
      Math.PI * 2,
      0,
      Math.PI * 0.52,
    );
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.y = drumHeight + 1.4;
    dome.scale.y = 1.06;
    dome.castShadow = true;
    g.add(dome);
    if (label) tagUniHit(dome, label);

    // Finial spire
    const finial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 1.3, radius * 0.36, 8),
      whiteStone,
    );
    finial.position.y = drumHeight + 1.4 + radius * 1.15;
    g.add(finial);

    uniGroup.add(g);
  };

  // Shared Palm Tree builder (matching Image 1 forecourt palms)
  const palmTrunkGeo = new THREE.CylinderGeometry(1.1, 1.8, 28, 7);
  const palmFrondGeo = new THREE.BoxGeometry(14, 0.7, 3.2);
  const addPalm = (wx: number, wz: number, scale = 1) => {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(palmTrunkGeo, trunkMat);
    trunk.position.y = 14;
    trunk.castShadow = true;
    g.add(trunk);
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(palmFrondGeo, frondMat);
      frond.position.set(Math.cos(ang) * 5.5, 27.5, Math.sin(ang) * 5.5);
      frond.rotation.y = -ang;
      frond.rotation.z = -0.35;
      frond.castShadow = true;
      g.add(frond);
    }
    g.scale.setScalar(scale);
    g.position.set(wx, 0, wz);
    uniGroup.add(g);
  };

  // 1. Masterplan Grounds West of West Avenue + Shadow Catcher
  const { minX, maxX, minZ, maxZ } = layout.siteBounds;
  const groundW = maxX - minX;
  const groundD = maxZ - minZ;
  const uniGroundTex = createUniversityGroundTexture(layout, maxAnisotropy);
  const uniGround = new THREE.Mesh(
    new THREE.PlaneGeometry(groundW, groundD),
    new THREE.MeshBasicMaterial({ map: uniGroundTex }),
  );
  uniGround.rotation.x = -Math.PI / 2;
  uniGround.position.set((minX + maxX) / 2, 0.06, (minZ + maxZ) / 2);
  uniGroup.add(uniGround);

  const uniShadowCatcher = new THREE.Mesh(
    new THREE.PlaneGeometry(groundW, groundD),
    new THREE.ShadowMaterial({ opacity: 0.22 }),
  );
  uniShadowCatcher.rotation.x = -Math.PI / 2;
  uniShadowCatcher.position.set((minX + maxX) / 2, 0.22, (minZ + maxZ) / 2);
  uniShadowCatcher.receiveShadow = true;
  uniGroup.add(uniShadowCatcher);

  // South Ornamental Baroque Garden (east of West Avenue, south of Park's Large Plaza)
  const southGardenTex = createSouthBaroqueGardenTexture(maxAnisotropy);
  const southGarden = new THREE.Mesh(
    new THREE.PlaneGeometry(624, 480),
    new THREE.MeshBasicMaterial({ map: southGardenTex }),
  );
  southGarden.rotation.x = -Math.PI / 2;
  southGarden.position.set(-18, 0.05, 1580);
  uniGroup.add(southGarden);

  // 2. Grand Central Entrance Building ("UNIVERSITY OF EAST CAPITAL")
  {
    const cb = layout.centralBuilding;
    const cx = (cb.x0 + cb.x1) / 2;
    const cz = (cb.z0 + cb.z1) / 2;
    const w = cb.x1 - cb.x0;
    const d = cb.z1 - cb.z0;
    const h = cb.height;
    const label = 'المبنى الرئيسي للجامعة (UEC)';

    const frontMat = createCentralFrontMaterial(maxAnisotropy);
    const sideMat = createCentralSideMaterial(maxAnisotropy);

    // BoxGeometry face order: +X (East front!), -X (West back), +Y (Roof), -Y, +Z (South), -Z (North)
    const mainCube = addBox(
      cx,
      0,
      cz,
      w,
      h,
      d,
      [frontMat, sideMat, roofMat, creamStone, sideMat, sideMat],
      label,
    );
    void mainCube;

    // 3D Parapet & Classical Cornice Crowning the Central Building
    addBox(cx, h, cz, w + 4, 3.2, d + 4, whiteStone);
    addBox(cb.x1 + 1.2, h - 1, cz, 3.6, 5.2, d + 6, whiteStone);
    addBox(cb.x0 + 1.2, h, cz, 3.2, 4.2, d + 2, creamStone);
    addBox(cx, h, cb.z0 + 1.2, w + 2, 4.2, 3.2, creamStone);
    addBox(cx, h, cb.z1 - 1.2, w + 2, 4.2, 3.2, creamStone);

    // Projecting 3D Classical Corner & Portico Pilasters on East Front Facade
    for (const pz of [cb.z0 + 6, cb.z0 + 18, cz - 19, cz + 19, cb.z1 - 18, cb.z1 - 6]) {
      addBox(cb.x1 + 1.4, 0, pz, 3.2, h + 1, 4.2, whiteStone);
    }

    // Projecting Central Entablature Pediment Sign Frame above Portal with crisp lettering
    const signPlaqueMat = createUniversitySignPlaqueMaterial(maxAnisotropy);
    addBox(
      cb.x1 + 2.4,
      h - 16.5,
      cz,
      4.2,
      14.5,
      36,
      [signPlaqueMat, whiteStone, whiteStone, whiteStone, whiteStone, whiteStone],
      label,
    );
    addBox(cb.x1 + 2.8, h - 1.8, cz, 5.4, 2.2, 39, whiteStone);

    // Grand Ceremonial Granite Staircase descending East (+X) from Central Portal
    for (let s = 0; s < 9; s++) {
      const stepH = (11.5 * (9 - s)) / 9;
      addBox(cb.x1 + 4 + s * 3.0, 0, cz, 3.2, stepH, 28 + s * 0.8, darkStepMat, label);
    }

    // Smooth Curved White Balustrade Planter Loops & Sweeping Wing Ramps (Images 1 & 3)
    for (const side of [-1, 1]) {
      const segs = 22;
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs;
        const t1 = (i + 1) / segs;
        const a0 = (t0 - 0.15) * Math.PI * 1.1;
        const a1 = (t1 - 0.15) * Math.PI * 1.1;
        const x0 = cb.x1 + 14 + Math.sin(a0) * 24;
        const z0 = cz + side * (30 + (1 - Math.cos(a0)) * 15);
        const x1 = cb.x1 + 14 + Math.sin(a1) * 24;
        const z1 = cz + side * (30 + (1 - Math.cos(a1)) * 15);
        const len = Math.hypot(x1 - x0, z1 - z0) + 0.6;
        const bh = 6.0 - ((t0 + t1) / 2) * 1.2;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(len, bh, 2.2), whiteStone);
        wall.position.set((x0 + x1) / 2, bh / 2, (z0 + z1) / 2);
        wall.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
        wall.castShadow = true;
        wall.receiveShadow = true;
        uniGroup.add(wall);
      }
      // Green manicured planter bed inside each curved loop
      addBox(cb.x1 + 18, 0, cz + side * 34, 18, 3.4, 15, hedgeMat);

      // Smooth continuous sloping white wing-wall balustrade sweeping North & South
      const rampShape = new THREE.Shape();
      rampShape.moveTo(0, 0);
      rampShape.lineTo(66, 0);
      rampShape.lineTo(66, 4.4);
      rampShape.quadraticCurveTo(32, 7.6, 0, 10.6);
      rampShape.closePath();
      const rampGeo = new THREE.ExtrudeGeometry(rampShape, {
        depth: 2.2,
        bevelEnabled: false,
      });
      const rampMesh = new THREE.Mesh(rampGeo, whiteStone);
      // Angle smoothly outward from the building edge (x = cb.x1 + 3, z = cz + side * 50)
      rampMesh.position.set(cb.x1 + 3, 0, cz + side * 50);
      rampMesh.rotation.y = side > 0 ? -1.16 : 1.16;
      rampMesh.castShadow = true;
      rampMesh.receiveShadow = true;
      uniGroup.add(rampMesh);
    }

    // Iconic Twin Forecourt Palms right beside the Grand Stairs (Image 1 & 3!)
    addPalm(cb.x1 + 16, cz - 26, 0.95);
    addPalm(cb.x1 + 16, cz + 26, 0.95);

    // Sculptural 3D "UEC" Rooftop Logo facing East (+X)!
    buildUecRooftopSculpture(uniGroup, cb.x1 - 10, h + 3.5, cz, hitMeshes);

    // Rooftop White Ribbed Dome & Realistic Mechanical HVAC Units (Image 2!)
    addDome(cb.x0 + 38, h, cz - 24, 19, 10, label, false);
    addBox(cb.x0 + 38, h, cz + 28, 36, 7, 28, hvacMat);
    addBox(cx + 8, h, cz - 30, 26, 5.5, 20, warmStone);
    addBox(cx + 6, h, cz + 22, 22, 5, 18, hvacMat);
  }

  // 3. Central Circular Colonnaded Rotunda connecting Central Building to the Spine (Image 2!)
  {
    const rot = layout.rotunda;
    const rotLabel = 'البهو الدائري المركزي';
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(rot.radius * 0.72, rot.radius * 0.74, rot.height, 24),
      creamStone,
    );
    core.position.set(rot.x, rot.height / 2, rot.z);
    core.castShadow = true;
    core.receiveShadow = true;
    uniGroup.add(core);
    tagUniHit(core, rotLabel);

    // Ring of 12 tall classical columns around the outer rotunda perimeter
    const colGeo = new THREE.CylinderGeometry(1.7, 2.0, rot.height - 6, 10);
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const col = new THREE.Mesh(colGeo, whiteStone);
      col.position.set(
        rot.x + Math.cos(ang) * (rot.radius - 2.5),
        (rot.height - 6) / 2,
        rot.z + Math.sin(ang) * (rot.radius - 2.5),
      );
      col.castShadow = true;
      uniGroup.add(col);
    }

    // Wide circular entablature roof ring
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(rot.radius + 2, rot.radius + 1, 6, 28),
      whiteStone,
    );
    crown.position.set(rot.x, rot.height - 3, rot.z);
    crown.castShadow = true;
    uniGroup.add(crown);
    tagUniHit(crown, rotLabel);

    // Grand Ribbed Rotunda Dome rising above all flanking domes
    addDome(rot.x, rot.height, rot.z, 26, 14, rotLabel, true);
  }

  // 4. Long Continuous Academic Spine Gallery (North-to-South, z = -418..+1738)
  {
    const sp = layout.spine;
    const sx = (sp.x0 + sp.x1) / 2;
    const sz = (sp.z0 + sp.z1) / 2;
    const sw = sp.x1 - sp.x0;
    const sd = sp.z1 - sp.z0;
    const sh = sp.height;

    const spineSideMat = createNeoclassicalWingMaterial(maxAnisotropy, 18);
    const spineEndMat = createNeoclassicalWingMaterial(maxAnisotropy, 1);

    addBox(
      sx,
      0,
      sz,
      sw,
      sh,
      sd,
      [spineSideMat, spineSideMat, roofMat, creamStone, spineEndMat, spineEndMat],
      'الممر الأكاديمي الرئيسي',
    );
    // Crisp continuous parapet walls along East & West roof edges of spine
    addBox(sp.x1 - 1.2, sh, sz, 2.4, 3.2, sd, whiteStone);
    addBox(sp.x0 + 1.2, sh, sz, 2.4, 3.2, sd, whiteStone);

    // Rhythmic rooftop AC units running cleanly down the spine (Image 2!)
    for (let z = sp.z0 + 40; z < sp.z1 - 40; z += 58) {
      if (Math.abs(z - layout.centerZ) < 95) continue;
      addBox(sx + 6, sh, z, 6.5, 3.2, 8.5, hvacMat);
    }

    // East-facing Domed Wing Entrance Portals at pavilion stations (Image 1 left & right!)
    const portalMat = createWingPortalMaterial(maxAnisotropy);
    layout.pavilionZs.forEach((pz, i) => {
      if (i === 3) return; // Center connects to the Grand Central Building
      const wingLabel = i < 3 ? `جناح الكليات الشمالي ${i + 1}` : `جناح الكليات الجنوبي ${i - 3}`;
      addBox(
        sp.x1 + 7,
        0,
        pz,
        15,
        sh + 3.5,
        52,
        [portalMat, creamStone, roofMat, creamStone, spineEndMat, spineEndMat],
        wingLabel,
      );
      // Small white neoclassical dome crowning each East portal
      addDome(sp.x1 + 3, sh + 3.5, pz, 12.5, 5.5, wingLabel, false);
      // Small entrance steps
      addBox(sp.x1 + 17, 0, pz, 7, 2.2, 24, darkStepMat);
    });
  }

  // 5. Seven Symmetrical Domed Faculty Pavilions + Open Arched Connector Bridges (Image 2!)
  {
    const pv = layout.pavilions;
    const pW = pv.x1 - pv.x0;
    const pD = pv.widthZ;
    const pH = pv.height;
    const pX = (pv.x0 + pv.x1) / 2;
    const bX = (pv.bridgeX0 + pv.bridgeX1) / 2;
    const bW = pv.bridgeX1 - pv.bridgeX0;

    const pavMat = createNeoclassicalWingMaterial(maxAnisotropy, 1);

    // Extruded arch wall shape for the open driveway pass-through bridges
    const archWallShape = new THREE.Shape();
    archWallShape.moveTo(-bW / 2, 0);
    archWallShape.lineTo(bW / 2, 0);
    archWallShape.lineTo(bW / 2, 36);
    archWallShape.lineTo(-bW / 2, 36);
    archWallShape.closePath();

    const archHole = new THREE.Path();
    archHole.moveTo(-12, 0);
    archHole.lineTo(-12, 16);
    archHole.absarc(0, 16, 12, Math.PI, 0, true);
    archHole.lineTo(12, 0);
    archHole.closePath();
    archWallShape.holes.push(archHole);

    const archGeo = new THREE.ExtrudeGeometry(archWallShape, {
      depth: 4,
      bevelEnabled: false,
    });

    layout.pavilionZs.forEach((pz, idx) => {
      const pavLabel = `مبنى الكلية ${idx + 1}`;

      // Square Neoclassical Faculty Pavilion
      addBox(
        pX,
        0,
        pz,
        pW,
        pH,
        pD,
        [pavMat, pavMat, roofMat, creamStone, pavMat, pavMat],
        pavLabel,
      );
      // Rooftop white cornice & corner parapet accents
      addBox(pX, pH, pz, pW + 3, 3, pD + 3, whiteStone);

      // Iconic White Ribbed Clerestory Dome crowning every single pavilion (Image 2!)
      addDome(pX, pH + 2.5, pz, 22, 11, pavLabel, true);

      // Open Arched Skybridge connecting Pavilion to Academic Spine
      for (const side of [-1, 1]) {
        const archMesh = new THREE.Mesh(archGeo, creamStone);
        archMesh.position.set(bX, 0, pz + side * 22 - 2);
        archMesh.castShadow = true;
        archMesh.receiveShadow = true;
        uniGroup.add(archMesh);
        tagUniHit(archMesh, pavLabel);
      }
      // Enclosed upper bridge deck above the arch opening (y = 28..39)
      addBox(bX, 28, pz, bW + 2, 11, 46, creamStone, pavLabel);
      addBox(bX, 39, pz, bW + 3, 2.2, 48, whiteStone);
    });
  }

  // 6. Monumental West Entry Gate aligned with Teardrop Roundabout (Image 4!)
  {
    const gx = -1075;
    const gz = layout.centerZ;
    const gateLabel = 'البوابة الغربية الرئيسية';
    // Twin domed gatehouses + central triple-arch span
    for (const side of [-1, 1]) {
      addBox(gx, 0, gz + side * 34, 24, 26, 22, creamStone, gateLabel);
      addDome(gx, 26, gz + side * 34, 8, 4, gateLabel, false);
    }
    addBox(gx, 20, gz, 14, 10, 56, whiteStone, gateLabel);
    addBox(gx, 0, gz - 11, 8, 22, 6, whiteStone);
    addBox(gx, 0, gz + 11, 8, 22, 6, whiteStone);
  }

  // 7. Landscaping: Forecourt Palms, Courtyard Trees, and Western Botanical Garden Groves
  const treeRnd = createSeededRng(8842);
  const crownGeo = new THREE.IcosahedronGeometry(7, 1);
  const leafMats = ['#38582b', '#496c35', '#2e4923'].map(
    (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true }),
  );
  const treeTrunkGeo = new THREE.CylinderGeometry(1.1, 1.8, 10, 6);

  const addParkTree = (wx: number, wz: number, scale = 1, idx = 0) => {
    const g = new THREE.Group();
    const tr = new THREE.Mesh(treeTrunkGeo, trunkMat);
    tr.position.y = 5;
    g.add(tr);
    for (let j = 0; j < 4; j++) {
      const cr = new THREE.Mesh(crownGeo, leafMats[(idx + j) % 3]);
      cr.position.set(
        (treeRnd() - 0.5) * 8,
        11 + j * 2.6,
        (treeRnd() - 0.5) * 8,
      );
      cr.scale.setScalar((1.15 - j * 0.14) * scale);
      cr.castShadow = true;
      g.add(cr);
    }
    g.position.set(wx, 0, wz);
    uniGroup.add(g);
  };

  // Forecourt palm rows north & south of central entrance (matching Image 1!)
  for (const z of [470, 505, 540, 780, 815, 850]) {
    addPalm(-455, z, 0.9);
    addPalm(-395, z, 0.85);
  }
  // Sculpted green topiary hedges framing the forecourt driveway (Image 1!)
  for (const side of [-1, 1]) {
    for (const x of [-455, -420, -385]) {
      addBox(x, 0, layout.centerZ + side * 105, 16, 4.5, 14, hedgeMat);
    }
  }

  // Pavilion courtyard trees along the western promenade
  for (let i = 0; i < layout.pavilionZs.length - 1; i++) {
    const midZ = (layout.pavilionZs[i] + layout.pavilionZs[i + 1]) / 2;
    addParkTree(-695, midZ - 34, 0.9, i);
    addParkTree(-695, midZ + 34, 0.95, i + 1);
    addParkTree(-818, midZ, 1.05, i + 2);
  }

  // Western formal botanical park trees strictly inside the angled perimeter wall (Image 4!)
  for (let z = -420, i = 0; z <= 1720; z += 95, i++) {
    if (Math.abs(z - layout.centerZ) < 110) continue;
    const minWallX =
      z > 1310
        ? -1115 + ((z - 1310) / 490) * 240 + 55
        : -1045 + ((z + 520) / 1830) * -60 + 48;
    const xInner = Math.max(minWallX, -865 + (treeRnd() - 0.5) * 35);
    addParkTree(xInner, z, 1.15, i);
    const xOuter = -1010 + (treeRnd() - 0.5) * 30;
    if (xOuter > minWallX) {
      addParkTree(xOuter, z + 35, 1.1, i + 1);
    }
  }

  // East-side street lamps along the forecourt approach
  const lampPostMat = lam('#34383d');
  for (const z of [530, 600, 720, 790]) {
    addBox(-310, 0, z, 1.4, 24, 1.4, lampPostMat);
    addBox(-310, 24, z, 4.5, 2.2, 2.2, whiteStone);
  }

  return layout;
}
