// Practical scenario
// You have multiple employees and their working schedules.

// You need to find the common free-time intervals when everyone is available.


// Input

const schedule = [
    [[1, 3], [6, 7]],
    [[2, 4]],
    [[2, 5], [9, 12]]
];


// Expected output:

[
    [5, 6],
    [7, 9]
]


// Approach
// 1. Flatten all employee schedules.
// 2. Sort intervals by starting time.
// 3. Merge overlapping working intervals.
// 4. Find the gaps between merged intervals.

// JavaScript solution






