class Rectangle{
    constructor(width, height){
        this.width =  width
        this.height = height
    }
    findArea(){
        let area = this.height * this.width
        console.log("Area of the rectangle:" + area)
    }

}

let r = new Rectangle(10, 20) 
r.findArea()