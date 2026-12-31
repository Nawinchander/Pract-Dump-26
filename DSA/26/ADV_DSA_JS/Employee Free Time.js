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


function employeeFreeTime(schedule) {
    const intervals = schedule.flat();

    intervals.sort((a, b) => a[0] - b[0]);

    const merged = [];

    for (const [start, end] of intervals) {
        if (
            !merged.length ||
            start > merged[merged.length - 1][1]
        ) {
            merged.push([start, end]);
        } else {
            merged[merged.length - 1][1] =
                Math.max(
                    merged[merged.length - 1][1],
                    end
                );
        }
    }

    const freeTime = [];

    for (let i = 1; i < merged.length; i++) {
        const previousEnd = merged[i - 1][1];
        const currentStart = merged[i][0];

        if (previousEnd < currentStart) {
            freeTime.push([
                previousEnd,
                currentStart
            ]);
        }
    }

    return freeTime;
}

console.log(employeeFreeTime([ [[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]));



// Complexity
// - Time: \(O(N\log N)\)
// - Space: \(O(N)\)
// Practical application: Meeting schedulers, resource availability, server maintenance windows.






