import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faSearch } from "@fortawesome/free-solid-svg-icons";
function Header() {
  return (
    <div className="w-full h-[50px] fixed left-0 right-0 top-0 z-50 bg-[#ffffff] border-1 border-slate-200 ">
      <nav className="h-full px-15 flex items-center justify-between">
        <div className="h-full flex items-center gap-10 ">
          <a href="" className=" uppercase font-bold text-[18px]">
            Star Tech Phone
          </a>
          <ul className="flex text-gray-600 font-medium capitalize text-[14px] gap-3 ">
            <li>
              <a href="">home</a>
            </li>
            <li>
              <a href="">smartphone</a>
            </li>
            <li>
              <a href="">tablet</a>
            </li>
            <li>
              <a href="">aaccessory</a>
            </li>
          </ul>
        </div>

        <div className="h-full items-center flex gap-2 text-[16px] cursor-pointer">
          <FontAwesomeIcon icon={faSearch} />

          <FontAwesomeIcon icon={faCircleUser} />
        </div>
      </nav>
    </div>
  );
}

export default Header;
