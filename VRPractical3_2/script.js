let scene;
let car;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

  car = new Car(0, 1, -5)
      
  backroomsWall = new Wall(-2, 1.5, -5, 1)

  loop();
})


function loop(){

  car.loop()
  backroomsWall.loop()
    
  window.requestAnimationFrame(loop);
}