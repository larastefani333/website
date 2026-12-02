import HeaderTitle from "./HeaderTitle";
import HeaderSide from "./HeaderSide";

function Header() {
    return (
        <div className="flex flex-row border-2 border-red-500 gap-2">
            <HeaderTitle />
            <HeaderSide />
        </div>
    );
}

export default Header;