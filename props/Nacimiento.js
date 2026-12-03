
import * as THREE from "../js/three.module.js";

export default function Nacimiento({ x = 0, y = 0, z = 0 }) {

    var nacimiento = new THREE.Group();

    // MATERIALES
    var woodMat = new THREE.MeshStandardMaterial({ color: 0x7a4e28, roughness: 0.85 });
    var darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x543318, roughness: 0.9 });
    var strawMat = new THREE.MeshStandardMaterial({ color: 0xc29843, roughness: 1.0 });
    var skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.6 });
    var darkSkinMat = new THREE.MeshStandardMaterial({ color: 0x6e4730, roughness: 0.6 });
    var pineMat = new THREE.MeshStandardMaterial({ color: 0x15381e, roughness: 0.85 });
    var woolMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.9 });

    var goldMat = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        emissive: 0xaa7700,
        emissiveIntensity: 0.4,
        metalness: 0.7,
        roughness: 0.25
    });

    // ESTABLO: POSTES Y TECHO
    var leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 10.5, 0.55), woodMat);
    leftPillar.position.set(-8.5, 5.25, -1.5);
    leftPillar.castShadow = true;
    leftPillar.receiveShadow = true;
    nacimiento.add(leftPillar);

    var rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 10.5, 0.55), woodMat);
    rightPillar.position.set(8.5, 5.25, -1.5);
    rightPillar.castShadow = true;
    rightPillar.receiveShadow = true;
    nacimiento.add(rightPillar);

    var roof = new THREE.Mesh(new THREE.BoxGeometry(19, 0.55, 5.5), woodMat);
    roof.position.set(0, 10.7, -1.2);
    roof.rotation.x = 0.08;
    roof.castShadow = true;
    roof.receiveShadow = true;
    nacimiento.add(roof);

    // ESTRELLA DE BELÉN
    var starGroup = new THREE.Group();

    var starCenter = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.35), goldMat);

    var starConeTop = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.4, 4), goldMat);
    starConeTop.position.y = 0.9;
    starConeTop.scale.set(1, 1, 0.35);

    var starConeBottom = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.4, 4), goldMat);
    starConeBottom.position.y = -0.9;
    starConeBottom.rotation.z = Math.PI;
    starConeBottom.scale.set(1, 1, 0.35);

    var starConeLeft = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.1, 4), goldMat);
    starConeLeft.position.x = -0.75;
    starConeLeft.rotation.z = Math.PI / 2;
    starConeLeft.scale.set(1, 1, 0.35);

    var starConeRight = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.1, 4), goldMat);
    starConeRight.position.x = 0.75;
    starConeRight.rotation.z = -Math.PI / 2;
    starConeRight.scale.set(1, 1, 0.35);

    starGroup.add(starCenter, starConeTop, starConeBottom, starConeLeft, starConeRight);
    starGroup.position.set(0, 12.1, -1.2);
    nacimiento.add(starGroup);

    // VALLA TRASERA
    var plank1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.8, 0.25), darkWoodMat);
    plank1.position.set(-4.2, 3.4, -2.2);
    plank1.castShadow = true;
    plank1.receiveShadow = true;
    nacimiento.add(plank1);

    var plank2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.5, 0.25), darkWoodMat);
    plank2.position.set(-3.15, 2.75, -2.2);
    plank2.castShadow = true;
    plank2.receiveShadow = true;
    nacimiento.add(plank2);

    var plank3 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.2, 0.25), darkWoodMat);
    plank3.position.set(-2.1, 3.1, -2.2);
    plank3.castShadow = true;
    plank3.receiveShadow = true;
    nacimiento.add(plank3);

    var plank4 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.8, 0.25), darkWoodMat);
    plank4.position.set(-1.05, 2.9, -2.2);
    plank4.castShadow = true;
    plank4.receiveShadow = true;
    nacimiento.add(plank4);

    var plank5 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.2, 0.25), darkWoodMat);
    plank5.position.set(0, 2.6, -2.2);
    plank5.castShadow = true;
    plank5.receiveShadow = true;
    nacimiento.add(plank5);

    var plank6 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.6, 0.25), darkWoodMat);
    plank6.position.set(1.05, 2.8, -2.2);
    plank6.castShadow = true;
    plank6.receiveShadow = true;
    nacimiento.add(plank6);

    var plank7 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.0, 0.25), darkWoodMat);
    plank7.position.set(2.1, 3.0, -2.2);
    plank7.castShadow = true;
    plank7.receiveShadow = true;
    nacimiento.add(plank7);

    var plank8 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.4, 0.25), darkWoodMat);
    plank8.position.set(3.15, 2.7, -2.2);
    plank8.castShadow = true;
    plank8.receiveShadow = true;
    nacimiento.add(plank8);

    var plank9 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 6.4, 0.25), darkWoodMat);
    plank9.position.set(4.2, 3.2, -2.2);
    plank9.castShadow = true;
    plank9.receiveShadow = true;
    nacimiento.add(plank9);

    // PESEBRE
    var mangerGroup = new THREE.Group();

    var cribBase = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.65, 1.3), woodMat);
    cribBase.position.y = 0.325;
    cribBase.castShadow = true;
    cribBase.receiveShadow = true;
    mangerGroup.add(cribBase);

    var hayBed = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.25, 1.0), strawMat);
    hayBed.position.y = 0.72;
    hayBed.castShadow = true;
    hayBed.receiveShadow = true;
    mangerGroup.add(hayBed);

    var blanket = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.32, 0.55),
        new THREE.MeshStandardMaterial({ color: 0xfaf6ee, roughness: 0.5 })
    );
    mangerGroup.add(blanket);

    mangerGroup.position.set(0, 0, 0.8);
    nacimiento.add(mangerGroup);

    // MARÍA
    var mary = new THREE.Group();

    var maryBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.05, 3.0, 16),
        new THREE.MeshStandardMaterial({ color: 0x8c2d2d, roughness: 0.75 })
    );
    maryBody.position.y = 1.5;
    maryBody.castShadow = true;
    maryBody.receiveShadow = true;
    mary.add(maryBody);

    var maryMantle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 2.2, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x1d4e6e, roughness: 0.7 })
    );
    maryMantle.position.set(-0.25, 1.75, 0.2);
    maryMantle.rotation.z = 0.08;
    maryMantle.castShadow = true;
    mary.add(maryMantle);

    var maryHead = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 18), skinMat);
    maryHead.position.y = 3.45;
    maryHead.castShadow = true;
    mary.add(maryHead);

    var maryVeil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.56, 0.42, 16),
        new THREE.MeshStandardMaterial({ color: 0x1d4e6e, roughness: 0.65 })
    );
    maryVeil.position.y = 3.85;
    maryVeil.castShadow = true;
    mary.add(maryVeil);

    mary.position.set(-2.4, 0, 0.3);
    mary.rotation.y = 0.45;
    nacimiento.add(mary);

    // JOSÉ
    var joseph = new THREE.Group();

    var josephBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.05, 5.4, 16),
        new THREE.MeshStandardMaterial({ color: 0x8c3b1b, roughness: 0.75 })
    );
    josephBody.position.y = 2.7;
    josephBody.castShadow = true;
    josephBody.receiveShadow = true;
    joseph.add(josephBody);

    var josephMantle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 3.9, 0.65),
        new THREE.MeshStandardMaterial({ color: 0xe0d5c1, roughness: 0.7 })
    );
    josephMantle.position.set(-0.25, 3.1, 0.2);
    josephMantle.rotation.z = 0.08;
    josephMantle.castShadow = true;
    joseph.add(josephMantle);

    var josephHead = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 18), skinMat);
    josephHead.position.y = 5.85;
    josephHead.castShadow = true;
    joseph.add(josephHead);

    var josephStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 6.2, 10), darkWoodMat);
    josephStaff.position.set(0.85, 3.1, 0.35);
    josephStaff.rotation.z = -0.06;
    josephStaff.castShadow = true;
    joseph.add(josephStaff);

    joseph.position.set(1.6, 0, -0.6);
    joseph.rotation.y = -0.35;
    nacimiento.add(joseph);

    // REY MAGO 1 - GASPAR
    var kingLeft = new THREE.Group();

    var kingLeftBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.05, 5.5, 16),
        new THREE.MeshStandardMaterial({ color: 0x6e2c23, roughness: 0.75 })
    );
    kingLeftBody.position.y = 2.75;
    kingLeftBody.castShadow = true;
    kingLeftBody.receiveShadow = true;
    kingLeft.add(kingLeftBody);

    var kingLeftMantle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 4.0, 0.65),
        new THREE.MeshStandardMaterial({ color: 0xf2e6cf, roughness: 0.7 })
    );
    kingLeftMantle.position.set(-0.25, 3.2, 0.2);
    kingLeftMantle.rotation.z = 0.08;
    kingLeftMantle.castShadow = true;
    kingLeft.add(kingLeftMantle);

    var kingLeftHead = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 18), skinMat);
    kingLeftHead.position.y = 5.95;
    kingLeftHead.castShadow = true;
    kingLeft.add(kingLeftHead);

    var kingLeftHat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.56, 0.42, 16),
        new THREE.MeshStandardMaterial({ color: 0xd9c7a3, roughness: 0.65 })
    );
    kingLeftHat.position.y = 6.35;
    kingLeftHat.castShadow = true;
    kingLeft.add(kingLeftHat);

    var giftBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.55, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x1b8a7a, roughness: 0.35 })
    );
    giftBox.position.set(0.75, 2.5, 0.55);
    giftBox.castShadow = true;
    kingLeft.add(giftBox);

    kingLeft.position.set(-6.2, 0, 0.2);
    kingLeft.rotation.y = 0.65;
    nacimiento.add(kingLeft);

    // REY MAGO 2 - BALTASAR
    var kingMidRight = new THREE.Group();

    var kingMidBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.05, 3.45, 16),
        new THREE.MeshStandardMaterial({ color: 0xe6c35c, roughness: 0.75 })
    );
    kingMidBody.position.y = 1.725;
    kingMidBody.castShadow = true;
    kingMidBody.receiveShadow = true;
    kingMidRight.add(kingMidBody);

    var kingMidMantle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 2.5, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x8c5a1e, roughness: 0.7 })
    );
    kingMidMantle.position.set(-0.25, 2.0, 0.2);
    kingMidMantle.rotation.z = 0.08;
    kingMidMantle.castShadow = true;
    kingMidRight.add(kingMidMantle);

    var kingMidHead = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 18), darkSkinMat);
    kingMidHead.position.y = 3.9;
    kingMidHead.castShadow = true;
    kingMidRight.add(kingMidHead);

    var kingMidHat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.56, 0.42, 16),
        new THREE.MeshStandardMaterial({ color: 0x2e7d6b, roughness: 0.65 })
    );
    kingMidHat.position.y = 4.3;
    kingMidHat.castShadow = true;
    kingMidRight.add(kingMidHat);

    kingMidRight.position.set(4.6, 0, 0.6);
    kingMidRight.rotation.y = -0.75;
    nacimiento.add(kingMidRight);

    // REY MAGO 3 - MELCHOR
    var kingFarRight = new THREE.Group();

    var kingFarBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.05, 5.6, 16),
        new THREE.MeshStandardMaterial({ color: 0x2b4c59, roughness: 0.75 })
    );
    kingFarBody.position.y = 2.8;
    kingFarBody.castShadow = true;
    kingFarBody.receiveShadow = true;
    kingFarRight.add(kingFarBody);

    var kingFarMantle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 4.0, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x7a2626, roughness: 0.7 })
    );
    kingFarMantle.position.set(-0.25, 3.25, 0.2);
    kingFarMantle.rotation.z = 0.08;
    kingFarMantle.castShadow = true;
    kingFarRight.add(kingFarMantle);

    var kingFarHead = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 18), skinMat);
    kingFarHead.position.y = 6.05;
    kingFarHead.castShadow = true;
    kingFarRight.add(kingFarHead);

    var kingFarHat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.56, 0.42, 16),
        new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.65 })
    );
    kingFarHat.position.y = 6.45;
    kingFarHat.castShadow = true;
    kingFarRight.add(kingFarHat);

    kingFarRight.position.set(7.2, 0, 0.4);
    kingFarRight.rotation.y = -0.65;
    nacimiento.add(kingFarRight);

    // PASTOR
    var shepherd = new THREE.Group();

    var shepherdBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.05, 3.1, 16),
        new THREE.MeshStandardMaterial({ color: 0xc98a36, roughness: 0.75 })
    );
    shepherdBody.position.y = 1.55;
    shepherdBody.castShadow = true;
    shepherdBody.receiveShadow = true;
    shepherd.add(shepherdBody);

    var shepherdMantle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 2.2, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x6e4722, roughness: 0.7 })
    );
    shepherdMantle.position.set(-0.25, 1.8, 0.2);
    shepherdMantle.rotation.z = 0.08;
    shepherdMantle.castShadow = true;
    shepherd.add(shepherdMantle);

    var shepherdHead = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 18), skinMat);
    shepherdHead.position.y = 3.55;
    shepherdHead.castShadow = true;
    shepherd.add(shepherdHead);

    var shepherdStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 6.2, 10), darkWoodMat);
    shepherdStaff.position.set(0.85, 3.1, 0.35);
    shepherdStaff.rotation.z = -0.06;
    shepherdStaff.castShadow = true;
    shepherd.add(shepherdStaff);

    shepherd.position.set(-8.6, 0, 2.2);
    shepherd.rotation.y = 0.75;
    nacimiento.add(shepherd);

    // OVEJA 1
    var sheepOne = new THREE.Group();

    var sheepOneBody = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), woolMat);
    sheepOneBody.scale.set(1.35, 0.85, 0.95);
    sheepOneBody.position.y = 0.48;
    sheepOneBody.castShadow = true;
    sheepOne.add(sheepOneBody);

    var sheepOneHead = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), woolMat);
    sheepOneHead.position.set(-0.72, 0.68, 0);
    sheepOneHead.castShadow = true;
    sheepOne.add(sheepOneHead);

    sheepOne.position.set(-4.2, 0, 2.5);
    sheepOne.rotation.y = 0.3;
    nacimiento.add(sheepOne);

    // OVEJA 2
    var sheepTwo = new THREE.Group();

    var sheepTwoBody = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), woolMat);
    sheepTwoBody.scale.set(1.35, 0.85, 0.95);
    sheepTwoBody.position.y = 0.88;
    sheepTwo.add(sheepTwoBody);

    var sheepTwoHead = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), woolMat);
    sheepTwoHead.position.set(0.72, 1.18, 0);
    sheepTwo.add(sheepTwoHead);

    var legGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.55, 8);

    var leg1 = new THREE.Mesh(legGeo, darkSkinMat);
    leg1.position.set(-0.35, 0.275, 0.25);
    sheepTwo.add(leg1);

    var leg2 = new THREE.Mesh(legGeo, darkSkinMat);
    leg2.position.set(-0.35, 0.275, -0.25);
    sheepTwo.add(leg2);

    var leg3 = new THREE.Mesh(legGeo, darkSkinMat);
    leg3.position.set(0.35, 0.275, 0.25);
    sheepTwo.add(leg3);

    var leg4 = new THREE.Mesh(legGeo, darkSkinMat);
    leg4.position.set(0.35, 0.275, -0.25);
    sheepTwo.add(leg4);

    sheepTwo.position.set(2.6, 0, 2.4);
    sheepTwo.rotation.y = -0.4;
    nacimiento.add(sheepTwo);

    // PINO 1
    var treeLeft = new THREE.Group();

    var trunkLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.32, 1.0, 10), darkWoodMat);
    trunkLeft.position.y = 0.5;
    trunkLeft.castShadow = true;
    treeLeft.add(trunkLeft);

    var coneLeft1 = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.4, 12), pineMat);
    coneLeft1.position.y = 1.8;
    coneLeft1.castShadow = true;
    treeLeft.add(coneLeft1);

    var coneLeft2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 12), pineMat);
    coneLeft2.position.y = 2.95;
    coneLeft2.castShadow = true;
    treeLeft.add(coneLeft2);

    var coneLeft3 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.4, 12), pineMat);
    coneLeft3.position.y = 4.1;
    coneLeft3.castShadow = true;
    treeLeft.add(coneLeft3);

    treeLeft.position.set(-10.8, 0, -2.5);
    treeLeft.scale.setScalar(1.15);
    nacimiento.add(treeLeft);

    // PINO 2
    var treeBack = new THREE.Group();

    var trunkBack = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.32, 1.0, 10), darkWoodMat);
    trunkBack.position.y = 0.5;
    trunkBack.castShadow = true;
    treeBack.add(trunkBack);

    var coneBack1 = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.4, 12), pineMat);
    coneBack1.position.y = 1.8;
    coneBack1.castShadow = true;
    treeBack.add(coneBack1);

    var coneBack2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 12), pineMat);
    coneBack2.position.y = 2.95;
    coneBack2.castShadow = true;
    treeBack.add(coneBack2);

    var coneBack3 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.4, 12), pineMat);
    coneBack3.position.y = 4.1;
    coneBack3.castShadow = true;
    treeBack.add(coneBack3);

    treeBack.position.set(2.8, 2.2, -3.5);
    treeBack.scale.setScalar(1.35);
    nacimiento.add(treeBack);

    // POSICIÓN DEL NACIMIENTO
    nacimiento.position.set(x, y, z);

    return nacimiento;
}
