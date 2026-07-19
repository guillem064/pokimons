class Controller{
    constructor(model, view){
        this.model = model;
        this.view = view;
    }

    update(mouseX, mouseY, delta){
        this.view.update(mouseX, mouseY)
        this.model.update(delta)
    }
    
    draw(ctx){
        this.view.draw(ctx)
    }
}

