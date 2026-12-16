/* Note
   Feel free to use classes from past classwork and practical activities.  You may also create new classes.  
   If you wish to use objects from Unit 1, you can use cloneNode( ) to duplicate them.  As an added bonus you 
   can also incorporate classes that have animations integrated into them. 
*/

/* Challenge 1
   Add appropriate classes to use as objects in your maze.  Choose characters to represent these objects and 
   position them in the maze.   In Challenge 3 and 4, you will generate the maze along with any other object 
   you chose to put in the maze.  Get Creative!
*/

let Raytracing = false;

let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "---x------x---x------------------x",
  "x--x---x----x---x--xxxxxx---xx---x",
  "x--x---xxxxxxxxxx------xo---x----x",
  "x--x---x---x--x-x---x-------x----x",
  "x------x---x----x------x----x----x",
  "xxxx---x---xxx---------xx-xxxx---x",
  "xo-xxxxxx-xx-xxx-----x--x----x-x-x",
  "x--x-o----xx------x-----x--o-x-x-x",
  "x--xxxxxx-xx--xx--x--x--x----xxx-x",
  "x--------------xo-x-xxx-x--------x",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene, camera;
let dartList = [];
let lightList = [];
let waterList = [];
let scale = 2;
let clickDebounce = false;
let totalBottles = 0;
let collectedBottles = 0;
let score_text;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  score_text = document.querySelector("#score");

  if (Raytracing) {
    ambientLight = document.createElement("a-light");
    ambientLight.setAttribute("type", "ambient");
    ambientLight.setAttribute("color", "#222");
    scene.append(ambientLight);
  }
  for(let y = 0; y < maze.length; y++){
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
   let row = maze[y];

   for (let x = 0; x < row.length; x++) {
    new Carpet(x, 0, y, scale);
    new Ceiling(x, 3, y, scale, (y*row.length + x))
    if (row[x] == "x") {
      new Wall(x, 1.5, y, scale);
    }
    if(row[x] == "o") {
      totalBottles++;
      waterList.push(new AlmondWater(x, y, scale))
      console.log("made almond water at ", x, y)
    }
   }

   window.addEventListener("click", (event)=>{
    if (event.button === 0) { // Left Click Only
    if (clickDebounce) {
      clickDebounce = false;
      dartList.push(new Dart());
  }
    }
   }) 

   window.addEventListener("mousedown", ()=>{
    clickDebounce = false;
   }) 
   window.addEventListener("mouseup", ()=>{
    clickDebounce = true;
   }) 
  
  setTimeout(loop,100)
    /* Challenge 4
       Make an appropriate decision based on the characters you chose to enter 
       in the maze.  Create an instance of the corresponding object.
    */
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

function loop() {
  score_text.setAttribute("value", `Almond Water: ${collectedBottles} / ${totalBottles}`)
  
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

     window.requestAnimationFrame(loop)
  }

  


function lightLoop() {


}