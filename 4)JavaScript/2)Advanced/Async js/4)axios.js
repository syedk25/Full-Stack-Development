// axios : third-party library
// modern way to handle api requests
// automatically handle header,stringification,parsing and error catching

/* 1)install : npm install axios */

let url = "https://jsonplaceholder.typicode.com/posts/1";

/* Axios wiht async await */
async function getData(url) {
  try {
    let result = await axios.get(url);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
getData(url);

/* Axios wiht then, catch */
axios
  .get(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

axios.get(url);
axios.post(url, object);
axios.put(url, object);
axios.delete(url);

/* set default config */
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  timeout: 5000,
  headers:{
    'content-Type':'application/json'
  }
});

export default API;

// to use;
api.get("/user").then((res)=>(console.log(res)));
