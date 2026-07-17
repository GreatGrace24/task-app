function Navbar(){
    return(
        <nav className="bg-white p-4 rounded-2xl mb-8 flex justify-between items-center">
        <h1 className="
  text-2xl
  font-bold
  text-gray-800
">
  Task Manager
</h1>
<div className="flex items-center gap-4">

  <span className="text-gray-500">
    Welcome back 👋
  </span>

  <div className="
    w-10
    h-10
    rounded-full
    bg-blue-100
    flex
    items-center
    justify-center
  ">
    G
  </div>

</div>
        </nav>
    );
}

export default Navbar;