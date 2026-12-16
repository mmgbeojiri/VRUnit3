class AlmondWater {
    constructor(x, z) {
        this.obj = document.createElement("a-entity")
        this.cylinder = document.createElement("a-cylinder");
        this.cylinder.setAttribute("height", "4")
        this.cylinder.setAttribute("color", "yellow")
        this.sphere = document.createElement("a-sphere");
        this.sphere.setAttribute("color", "yellow")
        this.sphere.setAttribute("position", "0 2 0")
        this.cap = document.createElement("a-cylinder");
        this.cap.setAttribute("color", "cyan");
        this.cap.setAttribute("position", "0 2.75 0")
        this.cap.setAttribute("radius", "0.5")


        this.obj.append(this.sphere)
        this.obj.append(this.cylinder)
        this.obj.append(this.cap)
        this.obj.setAttribute("position", `${x} 1.4 ${z}`)
        this.obj.setAttribute("scale", "0.1 0.1 0.1")
        scene.append(this.obj)
    }
}