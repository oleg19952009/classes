import Undead from "../Classes/Undead";


test("correct create", () => {
	const result = new Undead("Name");

	expect(result).toEqual({
		level: 1,
		attack: 25,
		defence: 25,
		health: 100,
		_type: "Undead",
		_name: "Name",
	});
});

