
class Ceiling {
  constructor(x,y,z, scale, id){
          this.scale = scale;
          this.break = false;
    this.x = x * this.scale;
    this.y = y;
    this.z = z * this.scale;
    this.id = id;
    


    this.obj = document.createElement("a-entity");
    this.bigtile = document.createElement("a-box")
    this.bigtile.setAttribute("color","#7c7742");
    this.bigtile.setAttribute("height", 0.05)
    this.bigtile.setAttribute("width", this.scale);
    this.bigtile.setAttribute("depth", this.scale);

    this.smalltile = document.createElement("a-box")
    this.smalltile.setAttribute("color","#f3e8b4");
    if (this.id % 9 == 0){
      this.smalltile.setAttribute("material", "color","#f9f9f7");
      this.smalltile.setAttribute("material", "emissive", "#f9f9f7")
      this.smalltile.setAttribute("material", "emissiveIntensity", "1")
      this.light = document.createElement("a-light");
      this.light.setAttribute("intensity", "1")
      this.light.setAttribute("position",{x:0, y:-0.2, z:0});
      
      this.light.setAttribute("type", "point")
      this.light.setAttribute("distance", 9)
      if (Raytracing) {
        this.obj.append(this.light)
      }
      lightList.push(this)
    } else {
      this.smalltile.setAttribute("src", "#tile")

    }
    this.smalltile.setAttribute("height", 0.1)
    this.smalltile.setAttribute("width", this.scale*0.95);
    this.smalltile.setAttribute("depth", this.scale*0.95);

    this.bigtile.setAttribute("material", "shader", "phong")
    this.smalltile.setAttribute("material", "shader", "phong")
    this.obj.append(this.bigtile)
    this.obj.append(this.smalltile)

    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    scene.append(this.obj);

    

  }

  update() {
    if (this.break) {
        this.smalltile.setAttribute("material", "emissiveIntensity", 0)
        this.smalltile.setAttribute("material", "color", "#000")

        if (Raytracing) {
          this.light.setAttribute("intensity", "0")
          this.light.object3D.y = -50
        }
    }
  }
}