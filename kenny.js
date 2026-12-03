
import * as THREE from "../js/three.module.js";

export default function Kenny({ x = 0, y = 0, z = 0 }) {

    var kenny = new THREE.Group();

    // MATERIALES
    var orangeMat = new THREE.MeshBasicMaterial({ color: 0xf25c05 });
    var brownMat = new THREE.MeshBasicMaterial({ color: 0x5c361d });
    var skinMat = new THREE.MeshBasicMaterial({ color: 0xf7d2a8 });
    var whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    var blackMat = new THREE.MeshBasicMaterial({ color: 0x111111 });

    // ZAPATOS
    var shoes = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.35, 1.8),
        blackMat
    );
    shoes.position.set(0, 0.175, 0.1);
    kenny.add(shoes);

    // PANTALONES
    var pants = new THREE.Mesh(
        new THREE.CylinderGeometry(1.45, 1.5, 1.1, 20),
        orangeMat
    );
    pants.position.set(0, 0.85, 0);
    kenny.add(pants);

    // CUERPO
    var torso = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 1.85, 2.5, 24),
        orangeMat
    );
    torso.position.set(0, 2.5, 0);
    kenny.add(torso);

    // CIERRE
    var zipper = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 2.2, 0.1),
        blackMat
    );
    zipper.position.set(0, 2.35, 1.62);
    zipper.rotation.x = -0.18;
    kenny.add(zipper);

    // BRAZO IZQUIERDO
    var armLeft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.55, 2.1, 16),
        orangeMat
    );
    armLeft.position.set(-1.85, 2.55, 0);
    armLeft.rotation.z = -0.35;
    kenny.add(armLeft);

    // GUANTE IZQUIERDO
    var gloveLeft = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 16, 16),
        brownMat
    );
    gloveLeft.position.set(-2.2, 1.6, 0.15);
    kenny.add(gloveLeft);

    var thumbLeft = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 12),
        brownMat
    );
    thumbLeft.position.set(-1.75, 1.75, 0.45);
    kenny.add(thumbLeft);

    // BRAZO DERECHO
    var armRight = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.55, 2.1, 16),
        orangeMat
    );
    armRight.position.set(1.85, 2.55, 0);
    armRight.rotation.z = 0.35;
    kenny.add(armRight);

    // GUANTE DERECHO
    var gloveRight = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 16, 16),
        brownMat
    );
    gloveRight.position.set(2.2, 1.6, 0.15);
    kenny.add(gloveRight);

    var thumbRight = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 12),
        brownMat
    );
    thumbRight.position.set(1.75, 1.75, 0.45);
    kenny.add(thumbRight);

    // CAPUCHA EXTERIOR
    var hoodOuter = new THREE.Mesh(
        new THREE.SphereGeometry(2.65, 28, 28),
        orangeMat
    );
    hoodOuter.position.set(0, 5.65, 0);
    kenny.add(hoodOuter);

    // BORDE CAFÉ DE LA CAPUCHA
    var hoodInnerBrown = new THREE.Mesh(
        new THREE.SphereGeometry(1.85, 24, 24),
        brownMat
    );
    hoodInnerBrown.scale.set(1.0, 1.05, 0.45);
    hoodInnerBrown.position.set(0, 5.65, 1.75);
    kenny.add(hoodInnerBrown);

    // CARA
    var face = new THREE.Mesh(
        new THREE.SphereGeometry(1.38, 24, 24),
        skinMat
    );
    face.scale.set(0.95, 1.15, 0.35);
    face.position.set(0, 5.65, 2.18);
    kenny.add(face);

    // OJO IZQUIERDO
    var eyeLeft = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 20, 20),
        whiteMat
    );
    eyeLeft.scale.set(0.85, 1.15, 0.25);
    eyeLeft.position.set(-0.46, 5.75, 2.6);
    eyeLeft.rotation.z = -0.15;
    kenny.add(eyeLeft);

    var pupilLeft = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 12),
        blackMat
    );
    pupilLeft.position.set(-0.42, 5.75, 2.74);
    kenny.add(pupilLeft);

    // OJO DERECHO
    var eyeRight = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 20, 20),
        whiteMat
    );
    eyeRight.scale.set(0.85, 1.15, 0.25);
    eyeRight.position.set(0.46, 5.75, 2.6);
    eyeRight.rotation.z = 0.15;
    kenny.add(eyeRight);

    var pupilRight = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 12),
        blackMat
    );
    pupilRight.position.set(0.42, 5.75, 2.74);
    kenny.add(pupilRight);

    // CORDÓN IZQUIERDO
    var stringLeft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8),
        blackMat
    );
    stringLeft.position.set(-0.14, 3.85, 2.35);
    stringLeft.rotation.z = -0.15;
    stringLeft.rotation.x = -0.25;
    kenny.add(stringLeft);

    // CORDÓN DERECHO
    var stringRight = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8),
        blackMat
    );
    stringRight.position.set(0.14, 3.85, 2.35);
    stringRight.rotation.z = 0.15;
    stringRight.rotation.x = -0.25;
    kenny.add(stringRight);

    // POSICIÓN DEL PERSONAJE
    kenny.position.set(x, y, z);

    return kenny;
}
