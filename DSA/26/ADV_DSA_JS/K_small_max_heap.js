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







