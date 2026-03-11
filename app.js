// AutoVision AI - 3D Car Configurator
// main js file - handles 3d scene, car building, customization and AI stuff

'use strict';

// color options for the car body

const COLORS = [
  { name:'Crimson Red',    hex:'#c0392b' },
  { name:'Midnight Blue',  hex:'#1a237e' },
  { name:'Pearl White',    hex:'#f0f0f0' },
  { name:'Onyx Black',     hex:'#111111' },
  { name:'Cosmic Grey',    hex:'#546e7a' },
  { name:'Emerald Green',  hex:'#1b5e20' },
  { name:'Solar Orange',   hex:'#e65100' },
  { name:'Royal Purple',   hex:'#4a148c' },
  { name:'Champagne Gold', hex:'#c9a84c' },
  { name:'Titanium',       hex:'#78909c' },
  { name:'Neon Cyan',      hex:'#00e5ff' },
  { name:'Hot Pink',       hex:'#e91e63' },
  { name:'Lime Volt',      hex:'#c6ff00' },
  { name:'Sand Dune',      hex:'#a1887f' },
  { name:'Navy Slate',     hex:'#263238' },
  { name:'Burnt Sienna',   hex:'#bf360c' },
  { name:'Deep Teal',      hex:'#004d40' },
  { name:'Lavender',       hex:'#6a1b9a' },
];

const WHEELS = [
  { id:'sport5',  name:'Sport 5-Spoke', color:0x888888, spokeW:0.03, spokeCount:5,  spStyle:'thin'   },
  { id:'mesh',    name:'Forged Mesh',   color:0xb0b0b0, spokeW:0.025,spokeCount:10, spStyle:'mesh'   },
  { id:'gold',    name:'Gold Luxury',   color:0xc9a84c, spokeW:0.035,spokeCount:5,  spStyle:'thick'  },
  { id:'matte',   name:'Matte Black',   color:0x1a1a1a, spokeW:0.028,spokeCount:6,  spStyle:'thin'   },
  { id:'carbon',  name:'Carbon Fiber',  color:0x0a0a0a, spokeW:0.02, spokeCount:8,  spStyle:'mesh'   },
  { id:'chrome',  name:'Chrome Mirror', color:0xe0e0e0, spokeW:0.04, spokeCount:3,  spStyle:'thick'  },
];

const ACCENTS = [
  { id:'cyan',   name:'Neon Cyan',    color:0x00e5ff, hex:'#00e5ff' },
  { id:'blue',   name:'Electric Blue',color:0x2979ff, hex:'#2979ff' },
  { id:'purple', name:'Ultra Violet', color:0x7c3aed, hex:'#7c3aed' },
  { id:'red',    name:'Flame Red',    color:0xff1744, hex:'#ff1744' },
  { id:'green',  name:'Acid Green',   color:0x76ff03, hex:'#76ff03' },
  { id:'gold',   name:'Gold Rush',    color:0xffc107, hex:'#ffc107' },
  { id:'off',    name:'Off',          color:0x111111, hex:'#111111' },
];

const LIGHTS = [
  {
    id:'showroom', name:'Cool Showroom',
    ambColor:0x404860, ambInt:2.5,
    dirColor:0xffffff, dirInt:5.0,
    fogColor:0x0a0f1a, fogDens:0.004,
    stripColor:0x00e5ff, bgTop:'#060d18', bgBot:'#0a1525',
  },
  {
    id:'warm', name:'Warm Luxury',
    ambColor:0x5a3818, ambInt:2.0,
    dirColor:0xffddaa, dirInt:4.5,
    fogColor:0x100600, fogDens:0.004,
    stripColor:0xffaa44, bgTop:'#120800', bgBot:'#1e1000',
  },
  {
    id:'cyber', name:'Cyberpunk Neon',
    ambColor:0x1a0038, ambInt:1.5,
    dirColor:0xcc44ff, dirInt:4.0,
    fogColor:0x05001a, fogDens:0.006,
    stripColor:0xff00cc, bgTop:'#05000f', bgBot:'#0f0025',
  },
  {
    id:'stealth', name:'Dark Stealth',
    ambColor:0x101015, ambInt:1.0,
    dirColor:0x4466aa, dirInt:2.5,
    fogColor:0x000005, fogDens:0.012,
    stripColor:0x112244, bgTop:'#000000', bgBot:'#050510',
  },
];

const CAMERAS = [
  { name:'Front',  pos:[5, 1.5, 0],      target:[0,0.6,0] },
  { name:'Side',   pos:[0, 1.6, 5.5],    target:[0,0.6,0] },
  { name:'Rear',   pos:[-5,1.5, 0],      target:[0,0.6,0] },
  { name:'Top',    pos:[0, 6,   0.5],    target:[0,0,0]   },
  { name:'Low',    pos:[3.5,0.4, 3.5],   target:[0,0.4,0] },
];

const AI_DB = {
  sporty:{
    label:'Sporty',
    configs:[
      { name:'Track Demon',     colorHex:'#c0392b',colorName:'Crimson Red',    wheel:'sport5',accent:'red',   tint:80, light:'showroom', desc:'Crimson aggression with sport 5-spokes built for the track.' },
      { name:'Volt Racer',      colorHex:'#c6ff00',colorName:'Lime Volt',      wheel:'matte', accent:'cyan',  tint:60, light:'cyber',    desc:'Electrifying lime paired with matte blacks and neon underglow.' },
      { name:'Night Runner',    colorHex:'#111111',colorName:'Onyx Black',     wheel:'carbon',accent:'red',   tint:90, light:'stealth',  desc:'Full stealth package with carbon wheels and red LED strip.' },
      { name:'Blaze GT',        colorHex:'#e65100',colorName:'Solar Orange',   wheel:'sport5',accent:'gold',  tint:40, light:'warm',     desc:'Blazing orange with gold accents — always in first place.' },
      { name:'Ice Sprint',      colorHex:'#00e5ff',colorName:'Neon Cyan',      wheel:'chrome',accent:'cyan',  tint:50, light:'showroom', desc:'Ice-blue finish with chrome mirrors — chillingly fast.' },
    ],
  },
  luxury:{
    label:'Luxury',
    configs:[
      { name:'Black Diamond',   colorHex:'#111111',colorName:'Onyx Black',     wheel:'gold',  accent:'gold',  tint:70, light:'warm',     desc:'Onyx black with 24k gold wheels — silent luxury redefined.' },
      { name:'Pearl Edition',   colorHex:'#f0f0f0',colorName:'Pearl White',    wheel:'chrome',accent:'cyan',  tint:30, light:'showroom', desc:'Pristine pearl white with chrome mirrors — effortless class.' },
      { name:'Deep Sapphire',   colorHex:'#1a237e',colorName:'Midnight Blue',  wheel:'gold',  accent:'gold',  tint:55, light:'warm',     desc:'Midnight blue paired with gold luxury wheels.' },
      { name:'Champagne Gala',  colorHex:'#c9a84c',colorName:'Champagne Gold', wheel:'gold',  accent:'gold',  tint:30, light:'warm',     desc:'All-gold statement — champagne body with matching trim.' },
      { name:'Titanium Prestige',colorHex:'#78909c',colorName:'Titanium',      wheel:'chrome',accent:'blue',  tint:40, light:'showroom', desc:'Polished titanium with chrome — understated power.' },
    ],
  },
  offroad:{
    label:'Off-Road',
    configs:[
      { name:'Desert Storm',    colorHex:'#a1887f',colorName:'Sand Dune',      wheel:'matte', accent:'gold',  tint:10, light:'warm',     desc:'Sand-dune finish with matte wheels for any terrain.' },
      { name:'Jungle Beast',    colorHex:'#1b5e20',colorName:'Emerald Green',  wheel:'matte', accent:'green', tint:20, light:'warm',     desc:'Deep forest green built for the wild.' },
      { name:'Rock Crawler',    colorHex:'#546e7a',colorName:'Cosmic Grey',    wheel:'carbon',accent:'off',   tint:10, light:'stealth',  desc:'Rugged grey - no-nonsense off-roader.' },
      { name:'Mud King',        colorHex:'#263238',colorName:'Navy Slate',     wheel:'matte', accent:'off',   tint:15, light:'stealth',  desc:'Dark navy slate built for mountains.' },
      { name:'Sahara Raider',   colorHex:'#e65100',colorName:'Solar Orange',   wheel:'matte', accent:'gold',  tint:25, light:'warm',     desc:'High-visibility orange for desert raids.' },
    ],
  },
  classic:{
    label:'Classic',
    configs:[
      { name:'Vintage Crimson', colorHex:'#c0392b',colorName:'Crimson Red',    wheel:'chrome',accent:'off',   tint:0,  light:'warm',     desc:'Classic crimson with polished chrome — a golden era tribute.' },
      { name:'Ivory Heritage',  colorHex:'#f0f0f0',colorName:'Pearl White',    wheel:'gold',  accent:'gold',  tint:5,  light:'warm',     desc:'Ivory white with gold — timeless elegance.' },
      { name:'Royal Navy',      colorHex:'#1a237e',colorName:'Midnight Blue',  wheel:'chrome',accent:'blue',  tint:10, light:'showroom', desc:'Deep navy with chrome — the diplomat\'s choice.' },
      { name:'British Racing',  colorHex:'#1b5e20',colorName:'Emerald Green',  wheel:'chrome',accent:'gold',  tint:10, light:'warm',     desc:'The legendary British Racing Green — a motorsport icon.' },
      { name:'Midnight Formal', colorHex:'#111111',colorName:'Onyx Black',     wheel:'chrome',accent:'off',   tint:20, light:'showroom', desc:'Black tie on wheels — sophisticated and timeless.' },
    ],
  },
  stealth:{
    label:'Stealth',
    configs:[
      { name:'Shadow Protocol', colorHex:'#111111',colorName:'Onyx Black',     wheel:'carbon',accent:'red',   tint:90, light:'stealth',  desc:'Black on black — ghost mode fully activated.' },
      { name:'Dark Matter',     colorHex:'#263238',colorName:'Navy Slate',     wheel:'matte', accent:'purple',tint:85, light:'cyber',    desc:'Dark slate with purple glow — mysterious and lethal.' },
      { name:'Iron Veil',       colorHex:'#546e7a',colorName:'Cosmic Grey',    wheel:'carbon',accent:'off',   tint:90, light:'stealth',  desc:'Cold grey — disappears into the city.' },
      { name:'Obsidian Wraith', colorHex:'#111111',colorName:'Onyx Black',     wheel:'matte', accent:'cyan',  tint:80, light:'showroom', desc:'Black with cyan trim — minimal light, maximum presence.' },
      { name:'Phantom GT',      colorHex:'#4a148c',colorName:'Royal Purple',   wheel:'carbon',accent:'purple',tint:90, light:'cyber',    desc:'Ultra-dark purple that absorbs all light.' },
    ],
  },
  neon:{
    label:'Neon',
    configs:[
      { name:'Cyber Pulse',     colorHex:'#00e5ff',colorName:'Neon Cyan',      wheel:'chrome',accent:'cyan',  tint:60, light:'cyber',    desc:'Cyan body with full neon underglow.' },
      { name:'Magenta Dream',   colorHex:'#e91e63',colorName:'Hot Pink',       wheel:'chrome',accent:'purple',tint:55, light:'cyber',    desc:'Hot pink meets purple — vibrant neon statement.' },
      { name:'Acid Rain',       colorHex:'#c6ff00',colorName:'Lime Volt',      wheel:'matte', accent:'green', tint:70, light:'cyber',    desc:'Volt green with acid green underglow.' },
      { name:'Holo Drift',      colorHex:'#4a148c',colorName:'Royal Purple',   wheel:'chrome',accent:'cyan',  tint:65, light:'cyber',    desc:'Purple holo with cyan accents — holographic vibes.' },
      { name:'Pixel Blaze',     colorHex:'#e65100',colorName:'Solar Orange',   wheel:'chrome',accent:'red',   tint:50, light:'cyber',    desc:'Sunset orange with red neon — the hottest pixel in the grid.' },
    ],
  },
};

const KW_MAP = [
  { words:['sport','race','fast','speed','track','drift','turbo','gt','hot'],   theme:'sporty'  },
  { words:['luxury','premium','vip','executive','prestige','elite','class'],     theme:'luxury'  },
  { words:['offroad','off-road','mud','terrain','wild','adventure','jungle'],    theme:'offroad' },
  { words:['classic','vintage','retro','old','heritage','timeless','antique'],   theme:'classic' },
  { words:['stealth','ghost','dark','ninja','shadow','phantom','undercover'],    theme:'stealth' },
  { words:['neon','cyber','glow','electric','bright','futuristic','hologram'],   theme:'neon'    },
];

// current state of the car
const st = {
  colorHex: '#c0392b', colorName: 'Crimson Red',
  wheel: WHEELS[0],
  accent: ACCENTS[0],
  tint: 25,
  light: LIGHTS[0],
  theme: 'Custom',
};

// threejs variables
let scene, camera, renderer, controls;
let carGroup, bodyMesh, roofMesh, hoodMesh, trunkMesh;
let bodyMaterial;  // shared body paint material
let windowMeshes = [];
let wheelGroups = [];   // [{group, spokes:[]}]
let underglowLight, underglow2;
let stripLights = [];
let floorMesh;
let ambLight, dirLight, fillLight;
let animFrameId;
let wheelRotSpeed = 0;
let wheelAngle = 0;

// initialize everything when page loads
function init() {
  buildScene();
  buildCar();
  buildEnvironment();
  buildUI();
  hookEvents();
  spawnBgParticles();
  animate();

  // hide loading screen and apply defaults
  setTimeout(() => {
    document.getElementById('loadingOverlay').classList.add('hidden');
    applyLight(LIGHTS[0], null, true);
    updateStats();
    updateConfigPanel();
  }, 800);
}

// setup the 3d scene, camera, lights etc
function buildScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0f1a, 0.018);

  const canvas = document.getElementById('threeCanvas');
  const vp     = document.getElementById('viewport');

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type    = THREE.PCFSoftShadowMap;
  renderer.toneMapping       = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.5;
  renderer.physicallyCorrectLights = true;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setClearColor(0x080b11);

  camera = new THREE.PerspectiveCamera(42, 1, 0.05, 120);
  camera.position.set(0, 2, 6);

  controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping    = true;
  controls.dampingFactor    = 0.06;
  controls.minDistance      = 2.5;
  controls.maxDistance      = 14;
  controls.maxPolarAngle    = Math.PI * 0.52;
  controls.target.set(0, 0.7, 0);
  controls.update();

  // add lights to the scene
  ambLight = new THREE.AmbientLight(0xffffff, 2.0);
  scene.add(ambLight);

  const hemiLight = new THREE.HemisphereLight(0xddeeff, 0x111111, 1.0);
  scene.add(hemiLight);

  dirLight = new THREE.DirectionalLight(0xffffff, 5.0);
  dirLight.position.set(3, 8, 3);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 0.1;
  dirLight.shadow.camera.far  = 30;
  dirLight.shadow.camera.left = -7;
  dirLight.shadow.camera.right = 7;
  dirLight.shadow.camera.top   = 7;
  dirLight.shadow.camera.bottom= -7;
  scene.add(dirLight);

  fillLight = new THREE.DirectionalLight(0xaaccff, 2.5);
  fillLight.position.set(-5, 4, -3);
  scene.add(fillLight);

  // front light so the car is visible from camera angle
  const frontKeyLight = new THREE.PointLight(0xffffff, 50, 15, 2);
  frontKeyLight.position.set(0, 2.5, 4.5);
  scene.add(frontKeyLight);

  // underglow lights (neon effect under the car)
  underglowLight = new THREE.PointLight(0x00e5ff, 8, 4, 2);
  underglowLight.position.set(0, -0.25, 0);
  scene.add(underglowLight);

  underglow2 = new THREE.PointLight(0x00e5ff, 5, 3.5, 2);
  underglow2.position.set(0, -0.25, 0);
  scene.add(underglow2);

  // ceiling strip lights
  const stripPositions = [[-2,3.8,0],[2,3.8,0],[0,3.8,-2],[0,3.8,2]];
  stripPositions.forEach(p => {
    const sl = new THREE.PointLight(0x00e5ff, 20, 10, 2);
    sl.position.set(...p);
    scene.add(sl);
    stripLights.push(sl);
  });

  // handle window resize
  function onResize() {
    const w = vp.clientWidth, h = vp.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(onResize).observe(vp);
  onResize();

  // environment map for reflections on the car
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envCvs = document.createElement('canvas');
  envCvs.width = 1024; envCvs.height = 512;
  const ectx = envCvs.getContext('2d');
  const eGrad = ectx.createLinearGradient(0, 0, 0, 512);
  eGrad.addColorStop(0,   '#d0e8f8');
  eGrad.addColorStop(0.4, '#8aaabb');
  eGrad.addColorStop(1,   '#18202a');
  ectx.fillStyle = eGrad;
  ectx.fillRect(0, 0, 1024, 512);
  const envTex = new THREE.CanvasTexture(envCvs);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = pmrem.fromEquirectangular(envTex).texture;
  pmrem.dispose();
  envTex.dispose();
}

// builds the 3d car model
function buildCar() {
  carGroup = new THREE.Group();
  scene.add(carGroup);

  const bodyColor = new THREE.Color(st.colorHex);

  // materials
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor, metalness: 0.88, roughness: 0.10, envMapIntensity: 2.8
  });
  bodyMaterial = bodyMat;

  const trimMat  = new THREE.MeshStandardMaterial({ color: 0x080808, metalness: 0.7, roughness: 0.18, envMapIntensity: 1.5 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x88ccff, metalness: 0.2, roughness: 0.02,
    transparent: true, opacity: 0.32, envMapIntensity: 3.0, side: THREE.DoubleSide
  });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, metalness: 1.0, roughness: 0.02, envMapIntensity: 3.5 });
  const lightMat  = new THREE.MeshStandardMaterial({ color: 0xffffee, emissive: 0xffffcc, emissiveIntensity: 2.5 });
  const tailMat   = new THREE.MeshStandardMaterial({ color: 0xff2222, emissive: 0xff0000, emissiveIntensity: 2.0 });

  // car body shape - using ExtrudeGeometry with a 2d profile
  const bp = new THREE.Shape();
  bp.moveTo(2.45, -0.12);
  bp.lineTo(-2.45, -0.12);
  bp.quadraticCurveTo(-2.62, -0.12, -2.62, 0.12);
  bp.lineTo(-2.62, 0.44);
  bp.quadraticCurveTo(-2.62, 0.56, -2.44, 0.56);
  bp.lineTo(-1.48, 0.56);
  bp.quadraticCurveTo(-1.20, 0.62, -0.88, 1.02);
  bp.quadraticCurveTo(-0.48, 1.20, 0.05, 1.22);
  bp.lineTo(0.40, 1.22);
  bp.quadraticCurveTo(0.60, 1.18, 0.72, 1.05);
  bp.lineTo(1.12, 0.64);
  bp.lineTo(1.28, 0.58);
  bp.lineTo(2.30, 0.54);
  bp.quadraticCurveTo(2.62, 0.54, 2.62, 0.12);
  bp.lineTo(2.62, -0.12);
  bp.quadraticCurveTo(2.62, -0.12, 2.45, -0.12);

  const extrudeW = 2.0;
  const bodyGeo = new THREE.ExtrudeGeometry(bp, {
    depth: extrudeW,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 6,
    curveSegments: 32,
  });
  bodyGeo.translate(0, 0, -extrudeW / 2);

  // deform the vertices to make it look more like a real car
  // without this it would just be a flat extruded shape
  const pa = bodyGeo.attributes.position;
  const halfW = extrudeW / 2;

  const wheelX = [1.62, -1.62];
  const archR  = 0.42;

  for (let i = 0; i < pa.count; i++) {
    let x = pa.getX(i);
    let y = pa.getY(i);
    let z = pa.getZ(i);

    const absZ = Math.abs(z);
    const zSign = Math.sign(z) || 1;
    const zNorm = absZ / halfW;            // 0 = centre-plane, 1 = outer skin

    // narrow the top part (tumblehome effect)
    if (y > 0.56) {
      const taper = 1.0 - (y - 0.56) * 0.18;
      z *= Math.max(taper, 0.62);
    }

    // slight outward bulge on the sides
    const yN = Math.max(0, Math.min(y / 1.22, 1));
    const belly = Math.sin(yN * Math.PI) * 0.04;
    z += zSign * belly * zNorm;

    // widen near the wheels (fender flares)
    for (const wx of wheelX) {
      const dx = x - wx;
      if (Math.abs(dx) < 0.7 && y < 0.35 && zNorm > 0.6) {
        const prox = 1.0 - Math.abs(dx) / 0.7;
        z += zSign * prox * 0.06;
      }
    }

    // wheel arch cutouts
    for (const wx of wheelX) {
      const dx = x - wx;
      const dy = y - 0.0;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < archR && zNorm > 0.75 && y < 0.38) {
        const depth = (1.0 - dist / archR) * 0.12;
        z -= zSign * depth;
      }
    }

    pa.setXYZ(i, x, y, z);
  }
  pa.needsUpdate = true;
  bodyGeo.computeVertexNormals();

  bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  carGroup.add(bodyMesh);

  roofMesh  = null;
  hoodMesh  = null;
  trunkMesh = null;

  // wheel arch liners
  const archMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.9 });
  const wPositions = [
    [1.62, 0.0, 1.01], [1.62, 0.0, -1.01],
    [-1.62, 0.0, 1.01], [-1.62, 0.0, -1.01],
  ];
  wPositions.forEach(([wx, wy, wz]) => {
    const archGeo = new THREE.TorusGeometry(0.40, 0.05, 8, 16, Math.PI);
    const arch = new THREE.Mesh(archGeo, archMat);
    arch.position.set(wx, wy, wz);
    arch.rotation.set(0, wz > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
    carGroup.add(arch);
  });

  // side sills
  [-0.99, 0.99].forEach(z => {
    const sill = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.06, 0.04), trimMat);
    sill.position.set(0, -0.10, z);
    sill.castShadow = true;
    carGroup.add(sill);
  });

  // windows
  windowMeshes = [];

  // front windshield
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.58), glassMat);
  ws.position.set(0.92, 0.88, 0);
  ws.rotation.set(0, 0, -0.52);
  windowMeshes.push(ws); carGroup.add(ws);

  // rear window
  const wsr = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.50), glassMat);
  wsr.position.set(-1.08, 0.84, 0);
  wsr.rotation.set(0, 0, 0.44);
  windowMeshes.push(wsr); carGroup.add(wsr);

  // side windows
  [[-0.02, 0.88, 0.96, 1], [-0.02, 0.88, -0.96, -1],
   [0.56, 0.82, 0.96, 1],  [0.56, 0.82, -0.96, -1]
  ].forEach(([x, y, z, dir]) => {
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.34), glassMat);
    sw.position.set(x, y, z);
    sw.rotation.y = dir * Math.PI / 2;
    windowMeshes.push(sw); carGroup.add(sw);
  });

  // headlights
  [-0.58, 0.58].forEach(z => {
    const hlGeo = new THREE.SphereGeometry(0.12, 16, 12, 0, Math.PI, 0, Math.PI);
    const hl = new THREE.Mesh(hlGeo, lightMat);
    hl.position.set(2.56, 0.38, z);
    hl.rotation.y = Math.PI / 2;
    carGroup.add(hl);
  });
  const hlPt = new THREE.PointLight(0xffffcc, 40, 8, 2);
  hlPt.position.set(2.70, 0.4, 0);
  carGroup.add(hlPt);

  // daytime running lights
  [-0.74, 0.74].forEach(z => {
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.015, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xddddff, emissive: 0xaaaaff, emissiveIntensity: 2 }));
    drl.position.set(2.59, 0.30, z);
    carGroup.add(drl);
  });

  // taillights
  [-0.54, 0.54].forEach(z => {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.38), tailMat);
    tl.position.set(-2.56, 0.44, z);
    carGroup.add(tl);
  });
  const tlBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.92), tailMat);
  tlBar.position.set(-2.60, 0.44, 0);
  carGroup.add(tlBar);

  // front grille
  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.16, 0.68),
    new THREE.MeshStandardMaterial({ color: 0x040404, metalness: 0.5, roughness: 0.5 })
  );
  grille.position.set(2.61, 0.28, 0);
  carGroup.add(grille);
  for (let i = -2; i <= 2; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.015, 0.66), chromeMat);
    bar.position.set(2.62, 0.28 + i * 0.038, 0);
    carGroup.add(bar);
  }

  // bumper intake
  const intake = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.07, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x030303, roughness: 0.8 })
  );
  intake.position.set(2.60, 0.12, 0);
  carGroup.add(intake);

  // rear diffuser
  const diff = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.82), trimMat);
  diff.position.set(-2.60, 0.12, 0);
  carGroup.add(diff);

  // door lines
  [-0.18, 0.42].forEach(x => {
    [-0.95, 0.95].forEach(z => {
      const dl = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.48, 0.012), chromeMat);
      dl.position.set(x, 0.42, z);
      carGroup.add(dl);
    });
  });

  // body crease line
  [-0.96, 0.96].forEach(z => {
    const crease = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.010, 0.010), chromeMat);
    crease.position.set(0, 0.44, z);
    carGroup.add(crease);
  });

  // side mirrors
  [-1.07, 1.07].forEach(z => {
    const arm  = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.03, 0.10), bodyMat);
    arm.position.set(0.88, 0.76, z);
    carGroup.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.05), chromeMat);
    head.position.set(0.88, 0.76, z > 0 ? z + 0.08 : z - 0.08);
    carGroup.add(head);
  });

  // exhaust pipes
  [-0.32, 0.32].forEach(z => {
    const exh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.16, 16), chromeMat);
    exh.position.set(-2.62, 0.08, z);
    exh.rotation.z = Math.PI / 2;
    carGroup.add(exh);
  });

  // front badge
  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.015, 18), chromeMat);
  badge.position.set(2.65, 0.38, 0);
  badge.rotation.z = Math.PI / 2;
  carGroup.add(badge);

  // neon strip under the car
  const nStripGeo = new THREE.BoxGeometry(3.6, 0.006, 1.65);
  const nStripMat = new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 3.0 });
  const nStrip = new THREE.Mesh(nStripGeo, nStripMat);
  nStrip.position.set(0, -0.12, 0);
  nStrip.userData.isAccentStrip = true;
  carGroup.add(nStrip);

  // add wheels
  buildWheels(WHEELS[0]);

  carGroup.position.y = 0.48; // adjust height so wheels touch the floor
}

function buildWheels(wheelDef) {
  wheelGroups.forEach(({ group }) => carGroup.remove(group));
  wheelGroups = [];

  const positions = [
    [1.62, -0.48, 1.04],
    [1.62, -0.48,-1.04],
    [-1.62,-0.48, 1.04],
    [-1.62,-0.48,-1.04],
  ];

  positions.forEach(([x, y, z]) => {
    const wg = new THREE.Group();
    wg.position.set(x, y, z);

      const tyreMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.92, metalness: 0.05 });
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.13, 24, 48), tyreMat);
    tyre.rotation.y = Math.PI / 2;
    tyre.castShadow = true;
    wg.add(tyre);

    const rimMat = new THREE.MeshStandardMaterial({ color: wheelDef.color, metalness: 0.92, roughness: 0.06, envMapIntensity: 3.0 });
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.09, 48), rimMat);
    rim.rotation.x = Math.PI / 2;
    wg.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.11, 24), rimMat);
    hub.rotation.x = Math.PI / 2;
    wg.add(hub);

    const brakeMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.6, roughness: 0.3 });
    const brake = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 32), brakeMat);
    brake.rotation.x = Math.PI / 2;
    brake.position.z = -0.01;
    wg.add(brake);

    // spokes
    const spokeGroup = new THREE.Group();
    const spokeCount = wheelDef.spokeCount;
    const spokeMat = new THREE.MeshStandardMaterial({ color: wheelDef.color, metalness: 0.95, roughness: 0.04, envMapIntensity: 3.0 });

    for (let i = 0; i < spokeCount; i++) {
      const angle = (i / spokeCount) * Math.PI * 2;
      let spoke;
      if (wheelDef.spStyle === 'mesh') {
        spoke = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.26, 0.038), spokeMat);
      } else if (wheelDef.spStyle === 'thick') {
        spoke = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.26, 0.068), spokeMat);
      } else {
        spoke = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.26, 0.038), spokeMat);
      }
      spoke.position.set(Math.sin(angle) * 0.18, Math.cos(angle) * 0.18, 0.05);
      spoke.rotation.z = -angle;
      spokeGroup.add(spoke);
    }
    spokeGroup.rotation.y = Math.PI / 2;
    wg.add(spokeGroup);

    wg.userData.spokeGroup = spokeGroup;
    if (z < 0) wg.scale.z = -1;

    carGroup.add(wg);
    wheelGroups.push({ group: wg, spokes: [spokeGroup] });
  });
}

// garage environment (floor, walls, ceiling lights)
function buildEnvironment() {
  // floor
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e28,
    metalness: 0.8,
    roughness: 0.06,
  });
  floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // grid lines on floor
  const gridHelper = new THREE.GridHelper(24, 30, 0x1a2a3a, 0x0d1520);
  gridHelper.position.y = 0.001;
  scene.add(gridHelper);

  // walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x080c14, roughness: 0.9 });

  const rearWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), wallMat);
  rearWall.position.set(0, 4, -8);
  scene.add(rearWall);

  [-8, 8].forEach(x => {
    const sideWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), wallMat);
    sideWall.position.set(x, 4, 0);
    sideWall.rotation.y = x > 0 ? -Math.PI/2 : Math.PI/2;
    scene.add(sideWall);
  });

  // neon strips on ceiling
  const neonMat = new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 3 });
  [[-2,0],[2,0],[0,-2],[0,2]].forEach(([x,z]) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 3.5), neonMat);
    strip.position.set(x, 4.8, z);
    strip.userData.isNeonStrip = true;
    scene.add(strip);
  });
}


// animation loop
function animate() {
  animFrameId = requestAnimationFrame(animate);
  controls.update();

  // spin wheels slightly
  wheelAngle += wheelRotSpeed;
  wheelGroups.forEach(({ group }) => {
    group.rotation.x = wheelAngle;
  });

  // small floating effect
  const t = performance.now() * 0.001;
  carGroup.position.y = 0.48 + Math.sin(t * 0.7) * 0.005;

  renderer.render(scene, camera);
}

// functions to apply different customizations

function applyBodyColor(hex, name, swatchEl) {
  const col = new THREE.Color(hex);

  if (bodyMaterial) bodyMaterial.color.set(col);

  document.querySelectorAll('.cswatch').forEach(s => s.classList.remove('active'));
  if (swatchEl) swatchEl.classList.add('active');

  st.colorHex  = hex;
  st.colorName = name;
  st.theme     = 'Custom';

  document.getElementById('stColor').textContent   = name;
  document.getElementById('cfgBody').textContent   = name;
  document.getElementById('themeName').textContent = 'Custom Build';
  showToast('🎨 Color: ' + name);
  updateStats(); updateConfigPanel();
}

function applyCustomColor() {
  const hex  = document.getElementById('customColorPicker').value;
  applyBodyColor(hex, 'Custom ' + hex.toUpperCase(), null);
}

function applyWheel(wheelDef, btnEl) {
  buildWheels(wheelDef);
  st.wheel = wheelDef;

  document.querySelectorAll('#wheelList .opt-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  document.getElementById('stWheels').textContent  = wheelDef.name;
  document.getElementById('cfgWheels').textContent = wheelDef.name;
  showToast('🛞 Wheels: ' + wheelDef.name);
  updateStats(); updateConfigPanel();
}

function applyAccent(accentDef, btnEl) {
  const col = new THREE.Color(accentDef.color);

  underglowLight.color.set(col);
  underglow2.color.set(col);

  const isOff = accentDef.id === 'off';
  underglowLight.intensity = isOff ? 0 : 3;
  underglow2.intensity     = isOff ? 0 : 2;

  // update the neon strip on the car too
  carGroup.traverse(obj => {
    if (obj.isMesh && obj.userData.isAccentStrip) {
      obj.material.color.set(col);
      obj.material.emissive.set(col);
    }
  });

  st.accent = accentDef;

  document.querySelectorAll('#accentList .opt-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  document.getElementById('stAccent').textContent  = accentDef.name;
  document.getElementById('cfgAccent').textContent = accentDef.name;
  showToast('💡 Accent: ' + accentDef.name);
  updateStats(); updateConfigPanel();
}

function applyTint(val) {
  const opacity = 0.05 + (val / 90) * 0.88;
  windowMeshes.forEach(m => {
    m.material.opacity = Math.max(0.04, 0.38 - opacity * 0.35);
    m.material.color.setHSL(0.58, 0.3, Math.max(0.05, 0.45 - opacity * 0.4));
  });

  st.tint = val;
  document.getElementById('tintLabel').textContent    = val + '%';
  document.getElementById('stTint').textContent       = val + '%';
  document.getElementById('cfgTint').textContent      = val + '%';
  updateConfigPanel();
}

function applyLight(lightDef, btnEl, silent) {
  ambLight.color.setHex(lightDef.ambColor);
  ambLight.intensity = lightDef.ambInt;
  dirLight.color.setHex(lightDef.dirColor);
  dirLight.intensity = lightDef.dirInt;
  scene.fog.color.setHex(lightDef.fogColor);
  scene.fog.density  = lightDef.fogDens;

  const sc = new THREE.Color(lightDef.stripColor);
  stripLights.forEach(sl => { sl.color.set(sc); });
  scene.traverse(obj => {
    if (obj.isMesh && obj.userData.isNeonStrip) {
      obj.material.color.set(sc);
      obj.material.emissive.set(sc);
    }
  });

  renderer.setClearColor(new THREE.Color(lightDef.bgBot));
  scene.background = new THREE.Color(lightDef.bgTop);

  st.light = lightDef;

  document.querySelectorAll('#lightList .opt-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  document.getElementById('stScene').textContent  = lightDef.name;
  document.getElementById('cfgLight').textContent = lightDef.name;
  if (!silent) showToast('🔆 Lighting: ' + lightDef.name);
  updateConfigPanel();
}

function moveCameraTo(preset) {
  const [px, py, pz] = preset.pos;
  const [tx, ty, tz] = preset.target;
  const startP = camera.position.clone();
  const startT = controls.target.clone();
  const endP   = new THREE.Vector3(px, py, pz);
  const endT   = new THREE.Vector3(tx, ty, tz);
  let progress = 0;
  const CAM_DUR = 60;
  function tweenCam() {
    progress++;
    const t = Math.min(progress / CAM_DUR, 1);
    const ease = t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
    camera.position.lerpVectors(startP, endP, ease);
    controls.target.lerpVectors(startT, endT, ease);
    controls.update();
    if (progress < CAM_DUR) requestAnimationFrame(tweenCam);
  }
  tweenCam();
  showToast('📷 Camera: ' + preset.name);
}

// build the UI elements (color swatches, wheel buttons etc)
function buildUI() {
  buildColorPalette();
  buildWheelList();
  buildAccentList();
  buildLightList();
  buildCameraList();
  buildAIChips();
  document.getElementById('btnGenerate').onclick = askAICustom;
  document.getElementById('btnReset').onclick    = resetAll;
  document.getElementById('btnRandom').onclick   = randomize;
  document.getElementById('btnFullscreen').onclick = toggleFullscreen;
}

function buildColorPalette() {
  const container = document.getElementById('colorPalette');
  container.innerHTML = '';
  COLORS.forEach((c, i) => {
    const el = document.createElement('div');
    el.className = 'cswatch' + (i === 0 ? ' active' : '');
    el.style.background = c.hex;
    el.dataset.hex = c.hex;
    el.dataset.name = c.name;
    el.innerHTML = '<span class="tip">' + c.name + '</span>';
    el.addEventListener('click', () => applyBodyColor(c.hex, c.name, el));
    container.appendChild(el);
  });
}

function buildWheelList() {
  const container = document.getElementById('wheelList');
  container.innerHTML = '';
  WHEELS.forEach((w, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn' + (i === 0 ? ' active' : '');
    btn.dataset.id = w.id;
    btn.innerHTML = '<span class="opt-icon">⚙</span><span>' + w.name + '</span>';
    btn.addEventListener('click', () => applyWheel(w, btn));
    container.appendChild(btn);
  });
}

function buildAccentList() {
  const container = document.getElementById('accentList');
  container.innerHTML = '';
  ACCENTS.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn' + (a.id === 'cyan' ? ' active' : '');
    btn.dataset.id = a.id;
    btn.innerHTML = '<span class="opt-dot" style="background:' + (a.id === 'off' ? '#222' : a.hex) + ';box-shadow:' + (a.id==='off' ? 'none' : '0 0 6px ' + a.hex) + '"></span><span>' + a.name + '</span>';
    btn.addEventListener('click', () => applyAccent(a, btn));
    container.appendChild(btn);
  });
}

function buildLightList() {
  const container = document.getElementById('lightList');
  container.innerHTML = '';
  LIGHTS.forEach((l, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn' + (i === 0 ? ' active' : '');
    btn.dataset.id = l.id;
    const stripHex = '#' + ((l.stripColor >>> 0).toString(16).padStart(6,'0'));
    btn.innerHTML = '<span class="opt-dot" style="background:' + stripHex + ';box-shadow:0 0 6px ' + stripHex + '"></span><span>' + l.name + '</span>';
    btn.addEventListener('click', () => applyLight(l, btn));
    container.appendChild(btn);
  });
}

function buildCameraList() {
  const container = document.getElementById('cameraList');
  container.innerHTML = '';
  CAMERAS.forEach(cam => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerHTML = '<span class="opt-icon">📷</span><span>' + cam.name + '</span>';
    btn.addEventListener('click', () => moveCameraTo(cam));
    container.appendChild(btn);
  });
}

function buildAIChips() {
  const container = document.getElementById('themeChips');
  container.innerHTML = '';
  const icons = { sporty:'🏎', luxury:'💎', offroad:'🏔', classic:'🎩', stealth:'🕶', neon:'🌈' };
  Object.keys(AI_DB).forEach(key => {
    const btn = document.createElement('button');
    btn.className = 'chip';
    btn.dataset.theme = key;
    btn.textContent = (icons[key] || '') + ' ' + AI_DB[key].label;
    btn.addEventListener('click', () => askAI(key));
    container.appendChild(btn);
  });
}

// AI stylist - generates car configs based on theme or user prompt
function askAI(themeName) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  const chip = document.querySelector('[data-theme="' + themeName + '"]');
  if (chip) chip.classList.add('active');

  showAILoading();
  setTimeout(() => {
    const db = AI_DB[themeName];
    if (!db) return;
    renderSuggestions(db.configs, db.label);
    showToast('🤖 AI: ' + db.configs.length + ' ' + db.label + ' configs generated');
  }, 850);
}

function askAICustom() {
  const raw = document.getElementById('aiPrompt').value.trim().toLowerCase();
  if (!raw) { showToast('✏️ Enter a prompt first'); return; }

  showAILoading();
  setTimeout(() => {
    let best = null, hi = 0;
    for (const entry of KW_MAP) {
      let score = 0;
      entry.words.forEach(w => { if (raw.includes(w)) score++; });
      if (score > hi) { hi = score; best = entry.theme; }
    }
    if (!best) {
      const keys = Object.keys(AI_DB);
      best = keys[Math.floor(Math.random() * keys.length)];
    }

    const db     = AI_DB[best];
    const count  = 3 + Math.floor(Math.random() * 3);
    const picked = shuffleArr([...db.configs]).slice(0, count);

    // mix the user's words into config names to make it feel personalized
    const words = raw.replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean);
    const named = picked.map((cfg, i) => {
      const adj = words.length ? capitalize(words[Math.min(i, words.length-1)]) : '';
      return Object.assign({}, cfg, { name: adj ? adj + ' ' + cfg.name : cfg.name });
    });

    renderSuggestions(named, '"' + raw + '"');
    showToast('🤖 AI matched ' + count + ' configs for "' + raw + '"');
  }, 1000);
}

function showAILoading() {
  document.getElementById('suggestions').innerHTML = '<div class="ai-loading"><span>AI generating</span><span class="ai-dots"><span></span><span></span><span></span></span></div>';
}

function renderSuggestions(configs, label) {
  const box = document.getElementById('suggestions');
  box.innerHTML = '';

  const cnt = document.getElementById('suggCount');
  cnt.textContent = configs.length;
  cnt.style.display = 'inline';

  configs.forEach((cfg, idx) => {
    const card = document.createElement('div');
    card.className = 'sugg-card';
    card.style.animationDelay = (idx * 0.07) + 's';
    card.innerHTML =
      '<div class="sugg-name">' + cfg.name + '</div>' +
      '<div class="sugg-meta">' +
        'Color: <b>' + cfg.colorName + '</b> &middot; Wheels: <b>' + wheelName(cfg.wheel) + '</b><br>' +
        'Accent: <b>' + accentName(cfg.accent) + '</b> &middot; Tint: <b>' + cfg.tint + '%</b>' +
      '</div>' +
      '<div class="sugg-desc">' + cfg.desc + '</div>' +
      '<div class="sugg-apply">&#9654; Apply Configuration</div>';
    card.addEventListener('click', () => applySuggestion(cfg, label));
    box.appendChild(card);
  });
}

function applySuggestion(cfg, label) {
  const swEl = document.querySelector('.cswatch[data-hex="' + cfg.colorHex + '"]');
  applyBodyColor(cfg.colorHex, cfg.colorName, swEl);

  const wDef = WHEELS.find(w => w.id === cfg.wheel) || WHEELS[0];
  const wBtn = document.querySelector('#wheelList [data-id="' + wDef.id + '"]');
  applyWheel(wDef, wBtn);

  const aDef = ACCENTS.find(a => a.id === cfg.accent) || ACCENTS[0];
  const aBtn = document.querySelector('#accentList [data-id="' + aDef.id + '"]');
  applyAccent(aDef, aBtn);

  document.getElementById('tintSlider').value = cfg.tint;
  applyTint(cfg.tint);

  const lDef = LIGHTS.find(l => l.id === cfg.light) || LIGHTS[0];
  const lBtn = document.querySelector('#lightList [data-id="' + lDef.id + '"]');
  applyLight(lDef, lBtn);

  st.theme = cfg.name;
  document.getElementById('themeName').textContent = cfg.name;

  showToast('✅ Applied: ' + cfg.name);
  updateStats(); updateConfigPanel();
}

// randomize and reset functions
function randomize() {
  const c = COLORS[Math.floor(Math.random() * COLORS.length)];
  const w = WHEELS[Math.floor(Math.random() * WHEELS.length)];
  const a = ACCENTS[Math.floor(Math.random() * (ACCENTS.length - 1))];
  const t = Math.floor(Math.random() * 85);
  const l = LIGHTS[Math.floor(Math.random() * LIGHTS.length)];

  const swEl = document.querySelector('.cswatch[data-hex="' + c.hex + '"]');
  applyBodyColor(c.hex, c.name, swEl);
  applyWheel(w, document.querySelector('#wheelList [data-id="' + w.id + '"]'));
  applyAccent(a, document.querySelector('#accentList [data-id="' + a.id + '"]'));
  document.getElementById('tintSlider').value = t; applyTint(t);
  applyLight(l, document.querySelector('#lightList [data-id="' + l.id + '"]'));

  st.theme = 'Random';
  document.getElementById('themeName').textContent = 'Random Build';
  showToast('🎲 Randomized!');
}

function resetAll() {
  const sw = document.querySelector('.cswatch[data-hex="#c0392b"]');
  applyBodyColor('#c0392b', 'Crimson Red', sw);
  applyWheel(WHEELS[0], document.querySelector('#wheelList [data-id="sport5"]'));
  applyAccent(ACCENTS[0], document.querySelector('#accentList [data-id="cyan"]'));
  document.getElementById('tintSlider').value = 25; applyTint(25);
  applyLight(LIGHTS[0], document.querySelector('#lightList [data-id="showroom"]'));

  st.theme = 'Custom';
  document.getElementById('themeName').textContent = 'Custom Build';
  document.getElementById('suggCount').style.display = 'none';

  document.getElementById('suggestions').innerHTML =
    '<div class="sugg-empty"><div class="sugg-empty-icon">🤖</div><p>Select a theme or enter a prompt to generate AI configurations.</p></div>';
  document.getElementById('aiPrompt').value = '';
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));

  showToast('↩ Reset to defaults');
}

// helper functions

function updateStats() {
  document.getElementById('stColor').textContent  = st.colorName;
  document.getElementById('stWheels').textContent = st.wheel.name;
  document.getElementById('stAccent').textContent = st.accent.name;
  document.getElementById('stTint').textContent   = st.tint + '%';
  document.getElementById('stScene').textContent  = st.light.name;
}

function updateConfigPanel() {
  document.getElementById('cfgBody').textContent   = st.colorName;
  document.getElementById('cfgWheels').textContent = st.wheel.name;
  document.getElementById('cfgAccent').textContent = st.accent.name;
  document.getElementById('cfgTint').textContent   = st.tint + '%';
  document.getElementById('cfgLight').textContent  = st.light ? st.light.name : '—';
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function wheelName(id)  { return (WHEELS.find(w => w.id === id) || {}).name || id; }
function accentName(id) { return (ACCENTS.find(a => a.id === id) || {}).name || id; }

function shuffleArr(arr) {
  for (let i = arr.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen();
  else document.exitFullscreen();
}

function hookEvents() {
  // placeholder for any extra event listeners
}

function spawnBgParticles() {
  const c = document.getElementById('bgParticles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'bp';
    const sz = 4 + Math.random() * 8;
    p.style.cssText = 'width:'+sz+'px;height:'+sz+'px;left:'+(Math.random()*100)+'vw;animation-duration:'+(10+Math.random()*18)+'s;animation-delay:'+(-Math.random()*20)+'s';
    c.appendChild(p);
  }
}

// keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  const themeKeys = Object.keys(AI_DB);
  const idx = parseInt(e.key) - 1;
  if (idx >= 0 && idx < themeKeys.length) { askAI(themeKeys[idx]); return; }
  switch (e.key) {
    case 'r': case 'R': randomize(); break;
    case 'Escape': resetAll(); break;
    case 'f': case 'F': toggleFullscreen(); break;
  }
});

// start the app
window.addEventListener('DOMContentLoaded', init);
