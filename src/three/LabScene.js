import * as THREE from 'three';
import gsap from 'gsap';

const ROOM_WAYPOINTS = [
  { cam: [0, 2.35, 31.5], look: [0, 2.1, 18], accent: 0x00c8ff },     // 01 Entrance Portal
  { cam: [2.5, 2.15, 13.5], look: [-1.5, 1.65, 5.5], accent: 0x00c8ff }, // 02 Core Atrium + Lab Specialist
  { cam: [0, 2.9, -1.2], look: [0, 1.45, -12], accent: 0x8055ff },    // 03 Domain Matrix (7 Pillars)
  { cam: [0, 2.25, -18.5], look: [0, 1.55, -27], accent: 0x00c8ff },  // 04 Members Chamber (Core Human Avatars)
  { cam: [2.1, 2.5, -33.2], look: [0, 1.6, -43], accent: 0x8055ff },  // 05 Innovation Lab (Tesla Coil)
  { cam: [0, 2.9, -49.2], look: [0, 1.8, -59], accent: 0x00e5b8 },    // 06 Events Hall
  { cam: [0, 2.4, -65], look: [0, 2.0, -76], accent: 0x8055ff },      // 07 Join Uplink
];

function createGlowTexture(innerColor, outerColor = 'rgba(0,0,0,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.35, innerColor.replace('1)', '0.45)'));
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function createNameplateTexture(name, role, gender) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(6, 11, 26, 0.88)';
  ctx.strokeStyle = gender === 'female' ? '#C07BFF' : '#00C8FF';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 128, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F5F7FF';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(name || 'Core Member').slice(0, 22), 256, 62);

  ctx.fillStyle = gender === 'female' ? '#D6A8FF' : '#5BE0FF';
  ctx.font = '22px monospace';
  ctx.fillText(String(role || 'Lab Member').slice(0, 30), 256, 104);

  return new THREE.CanvasTexture(canvas);
}

function createLabFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#060a17';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(0, 200, 255, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(128, 85, 255, 0.18)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(32, 64);
  ctx.lineTo(96, 64);
  ctx.lineTo(128, 96);
  ctx.lineTo(224, 96);
  ctx.moveTo(288, 320);
  ctx.lineTo(352, 320);
  ctx.lineTo(384, 352);
  ctx.lineTo(480, 352);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 36);
  return tex;
}

/**
 * Builds a realistic articulated 3D human figure with male or female anatomical styling.
 */
function buildRealisticHumanFigure({ gender = 'male', accentColor = 0x00c8ff, name = '', role = '' }) {
  const isFemale = String(gender).toLowerCase() === 'female';
  const root = new THREE.Group();

  // Holographic base pedestal
  const pedMat = new THREE.MeshStandardMaterial({ color: 0x0d1633, metalness: 0.9, roughness: 0.22 });
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.22, 32), pedMat);
  ped.position.y = 0.11;
  root.add(ped);

  const ringColor = isFemale ? 0xc07bff : accentColor;
  const holoRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.025, 10, 48),
    new THREE.MeshBasicMaterial({ color: ringColor })
  );
  holoRing.rotation.x = Math.PI / 2;
  holoRing.position.y = 0.23;
  root.add(holoRing);

  const body = new THREE.Group();
  body.position.y = 0.22;
  root.add(body);

  // Realistic human skin, hair, and smart lab attire materials
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9a98b, roughness: 0.52, metalness: 0.04 });
  const hairMat = new THREE.MeshStandardMaterial({
    color: isFemale ? 0x1c1424 : 0x141821,
    roughness: 0.65,
    metalness: 0.08,
  });
  const coatMat = new THREE.MeshStandardMaterial({
    color: isFemale ? 0x1e2548 : 0x14203d,
    roughness: 0.42,
    metalness: 0.22,
  });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0c1224, roughness: 0.55, metalness: 0.12 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x080b14, roughness: 0.4, metalness: 0.35 });
  const accentMat = new THREE.MeshBasicMaterial({ color: ringColor });

  // Proportions tailored to male vs female silhouette
  const shoulderW = isFemale ? 0.36 : 0.45;
  const chestTopR = isFemale ? 0.18 : 0.22;
  const waistR = isFemale ? 0.13 : 0.17;
  const hipR = isFemale ? 0.185 : 0.17;
  const legRadiusTop = isFemale ? 0.085 : 0.098;
  const legSpread = isFemale ? 0.11 : 0.135;
  const heightScale = isFemale ? 0.96 : 1.02;
  body.scale.setScalar(heightScale);

  // Legs & Shoes
  [-legSpread, legSpread].forEach((x) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(legRadiusTop, 0.072, 0.48, 18), pantsMat);
    thigh.position.set(x, 0.68, 0);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.056, 0.44, 18), pantsMat);
    shin.position.set(x, 0.28, 0);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.25), shoeMat);
    shoe.position.set(x, 0.045, 0.045);
    body.add(thigh, shin, shoe);
  });

  // Pelvis / Hips
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(waistR, hipR, 0.2, 20), pantsMat);
  pelvis.position.y = 0.95;
  body.add(pelvis);

  // Upper Body Group (breathing)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 1.04;
  body.add(torsoGroup);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(chestTopR, waistR, 0.54, 22), coatMat);
  torso.position.y = 0.27;
  torso.scale.set(1.15, 1, 0.72);
  torsoGroup.add(torso);

  // Lab Coat Lapel / Collar Trim
  const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.03), accentMat);
  lapel.position.set(0, 0.28, 0.14);
  torsoGroup.add(lapel);

  // Tech badge on chest
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.02), accentMat);
  badge.position.set(0.11, 0.39, 0.145);
  torsoGroup.add(badge);

  // Arms & Hands
  const armOffsetX = shoulderW * 0.58;
  const leftArm = new THREE.Group();
  leftArm.position.set(-armOffsetX, 0.5, 0);
  const lUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.3, 14), coatMat);
  lUpper.position.y = -0.15;
  const lFore = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.28, 14), coatMat);
  lFore.position.set(0, -0.42, 0.04);
  lFore.rotation.x = -0.22;
  const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), skinMat);
  lHand.position.set(0, -0.57, 0.08);
  leftArm.add(lUpper, lFore, lHand);
  torsoGroup.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(armOffsetX, 0.5, 0);
  const rUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.3, 14), coatMat);
  rUpper.position.y = -0.15;
  const rFore = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.28, 14), coatMat);
  rFore.position.set(0, -0.4, 0.09);
  rFore.rotation.x = -0.55;
  const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), skinMat);
  rHand.position.set(0, -0.52, 0.21);
  rightArm.add(rUpper, rFore, rHand);
  torsoGroup.add(rightArm);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.066, 0.14, 16), skinMat);
  neck.position.y = 0.58;
  torsoGroup.add(neck);

  // Head Group (tracks mouse cursor)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.74, 0);
  torsoGroup.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 24), skinMat);
  cranium.scale.set(isFemale ? 0.88 : 0.94, 1.08, 0.96);
  headGroup.add(cranium);

  // Eyes & Nose for realistic human face
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x161c2e, roughness: 0.2 });
  [-0.046, 0.046].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), eyeMat);
    eye.position.set(ex, 0.015, 0.13);
    headGroup.add(eye);
  });
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.045, 8), skinMat);
  nose.rotation.x = Math.PI / 2.2;
  nose.position.set(0, -0.01, 0.145);
  headGroup.add(nose);

  // Smart AR Lab Glasses (sleek translucent cyan/purple strip)
  const glasses = new THREE.Mesh(
    new THREE.BoxGeometry(0.19, 0.036, 0.025),
    new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.65 })
  );
  glasses.position.set(0, 0.018, 0.138);
  headGroup.add(glasses);

  // Gender-appropriate Realistic Hairstyle
  if (isFemale) {
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.156, 22, 22), hairMat);
    hairTop.position.set(0, 0.03, -0.02);
    hairTop.scale.set(0.95, 1.02, 1.02);
    const hairBack = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.34, 18), hairMat);
    hairBack.position.set(0, -0.1, -0.06);
    hairBack.scale.set(1.0, 1, 0.72);
    headGroup.add(hairTop, hairBack);
  } else {
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.152, 20, 20), hairMat);
    hairTop.position.set(0, 0.045, -0.015);
    hairTop.scale.set(0.95, 0.85, 1.02);
    headGroup.add(hairTop);
  }

  // Holographic Nameplate above head if provided
  if (name) {
    const plate = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createNameplateTexture(name, role, gender),
        transparent: true,
      })
    );
    plate.scale.set(1.5, 0.42, 1);
    plate.position.set(0, 2.32, 0);
    root.add(plate);
  }

  return { root, torsoGroup, headGroup, leftArm, rightArm, holoRing };
}

export class LabScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.mouse = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    this.currentRoom = 0;
    this.selectedDomainIndex = 0;
    this.lang = 'en';
    this.clock = new THREE.Clock();
    this.rafId = null;
    this.lastScreenDraw = 0;
    this.coreMemberFigures = [];

    this.camTargetPos = new THREE.Vector3(...ROOM_WAYPOINTS[0].cam);
    this.camLookTarget = new THREE.Vector3(...ROOM_WAYPOINTS[0].look);
    this.currentLook = new THREE.Vector3(...ROOM_WAYPOINTS[0].look);

    this.initRenderer();
    this.initScene();
    this.initLights();
    this.buildLabArchitecture();
    this.buildEntrancePortal();
    this.buildAtriumCharacter();
    this.buildMembersChamber();
    this.buildTelemetryScreens();
    this.buildDomainMatrix();
    this.buildInnovationTeslaLab();
    this.buildEventsAndUplink();
    this.buildQuantumUniverse();

    this.bindEvents();
    this.animate();
  }

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x040710);
    this.scene.fog = new THREE.FogExp2(0x040710, 0.019);

    this.camera = new THREE.PerspectiveCamera(
      54,
      window.innerWidth / window.innerHeight,
      0.1,
      220
    );
    this.camera.position.copy(this.camTargetPos);
    this.camera.lookAt(this.camLookTarget);
  }

  initLights() {
    const ambient = new THREE.AmbientLight(0x90adff, 0.85);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0x00c8ff, 0x160d33, 1.05);
    this.scene.add(hemi);

    this.keyLight = new THREE.PointLight(0x00c8ff, 22, 50, 1.4);
    this.keyLight.position.set(4, 6.5, 22);
    this.scene.add(this.keyLight);

    this.purpleLight = new THREE.PointLight(0x8055ff, 20, 50, 1.4);
    this.purpleLight.position.set(-5, 5.5, -10);
    this.scene.add(this.purpleLight);

    this.characterSpot = new THREE.SpotLight(0x00c8ff, 26, 20, Math.PI / 5, 0.5);
    this.characterSpot.position.set(-1.5, 5.8, 8.5);
    this.characterSpot.target.position.set(-2.1, 1.4, 5.8);
    this.scene.add(this.characterSpot, this.characterSpot.target);

    this.membersLight = new THREE.PointLight(0xf5f7ff, 18, 25, 1.4);
    this.membersLight.position.set(0, 4.5, -23.5);
    this.scene.add(this.membersLight);

    this.teslaLight = new THREE.PointLight(0x8055ff, 20, 32, 1.5);
    this.teslaLight.position.set(0, 4.2, -43);
    this.scene.add(this.teslaLight);
  }

  buildLabArchitecture() {
    const floorTex = createLabFloorTexture();
    const floorGeo = new THREE.PlaneGeometry(52, 136);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: 0x0b142c,
      metalness: 0.82,
      roughness: 0.24,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -25);
    this.scene.add(floor);

    const conduitMatBlue = new THREE.MeshBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.7 });
    const conduitMatPurple = new THREE.MeshBasicMaterial({ color: 0x8055ff, transparent: true, opacity: 0.6 });

    [-2.4, 2.4].forEach((x) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 118), conduitMatBlue);
      strip.position.set(x, 0.015, -24);
      this.scene.add(strip);
    });
    [-7.8, 7.8].forEach((x, idx) => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.12, 120),
        idx === 0 ? conduitMatBlue : conduitMatPurple
      );
      rail.position.set(x, 0.07, -24);
      this.scene.add(rail);
    });

    const archMat = new THREE.MeshStandardMaterial({ color: 0x0d152e, metalness: 0.88, roughness: 0.22 });
    const trimBlue = new THREE.MeshBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.45 });
    const trimPurple = new THREE.MeshBasicMaterial({ color: 0x8055ff, transparent: true, opacity: 0.35 });

    for (let z = 26; z >= -76; z -= 10) {
      const arch = new THREE.Group();
      arch.position.set(0, 0, z);

      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7.6, 0.7), archMat);
      pL.position.set(-8.6, 3.8, 0);
      const pR = pL.clone();
      pR.position.x = 8.6;

      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(17.75, 0.48, 0.7), archMat);
      topBeam.position.set(0, 7.6, 0);

      const lightBar = new THREE.Mesh(
        new THREE.BoxGeometry(16.2, 0.06, 0.08),
        z % 20 === 0 ? trimBlue : trimPurple
      );
      lightBar.position.set(0, 7.32, 0.36);

      const pillarStripL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 6.4, 0.08), trimBlue);
      pillarStripL.position.set(-8.3, 3.4, 0.36);
      const pillarStripR = pillarStripL.clone();
      pillarStripR.position.x = 8.3;

      arch.add(pL, pR, topBeam, lightBar, pillarStripL, pillarStripR);
      this.scene.add(arch);
    }
  }

  buildEntrancePortal() {
    this.portalGroup = new THREE.Group();
    this.portalGroup.position.set(0, 2.55, 19.5);

    const frameMesh = new THREE.Mesh(
      new THREE.TorusGeometry(3.55, 0.16, 18, 84),
      new THREE.MeshStandardMaterial({ color: 0x121d40, metalness: 0.9, roughness: 0.2 })
    );
    this.portalGroup.add(frameMesh);

    this.portalOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.22, 0.065, 16, 80),
      new THREE.MeshBasicMaterial({ color: 0x00c8ff })
    );
    this.portalInnerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.055, 16, 72),
      new THREE.MeshBasicMaterial({ color: 0x8055ff })
    );
    this.portalCoreRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.035, 12, 60),
      new THREE.MeshBasicMaterial({ color: 0xf5f7ff, transparent: true, opacity: 0.8 })
    );

    this.portalCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 1),
      new THREE.MeshStandardMaterial({
        color: 0x00c8ff,
        emissive: 0x00aaff,
        emissiveIntensity: 2.2,
        wireframe: true,
      })
    );

    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture('rgba(0, 200, 255, 1)'),
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.72,
      })
    );
    glowSprite.scale.set(5.4, 5.4, 1);

    this.portalGroup.add(
      this.portalOuterRing,
      this.portalInnerRing,
      this.portalCoreRing,
      this.portalCore,
      glowSprite
    );
    this.scene.add(this.portalGroup);
  }

  buildAtriumCharacter() {
    const atrium = new THREE.Group();
    atrium.position.set(-2.15, 0, 5.8);
    this.scene.add(atrium);

    this.atriumUnit = buildRealisticHumanFigure({ gender: 'male', accentColor: 0x00c8ff });
    this.atriumUnit.root.scale.setScalar(1.05);
    atrium.add(this.atriumUnit.root);

    this.scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.018, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.55 })
    );
    this.scanRing.rotation.x = Math.PI / 2;
    this.scanRing.position.y = 0.4;
    atrium.add(this.scanRing);
  }

  buildMembersChamber() {
    this.membersChamberGroup = new THREE.Group();
    this.membersChamberGroup.position.set(0, 0, -27);
    this.scene.add(this.membersChamberGroup);
  }

  /**
   * Spawns real 3D Male/Female human characters for every Core Member added in Admin.
   */
  setCoreMembers(coreMembers = []) {
    while (this.membersChamberGroup.children.length > 0) {
      this.membersChamberGroup.remove(this.membersChamberGroup.children[0]);
    }
    this.coreMemberFigures = [];

    const list = coreMembers.slice(0, 8);
    if (!list.length) return;

    const spacing = 2.45;
    const totalW = (list.length - 1) * spacing;

    list.forEach((member, idx) => {
      const fig = buildRealisticHumanFigure({
        gender: member.gender || 'male',
        accentColor: member.gender === 'female' ? 0xc07bff : 0x00c8ff,
        name: member.name,
        role: member.role,
      });

      const x = -totalW / 2 + idx * spacing;
      const zOffset = Math.abs(idx - (list.length - 1) / 2) * 0.65;
      fig.root.position.set(x, 0, zOffset);
      fig.baseYaw = -x * 0.08;
      this.membersChamberGroup.add(fig.root);
      this.coreMemberFigures.push(fig);
    });
  }

  buildTelemetryScreens() {
    this.screenCanvas = document.createElement('canvas');
    this.screenCanvas.width = 512;
    this.screenCanvas.height = 256;
    this.screenCtx = this.screenCanvas.getContext('2d');
    this.screenTex = new THREE.CanvasTexture(this.screenCanvas);

    const screenMat = new THREE.MeshBasicMaterial({
      map: this.screenTex,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
    });

    const screen1 = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), screenMat);
    screen1.position.set(-5.6, 3.0, 5.2);
    screen1.rotation.y = 0.48;

    const screen2 = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), screenMat);
    screen2.position.set(5.6, 3.2, -41.5);
    screen2.rotation.y = -0.52;

    this.scene.add(screen1, screen2);
  }

  updateTelemetryScreens(t) {
    if (!this.screenCtx || t - this.lastScreenDraw < 0.08) return;
    this.lastScreenDraw = t;
    const ctx = this.screenCtx;

    ctx.fillStyle = '#060c1f';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = 'rgba(0, 200, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 504, 248);

    ctx.fillStyle = '#00C8FF';
    ctx.font = 'bold 16px monospace';
    const headerText =
      this.lang === 'ar'
        ? 'WARDENCLYFFE // قياسات المختبر الحية'
        : this.lang === 'fr'
        ? 'WARDENCLYFFE // TÉLÉMÉTRIE LABO'
        : 'WARDENCLYFFE // LAB TELEMETRY';
    ctx.fillText(headerText, 20, 32);

    ctx.strokeStyle = '#00C8FF';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 20; x < 492; x += 6) {
      const y = 115 + Math.sin(x * 0.04 + t * 4.5) * 28 * Math.cos(t * 1.2 + x * 0.01);
      if (x === 20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#8055FF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 20; x < 492; x += 6) {
      const y = 185 + Math.cos(x * 0.03 - t * 3.2) * 20;
      if (x === 20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    this.screenTex.needsUpdate = true;
  }

  buildDomainMatrix() {
    this.domainNodes = [];
    const baseZ = -12;
    const geometries = [
      new THREE.BoxGeometry(0.65, 0.65, 0.65),
      new THREE.OctahedronGeometry(0.5, 0),
      new THREE.TorusKnotGeometry(0.34, 0.1, 48, 8),
      new THREE.TorusGeometry(0.45, 0.14, 12, 32),
      new THREE.IcosahedronGeometry(0.48, 1),
      new THREE.ConeGeometry(0.46, 0.85, 6),
      new THREE.DodecahedronGeometry(0.48, 0),
    ];
    const colors = [0x00c8ff, 0x34e2ff, 0x6e8bff, 0x8055ff, 0xa96bff, 0x00e5b8, 0xff70d9];

    for (let i = 0; i < 7; i++) {
      const angle = ((i - 3) / 3) * 0.85;
      const x = Math.sin(angle) * 6.2;
      const z = baseZ - Math.cos(angle) * 2.8;

      const pillarGroup = new THREE.Group();
      pillarGroup.position.set(x, 0, z);

      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.58, 0.92, 18),
        new THREE.MeshStandardMaterial({ color: 0x0e1836, metalness: 0.88, roughness: 0.22 })
      );
      ped.position.y = 0.46;
      pillarGroup.add(ped);

      const artifact = new THREE.Mesh(
        geometries[i],
        new THREE.MeshStandardMaterial({
          color: colors[i],
          emissive: colors[i],
          emissiveIntensity: i === 0 ? 1.5 : 0.65,
          wireframe: true,
        })
      );
      artifact.position.y = 1.68;
      pillarGroup.add(artifact);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.54, 0.025, 8, 36),
        new THREE.MeshBasicMaterial({ color: colors[i] })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.96;
      pillarGroup.add(ring);

      this.domainNodes.push({ group: pillarGroup, artifact, ring, baseColor: colors[i] });
      this.scene.add(pillarGroup);
    }
  }

  buildInnovationTeslaLab() {
    this.teslaGroup = new THREE.Group();
    this.teslaGroup.position.set(0, 0, -43);

    const baseMat = new THREE.MeshStandardMaterial({ color: 0x101a3a, metalness: 0.9, roughness: 0.2 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.85, roughness: 0.28 });

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 0.5, 24), baseMat);
    plinth.position.y = 0.25;
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 2.2, 24), copperMat);
    coil.position.y = 1.6;
    const toroidCrown = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.22, 18, 48),
      new THREE.MeshStandardMaterial({ color: 0xc8d8ff, metalness: 0.95, roughness: 0.12 })
    );
    toroidCrown.rotation.x = Math.PI / 2;
    toroidCrown.position.y = 2.8;

    const teslaGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture('rgba(128, 85, 255, 1)'),
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.78,
      })
    );
    teslaGlow.scale.set(4.5, 4.5, 1);
    teslaGlow.position.y = 3.0;

    this.teslaGroup.add(plinth, coil, toroidCrown, teslaGlow);
    this.scene.add(this.teslaGroup);

    this.gyroGroup = new THREE.Group();
    this.gyroGroup.position.set(0, 2.8, -43);
    const g1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.038, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x00c8ff })
    );
    const g2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.038, 12, 56),
      new THREE.MeshBasicMaterial({ color: 0x8055ff })
    );
    this.gyroGroup.add(g1, g2);
    this.gyroRings = [g1, g2];
    this.scene.add(this.gyroGroup);
  }

  buildEventsAndUplink() {
    this.arenaRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.06, 12, 80),
      new THREE.MeshBasicMaterial({ color: 0x00e5b8, transparent: true, opacity: 0.65 })
    );
    this.arenaRing.rotation.x = Math.PI / 2;
    this.arenaRing.position.set(0, 4.4, -59);
    this.scene.add(this.arenaRing);

    this.uplinkBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 1.25, 8.5, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x8055ff,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    this.uplinkBeacon.position.set(0, 4.25, -76);
    this.scene.add(this.uplinkBeacon);
  }

  buildQuantumUniverse() {
    const count = 1100;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const blue = new THREE.Color(0x00c8ff);
    const purple = new THREE.Color(0x8055ff);
    const white = new THREE.Color(0xf5f7ff);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = Math.random() * 11 + 0.3;
      positions[i * 3 + 2] = 32 - Math.random() * 120;

      const r = Math.random();
      const c = r > 0.55 ? blue : r > 0.15 ? purple : white;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.095,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);
  }

  setLanguage(lang) {
    this.lang = lang || 'en';
    this.lastScreenDraw = 0;
  }

  goToRoom(roomIndex) {
    const clamped = Math.max(0, Math.min(ROOM_WAYPOINTS.length - 1, roomIndex));
    if (this.currentRoom === clamped) return;
    this.currentRoom = clamped;
    const wp = ROOM_WAYPOINTS[clamped];

    gsap.to(this.camTargetPos, {
      x: wp.cam[0],
      y: wp.cam[1],
      z: wp.cam[2],
      duration: 1.35,
      ease: 'power3.inOut',
    });

    gsap.to(this.camLookTarget, {
      x: wp.look[0],
      y: wp.look[1],
      z: wp.look[2],
      duration: 1.35,
      ease: 'power3.inOut',
    });

    const targetColor = new THREE.Color(wp.accent);
    gsap.to(this.keyLight.color, {
      r: targetColor.r,
      g: targetColor.g,
      b: targetColor.b,
      duration: 1.0,
    });
  }

  highlightDomain(index) {
    this.selectedDomainIndex = index;
    this.domainNodes.forEach((node, i) => {
      const isSelected = i === index;
      gsap.to(node.artifact.scale, {
        x: isSelected ? 1.48 : 1,
        y: isSelected ? 1.48 : 1,
        z: isSelected ? 1.48 : 1,
        duration: 0.45,
        ease: 'back.out(1.7)',
      });
      node.artifact.material.emissiveIntensity = isSelected ? 2.1 : 0.6;
    });
  }

  bindEvents() {
    this._onResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };

    this._onPointerMove = (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
  }

  animate() {
    this.rafId = requestAnimationFrame(() => this.animate());
    const t = this.clock.getElapsedTime();

    this.mouse.smoothX += (this.mouse.x - this.mouse.smoothX) * 0.05;
    this.mouse.smoothY += (this.mouse.y - this.mouse.smoothY) * 0.05;

    this.camera.position.set(
      this.camTargetPos.x + this.mouse.smoothX * 0.72,
      this.camTargetPos.y + this.mouse.smoothY * 0.35 + Math.sin(t * 0.8) * 0.04,
      this.camTargetPos.z
    );
    this.currentLook.lerp(this.camLookTarget, 0.08);
    this.camera.lookAt(
      this.currentLook.x + this.mouse.smoothX * 0.42,
      this.currentLook.y + this.mouse.smoothY * 0.2,
      this.currentLook.z
    );

    if (this.portalOuterRing) {
      this.portalOuterRing.rotation.z = t * 0.35;
      this.portalInnerRing.rotation.z = -t * 0.55;
      this.portalInnerRing.rotation.x = Math.sin(t * 0.6) * 0.25;
      this.portalCoreRing.rotation.y = t * 0.85;
      this.portalCore.rotation.x = t * 0.9;
      this.portalCore.rotation.y = t * 1.1;
    }

    // Atrium realistic human specialist animation
    if (this.atriumUnit) {
      this.atriumUnit.torsoGroup.position.y = 1.04 + Math.sin(t * 2.1) * 0.02;
      this.atriumUnit.root.rotation.y = 0.28 + this.mouse.smoothX * 0.22 + Math.sin(t * 0.7) * 0.06;
      this.atriumUnit.headGroup.rotation.y = this.mouse.smoothX * 0.34;
      this.atriumUnit.headGroup.rotation.x = -this.mouse.smoothY * 0.18;
      this.atriumUnit.leftArm.rotation.z = 0.08 + Math.sin(t * 1.6) * 0.05;
      this.atriumUnit.rightArm.rotation.x = Math.sin(t * 1.8) * 0.05;
      this.atriumUnit.holoRing.rotation.z = t * 0.6;
      this.scanRing.position.y = 1.15 + Math.sin(t * 1.5) * 0.75;
    }

    // Core Member 3D Human Figures in Members Chamber
    this.coreMemberFigures.forEach((fig, idx) => {
      const phase = idx * 1.3;
      fig.torsoGroup.position.y = 1.04 + Math.sin(t * 2.0 + phase) * 0.018;
      fig.root.rotation.y = (fig.baseYaw || 0) + this.mouse.smoothX * 0.18;
      fig.headGroup.rotation.y = this.mouse.smoothX * 0.32;
      fig.headGroup.rotation.x = -this.mouse.smoothY * 0.16;
      fig.leftArm.rotation.z = 0.07 + Math.sin(t * 1.5 + phase) * 0.04;
      fig.rightArm.rotation.x = Math.sin(t * 1.7 + phase) * 0.04;
      fig.holoRing.rotation.z = t * 0.55 + phase;
    });

    this.updateTelemetryScreens(t);

    this.domainNodes.forEach((node, idx) => {
      const speed = idx === this.selectedDomainIndex ? 1.45 : 0.65;
      node.artifact.rotation.y = t * speed + idx;
      node.artifact.rotation.x = Math.sin(t * 0.8 + idx) * 0.3;
      node.artifact.position.y =
        (idx === this.selectedDomainIndex ? 1.98 : 1.68) + Math.sin(t * 2 + idx) * 0.1;
    });

    if (this.gyroRings) {
      this.gyroRings[0].rotation.x = t * 0.65;
      this.gyroRings[0].rotation.y = t * 0.4;
      this.gyroRings[1].rotation.y = -t * 0.85;
      this.gyroRings[1].rotation.z = t * 0.5;
    }

    if (this.arenaRing) this.arenaRing.rotation.z = t * 0.4;
    if (this.uplinkBeacon) this.uplinkBeacon.rotation.y = t * 0.5;
    if (this.particles) this.particles.rotation.y = this.mouse.smoothX * 0.03;

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    this.renderer.dispose();
  }
}
