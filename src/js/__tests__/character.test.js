import Character from "../Classes/Character";


test.each([123, true, null, [], { name: "Петр" }, undefined])("Имя", (name) => {
	expect(() => new Character(name)).toThrow("Имя должно быть строкой");
});



test("name '1'", () => {
	expect(() => new Character("1", 'Daemon')).toThrow(
		"длина имени должна быть больше от 2 до 10 символов"
	);
});
test("name '12345678910'", () => {
	expect(() => new Character("12345678910", 'Daemon')).toThrow(
		"длина имени должна быть больше от 2 до 10 символов"
	);
});



test("create without type", () => {
	expect(() => new Character("Test")).toThrow(
		"тип персонажа должен быть строкой"
	);
});

test("create without allowed type", () => {
	expect(() => new Character("Test", "typ")).toThrow(
		"тип персонажа не известен"
	);
});
test("get name", () => {
	expect(new Character("Test Name", "Daemon").name).toBe("Test Name");
});
test("get type", () => {
	expect(new Character("Name", "Daemon").type).toBe("Daemon");
});