
class Carpet {
      constructor(x,y,z, scale){
          this.scale = scale;
    this.x = x * this.scale;
    this.y = y;
    this.z = z * this.scale;
    
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","#e7e3ab");
    this.obj.setAttribute("height", 0.1)
        this.obj.setAttribute("width", this.scale);
    this.obj.setAttribute("depth", this.scale)
    this.obj.setAttribute("src", "#carpet")
    this.obj.setAttribute("repeat", "1 1")
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    this.obj.setAttribute("material", "shader", "phong")
    scene.append(this.obj);

  }
}