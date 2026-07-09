import * as THREE from "three";

export const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87CEEB);

// Camera
export const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);



// Renderer
export const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(window.devicePixelRatio);

renderer.shadowMap.enabled = true;

document.body.appendChild(renderer.domElement);

// Sun
const sun = new THREE.DirectionalLight(0xffffff, 2);

sun.position.set(30, 40, 20);

sun.castShadow = true;

scene.add(sun);

// Ambient
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

// Resize
window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});