import { GiHamburgerMenu } from "react-icons/gi";

function Navbar({ setCollapse }) {
  return (
    <div className="flex justify-between items-center px-5 py-5 flex-wrap w-full">
      <div className="flex gap-7 items-center ">
        <GiHamburgerMenu
          size={35}
          className="cursor-pointer hover:text-blue-400 transition-all duration-300 "
          onClick={() => {
            setCollapse((s) => !s);
            console.log("click");
          }}
        />
        <h1 className="text-3xl font-bold">CodingLab</h1>
      </div>
      <div className="flex items-center gap-2 max-sm:hidden">
        <h1 className="text-lg font-bold">item 1</h1>
        <h1 className="text-lg font-bold">item 2</h1>
        <h1 className="text-lg font-bold">item 3</h1>
      </div>
      <button className="text-lg font-bold">Logout</button>
    </div>
  );
}

export default Navbar;
