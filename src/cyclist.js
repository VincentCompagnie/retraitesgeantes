import { Group, Vector3, MathUtils, DataTexture, Float32BufferAttribute, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter, Sprite, SpriteMaterial, AdditiveBlending, Mesh, BoxGeometry, MeshBasicMaterial } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// The articulated pieces in art/cyclist.py rest along the local down axis.
const down = new Vector3(0, -1, 0);
const axis = new Vector3();
const bend = new Vector3();

function aim(part, start, end) {
  part.position.copy(start);
  axis.subVectors(end, start).normalize();
  part.quaternion.setFromUnitVectors(down, axis);
}

// Intersect the two limb-length spheres in the plane specified by the pole.
function pose(upper, lower, start, end, a, b, joint) {
  axis.subVectors(end, start);
  const d = Math.max(.001, axis.length());
  axis.divideScalar(d);
  const k = .5 * (d + (a * a - b * b) / d);
  bend.addScaledVector(axis, -bend.dot(axis)).normalize();
  joint.copy(start).addScaledVector(axis, k).addScaledVector(bend, Math.sqrt(Math.max(0, a * a - k * k)));
  aim(upper, start, joint);
  aim(lower, joint, end);
}

// Dye variations and raised twill thread, mipmapped to keep the weave stable
// in the chase camera. Projected in each garment's own coordinates so it rides
// with that limb, including during a delivery.
function tailor(parts) {
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 11647;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
      const grain = 31 * (seed / 0x100000000 - .5);
      const twill = ((x + y) % 4 === 0 ? -31 : 9) + (x % 2 === 0 ? -8 : 8);
      const val = Math.min(255, 223 + twill + grain + 6 * Math.sin(y * Math.PI / 8));
      const i = (y * size + x) * 4;
      pixels[i] = pixels[i + 1] = pixels[i + 2] = val;
      pixels[i + 3] = 255;
    }
  }
  const fabric = new DataTexture(pixels, size, size);
  fabric.wrapS = fabric.wrapT = RepeatWrapping;
  fabric.minFilter = LinearMipmapLinearFilter;
  fabric.magFilter = LinearFilter;
  fabric.generateMipmaps = fabric.needsUpdate = true;

  const textile = parts.Body.material.clone();
  textile.map = textile.bumpMap = fabric;
  textile.bumpScale = .00055;
  textile.roughness = .79;
  textile.color.multiplyScalar(1.16);
  const enamel = parts.Bicycle.material.clone();
  enamel.roughness = .33;
  enamel.metalness = .16;
  for (const mesh of Object.values(parts)) {
    if (/^(Bicycle|Drive|Front|Rear)$/.test(mesh.name)) {
      mesh.material = enamel;
    } else if (mesh !== parts.Head) {
      const p = mesh.geometry.attributes.position;
      const uv = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) {
        uv[i * 2] = (p.getX(i) + p.getZ(i) * .54) * 3.2;
        uv[i * 2 + 1] = (p.getY(i) + p.getZ(i) * .26) * 3.2;
      }
      mesh.geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
      mesh.material = textile;
    }
  }
}

// A small emissive strip and a soft lens bloom behind it. The glow remains
// attached to the rack during a turn and uses the same brake input as the HUD.
function tailLight(scene) {
  const size = 64;
  const pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) / size - .5;
    const y = Math.floor(i / size) / size - .5;
    const f = Math.max(0, 1 - 2 * Math.hypot(x, y));
    pixels.set([255, 35, 7, Math.floor(f * f * 255)], i * 4);
  }
  const lens = new DataTexture(pixels, size, size);
  lens.magFilter = lens.minFilter = LinearFilter;
  lens.needsUpdate = true;
  const bloom = new Sprite(new SpriteMaterial({
    map: lens, blending: AdditiveBlending, transparent: true, depthWrite: false
  }));
  bloom.position.set(0, .829, .976);
  const led = new Mesh(new BoxGeometry(.117, .012, .006), new MeshBasicMaterial({ color: 0xff442a }));
  led.position.set(0, .829, .959);
  scene.add(bloom, led);
  return intensity => {
    bloom.material.opacity = .46 + .52 * intensity;
    bloom.scale.set(.4 + .54 * intensity, .22 + .45 * intensity, 1);
    led.material.color.setRGB(1 + 3 * intensity, .08 + .27 * intensity, .022);
  };
}

export async function createCyclist() {
  const { scene } = await new GLTFLoader().loadAsync('./models/cyclist.glb');
  const root = new Group();
  root.add(scene);
  const parts = {};
  scene.traverse(node => {
    if (!node.isMesh) return;
    node.castShadow = true;
    parts[node.name] = node;
  });
  tailor(parts);
  const { Body, Head, Rear, Front, Drive } = parts;
  Head.scale.setScalar(.81);
  const light = tailLight(scene);
  let tuck = 0, brake = 0;
  const start = new Vector3(), joint = new Vector3(), end = new Vector3();
  let wheel = 0, crank = 0, lean = 0, elapsed = 0, gesture = 0, side = 0, prev = 0;

  function update(dt, speed, steer, throwSide = 0, boost = false, braking = false, stun = 0) {
    tuck = MathUtils.damp(tuck, boost ? 1 : 0, 6, dt);
    brake = MathUtils.damp(brake, braking || stun > 0 ? 1 : 0, 15, dt);
    light(brake);
    const recoil = Math.max(0, stun / .58);
    const jolt = Math.sin(recoil * 10) * recoil;
    elapsed += dt;
    if (throwSide && throwSide !== prev) {
      gesture = .52;
      side = Math.sign(throwSide);
    }
    prev = throwSide;
    gesture = Math.max(0, gesture - dt);
    const reach = Math.sin(Math.PI * gesture / .52) ** 2;
    const effort = Math.min(1, speed / 4);
    wheel = (wheel - dt * speed / .378) % (2 * Math.PI);
    crank = (crank - dt * Math.min(11, speed * 1.15)) % (2 * Math.PI);
    lean = MathUtils.damp(lean, MathUtils.clamp(steer, -1, 1), 9, dt);
    const sway = (.024 + .012 * tuck) * Math.cos(crank) * effort;
    scene.rotation.z = -.215 * lean + sway + .067 * jolt;
    Rear.rotation.x = Front.rotation.x = wheel;
    Front.rotation.y = -.13 * lean;
    Drive.rotation.x = crank;
    Body.rotation.x = -.108 * tuck + .055 * brake + .097 * jolt;
    Body.rotation.z = -.045 * lean + sway + .057 * jolt;
    Body.rotation.y = -.032 * Math.sin(crank) * effort + .19 * reach * side;
    Body.position.y = 1.108 + (.008 + .004 * tuck) * Math.cos(2 * crank) * effort + .018 * recoil;
    Head.position.set(0, .703 + .004 * Math.cos(elapsed * 5), -.38).applyQuaternion(Body.quaternion).add(Body.position);
    Head.rotation.set(
      .033 * Math.sin(elapsed * 3) - .025 * effort - .055 * tuck + .16 * jolt,
      -.4 * lean - .67 * side * reach + .045 * Math.sin(elapsed * 1.9),
      .1 * lean - .07 * jolt
    );
    for (const s of [-1, 1]) {
      const suffix = s < 0 ? 'L' : 'R';
      const shoe = parts['Shoe' + suffix];
      const glove = parts['Glove' + suffix];
      // The centre of the pedal is slightly forward of the ankle.
      shoe.rotation.x = -.105 + .11 * Math.sin(crank) * s;
      shoe.position.set(s * .154, .375 - .165 * s * Math.cos(crank), .045 - .165 * s * Math.sin(crank));
      end.set(0, .104, .055).applyQuaternion(shoe.quaternion).add(shoe.position);
      shoe.position.copy(end);
      start.set(s * .103, 0, 0).applyQuaternion(Body.quaternion).add(Body.position);
      bend.set(.06 * s, 0, -1);
      pose(parts['UpperLeg' + suffix], parts['LowerLeg' + suffix], start, end, .44, .435, joint);

      const lift = side === s ? reach : 0;
      start.set(.206 * s, .457, -.183).applyQuaternion(Body.quaternion).add(Body.position);
      end.set(s * (.354 + .506 * lift), 1.197 + .42 * lift, -.494 + .31 * lift);
      bend.set(s * .68, -1, .53);
      pose(parts['Sleeve' + suffix], parts['Cuff' + suffix], start, end, .35, .338, joint);
      glove.position.copy(end);
      glove.rotation.z = s * .55 * lift;
    }
  }
  function reset() {
    wheel = crank = lean = elapsed = gesture = side = prev = tuck = brake = 0;
    update(0, 0, 0);
  }
  reset();
  // Letter release uses the actual hand position, including lean and yaw.
  function handPosition(sign, destination) {
    const glove = sign < 0 ? parts.GloveL : parts.GloveR;
    return glove.getWorldPosition(destination);
  }
  return { root, update, handPosition, reset };
}
