import { loader } from "../engine/loader.js";
import { scene } from "../engine/scene.js";

export let tractor;

loader.load("/models/tractor.glb", (gltf) => {

    tractor = gltf.scene;

    tractor.scale.set(1, 1, 1);

    tractor.position.set(0, 0, 0);

    scene.add(tractor);

    console.log("🚜 Tractor loaded");

});