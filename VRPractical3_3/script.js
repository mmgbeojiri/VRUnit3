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

let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "---x------x---x------------------x",
  "x--x---x----x---x--xxxxxx---xx---x",
  "x--x---xxxxxxxxxx------x----x----x",
  "x--x---x---x--x-x---x-------x----x",
  "x------x---x----x------x----x----x",
  "xxxx---x---xxx---------xx-xxxx---x",
  "x--xxxxxx-xx-xxx-----x--x----x-x-x",
  "x--x------xx------x-----x----x-x-x",
  "x--xxxxxx-xx--xx--x--x--x----xxx-x",
  "x--------------x--x-xxx-x--------x",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene, camera;
let dartList = [];
let lightList = [];
let scale = 2;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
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
   }

   window.addEventListener("click", (event)=>{
    if (event.button === 0) { // Left Click Only
    dartList.push(new Dart());
    }
   }) 
  
  //setTimeout(100)
  setInterval(loop, 100)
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
  for (let dart of dartList) {
    if (dart.delete == false) {
    dart.fly();
    for (let light of lightList) {
      if(light.delete == false){
      //console.log(distance(light.querySelector("a-box"), dart.obj))
      if (distance(light.obj.querySelector("a-box"), dart.obj) < 10) {
        light.turnOff()
        console.log("ouch")

        light.delete = true;
        dart.delete = true;
        
      }
    }
    }
    }
  }

  
}

function lightLoop() {


}