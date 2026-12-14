function Header({ user: { name } }) {
  return (
    <div className="flex  bg-blue-400 p-4 flex-row justify-between h-8 items-center ">
      <div>Learn React</div>
      <h6 className="border-2 rounded-full w-7 h-7">{name.charAt(0)}</h6>
    </div>
  );
}

export default Header;
