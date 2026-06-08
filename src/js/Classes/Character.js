export default class Character {
	constructor(name, type, health, level, attack, defence) {
		this.name = name;
		this.type = type;
		this.health = 100;
		this.level = 1;
		this.attack = attack;
		this.defence = defence;
	}
	get name() {
		return this._name;
	}
	set name(name) {

		if (typeof name !== "string") {
			throw new Error("Имя должно быть строкой");
		}

		let lengthName = name.trim().length;

		if (lengthName < 2 || lengthName > 10) {
			throw new Error("длина имени должна быть больше от 2 до 10 символов");
		}
		this._name = name;
	}
	get type() {
		return this._type;
	}
	set type(type) {
		if (typeof type !== "string") {
			throw new Error("тип персонажа должен быть строкой");
		}

		const personTypes = [
			"Bowman",
			"Swordsman",
			"Magician",
			"Daemon",
			"Undead",
			"Zombie",
		];

		if (!personTypes.includes(type)) {
			throw new Error("тип персонажа не известен");
		}

		this._type = type;
	}


}
