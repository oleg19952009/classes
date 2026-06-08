import Zombie from "../Classes/Zombie";


test("correct create", () => {
	const result = new Zombie("Name");

	expect(result).toEqual({
		level: 1,
		attack: 40,
		defence: 10,
		health: 100,
		_type: "Zombie",
		_name: "Name",
	});
});

