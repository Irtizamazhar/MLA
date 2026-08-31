const studentPortalScene = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<title>Graduation Cap & Books — 3D Model</title>
<style>
  html { color-scheme: dark; }
  html, body { margin:0; padding:0; overflow:hidden; background-color:rgba(0,0,0,0) !important; height:100%; }
  body { user-select:none; }
  #container { width:100vw; height:100vh; display:block; background-color:rgba(0,0,0,0); }
</style>
</head>
<body>
<div id="container"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
let scene, camera, renderer;
let booksGroup, capPivot, capModel;

/* Cap sits close to the books now, and the float is a hint rather than a leap. */
let capBaseY = 0.45;
const BOB_AMPLITUDE = 0.42;
const BOB_SPEED = 0.005;
const SPIN_SPEED = 0.012;
let bobPhase = 0;

/* True while the pointer is over the scene: everything freezes where it is. */
let hovering = false;

function makeCoverTextTexture(text) {
  const w = 1024, h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(201,162,74,0.9)';
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, w-60, h-60);
  ctx.fillStyle = '#0a0a0a';
  ctx.font = '700 96px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.3)';
  ctx.shadowBlur = 3;
  const letters = text.split('');
  ctx.font = '700 92px Georgia, "Times New Roman", serif';
  const spacing = 10;
  let widths = letters.map(l => ctx.measureText(l).width);
  let totalWidth = widths.reduce((a,b)=>a+b,0) + spacing*(letters.length-1);
  let x = w/2 - totalWidth/2;
  ctx.textAlign = 'left';
  letters.forEach((l,i) => {
    ctx.fillText(l, x, h/2 + 4);
    x += widths[i] + spacing;
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function makeAdvocatePlateTexture() {
  const w = 900, h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.fillStyle = '#050505';
  ctx.font = '700 96px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ADVOCATE', w / 2, h / 2 + 8);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function makeFabricNormalish() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 150 + Math.floor(Math.random()*60);
    img.data[i] = v; img.data[i+1] = v; img.data[i+2] = v; img.data[i+3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4,4);
  return tex;
}

function init() {
  const container = document.getElementById('container');
  scene = new THREE.Scene();

  /* No scene background and no fog: the page shows straight through, so the
     visual has no visible edges against the hero. */
  scene.background = null;

  camera = new THREE.PerspectiveCamera(38, window.innerWidth/window.innerHeight, 0.1, 100);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0x8899bb, 0.28);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xfff2d0, 1.05);
  key.position.set(6, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -10;
  key.shadow.camera.right = 10;
  key.shadow.camera.top = 10;
  key.shadow.camera.bottom = -10;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x6fa8ff, 0.35);
  rim.position.set(-8, 4, -6);
  scene.add(rim);

  const fill = new THREE.PointLight(0xd9c98a, 0.4, 20);
  fill.position.set(-3, 3, 4);
  scene.add(fill);

  const topGlow = new THREE.PointLight(0xffffff, 0.22, 10);
  topGlow.position.set(0, 4.5, 1);
  scene.add(topGlow);

  buildBookStack();
  buildGraduationCap();

  renderer.domElement.style.cursor = 'grab';
  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointermove', onMove);
  renderer.domElement.addEventListener('pointerenter', onEnter);
  renderer.domElement.addEventListener('pointerleave', onLeave);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('resize', onResize);
}

const fabricGrain = makeFabricNormalish();
const leatherMat = new THREE.MeshPhysicalMaterial({
  color: 0x000000, roughness: 0.72, metalness: 0.04, clearcoat: 0.15, clearcoatRoughness: 0.6,
  roughnessMap: fabricGrain
});
const pageMat = new THREE.MeshStandardMaterial({ color: 0xe6d9ad, roughness: 0.9, metalness: 0.0 });
const goldMat = new THREE.MeshPhysicalMaterial({ color: 0xc9a24a, roughness: 0.25, metalness: 0.9, clearcoat: 0.4, clearcoatRoughness: 0.2 });
const goldBrightMat = new THREE.MeshPhysicalMaterial({ color: 0xe0b95c, roughness: 0.15, metalness: 0.95, clearcoat: 0.5, clearcoatRoughness: 0.15 });

function makeBook(w, h, d, y, rotY) {
  const bookGroup = new THREE.Group();
  const pageGeo = new THREE.BoxGeometry(w*0.93, h*0.62, d*0.93);
  const pages = new THREE.Mesh(pageGeo, pageMat);
  pages.position.z = 0.02;
  pages.castShadow = true; pages.receiveShadow = true;
  bookGroup.add(pages);

  const coverGeo = new THREE.BoxGeometry(w, h, d);
  const cover = new THREE.Mesh(coverGeo, leatherMat);
  cover.castShadow = true; cover.receiveShadow = true;
  bookGroup.add(cover);

  const ridgeCount = 4;
  for (let i = 0; i < ridgeCount; i++) {
    const ridgeGeo = new THREE.BoxGeometry(w*1.006, h*0.05, d*1.006);
    const ridge = new THREE.Mesh(ridgeGeo, goldMat);
    ridge.position.y = -h*0.32 + (i * (h*0.6/(ridgeCount-1)));
    ridge.castShadow = true;
    bookGroup.add(ridge);
  }

  bookGroup.position.y = y;
  bookGroup.rotation.y = rotY;
  return bookGroup;
}

function buildBookStack() {
  booksGroup = new THREE.Group();

  const book1 = makeBook(4.7, 0.62, 3.4, 0, 0.04);
  const book2 = makeBook(4.4, 0.56, 3.15, 0.59, -0.03);

  const plateBase = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.62, 0.08), goldMat);
  plateBase.position.set(0.15, 0.38, 1.65);
  book2.add(plateBase);

  const plateTex = makeAdvocatePlateTexture();
  const plateText = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.52),
    new THREE.MeshBasicMaterial({ map: plateTex, transparent: true, side: THREE.DoubleSide })
  );
  plateText.position.set(0.15, 0.38, 1.7);
  book2.add(plateText);

  booksGroup.add(book1, book2);
  booksGroup.position.set(0, -1.1, 0);
  booksGroup.scale.setScalar(0.72);
  scene.add(booksGroup);
}

function buildGraduationCap() {
  capPivot = new THREE.Group();
  capPivot.position.set(0, capBaseY, 0);
  capPivot.scale.setScalar(0.72);
  scene.add(capPivot);

  capModel = new THREE.Group();

  const profilePts = [
    new THREE.Vector2(0.90, -0.32),
    new THREE.Vector2(1.02, -0.30),
    new THREE.Vector2(1.08, -0.14),
    new THREE.Vector2(1.05,  0.02),
    new THREE.Vector2(0.96,  0.14),
    new THREE.Vector2(0.90,  0.18),
  ];
  const baseGeo = new THREE.LatheGeometry(profilePts, 48);
  const base = new THREE.Mesh(baseGeo, leatherMat);
  base.castShadow = true; base.receiveShadow = true;
  capModel.add(base);

  const ringGeo = new THREE.TorusGeometry(1.05, 0.055, 16, 56);
  const ring = new THREE.Mesh(ringGeo, goldMat);
  ring.rotation.x = Math.PI/2;
  ring.position.y = -0.31;
  ring.castShadow = true;
  capModel.add(ring);

  const boardSize = 3.75, boardCorner = 0.05, boardThick = 0.16;
  const shape = new THREE.Shape();
  const s = boardSize/2, c = boardCorner;
  shape.moveTo(-s + c, -s);
  shape.lineTo(s - c, -s);
  shape.quadraticCurveTo(s, -s, s, -s + c);
  shape.lineTo(s, s - c);
  shape.quadraticCurveTo(s, s, s - c, s);
  shape.lineTo(-s + c, s);
  shape.quadraticCurveTo(-s, s, -s, s - c);
  shape.lineTo(-s, -s + c);
  shape.quadraticCurveTo(-s, -s, -s + c, -s);

  const extrudeSettings = { depth: boardThick, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3, curveSegments: 8 };
  const boardGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  boardGeo.rotateX(-Math.PI/2);
  boardGeo.translate(0, -boardThick/2, 0);
  const board = new THREE.Mesh(boardGeo, leatherMat);
  board.castShadow = true; board.receiveShadow = true;
  board.position.y = 0.42;
  capModel.add(board);

  const buttonGeo = new THREE.SphereGeometry(0.17, 24, 24);
  const button = new THREE.Mesh(buttonGeo, goldBrightMat);
  button.position.y = 0.55;
  button.castShadow = true;
  capModel.add(button);

  function cordPath(offset) {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(offset, 0.55, 0),
      new THREE.Vector3(0.7 + offset*0.6, 0.5, 0.55),
      new THREE.Vector3(1.5 + offset*0.3, 0.44, 1.0),
      new THREE.Vector3(1.85, 0.18, 1.7),
      new THREE.Vector3(1.75, -0.4, 1.85),
    ]);
  }
  [-0.03, 0.03].forEach(off => {
    const curve = cordPath(off);
    const cordGeo = new THREE.TubeGeometry(curve, 60, 0.032, 8, false);
    const cord = new THREE.Mesh(cordGeo, goldMat);
    cord.castShadow = true;
    capModel.add(cord);
  });

  const knotGeo = new THREE.CylinderGeometry(0.14, 0.17, 0.24, 20);
  const knot = new THREE.Mesh(knotGeo, goldBrightMat);
  knot.position.set(1.75, -0.5, 1.85);
  knot.castShadow = true;
  capModel.add(knot);

  const knotRingGeo = new THREE.TorusGeometry(0.155, 0.02, 10, 30);
  const knotRing = new THREE.Mesh(knotRingGeo, goldBrightMat);
  knotRing.rotation.x = Math.PI/2;
  knotRing.position.set(1.75, -0.42, 1.85);
  capModel.add(knotRing);

  const tasselAnchor = new THREE.Vector3(1.75, -0.62, 1.85);
  const strandCount = 26;
  for (let i = 0; i < strandCount; i++) {
    const angle = (i / strandCount) * Math.PI * 2;
    const r = 0.08 + Math.random()*0.015;
    const len = 0.8 + Math.random()*0.15;
    const bendX = (Math.random()-0.5)*0.12;
    const bendZ = (Math.random()-0.5)*0.12;
    const strandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(tasselAnchor.x + Math.cos(angle)*r, tasselAnchor.y, tasselAnchor.z + Math.sin(angle)*r),
      new THREE.Vector3(tasselAnchor.x + Math.cos(angle)*r + bendX, tasselAnchor.y - len*0.55, tasselAnchor.z + Math.sin(angle)*r + bendZ),
      new THREE.Vector3(tasselAnchor.x + Math.cos(angle)*r*0.7, tasselAnchor.y - len, tasselAnchor.z + Math.sin(angle)*r*0.7),
    ]);
    const strandGeo = new THREE.TubeGeometry(strandCurve, 8, 0.017, 5, false);
    const strand = new THREE.Mesh(strandGeo, goldMat);
    strand.castShadow = true;
    capModel.add(strand);
  }

  capModel.rotation.x = -0.09;
  capModel.rotation.z = 0.1;
  capPivot.add(capModel);
}

let isDragging = false;
let prevX = 0;
let prevY = 0;
let camRotY = 0.55;
let camRotX = 0.3;
const zoom = 5.9;   // fixed: no wheel zoom

function onEnter() { hovering = true; }
function onLeave() { hovering = false; isDragging = false; }

function onDown(e) {
  isDragging = true;
  prevX = e.clientX;
  prevY = e.clientY;
  renderer.domElement.style.cursor = 'grabbing';
}

function onMove(e) {
  if (!isDragging) return;
  const dx = e.clientX - prevX;
  const dy = e.clientY - prevY;
  camRotY += dx * 0.008;
  camRotX += dy * 0.008;
  camRotX = Math.max(-1.0, Math.min(1.0, camRotX));
  prevX = e.clientX;
  prevY = e.clientY;
}

function onUp() {
  isDragging = false;
  renderer.domElement.style.cursor = 'grab';
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);

  /* Pointer over the scene: hold the cap exactly where it is. Pointer away:
     the spin and the float pick up from that same spot, no jump. */
  if (!hovering) {
    capPivot.rotation.y += SPIN_SPEED;
    bobPhase += BOB_SPEED;
  }
  capPivot.position.y = capBaseY + Math.sin(bobPhase) * BOB_AMPLITUDE;

  camera.position.x = zoom * Math.sin(camRotY) * Math.cos(camRotX);
  camera.position.y = zoom * Math.sin(camRotX) + 1.0;
  camera.position.z = zoom * Math.cos(camRotY) * Math.cos(camRotX);
  camera.lookAt(0, -0.35, 0);
  renderer.render(scene, camera);
}

init();
animate();
</script>
</body>
</html>`;

export function StudentPortalHeroVisual() {
  return (
    <div
      className="student-portal-hero-visual"
      aria-hidden="true"
      style={{ background: "transparent" }}
    >
      <iframe
        title="Student portal 3D visual"
        srcDoc={studentPortalScene}
        className="student-portal-hero-visual__frame"
        loading="lazy"
        style={{ background: "transparent", colorScheme: "dark" }}
      />
    </div>
  );
}