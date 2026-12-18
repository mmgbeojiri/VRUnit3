
class Carpet {
      constructor(x, y, z, width, depth, scale){
          this.scale = scale;
    this.x = x * this.scale;
    this.y = y;
    this.z = z * this.scale;
    this.width = width * scale;
    this.depth = depth * scale;
    
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","#e7e3ab");
    this.obj.setAttribute("height", 0.1)
        this.obj.setAttribute("width", this.width);
    this.obj.setAttribute("depth", this.depth)
    this.obj.setAttribute("src", "#carpet")
    this.obj.setAttribute("repeat", `${this.width} ${this.depth}`)
    this.obj.setAttribute("position",{x:this.x + Math.ceil(this.width/2) - (this.scale/2),
      y:this.y,
      z:this.z + Math.floor(this.depth/2) - (this.scale/2)});
    this.obj.setAttribute("material", "shader", "phong")
    scene.append(this.obj);

  }
}