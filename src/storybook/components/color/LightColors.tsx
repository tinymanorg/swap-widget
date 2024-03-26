import {ColorItem} from "./item/ColorListItem";
import ColorList from "./list/ColorList";

const LIGHT_COLORS: ColorItem[] = [
  {
    name: "container-bg",
    color: "#FFFFFF"
  },
  {
    name: "text-main",
    color: "#000000"
  },
  {
    name: "text-gray",
    color: "#494949"
  },
  {
    name: "text-gray-lighter",
    color: "#808080"
  },
  {
    name: "text-gray-lightest",
    color: "#CCCCCC"
  },
  {
    name: "border-default",
    color: "rgba(0, 0, 0, 0.08)"
  },
  {
    name: "border-thick",
    color: "rgba(0, 0, 0, 0.2)"
  },
  {
    name: "overlay",
    color: "rgba(31, 31, 31, 0.3)"
  },
  {
    name: "helper-danger",
    color: "#F54822"
  },
  {
    name: "helper-orange",
    color: "#FF8B4A"
  },
  {name: "helper-peace", color: "#0EBC73"},
  {name: "helper-blue", color: "#2958FF"},
  {name: "helper-purple", color: "#A056FF"},
  {name: "helper-neutral", color: "#808080"},
  {name: "helper-danger-lighter", color: "rgba(245, 72, 34, 0.15)"},
  {name: "helper-orange-lighter", color: "rgba(255, 139, 74, 0.15)"},
  {name: "helper-peace-lighter", color: "rgba(14, 188, 115, 0.15)"},
  {name: "helper-blue-lighter", color: "rgba(41, 88, 255, 0.15)"},
  {name: "helper-purple-lighter", color: "rgba(160, 86, 255, 0.15)"},
  {name: "helper-neutral-lighter", color: "rgba(128, 128, 128, 0.15)"},
  {name: "button-bg", color: "#F5F5F5"},
  {name: " button-hover-bg", color: "#EFEFEF"},
  {name: "button-pressed-bg", color: "#363636"},
  {name: "button-text", color: "#494949"},
  {name: "button-pressed-text", color: "#FFFFFF"}
];

function LightColors() {
  return <ColorList colors={LIGHT_COLORS} />;
}

export default LightColors;
