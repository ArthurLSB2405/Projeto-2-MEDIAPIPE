import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';

const scene = new THREE.Scene(); // o ambiente
scene.background = new THREE.Color(0x169EC7); //cor do "céu"

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//-------------------------------- CARRO --------------------------------
var car_tam = 2.5;

//Parte de baixo do carro
const formato = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00008B }); // o material standard precisa de luz
const carroceria = new THREE.Mesh(formato, material);
carroceria.scale.set(2, 1, car_tam);
//Parte de cima do carro
const carroceria1 = new THREE.Mesh(formato, material);
carroceria1.position.y = 0.75;
carroceria1.scale.set(2, 1, 1);

//Formatação dos Pneus

var pos_y = -0.5;

const forma_pneu = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 128);
const mat_pneu = new THREE.MeshBasicMaterial({ color: 0x757575 });
function criarPneu(x, z) {
  const pneu = new THREE.Mesh(forma_pneu, mat_pneu);
  pneu.position.set(x, pos_y, z);
  pneu.rotation.x = Math.PI / 2;
  pneu.rotation.z = Math.PI / 2;
  return pneu;
}


const form_farol = new THREE.PlaneGeometry(0.4, 0.3);
const mat_farol = new THREE.MeshBasicMaterial({ color: 0xDE1A00});
const farolD = new THREE.Mesh(form_farol, mat_farol);
const farolE = new THREE.Mesh(form_farol, mat_farol);
farolD.position.z = (car_tam/2) + 0.01;
farolD.position.x = -0.75;
farolE.position.z = (car_tam/2) + 0.01;
farolE.position.x = 0.75;

const form_pisca = new THREE.PlaneGeometry(0.2, 0.3);
const mat_pisca = new THREE.MeshBasicMaterial({ color: 0xEDFF00});
const piscaD = new THREE.Mesh(form_pisca, mat_pisca);
const piscaE = new THREE.Mesh(form_pisca, mat_pisca);
piscaD.position.z = (car_tam/2) + 0.011;
piscaD.position.x = -0.65;
piscaE.position.z = (car_tam/2) + 0.011;
piscaE.position.x = 0.65;

const carro = new THREE.Group();
carro.add(carroceria); //adicionando o cubo para o grupo
carro.add(carroceria1);
carro.add(farolD);
carro.add(farolE);
carro.add(piscaD);
carro.add(piscaE);
carro.add(
  criarPneu(-0.9, -0.65),
  criarPneu(0.9, -0.65),
  criarPneu(-0.9, 0.65),
  criarPneu(0.9, 0.65)
);
scene.add(carro);

//-------------------------------- TERRENO --------------------------------
const form_terra = new THREE.PlaneGeometry(1000, 1000);
const mat_terra = new THREE.MeshBasicMaterial({color: 0x228B22});
const terra = new THREE.Mesh(form_terra, mat_terra);
terra.rotation.x = -Math.PI/2;
terra.position.y = pos_y - 0.4;

const estrada = new THREE.Group();

var larg_pista = 12;

const form_pista = new THREE.PlaneGeometry(larg_pista, 1000);
const mat_pista = new THREE.MeshBasicMaterial({color: 0x000000});
const pista = new THREE.Mesh(form_pista, mat_pista);
pista.rotation.x = -Math.PI/2;
pista.position.y = pos_y - 0.36;

//Configuração da calaçada
var larg_calc = 3;
const form_calc = new THREE.PlaneGeometry(larg_calc, 1000);
const mat_calc = new THREE.MeshBasicMaterial({ color: 0x555555});
const calcadaD = new THREE.Mesh(form_calc, mat_calc);
const calcadaE = new THREE.Mesh(form_calc, mat_calc);
calcadaD.rotation.x = -Math.PI/2;
calcadaE.rotation.x = -Math.PI/2;
calcadaD.position.y = pos_y - 0.355;
calcadaE.position.y = pos_y - 0.355;
calcadaD.position.x = (larg_pista/2) + 1;
calcadaE.position.x = -(larg_pista/2) - 1;

scene.add(calcadaD);
scene.add(calcadaE);

const form_faixa = new THREE.PlaneGeometry(0.3, 2);
const mat_faixa = new THREE.MeshBasicMaterial({color: 0xFFFFFF});
for (let i = -495; i < 500; i += 5) {
  const faixa = new THREE.Mesh(form_faixa, mat_faixa);

  faixa.rotation.x = -Math.PI / 2;
  faixa.position.y = pos_y - 0.35;
  faixa.position.z = i;

  estrada.add(faixa);
}



estrada.add(pista)
scene.add(estrada);
scene.add(terra);

//-------------------------------- MUROS --------------------------------
const form_muro = new THREE.BoxGeometry(1, 4, 1000);
const mat_muro = new THREE.MeshBasicMaterial({ color: 0xE1FF00 });

const muroD = new THREE.Mesh(form_muro, mat_muro);
const muroE = new THREE.Mesh(form_muro, mat_muro);

muroD.position.set((larg_pista / 2) + larg_calc, pos_y, 0);
muroE.position.set(-(larg_pista / 2) - larg_calc, pos_y, 0);

scene.add(muroD);
scene.add(muroE);

// Bounding boxes dos muros (fixas, não mudam)
const boxMuroD = new THREE.Box3().setFromObject(muroD);
const boxMuroE = new THREE.Box3().setFromObject(muroE);
const muros = [boxMuroD, boxMuroE];

//-------------------------------- COLETÁVEIS --------------------------------
const form_moedas = new THREE.CylinderGeometry(0.5, 0.5, 0.1, 128);
const mat_moedas = new THREE.MeshBasicMaterial({ color: 0xFFD700 });

const posicoesMoedas = [ //local das moedas
    new THREE.Vector3(0, 0, -25),
    new THREE.Vector3(3, 0, -50),
    new THREE.Vector3(-3, 0, -75),
    new THREE.Vector3(0, 0, -100),
    new THREE.Vector3(3, 0, -125),
];

const moedas = posicoesMoedas.map(pos => {
    const moeda = new THREE.Mesh(form_moedas, mat_moedas);// cria a moeda
    moeda.position.copy(pos); // posiciona a moeda
    scene.add(moeda);
    moeda.rotation.x = -Math.PI / 2;
    return moeda;
});
  
let coletados = 0;
const contadorEl = document.createElement("div");
contadorEl.style.position = "fixed";
contadorEl.style.top = "20px";
contadorEl.style.left = "20px";
contadorEl.style.color = "white";
contadorEl.style.fontSize = "24px";
contadorEl.style.fontFamily = "Arial";
contadorEl.textContent = "Moedas: 0";
document.body.appendChild(contadorEl);

//-------------------------------- MOVIMENTOS --------------------------------
const keys = {};

document.addEventListener("keydown", (event) => {
  keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});


const velocidadeMax = 0.2;
const aceleracao = 0.0125;
const atrito = 0.01;
const velocidadeGiro = 0.02;

let velocidadeAtual = 0;

let velocidade = 0;

//-------------------------------- MOVENET --------------------------------
const video = document.createElement("video");
video.style.position = "fixed";
video.style.bottom = "20px";
video.style.right = "20px";
video.style.width = "200px";
video.style.borderRadius = "10px";
video.style.border = "2px solid white";
video.style.zIndex = "999";
document.body.appendChild(video);

let inclinacao = 0;
let acelerarPose = false;
let rePose = false;
let detector;

async function iniciarMoveNet() {
    detector = await poseDetection.createDetector(
        poseDetection.SupportedModels.MoveNet,
        { modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING }
    );

    const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240 }
    });
    video.srcObject = stream;
    video.play();

    detectarPose();
}

let ultimaDeteccao = 0;

async function detectarPose() {
    requestAnimationFrame(detectarPose);

    if (video.readyState < 2) return;

    const agora = performance.now();
    if (agora - ultimaDeteccao < 100) return;
    ultimaDeteccao = agora;

    const poses = await detector.estimatePoses(video);

    if (poses.length > 0) {
        const keypoints = poses[0].keypoints;

        const ombroE = keypoints[5];
        const ombroD = keypoints[6];
        const quadrilE = keypoints[11];
        const quadrilD = keypoints[12];

        if (ombroE.score > 0.3 && ombroD.score > 0.3) {
            const diffOmbro = ombroE.y - ombroD.y;
            if (diffOmbro > 15) {
                inclinacao = -1;
            } else if (diffOmbro < -15) {
                inclinacao = 1;
            } else {
                inclinacao = 0;
            }
        }

        const ombroMedio = (ombroE.y + ombroD.y) / 2;
        acelerarPose = ombroMedio > 180;  // ombros = acelera
        rePose = ombroMedio < 178;        // ombros muito abaixo = ré ("longe")
        console.log("ombroMedio:", ombroMedio, "rePose:", rePose);
        if (poses.length > 0) {
            const keypoints = poses[0].keypoints;
            console.log("inclinacao:", inclinacao, "acelerarPose:", acelerarPose);
        }
    }
}

iniciarMoveNet();

const offset = new THREE.Vector3(0, 3, 8);
function animate() {
    requestAnimationFrame(animate);

    // aceleração
    if (keys["w"]) {
        velocidadeAtual -= aceleracao;
    }
    // ré
    if (keys["s"]) {
        velocidadeAtual += aceleracao;
    }
    // limite
    velocidadeAtual = Math.max(-0.5, Math.min(velocidadeAtual, velocidadeMax));

    // atrito
    if (!keys["w"] && !keys["s"]) {
        if (velocidadeAtual > 0) {
            velocidadeAtual -= atrito;
            if (velocidadeAtual < 0) velocidadeAtual = 0;
        }
        if (velocidadeAtual < 0) {
            velocidadeAtual += atrito;
            if (velocidadeAtual > 0) velocidadeAtual = 0;
        }
    }

    // direção
// direção por teclado ou pose
if (keys["a"] || inclinacao === -1) {
    carro.rotation.y -= velocidadeGiro * velocidadeAtual;
}
if (keys["d"] || inclinacao === 1) {
    carro.rotation.y += velocidadeGiro * velocidadeAtual;
}

// aceleração por pose
// aceleração por pose
if (acelerarPose) {
    velocidadeAtual -= aceleracao;
}
if (rePose) {
    velocidadeAtual += aceleracao;
}

// direção por pose (só funciona se estiver em movimento)
    if (inclinacao === -1) {
        carro.rotation.y -= velocidadeGiro * velocidadeAtual;
    }
    if (inclinacao === 1) {
        carro.rotation.y += velocidadeGiro * velocidadeAtual;
    }

    // salva posição antes de mover
    const posicaoAnterior = carro.position.clone();
    const rotacaoAnterior = carro.rotation.y;
    // movimento
    carro.position.x += Math.sin(carro.rotation.y) * velocidadeAtual;
    carro.position.z += Math.cos(carro.rotation.y) * velocidadeAtual;

    // colisão
    const boxCarro = new THREE.Box3().setFromObject(carro);

    for (const boxMuro of muros) {
        if (boxCarro.intersectsBox(boxMuro)) {
            carro.position.copy(posicaoAnterior);
            carro.rotation.y = rotacaoAnterior;
            velocidadeAtual = 0;
            break;
        }
    }

    // coleta de cubos
    const tamanhoMoeda = new THREE.Vector3(0.8, 0.8, 0.8); // caixa da coleta

    for (let i = moedas.length - 1; i >= 0; i--) {
        if (!moedas[i].visible) continue;

        const boxMoeda = new THREE.Box3();
        boxMoeda.setFromCenterAndSize(moedas[i].position, tamanhoMoeda); // fica invisível

        if (boxCarro.intersectsBox(boxMoeda)) {
            moedas[i].visible = false;
            coletados++;
            contadorEl.textContent = `Moedas: ${coletados}`;
        }
    }
    // câmera
    const offsetRotacionado = offset.clone();
    offsetRotacionado.applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        carro.rotation.y
    );

    camera.position.copy(
        carro.position.clone().add(offsetRotacionado)
    );

    camera.lookAt(carro.position);
    renderer.render(scene, camera);
}

animate(); 