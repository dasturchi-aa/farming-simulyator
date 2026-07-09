import * as THREE from "three";

import { scene } from "../engine/scene.js";

const ground = new THREE.Mesh(

    new THREE.PlaneGeometry(500,500),

    new THREE.MeshStandardMaterial({

        color:0x5d8a3d

    })

);

ground.rotation.x = -Math.PI/2;

ground.receiveShadow = true;

scene.add(ground);