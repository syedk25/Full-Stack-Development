// cleaner way to handle asycronous operaitons

// async : declare a function that always return promise
// await : pause until execution complete

function fetchData() {
  return new Promise((resolve, reject) => {
    const success = true;

    setTimeout(() => {
      if (success) {
        resolve("Data loaded successfully!");
      } else {
        reject(new Error("Network Timeout"));
      }
    }, 1000);
  });
}

async function loadData() {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (error) {
    console.log(error.message);
  }
}

loadData();