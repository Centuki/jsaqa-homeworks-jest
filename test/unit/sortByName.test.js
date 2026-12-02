const sorting = require("../../app");

describe("Books names test suit", () => {
	describe("sortByName", () => {
		it("Should sort book names in ascending order", () => {
			const inputBooks = [
				"Гарри Поттер",
				"Властелин Колец",
				"Волшебник изумрудного города",
			];
			const expectedBooks = [
				"Властелин Колец",
				"Волшебник изумрудного города",
				"Гарри Поттер",
			];

			const actualBooks = sorting.sortByName(inputBooks);

			expect(actualBooks).toEqual(expectedBooks);
		});

		it("Should keep equal book names without changes", () => {
			const inputBooks = ["Гарри Поттер", "Гарри Поттер"];
			const expectedBooks = ["Гарри Поттер", "Гарри Поттер"];

			const actualBooks = sorting.sortByName(inputBooks);

			expect(actualBooks).toEqual(expectedBooks);
		});
	});
});