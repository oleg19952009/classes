import Daemon from "../Classes/Daemon";

test("correct create", () => {
	const result = new Daemon("Name");

	expect(result).toEqual({
		level: 1,
		attack: 10,
		defence: 40,
		health: 100,
		_type: "Daemon",
		_name: "Name",
	});
});

