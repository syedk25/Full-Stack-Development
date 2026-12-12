/*  object represents  completion or failure of  asynchronous operations. */

/*
 Three States:

Pending: The initial state. The asynchronous operation is still running, and the outcome is unknown.

Fulfilled: The operation completed successfully. The promise now holds the resulting value.

Rejected: The operation failed due to an error. The promise now holds the reason (error object) for the failure.

 */
//                creating promise
const fetchData = new Promise((resolve, reject) => {

  let success = true; // Simulating an API outcome

  setTimeout(() => {
    if (success) {
      resolve("Data loaded successfully!"); // Moves state to Fulfilled
    } else {
      reject(new Error("Network Timeout")); // Moves state to Rejected
    }
  }, 1000);
});

fetchData
  .then((result) => {
    console.log(result); // Runs if resolved: "Data loaded successfully!"
  })
  .catch((error) => {
    console.error(error.message); // Runs if failed : "Network Timeout"
  })
  .finally(() => {
    console.log("Operation finished."); // Always runs (clean up step)
  });
