
 window.onload = init;
 
 function init(){

    view = new View();
    model = new Model();
    controller = new Controller(model, view);

    canvas = document.getElementById("viewport");
    ctx = this.canvas.getContext("2d");

    run(ctx, controller, 0.1);

 }

function run(ctx, controller, delta){
    // ✅ better, but not perfect (more on that shortly)
    requestAnimationFrame(() => {
        controller.update(mouseX, mouseY, delta);
        controller.draw(ctx);
        run(ctx, controller, delta);
    });
}
