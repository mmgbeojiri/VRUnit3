let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let time_text, balls = [], t = 60;

/* Challenge 3
   Create a variable to store score and set it to 0. 
   Create a variable to store the reference to the <a-text> for 
   displaying the score created in Challenge 1
*/ 
let score = 0;
let score_text;
let camera;
let cameraObject;
let theta= 0;
window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  time_text = document.getElementById("time");
  camera = document.getElementById("camera")
  cameraObject = document.getElementById("cameraObject")
  
  // Challenge 4: Assign the variable to the <a-text> for displaying the score
  score_text = document.getElementById("score");

  for(let i = 0;i < 10; i++){
    let x = rnd(-10,10);
    let y = rnd(5,15);
    let z = rnd(-10,10);

    balls.push(new Ball(x,y,z));
  }
  countdown();
  loop();
})

function countdown(){
  time_text.setAttribute("value",`Time: ${t}`);
  t--;
  setTimeout(countdown,1000);
}

function loop(){
  // Challenge 5:  Display the score in the HUD
  score_text.setAttribute("value", `Score: ${score}`);
  for(let ball of balls){
    ball.move();
  }
  theta = cameraObject.getAttribute("rotation").y
  camera.object3D.rotation.x += (-camera.object3D.rotation.x) / 8 ;
  camera.object3D.rotation.z += (-camera.object3D.rotation.z) / 8 ;

  window.requestAnimationFrame(loop);
}

// Challenge 6 is in the Ball class

window.addEventListener("click", function () {
  console.log(camera.object3D.rotation.y)

    console.log(Math.cos(theta), Math.sin(theta))
    camera.object3D.rotation.x += 0.25 * Math.cos(theta);
    camera.object3D.rotation.z += 0.25 * Math.sin(theta);
  
}) 