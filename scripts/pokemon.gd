extends Node
class_name Pokemon

var atk
var def
var hp
var spe
var tipus
var atacs
var vida_actual

# Called when the node enters the scene tree for the first time.
func _ready() -> void:
	pass # Replace with function body.

func accio(atac, pok_def) -> void:
	atacs[atac].atacar(self, pok_def)

func load(atk, def, hp, spe, tipus, atacs):
	self.atk=atk
	self.def=def
	self.hp=hp
	self.spe=spe
	self.tipus=tipus
	self.atacs=atacs
	self.vida_actual=hp

# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
	pass
