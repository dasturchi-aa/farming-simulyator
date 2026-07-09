import * as THREE from "three";
import { camera } from "./scene.js";
import { tractor } from "../vehicles/tractor.js";

const offset = new THREE.Vector3(0, 6, -10);

export function updateCamera() {

    if (!tractor) return;

    // Kameraning traktor ortidagi pozitsiyasi
    const targetPosition = offset.clone();

    targetPosition.applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        tractor.rotation.y
    );

    targetPosition.add(tractor.position);

    // Yumshoq harakat
    camera.position.lerp(targetPosition, 0.08);

    // Traktorga qarash
    camera.lookAt(
        tractor.position.x,
        tractor.position.y + 2,
        tractor.position.z
    );
}