const urlParams = new URLSearchParams(window.location.search);
let Raytracing = urlParams.get('raytracing') === 'true';
// This Code allows us to access the raytracing site without editing variables
//let Raytracing = false;

let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "d--x------x---x------------------x",
  "x--x---x----x---x--xxxxxx---xx---x",
  "x--x---xxxxxxxxxx------xo---x----x",
  "x--x---x---x--x-x---x-------x----x",
  "x------x-s-x----x------x----x----x",
  "xxxx---x---xxx---------xx-xxxx---x",
  "xo-xxxxxx-xx-xxx-----x--x----x-x-x",
  "x--x-o----xx------x-----x--o-x-x-x",
  "x--xxxxxx-xx--xx--x--x--x----xxx-x",
  "x--------------xo-x-xxx-x--------x",
  "xxxxxxxxxxx----x--------xxxxxx-xxx",
  "x------x-------x--xxx---x----x-x-x",
  "x--------------x-----------------x",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];


let scene, camera;
let dartList = [];
let lightList = [];
let waterList = [];
let doorlist = [];
let scale = 2;
let aiming = false;
let jumping = false;
let jump_y = 0;
let jump_yvel = 0;
let jump_yaccel = -1
let gun;
let reloading = false;
let reloadSequence=0;
let magSize = 10;
let bulletsLeftInMag = magSize;

let lastTime = null;
let deltaTime = 0;

let clickDebounce = false;
let totalBottles = 0;
let collectedBottles = 0;
let score_text;
let ammo_text;
let bobInput = 0;
let keysPressed = [];

let regularFOV = 85;
let adsFOV = 50;

let targetCameraFOV = 85;
let cameraFOV = 85

let sprinting = false;



window.addEventListener("DOMContentLoaded", function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  score_text = document.querySelector("#score");
  ammo_text = document.querySelector("#ammo")
  gun = document.querySelector("#gun");
  cube = document.querySelector("#rotation");

  if (Raytracing) {
    ambientLight = document.createElement("a-light");
    ambientLight.setAttribute("type", "ambient");
    ambientLight.setAttribute("color", "#222");
    scene.append(ambientLight);
  }
  new Carpet(0, 0, 0, maze[0].length, maze.length, scale);
  new Ceiling(0, 3, 0, maze[0].length, maze.length, scale);
  for(let y = 0; y < maze.length; y++){
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
   let row = maze[y];

   for (let x = 0; x < row.length; x++) {
    new CeilingLight(x, 3, y, scale, (y*row.length + x))
    if (row[x] == "x") {
      new Wall(x, 1.5, y, scale);
    }
    if(row[x] == "o") {
      totalBottles++;
      waterList.push(new AlmondWater(x, y, scale))
      console.log("made almond water at ", x, y)
    }
    if (row[x] == "d") { // the DORE.
      doorlist.push(new Door(x, 1.5, y, scale)); //should only really be one door but this is a good way to do it if you want multiple doors
    }
    if (row[x] == "s") { // starting position
      camera.setAttribute("position", {x:x*scale, y:1.3, z:y*scale})
    }
   }

   window.addEventListener("click", (event)=>{
    if (event.button === 0) { // Left Click Only
    if (clickDebounce) {
      clickDebounce = false;
      if (bulletsLeftInMag > 0 && !reloading) {
        bulletsLeftInMag--;
      dartList.push(new Dart());
      if (dartList.length > 5) {
        dartList.shift().obj.remove()
      }
    }
  }
    }
   }) 

   window.addEventListener("mousedown", (event) => {
    if (event.button === 2) {
      aiming = true;
      gun.setAttribute("src", "gun_aiming.png")
      gun.style.right = "50%"
      gun.style.transform = "translateX(55.5%)"
      gun.style.height = "55%"
      targetCameraFOV = adsFOV;
    }
   })
   window.addEventListener("mouseup", (event) => {
    if (event.button === 2) {
      aiming = false;
      gun.setAttribute("src", "gun.png")
      gun.style.right = "1rem"
      gun.style.transform = "translateX(0%)"
      gun.style.height = "50%"
      targetCameraFOV = regularFOV;
    }
   })

   // trick i learned from game development
   window.addEventListener("keydown", (e) => {
    keysPressed[e.key.toLowerCase()] = true;
   })
   window.addEventListener("keyup", (e) => {
    keysPressed[e.key.toLowerCase()] = false;
   })

   window.addEventListener("mousedown", ()=>{
    clickDebounce = false;
   }) 
   window.addEventListener("mouseup", ()=>{
    clickDebounce = true;
   }) 
  
    setTimeout(loop,500)
  

}
})

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}

function loop(timestamp) {
  score_text.setAttribute("value", `Almond Water: ${collectedBottles} / ${totalBottles}`)
  ammo_text.setAttribute("value", `Ammo: ${bulletsLeftInMag} / inf`)

  if (lastTime == null) {
    lastTime = timestamp;
  }

  if (timestamp - lastTime > 0) {
   deltaTime = timestamp - lastTime;
   //deltaTime /= 1000 // milisceonds
  }
  lastTime = timestamp;

  //console.log(deltaTime)
  for (let dart of dartList) {
    dart.fly();
    for (let light of lightList) {
      if (distance(dart.obj, light.obj) < 1) {
        light.break = true;
        console.log("light broken")
        
      }
      light.update();
     }
      
  }

  for (let water of waterList) {
    water.update();
    if (distance(water.obj, camera) < 1) {
      if (!water.collected) {

        collectedBottles++;
        water.collected = true;
      }
    }
  }
  for (let door of doorlist) {
    door.update();
  }

  if (!jumping) {
    let append = 0; // local variable
    if (keysPressed["w"]) {
      append =  deltaTime * 1/2400;
    }
    else if (keysPressed["s"]) {
      append = -deltaTime * 1/2400;
    }
    else if (keysPressed["a"]) {
      append = deltaTime * 1/2000;
    }
    else if (keysPressed["d"]) {
      append -= deltaTime * 1/2000;
    }

  

    if (sprinting) {
      bobInput += append*2; 
    } else {
      bobInput += append;
    }

  }

  if (keysPressed["shift"] == true) {
    camera.setAttribute('wasd-controls', 'acceleration', 100);
    sprinting = true;
  } else {
    camera.setAttribute('wasd-controls', 'acceleration', 50);
    sprinting = false;

  }

  if (keysPressed[" "]) {
    if (!jumping) {
      jumping = true;
    jump_yvel = 1.5;
    //console.log("trying to jump")
  }
  }

  if (keysPressed["r"]) {
    reloadSequence = 60; 
    reloading = true;
  }
  if (reloadSequence > 0) {
    reloadSequence -= 0.1 * deltaTime/10;
  } else {
    if (reloading) {
      reloading = false;
      console.log("finisheds reloading")
      bulletsLeftInMag = magSize // refill
    }
    reloadSequence = 0;
  };

  //console.log(reloadSequence)

  gun.style.rotate = `${10*(Math.abs(reloadSequence-30)-30)}deg`
  gun.style.bottom = 180*(Math.abs(reloadSequence-30)-30)
  

  camera.object3D.position.y = 1.3 + 0.3*Math.abs(Math.sin(bobInput))

  jump_y += jump_yvel * deltaTime/2400;
  jump_yvel += jump_yaccel * deltaTime/2400;

  //console.log(jump_y)
  if (jump_y < 0) {
    jump_y = 0
    jump_yvel = 0;
    jumping = false;
    
  }
  camera.object3D.position.y += jump_y
 

  cameraFOV += (targetCameraFOV - cameraFOV)/100

  camera.setAttribute("fov", cameraFOV)


     window.requestAnimationFrame(loop)
  }

  


