class Tipus{
    constructor(nom, debilitats) {
        this.nom = nom;
        this.debilitats = debilitats;
    }

    get_mod(tipus){
        ret = 1;
        tipus.forEach(function (item, index) {
            if (this.debilitats.keys().includes(item.name)){
                ret *= this.debilitats[item.name]
            }
        });
        return ret;
    }
    
}