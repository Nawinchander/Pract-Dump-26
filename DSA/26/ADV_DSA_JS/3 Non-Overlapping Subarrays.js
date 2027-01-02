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


function maxSumOfThreeSubarrays(nums, k) {
    const n = nums.length;
    const windowSum = [];

    let sum = 0;

    for (let i = 0; i < n; i++) {
        sum += nums[i];

        if (i >= k) {
            sum -= nums[i - k];
        }

        if (i >= k - 1) {
            windowSum.push(sum);
        }
    }

    const m = windowSum.length;

    const left = new Array(m);
    const right = new Array(m);

    let best = 0;

    for (let i = 0; i < m; i++) {
        if (windowSum[i] > windowSum[best]) {
            best = i;
        }

        left[i] = best;
    }

    best = m - 1;

    for (let i = m - 1; i >= 0; i--) {
        if (windowSum[i] >= windowSum[best]) {
            best = i;
        }

        right[i] = best;
    }

    let answer = [];
    let maxTotal = -Infinity;

    for (
        let middle = k;
        middle < m - k;
        middle++
    ) {
        const l = left[middle - k];
        const r = right[middle + k];

        const total =
            windowSum[l] +
            windowSum[middle] +
            windowSum[r];

        if (total > maxTotal) {
            maxTotal = total;
            answer = [l, middle, r];
        }
    }

    return answer;
}

console.log( maxSumOfThreeSubarrays( [1, 2, 1, 2, 6, 7, 5, 1], 2)
);


// Complexity - Time: \(O(n)\) - Space: \(O(n)\)
// Interview follow-up: How would you generalize this to select M non-overlapping subarrays instead of exactly three?

// Hint: Use DP with the number of selected windows as an additional state.




