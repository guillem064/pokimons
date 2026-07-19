class Button{
    constructor(x, y, width, height, text, action, base_color, highlight_color){
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.text = text
        this.action = action
        this.highlighted = false
        this.base_color = base_color
        this.highlight_color = highlight_color
    }  

    draw(ctx){
        ctx.fillStyle = this.highlighted ? this.highlight_color : this.base_color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText(this.text, this.x + 10, this.y + 30);
    }

    update(mouseX, mouseY){
        if (mouseX >= this.x && mouseX <= this.x + this.width &&
            mouseY >= this.y && mouseY <= this.y + this.height) {
            this.highlighted = true;
        } else {
            this.highlighted = false;
        }
    }  
}