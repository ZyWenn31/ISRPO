import * as THREE from 'three';
import { OrbitControls } from 'OrbitControls';
import { GLTFLoader } from 'GLTFLoader';
import { STLLoader } from 'STLLoader';

const shapesSet = new Set();
let shapeIdCounter = 1;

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

let sphereGeometry = new THREE.SphereGeometry(4, 20, 20);
let sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x7777ff, wireframe: true });
let sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.castShadow = true;
sphere.position.x = 20;
sphere.position.y = 4;
sphere.position.z = 2;
scene.add(sphere);

camera.position.x = 3;
camera.position.y = 2;
camera.position.z = 1;
camera.lookAt(scene.position);

let spotLight = new THREE.SpotLight(0xffffff);
spotLight.position.set(-40, 60, -10);
spotLight.castShadow = true;
spotLight.shadow.mapSize.width = 2048;
spotLight.shadow.mapSize.height = 2048;

spotLight.intensity = 5000;
spotLight.distance = 0;
spotLight.target.position.set(0, 0, 0);
scene.add(spotLight);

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

let step = 0;
renderScene();
function renderScene() {
    requestAnimationFrame(renderScene);
    
    step += 0.04;
    sphere.position.x = 20 + (10 * Math.cos(step));
    sphere.position.y = 2 + (10 * Math.abs(Math.sin(step)));

    controls.update();
    renderer.render(scene, camera);
}

// const loader = new STLLoader();
//
// loader.load(
//     '/models/pr2_head_pan.stl',
//     function (geometry) {
//         const material = new THREE.MeshStandardMaterial({
//             color: 0xaaaaaa,
//         });
//
//         const mesh = new THREE.Mesh(geometry, material);
//
//         mesh.rotation.x = -Math.PI / 2; 
//         scene.add(mesh);
//     },
//     function (xhr) {
//         if (xhr.total > 0) {
//             const progress = (xhr.loaded / xhr.total) * 100;
//             console.log(progress.toFixed(0) + '% loaded');
//         }
//     },
//     function (error) {
//         console.error('Error loading STL:', error);
//     }
// );

const loader = new GLTFLoader();
loader.load('/models/porsche959.glb', modelObj => {
        scene.add(modelObj.scene);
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