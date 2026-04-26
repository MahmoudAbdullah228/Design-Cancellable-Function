# Design Cancellable Function

A JavaScript implementation of a cancellable async flow using a generator.

## Overview

This project provides a `cancellable(generator)` function that:

- Runs a generator that yields Promises.
- Resolves when the generator finishes.
- Supports cancellation at any time.
- Rejects with `"Cancelled"` when canceled.

## File Structure

- `DesignCancellableFunction.js`: Main implementation of cancellable generator execution.

## How It Works

The function returns an array with:

1. `cancel`: A function you can call to cancel execution.
2. `promise`: A Promise representing the generator's final result.

Internally, it:

- Starts the generator with `next()`.
- Waits for each yielded Promise.
- Feeds resolved values back using `next(value)`.
- Feeds rejected values back using `throw(error)`.
- On cancel, throws `"Cancelled"` into the generator.

## Usage Example

```js
function* task() {
  const a = yield Promise.resolve(1);
  const b = yield Promise.resolve(2);
  return a + b;
}

const [cancel, promise] = cancellable(task());

promise
  .then((result) => console.log("Result:", result))
  .catch((err) => console.log("Error:", err));

// Cancel if needed:
// cancel();
```

## Notes

- If cancellation happens before completion, the returned promise will reject.
- The generator can catch `"Cancelled"` if needed using `try/catch`.
