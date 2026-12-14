function item({ item }) {
  return (
    <div className="border p-8 rounded bg-slate-400 ">
      <h1>id : {item.id}</h1>
      <h2>name : {item.name}</h2>
    </div>
  );
}

export default item;
