class View{
    constructor(){
        this.buttons = []
    }

    update(mouseX, mouseY){
        this.buttons.forEach(function (item, index) {
            item.update(mouseX, mouseY)
        });
    }

    draw(ctx){
        this.buttons.forEach(function (item, index) {
            item.draw(ctx)
        });
    }
    
    add_button(button){
        this.buttons.push(button)
    }
}