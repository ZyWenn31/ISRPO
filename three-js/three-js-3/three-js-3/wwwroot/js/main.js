import * as THREE from 'three';
import { OrbitControls } from 'OrbitControls';
import { GLTFLoader } from 'GLTFLoader';

const shapesSet = new Set();
let shapeIdCounter = 1;
const cameraOffset = new THREE.Vector3(0, 6, -15);
const obstacles = [];

let model, mixer, clips, clock;

const robotBox = new THREE.Box3();
const obstacleBox = new THREE.Box3();


clock = new THREE.Clock();

let divOutput = document.getElementById("WebGL-output");
let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(45,
    divOutput.clientWidth / divOutput.clientHeight,
    0.1, 1000);
let renderer = new THREE.WebGLRenderer();

renderer.setClearColor(new THREE.Color(0xEEEEEE));
renderer.setSize(500, 500);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

let axes = new THREE.AxesHelper(20);
scene.add(axes);

let planeGeometry = new THREE.PlaneGeometry(80, 30);
let planeMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
let plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.receiveShadow = true;
plane.rotation.x = -0.5 * Math.PI;
plane.position.x = 0;
plane.position.y = 0;
plane.position.z = 0;
scene.add(plane);

camera.position.x = 10;
camera.position.y = 6;
camera.position.z = 8;
camera.lookAt(scene.position);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 4);
hemiLight.position.set(0, 20, 0);
scene.add(hemiLight);


const dirLight = new THREE.DirectionalLight(0xffffff);
dirLight.position.set(0, 20, 10);
scene.add(dirLight);


divOutput.append(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

window.addEventListener('resize', onWindowResize, false);
function onWindowResize() {
    const width = divOutput.clientWidth;
    const height = divOutput.clientHeight;
    console.log(`width = ${width}`)
    console.log(`height = ${height}`)
    console.log("");

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function createBox (x, z) {
    const boxGeo = new THREE. BoxGeometry(3, 3, 3);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x888888 });
    const box = new THREE. Mesh (boxGeo, boxMat);
    box. position.set(x, 1.5, z);
    box. castShadow = true;
    box. receiveShadow = true;
    scene.add(box);
    obstacles.push(box);
}

createBox(15, 15);
createBox(-15, -15);
createBox(15, -15);
createBox(-15, 15);

function checkCollisions() {
    robotBox.setFromObject(model);

    for (const obstacle of obstacles) {
        obstacleBox.setFromObject(obstacle);

        if (robotBox.intersectsBox(obstacleBox)) {
            return true;
        }
    }
    return false;
}

let step = 0;
renderScene();
function renderScene() {
    requestAnimationFrame(renderScene);

    const dt = clock.getDelta();

    if (mixer)
        mixer.update(dt);

    if (model && isRunning) {
        const speed = 10;

        const oldPosition = model.position.clone();
        
        model.position.x += Math.sin(model.rotation.y) * speed * dt;
        model.position.z += Math.cos(model.rotation.y) * speed * dt;

        if (checkCollisions()) {
            model.position.copy(oldPosition);
        }
    }

    if (model) {
        const offset = cameraOffset.clone();
        offset.applyQuaternion(model.quaternion);

        camera.position.copy(model.position).add(offset);
        camera.lookAt(model.position);
    }
    
    renderer.render(scene, camera);
}

const loader = new GLTFLoader();
loader.load('/models/RobotExpressive.glb', modelObj => {
        model = modelObj.scene;
        console.log(model);
        scene.add(model);
        mixer = new THREE.AnimationMixer(model);
        clips = modelObj.animations;
        console.log(clips);
    },
    function (xhr) {
        if (xhr.total > 0) {
            const progress = (xhr.loaded / xhr.total) * 100;
            console.log(progress.toFixed(0) + '% loaded');
            console.log(xhr)
        } else {
            console.log('Loading in progress, total size unknown...');
        }
    },
    function (error) {
        console.log('Error: ' + error)
    })


const grid = new THREE.GridHelper(200, 40, 0x000000, 0x000000);
grid.material.opacity = 0.2;
grid.material.transparent = true;
scene.add(grid);


let isRunning = false, isDancing = false, isDeath = false, isPunch = false, isWave = false;
document.addEventListener('keydown', function (event) {
    if (event.code == 'KeyD' && !isDancing) {
        isDancing = true;
        const clip = THREE.AnimationClip.findByName(clips, 'Dance');
        const action = mixer.clipAction(clip);
        action.reset();
        action.loop = THREE.LoopRepeat;
        action.play();
    } else if(event.code == 'KeyA'){
        const clip = THREE.AnimationClip.findByName(clips, 'Death');
        const action = mixer.clipAction(clip);
        action.reset();
        action.loop = THREE.LoopOnce;
        action.play();
    }
    else if(event.code == 'KeyW'){
        const clip = THREE.AnimationClip.findByName(clips, 'Punch');
        const action = mixer.clipAction(clip);
        action.reset();
        action.loop = THREE.LoopOnce;
        action.play();
    }
    else if(event.code == 'KeyS' && !isWave){
        isWave = true;
        const clip = THREE.AnimationClip.findByName(clips, 'Wave');
        const action = mixer.clipAction(clip);
        action.reset();
        action.loop = THREE.LoopRepeat;
        action.play();
    }
    else if (event.code == 'ArrowUp' && !isRunning) {
        event.preventDefault();
        isRunning = true;
        const clip = THREE.AnimationClip.findByName(clips, 'Running');
        const action = mixer.clipAction(clip);
        action.reset();
        action.loop = THREE.LoopRepeat;
        action.play();
    }
    else if (event.code == 'Space') {
        event.preventDefault();
        const clip = THREE.AnimationClip.findByName(clips, 'Jump');
        const action = mixer.clipAction(clip);
        action.reset();
        action.loop = THREE.LoopOnce;
        action.play();
    }
    else if (event.code == 'ArrowLeft') {
        model.rotation.y += 0.1;
    }
    else if (event.code == 'ArrowRight') {
        model.rotation.y -= 0.1;
    }
});

document.addEventListener('keyup', function (event) {
    if (event.code == 'ArrowUp' && isRunning) {
        isRunning = false;
        const clip = THREE.AnimationClip.findByName(clips, 'Running');
        const action = mixer.clipAction(clip);
        
        if(action) action.stop();
    }
    else if (event.code == 'KeyD' && isDancing) {
        isDancing = false;
        const clip = THREE.AnimationClip.findByName(clips, 'Dance');
        const action = mixer.clipAction(clip);
        action.stop();
    }
    else if (event.code == 'KeyS' && isWave) {
        isWave = false;
        const clip = THREE.AnimationClip.findByName(clips, 'Wave');
        const action = mixer.clipAction(clip);
        action.stop();
    }
});