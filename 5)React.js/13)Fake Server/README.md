# Fake Server

provide fake backend server for testing purpose

##### How to Work

1) install dependency

```WebAssembly
npm install -D json-server
```

2) create DataBase

   1) create file named db.json inside the data folder and write array of objects

```JavaScript
{
  "posts": [
    { "id": "1", "title": "First Post", "author": "Jane" },
    { "id": "2", "title": "Second Post", "author": "John" }
  ],
  "users": [
    { "id": "1", "name": "Jane Doe" }
  ]
}
```

	2) open terminal inside the folder and run ;

```WebAssembly
npx json-server --watch src/data/db.json --port 4000
```

3) Access DB
   1) `Your fake endpoints are now live at `
   2) `http://localhost:5000/posts`
   3) http://localhost:5000/users
