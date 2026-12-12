console.log('app.js version: 22');
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {FontLoader} from 'three/addons/loaders/FontLoader.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,0.1,100),r=new THREE.WebGLRenderer({antialias:true});