// Example: Testing different search algorithms
// Purpose: Compare linear vs binary search performance

// Sample data
const data = Array.from({ length: 1000 }, (_, i) => i);
const target = 742;

// Linear Search
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// Binary Search (requires sorted array)
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  
  return -1;
}

// Performance comparison
console.log('🧪 Search Algorithm Comparison\n');

console.time('Linear Search');
const linearResult = linearSearch(data, target);
console.timeEnd('Linear Search');
console.log(`Found at index: ${linearResult}\n`);

console.time('Binary Search');
const binaryResult = binarySearch(data, target);
console.timeEnd('Binary Search');
console.log(`Found at index: ${binaryResult}\n`);

// Verify results match
console.log(`Results match: ${linearResult === binaryResult ? '✅' : '❌'}`);

// Run this file with: node logic-spikes/algorithms/search-example.js
