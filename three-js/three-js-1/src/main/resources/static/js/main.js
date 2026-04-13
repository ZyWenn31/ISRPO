import * as THREE from './three/three.module.js';

const API_URL = 'http://localhost:8080/shape';
const shapesSet = new Set();
let shapeIdCounter = 1;

async function reloadSceneFromDb() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Ошибка загрузки фигур из БД');
    }

    const shapes = await response.json();

    // 1. Очистка сцены от старых фигур
    for (const mesh of shapesSet) {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
    }

    shapesSet.clear();

    // очистка select
    deleteShape.innerHTML = '';

    // 2. Добавление фигур из БД
    for (const shape of shapes) {

        let geometry;

        switch (shape.type) {
            case 'cube':
                geometry = new THREE.BoxGeometry(
                    shape.size,
                    shape.size,
                    shape.size
                );
                break;

            case 'sphere':
                geometry = new THREE.SphereGeometry(
                    shape.size,
                    20,
                    20
                );
                break;

            case 'icosahedron':
                geometry = new THREE.IcosahedronGeometry(
                    shape.size
                );
                break;

            default:
                console.warn('Неизвестный тип фигуры:', shape.type);
                continue;
        }

        const material = new THREE.MeshLambertMaterial({
            color: 0xffff00,
            wireframe: false
        });

        const mesh = new THREE.Mesh(geometry, material);

        mesh.castShadow = true;
        mesh.position.set(shape.x, shape.y, shape.z);

        mesh.userData.id = shape.id;
        mesh.userData.type = shape.type;

        scene.add(mesh);
        shapesSet.add(mesh);

        // обновляем select
        const option = document.createElement('option');
        option.value = shape.id;
        option.textContent = `${shape.type} #${shape.id}`;
        deleteShape.appendChild(option);
    }
}


async function saveShape(mesh) {
    const shapeDto = {
        id: mesh.userData.id,
        x: mesh.position.x,
        y: mesh.position.y,
        z: mesh.position.z,
        size: mesh.geometry.parameters.radius
            ?? mesh.geometry.parameters.width,
        type: mesh.userData.type
    };

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(shapeDto)
    });

    if (!response.ok) {
        throw new Error('Ошибка сохранения фигуры');
    }
}


async function deleteShapeFromDb(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Ошибка удаления фигуры');
    }
}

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

let cubeGeometry = new THREE.BoxGeometry(4, 4, 4);
let cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff0000, wireframe: false });
let cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.castShadow = true;
cube.position.x = -4;
cube.position.y = 3;
cube.position.z = 0;
scene.add(cube);

let sphereGeometry = new THREE.SphereGeometry(4, 20, 20);
let sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x7777ff, wireframe: true });
let sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.castShadow = true;
sphere.position.x = 20;
sphere.position.y = 4;
sphere.position.z = 2;
scene.add(sphere);

const geometry = new THREE.IcosahedronGeometry(3);
const material = new THREE.MeshLambertMaterial( { color: 0xffff00, wireframe: false } );
const icosahedron = new THREE.Mesh( geometry, material );
icosahedron.castShadow = true;
icosahedron.position.x = -20;
icosahedron.position.y = 4;
icosahedron.position.z = 2;
scene.add( icosahedron );

camera.position.x = -30;
camera.position.y = 40;
camera.position.z = 30;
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



    cube.rotation.x += 0.02;
    cube.rotation.y += 0.02;
    cube.rotation.z += 0.02;



    icosahedron.rotation.x += 0.02;

    step += 0.04;
    sphere.position.x = 20 + (10 * Math.cos(step));
    sphere.position.y = 2 + (10 * Math.abs(Math.sin(step)));

    renderer.render(scene, camera);
}


// ----------------------------------------------------------------

let addBtn = document.getElementById("add-shape");
let deleteBtn = document.getElementById("remove-shape");

let inputX = document.getElementById("pos-x");
let inputY = document.getElementById("pos-y");
let inputZ = document.getElementById("pos-z");

let inputSize = document.getElementById("size");

let typeFig = document.getElementById("shape-type");
let deleteShape = document.getElementById("shape-list");

addBtn.addEventListener("click", async () => {
    let geometry1;

    if (typeFig.value === "cube") {
        geometry1 = new THREE.BoxGeometry(inputSize.value, inputSize.value, inputSize.value);
    } else if (typeFig.value === "sphere") {
        geometry1 = new THREE.SphereGeometry(inputSize.value, 20, 20);
    } else if (typeFig.value === "icosahedron") {
        geometry1 = new THREE.IcosahedronGeometry(inputSize.value);
    }

    const material1 = new THREE.MeshLambertMaterial( { color: 0xffff00, wireframe: false } );
    const mesh = new THREE.Mesh( geometry1, material1 );
    mesh.castShadow = true;
    mesh.position.x = inputX.value;
    mesh.position.y = inputY.value;
    mesh.position.z = inputZ.value;

    mesh.userData.id = shapeIdCounter++;
    mesh.userData.type = typeFig.value;

    shapesSet.add(mesh);
    scene.add( mesh );

    await saveShape(mesh);
    await reloadSceneFromDb();

    const option = document.createElement("option");
    option.value = mesh.userData.id;
    option.textContent = `${mesh.userData.type} #${mesh.userData.id}`;
    deleteShape.appendChild(option);

})

deleteBtn.addEventListener("click", async () => {
    const selectedId = Number(deleteShape.value);

    if (!selectedId) {
        console.warn("Фигура для удаления не выбрана");
        return;
    }

    await deleteShapeFromDb(selectedId);
    await reloadSceneFromDb();

    for (const mesh of shapesSet) {
        if (mesh.userData.id === selectedId) {

            // 1. Удаляем из сцены
            scene.remove(mesh);

            // 2. Освобождаем память GPU
            mesh.geometry.dispose();
            mesh.material.dispose();

            // 3. Удаляем из Set
            shapesSet.delete(mesh);

            break;
        }
    }

    // 4. Удаляем option из select
    const optionToRemove = deleteShape.querySelector(
        `option[value="${selectedId}"]`
    );

    if (optionToRemove) {
        optionToRemove.remove();
    }
});

window.addEventListener('DOMContentLoaded', () => {
    reloadSceneFromDb();
});