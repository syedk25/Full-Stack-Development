let url = "https://jsonplaceholder.typicode.com/posts/1";

async function getData(url) {
  try {
    let response = await fetch(url);
    let result = await response.json();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

fetch(url)
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

getData(url);

// fetch : function availble in browser

fetch(url, {
  method: "POST",  // type of request
  header: { "content-type": "application/json" }, // set content type as json
  body: JSON.stringyfy(object), // conver object => json
});
