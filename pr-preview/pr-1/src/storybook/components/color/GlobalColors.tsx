import {ColorItem} from "./item/ColorListItem";
import ColorList from "./list/ColorList";

const GLOBAL_COLORS: ColorItem[] = [
  {
    name: "global-lime",
    color: "#F2FE67"
  },
  {
    name: "global-black",
    color: "#000000"
  },
  {
    name: "global-white",
    color: "#FFFFFF"
  }
];

function GlobalColors() {
  return <ColorList colors={GLOBAL_COLORS} />;
}

export default GlobalColors;
