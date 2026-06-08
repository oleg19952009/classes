import Magician from "../Classes/Magician";

test("correct create", () => {
	const result = new Magician("Name");

	expect(result).toEqual({
		level: 1,
		attack: 10,
		defence: 40,
		health: 100,
		_type: "Magician",
		_name: "Name",
	});
});

