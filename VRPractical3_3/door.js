class Door {
    constructor(x,y,z, scale){
        this.scale = scale;
    this.x = x * this.scale;
    this.y = y;
    this.z = z * this.scale;
    this.clicked = false;
    this.opacity = 1;
    this.dopacity = -0.01;
    this.obj = document.createElement("a-entity");
    
    this.wall = document.createElement("a-box")

    this.wall.setAttribute("color","#ffffff");
    this.wall.setAttribute("height", 3)
    this.wall.setAttribute("width", this.scale);
    this.wall.setAttribute("depth", this.scale)
    this.wall.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    this.wall.setAttribute("src", "#backroomsWallpaper")
    this.wall.setAttribute("repeat", "1 2")
    this.wall.setAttribute("material", "shader", "phong")
    this.board = document.createElement("a-box")
    this.board.setAttribute("color", "#636232");
    this.board.setAttribute("height", 0.1);
    this.board.setAttribute("width", this.scale*1.05);
    this.board.setAttribute("depth", this.scale*1.05)
    this.board.setAttribute("position",{x:this.x,y:this.y-1,z:this.z});
    this.board.setAttribute("material", "shader", "phong")

    this.obj.append(this.wall)
    //this.obj.append(this.board)

    this.board = document.createElement("a-box")
    scene.append(this.obj);

    this.wall.addEventListener("click", ()=>{
        if (collectedBottles >= totalBottles) {
            this.clicked = true;
        }
    })
  }

  update() {
    if (this.clicked) {
        this.opacity += this.dopacity;
        this.wall.setAttribute("opacity", this.opacity);
    }
  }
}