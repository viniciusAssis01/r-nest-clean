import { WatchedList } from "./watched-list";

class NumberWatchedList extends WatchedList<number> {
	compareItems(a: number, b: number): boolean {
		return a === b;
	}
}

describe("watched list", () => {
	it("should be able to create a watched lista with initial items", () => {
		const list = new NumberWatchedList([1, 2, 3]);

		expect(list.currentItems).toHaveLength(3);
	});

	it("should be able to add new items to the list", () => {
		const list = new NumberWatchedList([1, 2, 3]);

		list.add(4);

		expect(list.currentItems).toHaveLength(4);
		expect(list.getNewItems()).toEqual([4]);
	});

	it("should be able to remove items from the list", () => {
		const list = new NumberWatchedList([1, 2, 3]);

		list.remove(2);

		expect(list.currentItems).toHaveLength(2);
		expect(list.getRemovedItems()).toEqual([2]);
	});

	it("should be able to add even if it was removed before", () => {
		const list = new NumberWatchedList([1, 2, 3]);

		list.remove(2);
		list.add(2);
		//como removemos e adicionamos de volta o removedItems e newItems devem ser vazios.

		expect(list.currentItems).toHaveLength(3);
		expect(list.getRemovedItems()).toEqual([]);
		expect(list.getNewItems()).toEqual([]);
	});

	it("should be able to remove even if it was added before", () => {
		const list = new NumberWatchedList([1, 2, 3]);

		list.add(4);
		list.remove(4);
		//como removemos e adicionamos de volta o removedItems e newItems devem ser vazios.

		expect(list.currentItems).toHaveLength(3);
		expect(list.getRemovedItems()).toEqual([]);
		expect(list.getNewItems()).toEqual([]);
	});

	it("should be able to update watched list items", () => {
		const list = new NumberWatchedList([1, 2, 3]);

		//o método update compara os items do array passado para ele com o array initial, e ele identifica quais foram os itens removidos e quais foram os itens adicionados.
		list.update([1, 3, 5]);

		expect(list.getRemovedItems()).toEqual([2]);
		expect(list.getNewItems()).toEqual([5]);
	});
});
