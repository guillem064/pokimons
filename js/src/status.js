class Status {
    constructor(name, duration, out_mod, in_mod, probability, damage){
        this.name = name    
        this.duration = duration
        this.out_mod = out_mod
        this.in_mod = in_mod
        this.probability = probability
        this.damage = damage
        this.turn = 0
    }

    update_in(damage){
        var rng = Math.random()
        if (rng < this.probability){
            return damage * this.in_mod
        }
    }
    
    update_out(damage){
        var rng = Math.random()
        if (rng < this.probability){
            return damage * this.out_mod
        }
    }

    update_turn(){

        this.turn += 1
        if (this.turn >= this.duration){
            return null
        }else{
            rng = Math.random()
            if (rng < this.probability){
                return this.damage
            }else{
                return 0
            }
        }

}