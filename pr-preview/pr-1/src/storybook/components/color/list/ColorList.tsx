import "./_color-list.scss";

import {List} from "@hipo/react-ui-toolkit";

import ColorListItem, {ColorItem} from "../item/ColorListItem";

interface ColorListProps {
  colors: ColorItem[];
}

function ColorList({colors}: ColorListProps) {
  return (
    <List customClassName={"is-vertically-centered color-list"} items={colors}>
      {({color, name}) => <ColorListItem color={color} name={name} />}
    </List>
  );
}

export default ColorList;
