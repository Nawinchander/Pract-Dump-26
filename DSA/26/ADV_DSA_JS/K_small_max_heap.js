const quality = [10, 20, 5, 15];
const wage = [70, 50, 30, 90];
const k = 2;


// Expected output: 105


/// Understanding the algorithm For each worker: \ [ratio = \frac{wage[i]}{quality[i]}\]

// Sort workers by ratio.



// Expected output: 105

// Understanding the algorithm For each worker: \[ ratio = \frac{wage[i]}{quality[i]} \]

// Sort workers by ratio.

// When considering a worker as the highest-ratio worker in a group, all other selected workers must be paid at that ratio.

// We maintain the K smallest quality values using a max heap.




function mincostToHireWorkers(quality, wage, k) {
    const workers = quality.map((q, i) => ({
        quality: q,
        ratio: wage[i] / q
    }));

    workers.sort((a, b) => a.ratio - b.ratio);

    // Max heap: largest quality at root
    const heap = [];
    let qualitySum = 0;
    let answer = Infinity;

    function push(value) {
        heap.push(value);

        let i = heap.length - 1;

        while (i > 0) {
            const p = Math.floor((i - 1) / 2);

            if (heap[p] >= heap[i]) break;

            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    }

    function pop() {
        const root = heap[0];
        const last = heap.pop();

        if (heap.length) {
            heap[0] = last;

            let i = 0;

            while (true) {
                let largest = i;
                const l = 2 * i + 1;
                const r = 2 * i + 2;

                if (
                    l < heap.length &&
                    heap[l] > heap[largest]
                ) largest = l;

                if (
                    r < heap.length &&
                    heap[r] > heap[largest]
                ) largest = r;

                if (largest === i) break;

                [heap[i], heap[largest]] =
                    [heap[largest], heap[i]];

                i = largest;
            }
        }

        return root;
    }

    for (const worker of workers) {
        push(worker.quality);
        qualitySum += worker.quality;

        if (heap.length > k) {
            qualitySum -= pop();
        }

        if (heap.length === k) {
            answer = Math.min(
                answer,
                qualitySum * worker.ratio
            );
        }
    }

    return answer;
}

console.log(mincostToHireWorkers( [10, 20, 5, 15], [70, 50, 30, 90], 2)
);


// Expected:
// 105


// Complexity
// - Time: \(O(n\log n)\)
// - Space: \(O(n+k)\)
// Interview follow-up: What happens if workers have different minimum hourly wages but the company also imposes a maximum salary budget?

// You would need to introduce an additional feasibility constraint.







