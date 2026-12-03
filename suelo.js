import * as THREE from "../js/three.module.js";

export default function Suelo({ x, y, z }) {

    var suelo = new THREE.Group();

    // SUELO PRINCIPAL AMPLIO
    var geometrySuelo = new THREE.PlaneGeometry(66, 40);

    var groundPlane = new THREE.Mesh(
        geometrySuelo,
        sandMat
    );

    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.position.set(0, 0, 0);
    groundPlane.receiveShadow = true;
    suelo.add(groundPlane);

    // BASE INFERIOR
    var geometryBase = new THREE.BoxGeometry(66, 0.9, 40);

    var groundBase = new THREE.Mesh(
        geometryBase,
        darkRockMat
    );

    groundBase.position.set(0, -0.46, 0);
    groundBase.receiveShadow = true;
    suelo.add(groundBase);

    // POSICIÓN DEL OBJETO COMPLETO
    suelo.position.set(x, y, z);

    return suelo;
}