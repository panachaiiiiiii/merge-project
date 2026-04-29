import { merge } from "../src/merge";

describe("merge", () => {
  test("merge 3 arrays correctly", () => {
    const c1 = [1, 4, 7];
    const c2 = [10, 5, 2]; // descending
    const c3 = [3, 6, 9];

    expect(merge(c1, c2, c3))
      .toEqual([1,2,3,4,5,6,7,9,10]);
  });

  test("handles empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("single source", () => {
    expect(merge([1,2,3], [], [])).toEqual([1,2,3]);
  });

  test("duplicates", () => {
    expect(merge([1,2], [5,2], [2,3]))
      .toEqual([1,2,2,2,3,5]);
  });
});