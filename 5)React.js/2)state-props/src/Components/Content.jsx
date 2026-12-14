 
function Content({user:{name,id}}) {
  return (
    <div className="flex-1 flex flex-col justify-center">
      <h1>User Id : {id}</h1>
       <h1>User Name : {name}</h1>
    </div>
  );
}

export default Content;
