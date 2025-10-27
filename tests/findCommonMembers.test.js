const findCommonMembers = require("../utils/findCommonMembers");

test("returns common members", () => {
  expect(findCommonMembers([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
});

test("returns empty array when no common members", () => {
  expect(findCommonMembers([1, 2], [3, 4])).toEqual([]);
});

test("handles empty arrays", () => {
  expect(findCommonMembers([], [])).toEqual([]);
});
