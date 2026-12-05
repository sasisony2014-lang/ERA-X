
// =================================
// ERA-X FUTURE CITY - 3D ENGINE
// =================================

let coins = 1000;
let cityLevel = 1;

const city = document.getElementById("city");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#9bd9ef");

// Camera
const camera = new THREE.OrthographicCamera(
    -18, 18, 18, -18, 0.1, 1000
);

camera.position.set(25, 30, 25);
camera.lookAt(0, 0, 0);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(city.clientWidth, city.clientHeight);
city.appendChild(renderer.domElement);

// Lighting
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(10, 20, 10);
scene.add(sunlight);

scene.add(new THREE.AmbientLight(0xffffff, 1));

// Ground
const ground = new THREE.Mesh(
    new THREE.BoxGeometry(32, 0.5, 32),
    new THREE.MeshStandardMaterial({ color: "#55a85c" })
);

ground.position.y = -0.3;
scene.add(ground);

// City grid
const grid = new THREE.GridHelper(32, 16, "#ffffff", "#85c78b");
grid.position.y = 0;
scene.add(grid);

// Main roads
function makeRoad(x, z, width, depth) {
    const road = new THREE.Mesh(
        new THREE.BoxGeometry(width, 0.12, depth),
        new THREE.MeshStandardMaterial({ color: "#303d4c" })
    );

    road.position.set(x, 0.02, z);
    scene.add(road);
}

makeRoad(0, 0, 32, 3);
makeRoad(0, 0, 3, 32);

// Decorative trees
function makeTree(x, z) {
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.2, 1.2, 8),
        new THREE.MeshStandardMaterial({ color: "#79502c" })
    );

    trunk.position.set(x, 0.6, z);
    scene.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 8, 8),
        new THREE.MeshStandardMaterial({ color: "#168c55" })
    );

    leaves.position.set(x, 1.5, z);
    scene.add(leaves);
}

for (let i = 0; i < 12; i++) {
    makeTree(-14 + i * 2.5, 14);
    makeTree(-14 + i * 2.5, -14);
}

// Building positions
const positions = [
    [-7, -7], [7, -7],
    [-7, 7], [7, 7],
    [-11, -7], [11, 7],
    [-7, -11], [7, 11]
];

let buildingCount = 0;

// Build house
function buildHouse() {
    if (coins < 100) {
        alert("Not enough coins!");
        return;
    }

    const [x, z] = positions[buildingCount % positions.length];

    const house = new THREE.Group();

    const base = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 2, 2.5),
        new THREE.MeshStandardMaterial({ color: "#e6e8ef" })
    );

    base.position.y = 1;
    house.add(base);

    const roof = new THREE.Mesh(
        new THREE.ConeGeometry(1.9, 1.5, 4),
        new THREE.MeshStandardMaterial({ color: "#d85c49" })
    );

    roof.position.y = 2.7;
    roof.rotation.y = Math.PI / 4;
    house.add(roof);

    house.position.set(x, 0, z);
    scene.add(house);

    buildingCount++;
    coins -= 100;
    cityLevel++;
    updateDashboard();
}

// Build farm
function buildFarm() {
    if (coins < 150) {
        alert("Not enough coins!");
        return;
    }

    const [x, z] = positions[buildingCount % positions.length];

    const farm = new THREE.Group();

    const land = new THREE.Mesh(
        new THREE.BoxGeometry(3, 0.2, 3),
        new THREE.MeshStandardMaterial({ color: "#79532e" })
    );

    land.position.y = 0.1;
    farm.add(land);

    for (let i = 0; i < 4; i++) {
        const crop = new THREE.Mesh(
            new THREE.BoxGeometry(0.25, 0.8, 2),
            new THREE.MeshStandardMaterial({ color: "#8bc34a" })
        );

        crop.position.set(-1 + i * 0.65, 0.55, 0);
        farm.add(crop);
    }

    farm.position.set(x, 0, z);
    scene.add(farm);

    buildingCount++;
    coins -= 150;
    cityLevel++;
    updateDashboard();
}

// Build factory
function buildFactory() {
    if (coins < 300) {
        alert("Not enough coins!");
        return;
    }

    const [x, z] = positions[buildingCount % positions.length];

    const factory = new THREE.Group();

    const body = new THREE.Mesh(
        new THREE.BoxGeometry(3.5, 3, 3),
        new THREE.MeshStandardMaterial({ color: "#71839b" })
    );

    body.position.y = 1.5;
    factory.add(body);

    const chimney = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 3, 12),
        new THREE.MeshStandardMaterial({ color: "#d9e2ed" })
    );

    chimney.position.set(0.8, 4.3, 0);
    factory.add(chimney);

    factory.position.set(x, 0, z);
    scene.add(factory);

    buildingCount++;
    coins -= 300;
    cityLevel++;
    updateDashboard();
}

// Dashboard
function updateDashboard() {
    document.getElementById("coins").textContent = coins;
    document.getElementById("level").textContent = cityLevel;
}

// Animation
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// Responsive screen
window.addEventListener("resize", () => {
    const width = city.clientWidth;
    const height = city.clientHeight;

    renderer.setSize(width, height);

    const aspect = width / height;

    camera.left = -18 * aspect;
    camera.right = 18 * aspect;
    camera.top = 18;
    camera.bottom = -18;

    camera.updateProjectionMatrix();
});

updateDashboard();
