export interface RawBuildingData {
  /** Original Arabic building name from aerial dataset */
  n: string;
  /** Footprint bounds [x0, z0, x1, z1] in raw map coordinates */
  f: [number, number, number, number];
  /** Wall height */
  h: number;
  /** Gable roof height (0 for flat roofs) */
  g: number;
  /** Roof aerial image data URL */
  r: string;
  /** Optional side facade aerial image data URL */
  s: string | null;
}

export interface CampusAssets {
  buildings: RawBuildingData[];
  groundTextureUrl: string;
  aerialDetailTextureUrl: string;
}

export interface ParkAssets {
  groundTextureUrl: string;
  width: number;
  height: number;
}

export interface ParkPlacement {
  scale: number;
  offsetX: number;
  offsetZ: number;
  width: number;
  height: number;
  worldWidth: number;
  worldDepth: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface CameraPose {
  position: Vec3Tuple;
  target: Vec3Tuple;
}

export type CameraPresetId =
  | 'overview'
  | 'library'
  | 'd1-front'
  | 'd1-back'
  | 'd1-zone'
  | 'building-b'
  | 'building-c'
  | 'building-12'
  | 'building-16'
  | 'building-17'
  | 'park-all'
  | 'park-padel'
  | 'park-football'
  | 'park-lawn'
  | 'park-cafes'
  | 'park-plaza'
  | 'uni-front'
  | 'uni-aerial'
  | 'uni-rotunda'
  | 'uni-gardens'
  | 'south'
  | 'north'
  | 'east'
  | 'west'
  | 'top';

export interface MainUniversityLayout {
  centerZ: number;
  pavilionZs: number[];
  centralBuilding: {
    x0: number;
    x1: number;
    z0: number;
    z1: number;
    height: number;
  };
  rotunda: {
    x: number;
    z: number;
    radius: number;
    height: number;
  };
  spine: {
    x0: number;
    x1: number;
    z0: number;
    z1: number;
    height: number;
  };
  pavilions: {
    x0: number;
    x1: number;
    widthZ: number;
    height: number;
    bridgeX0: number;
    bridgeX1: number;
  };
  siteBounds: {
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
  };
}

export interface BuildingD1Passage {
  x0: number;
  x1: number;
  passX0: number;
  passX1: number;
  z0: number;
  z1: number;
  passageWidth: number;
  clearHeight: number;
  facadeHeight: number;
  depth: number;
}

export interface BuildingInfo {
  index: number;
  number: number;
  displayName: string;
  shortName: string;
  originalName: string;
  category: 'main' | 'garage' | 'service';
  width: number;
  depth: number;
  height: number;
  gable: number;
  center: Vec3Tuple;
}

export interface PresetButtonItem {
  id: CameraPresetId;
  label: string;
  group: 'landmarks' | 'park' | 'university' | 'angles';
}

export const CAMPUS_HTML_ASSET_URL =
  '/assets/aistudio/_____UEC_______________-________2__075e22d9.html';

export const PARK_HTML_ASSET_URL =
  '/assets/aistudio/____________________________3__06832261.html';

export const LANDMARK_PRESETS: PresetButtonItem[] = [
  { id: 'library', label: 'المكتبة', group: 'landmarks' },
  { id: 'd1-zone', label: 'ممر العبور D1', group: 'landmarks' },
  { id: 'd1-front', label: 'D1 الوش', group: 'landmarks' },
  { id: 'd1-back', label: 'D1 المخازن', group: 'landmarks' },
  { id: 'building-b', label: 'Building B', group: 'landmarks' },
  { id: 'building-c', label: 'مبنى C', group: 'landmarks' },
  { id: 'building-12', label: 'مبنى 12', group: 'landmarks' },
  { id: 'building-16', label: 'مبنى 16', group: 'landmarks' },
  { id: 'building-17', label: 'مبنى 17', group: 'landmarks' },
];

export const PARK_PRESETS: PresetButtonItem[] = [
  { id: 'park-all', label: 'الحديقة والملاعب', group: 'park' },
  { id: 'park-padel', label: 'البادل', group: 'park' },
  { id: 'park-football', label: 'الخماسي', group: 'park' },
  { id: 'park-lawn', label: 'المسطح الأخضر', group: 'park' },
  { id: 'park-cafes', label: 'الظلات والكافيهات', group: 'park' },
  { id: 'park-plaza', label: 'الساحة', group: 'park' },
];

export const UNIVERSITY_PRESETS: PresetButtonItem[] = [
  { id: 'uni-front', label: 'الواجهة الرئيسية', group: 'university' },
  { id: 'uni-aerial', label: 'الكليات والقباب', group: 'university' },
  { id: 'uni-rotunda', label: 'البهو الدائري', group: 'university' },
  { id: 'uni-gardens', label: 'الحدائق الغربية', group: 'university' },
];

export const ANGLE_PRESETS: PresetButtonItem[] = [
  { id: 'overview', label: 'المنظور العام', group: 'angles' },
  { id: 'south', label: 'من الجنوب', group: 'angles' },
  { id: 'north', label: 'من الشمال', group: 'angles' },
  { id: 'east', label: 'من الشرق', group: 'angles' },
  { id: 'west', label: 'من الغرب', group: 'angles' },
  { id: 'top', label: 'من فوق', group: 'angles' },
];

export const GARAGE_NAME_PATTERN = /^(هنجر|جناح)/;

export function getShortBuildingName(rawName: string, index: number): string {
  if (index === 0) return 'Building B';
  if (index === 1) return 'Building C';
  if (index === 2) return 'Building D1';
  if (index === 3) return 'Library';
  if (index === 11) return 'Building E';
  if (index === 15) return 'مبنى 16';
  if (index === 16) return 'مبنى 17';
  if (GARAGE_NAME_PATTERN.test(rawName)) return 'جراج مغطى';
  return rawName;
}

export function getBuildingDisplayName(rawName: string, index: number): string {
  return `${index + 1} - ${getShortBuildingName(rawName, index)}`;
}

export function isGarageBuilding(rawName: string): boolean {
  return GARAGE_NAME_PATTERN.test(rawName);
}

export function getBuildingCategory(
  rawName: string,
  index: number,
): 'main' | 'garage' | 'service' {
  if (isGarageBuilding(rawName)) return 'garage';
  if (index >= 12 && index <= 14) return 'service';
  return 'main';
}

export function getBuildingInfoList(
  buildings: RawBuildingData[],
): BuildingInfo[] {
  return buildings.map((b, index) => {
    const x0 = b.f[0] - 300;
    const x1 = b.f[2] - 300;
    const z0 = b.f[1] - 557;
    const z1 = b.f[3] - 557;
    return {
      index,
      number: index + 1,
      displayName: getBuildingDisplayName(b.n, index),
      shortName: getShortBuildingName(b.n, index),
      originalName: b.n,
      category: getBuildingCategory(b.n, index),
      width: Math.abs(x1 - x0),
      depth: Math.abs(z1 - z0),
      height: b.h,
      gable: b.g,
      center: {
        x: (x0 + x1) / 2,
        y: (b.h + b.g) / 2,
        z: (z0 + z1) / 2,
      },
    };
  });
}

/**
 * Extracts embedded campus buildings array (`D`), aerial ground (`GROUND`),
 * and high-resolution rooftop detail texture (`T`) from the uploaded HTML file.
 */
export function parseCampusAssetsFromHtml(html: string): CampusAssets {
  const dMarker = 'const D=';
  const gMarker = ',GROUND="';

  const dStart = html.indexOf(dMarker);
  if (dStart === -1) {
    throw new Error('تعذّر العثور على بيانات المباني داخل ملف المجسم.');
  }
  const gStart = html.indexOf(gMarker, dStart);
  if (gStart === -1) {
    throw new Error('تعذّر العثور على خريطة الأرضية الجوية داخل ملف المجسم.');
  }

  const dJson = html.slice(dStart + dMarker.length, gStart).trim();
  const buildings = JSON.parse(dJson) as RawBuildingData[];
  if (!Array.isArray(buildings) || buildings.length === 0) {
    throw new Error('قائمة المباني المستخرجة فارغة أو غير صالحة.');
  }

  const groundUrlStart = gStart + gMarker.length;
  const groundUrlEnd = html.indexOf('";', groundUrlStart);
  if (groundUrlEnd === -1) {
    throw new Error('تعذّر استخراج صورة الأرضية الجوية.');
  }
  const groundTextureUrl = html.slice(groundUrlStart, groundUrlEnd);

  const tMarker = 'const T=tex("';
  const tStart = html.indexOf(tMarker, groundUrlEnd);
  if (tStart === -1) {
    throw new Error('تعذّر العثور على صورة تفاصيل الأسطح.');
  }
  const tUrlStart = tStart + tMarker.length;
  const tUrlEnd = html.indexOf('")', tUrlStart);
  if (tUrlEnd === -1) {
    throw new Error('تعذّر استخراج صورة تفاصيل الأسطح.');
  }
  const aerialDetailTextureUrl = html.slice(tUrlStart, tUrlEnd);

  return {
    buildings,
    groundTextureUrl,
    aerialDetailTextureUrl,
  };
}

/**
 * Extracts the embedded Park & Sports Courts aerial texture (`IMG_A`) and dimensions
 * from the uploaded Park 3D HTML file.
 */
export function parseParkAssetsFromHtml(html: string): ParkAssets {
  const marker = 'const IMG_A="';
  const start = html.indexOf(marker);
  if (start === -1) {
    throw new Error('تعذّر العثور على صورة الحديقة والملاعب داخل الملف المرفق.');
  }
  const urlStart = start + marker.length;
  const urlEnd = html.indexOf('";', urlStart);
  if (urlEnd === -1) {
    throw new Error('تعذّر استخراج صورة الحديقة والملاعب.');
  }
  const groundTextureUrl = html.slice(urlStart, urlEnd);
  if (!groundTextureUrl.startsWith('data:image/')) {
    throw new Error('صورة الحديقة والملاعب المستخرجة غير صالحة.');
  }

  let width = 1332;
  let height = 2576;
  const dimMatch = html.match(/Site\(\s*IMG_A\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
  if (dimMatch) {
    width = Number(dimMatch[1]);
    height = Number(dimMatch[2]);
  }

  return {
    groundTextureUrl,
    width,
    height,
  };
}

/**
 * Computes the exact uniform scale and world translation to stitch the Park & Sports
 * Courts map (`Site A`, 1332×2576) directly south of UEC Campus (`z = +555`), aligning
 * the eastern tree belt (`px=1315 -> x=+240`), padel courts (`px=68..388`), green lawn,
 * and horizontal cross-road identically to the satellite reference.
 */
export function computeParkPlacement(
  width = 1332,
  height = 2576,
): ParkPlacement {
  const scale = 0.305;
  const worldWidth = width * scale;
  const worldDepth = height * scale;
  const offsetX = 42;
  const minZ = 555;
  const offsetZ = minZ + worldDepth / 2;

  return {
    scale,
    offsetX,
    offsetZ,
    width,
    height,
    worldWidth,
    worldDepth,
    minX: offsetX - worldWidth / 2,
    maxX: offsetX + worldWidth / 2,
    minZ,
    maxZ: minZ + worldDepth,
  };
}

export function parkPixelToWorld(
  px: number,
  py: number,
  placement: ParkPlacement = computeParkPlacement(),
): { x: number; z: number } {
  return {
    x: placement.offsetX + (px - placement.width / 2) * placement.scale,
    z: placement.offsetZ + (py - placement.height / 2) * placement.scale,
  };
}

/**
 * Computes exact architectural coordinates for the Main University of East Capital
 * complex located directly west of the West Avenue (`x < -292`), facing East (`+X`)
 * opposite the Park & Sports Courts T-junction (`z ≈ +660`), matching the master
 * satellite map with 7 symmetrically spaced domed faculty pavilions.
 */
export function computeMainUniversityLayout(): MainUniversityLayout {
  const centerZ = 660;
  const pitch = 330;
  const pavilionZs = [-3, -2, -1, 0, 1, 2, 3].map((k) => centerZ + k * pitch);

  return {
    centerZ,
    pavilionZs,
    centralBuilding: {
      x0: -522,
      x1: -366,
      z0: centerZ - 76,
      z1: centerZ + 76,
      height: 62,
    },
    rotunda: {
      x: -548,
      z: centerZ,
      radius: 35,
      height: 54,
    },
    spine: {
      x0: -608,
      x1: -552,
      z0: pavilionZs[0] - 88,
      z1: pavilionZs[6] + 88,
      height: 40,
    },
    pavilions: {
      x0: -738,
      x1: -646,
      widthZ: 94,
      height: 44,
      bridgeX0: -646,
      bridgeX1: -608,
    },
    siteBounds: {
      minX: -1150,
      maxX: -292,
      minZ: -587,
      maxZ: 1840,
    },
  };
}

export function computeSphericalView(
  az: number,
  pol: number,
  aspect: number,
): CameraPose {
  const safeAspect = Math.max(0.25, aspect);
  const isTopDown = pol < 0.05;
  const r = isTopDown
    ? safeAspect < 1
      ? 3550 / Math.max(safeAspect, 0.72)
      : 3750
    : safeAspect < 1
      ? 2150 / Math.max(safeAspect, 0.52)
      : 2450;
  const sinPol = Math.sin(pol);
  const target = { x: -420, y: 0, z: isTopDown ? 640 : 600 };
  return {
    position: {
      x: target.x + r * sinPol * Math.sin(az),
      y: r * Math.cos(pol),
      z: target.z + r * sinPol * Math.cos(az),
    },
    target,
  };
}

export function computeBuildingD1Passage(
  building3: RawBuildingData,
): BuildingD1Passage {
  const x0 = building3.f[0] - 300;
  const x1 = building3.f[2] - 300;
  const z0 = building3.f[1] - 557;
  const z1 = building3.f[3] - 557;
  // Pass-through opening aligned with the white circle & pedestrian garden walkway
  // Leaves the eastern corner (with "BUILDING D1" sign & window) intact on the east side
  const passX1 = x1 - 23;
  const passX0 = passX1 - 32;
  return {
    x0,
    x1,
    passX0,
    passX1,
    z0,
    z1,
    passageWidth: passX1 - passX0,
    clearHeight: 18.5,
    facadeHeight: 25,
    depth: z1 - z0,
  };
}

export function computeCameraPreset(
  presetId: CameraPresetId,
  buildings: RawBuildingData[],
  aspect: number,
): CameraPose {
  const safeAspect = Math.max(0.25, aspect);
  const parkPlacement = computeParkPlacement();
  const uni = computeMainUniversityLayout();
  const parkPose = (
    px: number,
    py: number,
    baseDist: number,
    azOffset = 0.25,
    elev = 0.62,
  ): CameraPose => {
    const pt = parkPixelToWorld(px, py, parkPlacement);
    const d = safeAspect < 1 ? baseDist / Math.max(safeAspect, 0.62) : baseDist;
    return {
      target: { x: pt.x, y: 8, z: pt.z },
      position: {
        x: pt.x + d * Math.sin(azOffset) * 0.78,
        y: 8 + d * elev,
        z: pt.z + d * Math.cos(azOffset) * 0.78,
      },
    };
  };

  switch (presetId) {
    case 'overview':
      return computeSphericalView(0.58, 0.84, safeAspect);
    case 'south':
      return computeSphericalView(0, 0.76, safeAspect);
    case 'north':
      return computeSphericalView(Math.PI, 0.76, safeAspect);
    case 'east':
      return computeSphericalView(Math.PI / 2, 0.82, safeAspect);
    case 'west':
      return computeSphericalView(-Math.PI / 2, 0.82, safeAspect);
    case 'top':
      return computeSphericalView(0, 0.01, safeAspect);

    case 'uni-front': {
      // Iconic straight-on East facade view matching reference photo 1
      const d = safeAspect < 1 ? 560 / Math.max(safeAspect, 0.55) : 450;
      return {
        target: { x: uni.centralBuilding.x1 - 45, y: 34, z: uni.centerZ },
        position: { x: uni.centralBuilding.x1 + d, y: 122, z: uni.centerZ },
      };
    }

    case 'uni-aerial': {
      // Dramatic elevated angle sweeping down the 7 domed pavilions + central UEC pavilion (matching photo 2)
      const d = safeAspect < 1 ? 760 : 620;
      return {
        target: { x: -600, y: 24, z: uni.centerZ + 40 },
        position: { x: -740, y: 340, z: uni.centerZ + d + 540 },
      };
    }

    case 'uni-rotunda': {
      const d = safeAspect < 1 ? 380 : 300;
      return {
        target: { x: uni.rotunda.x, y: 32, z: uni.rotunda.z },
        position: {
          x: uni.rotunda.x + d * 0.45,
          y: 175,
          z: uni.rotunda.z + d * 0.95,
        },
      };
    }

    case 'uni-gardens': {
      const d = safeAspect < 1 ? 1050 : 900;
      return {
        target: { x: -860, y: 12, z: uni.centerZ },
        position: { x: -1350, y: 420, z: uni.centerZ + d * 0.55 },
      };
    }

    case 'park-all':
      return parkPose(666, 980, 920, 0.34, 0.64);
    case 'park-padel':
      return parkPose(230, 230, 260, 0.32, 0.6);
    case 'park-football':
      return parkPose(230, 730, 340, 0.3, 0.62);
    case 'park-lawn':
      return parkPose(665, 590, 390, 0.25, 0.64);
    case 'park-cafes':
      return parkPose(1135, 610, 340, -0.45, 0.56);
    case 'park-plaza':
      return parkPose(715, 1820, 560, 0.22, 0.66);

    case 'library': {
      const lf = buildings[3].f;
      const lx0 = lf[0] - 300;
      const lw = lf[2] - lf[0];
      const d = Math.max(260, (lw * 1.25) / (0.728 * safeAspect));
      const x = lx0 + lw / 2;
      const tz = lf[1] - 557;
      return {
        target: { x, y: 25, z: tz },
        position: { x, y: 25 + d * 0.32, z: tz - d * 0.95 },
      };
    }

    case 'd1-zone': {
      const p = computeBuildingD1Passage(buildings[2]);
      const cx = (p.passX0 + p.passX1) / 2;
      const cz = (p.z0 + p.z1) / 2;
      const d = Math.max(125, (p.passageWidth * 3.0) / (0.728 * safeAspect));
      return {
        target: { x: cx, y: 10.5, z: cz + 8 },
        position: { x: cx + d * 0.08, y: 12 + d * 0.09, z: p.z0 - d * 0.68 },
      };
    }

    case 'd1-front':
    case 'd1-back': {
      const mf = buildings[2].f;
      const mx0 = mf[0] - 300;
      const mx1 = mf[2] - 300;
      const mz0 = mf[1] - 557;
      const mz1 = mf[3] - 557;
      const mw = mx1 - mx0;
      const d = Math.max(260, (mw * 1.15) / (0.728 * safeAspect));
      const x = (mx0 + mx1) / 2;
      const isFront = presetId === 'd1-front';
      const s = isFront ? -1 : 1;
      const z = isFront ? mz0 : mz1;
      return {
        target: { x, y: 12, z },
        position: { x, y: 12 + d * 0.42, z: z + s * d * 0.9 },
      };
    }

    case 'building-b': {
      const bf = buildings[0].f;
      const bc = (bf[0] + bf[2]) / 2 - 300;
      const bz = bf[3] - 557;
      const d = Math.max(300, ((bf[2] - bf[0]) * 1.15) / (0.728 * safeAspect));
      return {
        target: { x: bc, y: 20, z: bz },
        position: { x: bc, y: 20 + d * 0.5, z: bz + d * 0.87 },
      };
    }

    case 'building-c': {
      const cf = buildings[1].f;
      const cx = cf[2] - 300;
      const cz0 = cf[1] - 557;
      const cz1 = cf[3] - 557;
      const cd = cz1 - cz0;
      const d = Math.max(300, (cd * 1.2) / (0.728 * safeAspect));
      const z = (cz0 + cz1) / 2;
      return {
        target: { x: cx, y: 25, z },
        position: { x: cx + d * 0.97, y: 25 + d * 0.24, z },
      };
    }

    case 'building-12':
    case 'building-16':
    case 'building-17': {
      const idx =
        presetId === 'building-12' ? 11 : presetId === 'building-16' ? 15 : 16;
      const f = buildings[idx].f;
      const bx = (f[0] + f[2]) / 2 - 300;
      const bz = f[3] - 557;
      const d = Math.max(300, ((f[2] - f[0]) * 1.15) / (0.728 * safeAspect));
      return {
        target: { x: bx, y: 25, z: bz },
        position: { x: bx, y: 25 + d * 0.4, z: bz + d * 0.9 },
      };
    }
  }
}

export function computeBuildingFocusPose(
  building: BuildingInfo,
  buildings: RawBuildingData[],
  aspect: number,
): CameraPose {
  if (building.index === 0) return computeCameraPreset('building-b', buildings, aspect);
  if (building.index === 1) return computeCameraPreset('building-c', buildings, aspect);
  if (building.index === 2) return computeCameraPreset('d1-front', buildings, aspect);
  if (building.index === 3) return computeCameraPreset('library', buildings, aspect);
  if (building.index === 11) return computeCameraPreset('building-12', buildings, aspect);
  if (building.index === 15) return computeCameraPreset('building-16', buildings, aspect);
  if (building.index === 16) return computeCameraPreset('building-17', buildings, aspect);

  const safeAspect = Math.max(0.25, aspect);
  const span = Math.max(building.width, building.depth, 90);
  const d = Math.max(240, (span * 1.45) / (0.728 * safeAspect));
  return {
    target: {
      x: building.center.x,
      y: Math.max(18, building.height * 0.5),
      z: building.center.z,
    },
    position: {
      x: building.center.x + d * 0.45,
      y: Math.max(30, building.height) + d * 0.55,
      z: building.center.z + d * 0.8,
    },
  };
}
