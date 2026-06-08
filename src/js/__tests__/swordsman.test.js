import Swordsman from "../Classes/Swordsman";

test("correct create", () => {
	const result = new Swordsman("Name");

	expect(result).toEqual({
		level: 1,
		attack: 40,
		defence: 10,
		health: 100,
		_type: "Swordsman",
		_name: "Name",
	});
});

