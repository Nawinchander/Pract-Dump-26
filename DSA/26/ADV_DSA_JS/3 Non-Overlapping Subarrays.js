/// Maximum Sum of 3 Non-Overlapping Subarrays

// Practical scenario
//Imagine you're analyzing website traffic. You have daily visitor counts and need to identify three non-overlapping campaign periods, each containing exactly k consecutive days.

// Find the three starting positions that maximize total visitors.

// Input
// const nums = [1, 2, 1, 2, 6, 7, 5, 1];
// const k = 2;


// Expected output: [0, 3, 5]



// The three selected windows:
// [1, 2] = 3
// [2, 6] = 8
// [7, 5] = 12

// Total = 23


// Approach
// 1. Calculate every window sum using sliding window.
// 2. Build a left array storing the best window ending at or before each position.
// 3. Build a right array storing the best window starting at or after each position.
// 4. Enumerate the middle window and combine the best left and right windows.

// JavaScript solution







