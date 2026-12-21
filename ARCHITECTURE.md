
# JavaScript Event Loop Architecture

## 1. Synchronous Execution
JavaScript executes synchronous code line by line using the Call Stack. Functions are added to the stack when called and removed when completed.

## 2. Asynchronous Execution
Some operations, such as timers and network requests, are handled asynchronously. Node.js uses its runtime facilities, including the event loop and operating-system resources, to manage these operations.

## 3. Promises
Promises represent the eventual success or failure of asynchronous operations. async/await provides a readable way to work with Promises.

## 4. Microtask Queue
Promise callbacks (.then, .catch, .finally) and await continuations are scheduled as microtasks. Microtasks are processed after the current synchronous execution completes.

## 5. Macrotasks (Tasks)
Callbacks from setTimeout and other event-loop task sources are processed as tasks. In Node.js, timers, I/O callbacks and other phases are managed through the Node.js event loop.

## 6. Execution Example

    console.log("Start");

    setTimeout(() => console.log("Timeout"), 0);

    Promise.resolve().then(() => console.log("Promise"));

    console.log("End");

Output:

    Start
    End
    Promise
    Timeout

Explanation:
- Start and End execute synchronously.
- setTimeout schedules a timer callback.
- Promise.then schedules a microtask.
- After synchronous execution, the Promise microtask runs.
- The timer callback runs when its timer is eligible and the event loop processes it.

## Conclusion
The Event Loop allows JavaScript to handle asynchronous operations without blocking the main JavaScript execution thread. Promises, microtasks, callbacks and the event loop work together to manage execution.
