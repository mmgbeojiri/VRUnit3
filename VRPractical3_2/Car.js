class Car {
    constructor(x,y,z) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.obj = document.querySelector(".car").cloneNode(true)
        this.r = 0;
        this.zr = 0;
        this.dzr = 0;
        this.dr = 0;
        this.rotate = false;
        this.obj.setAttribute("position", `${this.x} ${this.y} ${this.z}`)
        scene.append(this.obj);

        this.obj.addEventListener("click", ()=> {
            this.r += (Math.random()-0.5)*90;
            this.zr += (Math.random()-0.5)*90;

        }) 
    }
    
    loop() {
        this.dr = (0 - this.r ) / 8;
        this.dzr = (0 - this.zr ) / 8;

        this.r += this.dr
        this.zr += this.dzr;
        this.obj.setAttribute("rotation", `${this.r} 0 ${this.zr}`)

    }


}