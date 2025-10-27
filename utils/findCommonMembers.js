function findCommonMembers(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return [];
  const set1 = new Set(arr1);
  const result = arr2.filter((x) => set1.has(x));
  return [...new Set(result)];
}

module.exports = findCommonMembers;
