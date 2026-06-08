import Bowerman from "../Classes/Bowerman";


test("correct create", () => {
	const result = new Bowerman("Name");

	expect(result).toEqual({
		level: 1,
		attack: 25,
		defence: 25,
		health: 100,
		_type: "Bowman",
		_name: "Name",
	});
});

