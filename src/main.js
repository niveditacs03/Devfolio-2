import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

//set scene - initialize
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight,0.1,1000);

//initialize renderer and its size
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

//cube
const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({color:0x48A5A8 });
const cube = new THREE.Mesh(geometry,material);

scene.add(cube);

//add position of cube
camera.position.x=0;
camera.position.y=0;
camera.position.z=5;

//setting up the animation
function animate(time)
{   
    //render scene
    renderer.render(scene,camera);
    
    //spinnning cube
    cube.rotation.x = time / 100;
    cube.rotation.y = time / 100;
}

//render in a loop
renderer.setAnimationLoop(animate);