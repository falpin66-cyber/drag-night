import fs from 'node:fs';

const carPath = 'public/src/vehicle/CarData.js';
let cars = fs.readFileSync(carPath, 'utf8');
const anchor = "  { id: 'rajawali', name: 'Rajawali R', class: 'A', engine: '3.0L I6 twin turbo', drive: 'AWD', torque: 600, peak: 5200, redline: 7600, weight: 1540, turbo: 0.35, cda: 0.68, paint: '#1666d9', gears: [3.3, 2.15, 1.57, 1.2, 0.97, 0.8], final: 3.9, wheelbase: 2.65 }";
if (!cars.includes("id: 'rx7'")) {
  if (!cars.includes(anchor)) throw new Error('CarData insertion point missing');
  cars = cars.replace(anchor, anchor + ",\\n  { id: 'rx7', name: 'Mazda RX-7 FD', class: 'A', engine: '13B-REW 1.3L twin-rotor twin-turbo', drive: 'RWD', torque: 294, peak: 5000, redline: 8000, weight: 1280, turbo: 0.38, cda: 0.62, paint: '#b51e28', gears: [3.48, 2.02, 1.39, 1.0, 0.76], final: 4.1, wheelbase: 2.43 }");
  fs.writeFileSync(carPath, cars);
}

const modelPath = 'public/src/vehicle/DragCarModel.js';
let model = fs.readFileSync(modelPath, 'utf8');
if (!model.includes('rx7: [[')) {
  model = model.replace(
    "  rajawali: [[-2.2, 0.28], [2.15, 0.28], [2.2, 0.8], [1.6, 0.98], [-0.6, 0.86], [-2.2, 0.55]]",
    "  rajawali: [[-2.2, 0.28], [2.15, 0.28], [2.2, 0.8], [1.6, 0.98], [-0.6, 0.86], [-2.2, 0.55]],\\n  rx7: [[-2.05, 0.28], [2.05, 0.28], [2.08, 0.72], [1.55, 0.88], [-0.7, 0.9], [-1.95, 0.62]]"
  );
  model = model.replace(
    "const CABIN = { kancil: [-0.75, -0.05, 0.9, 1.6, 1.44], banteng: [-0.6, 0.15, 1.05, 1.75, 1.46], rajawali: [-0.65, 0.2, 0.85, 1.75, 1.36] };",
    "const CABIN = { kancil: [-0.75, -0.05, 0.9, 1.6, 1.44], banteng: [-0.6, 0.15, 1.05, 1.75, 1.46], rajawali: [-0.65, 0.2, 0.85, 1.75, 1.36], rx7: [-0.72, 0.05, 0.82, 1.62, 1.38] };"
  );
  fs.writeFileSync(modelPath, model);
}

const glbPath = 'public/src/vehicle/GlbCar.js';
let glb = fs.readFileSync(glbPath, 'utf8');
glb = glb.replace("if (node.name.startsWith('wheel_')) wheels.push(node);", "if (/wheel/i.test(node.name) && node.children.length) wheels.push(node);");
fs.writeFileSync(glbPath, glb);
console.log('RX-7 catalog, fallback dimensions, and wheel pivots patched.');
