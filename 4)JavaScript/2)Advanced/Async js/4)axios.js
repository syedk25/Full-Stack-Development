// axios : third-party library
// modern way to handle api requests
// automatically handle header,stringification,parsing and error catching

/* 1)install : npm install axios */

let url = "https://jsonplaceholder.typicode.com/posts/1";

async function getData(url) {
  try {
    let result = await axios.get(url);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
getData(url);

axios
  .get(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

axios.get(url);
axios.post(url, object);
axios.put(url, object);
axios.delete(url);

/* set default config */
const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

export default API;

// to use;
API.get("/user").then((res)=>(console.log(res)));
