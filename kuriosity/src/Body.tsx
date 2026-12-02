import BodyMain from "./BodyMain";
import BodySide from "./BodySide";

function Body() {
    return (
        <div className="flex flex-row flex-auto justify-start border-2 gap-2 border-red-500">
            <BodySide />
            <BodyMain />
        </div>
    );
}

export default Body;