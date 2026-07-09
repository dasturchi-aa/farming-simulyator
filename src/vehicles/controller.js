import { tractor } from "./tractor.js";

const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

let speed = 0;

export function updateTractor() {

    if (!tractor) return;

    // Gaz
    if (keys["w"]) speed += 0.003;

    // Orqaga
    if (keys["s"]) speed -= 0.003;

    // Tormoz
    speed *= 0.98;

    // Maksimal tezlik
    speed = Math.max(-0.15, Math.min(0.15, speed));

    // Burilish
    if (keys["a"]) tractor.rotation.y += 0.03;

    if (keys["d"]) tractor.rotation.y -= 0.03;

    tractor.position.x += Math.sin(tractor.rotation.y) * speed;

    tractor.position.z += Math.cos(tractor.rotation.y) * speed;
}