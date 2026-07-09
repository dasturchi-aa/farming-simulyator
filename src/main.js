import "./style.css";

import { scene, camera, renderer } from "./engine/scene.js";

import "./world/ground.js";
import "./vehicles/tractor.js";
import { updateTractor } from "./vehicles/controller.js";
import { updateCamera } from "./engine/camera.js";

function animate(){

  requestAnimationFrame(animate);

  renderer.render(scene,camera);
  updateTractor();
  updateCamera();


  renderer.render(scene, camera);

}

animate();