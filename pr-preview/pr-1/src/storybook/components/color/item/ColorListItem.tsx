import "./_color-list-item.scss";

import {ListItem} from "@hipo/react-ui-toolkit";

export interface ColorItem {
  name: string;
  color: string;
}

function ColorListItem({name, color}: ColorItem) {
  return (
    <ListItem>
      <div className={"color-list-item__color"} style={{backgroundColor: color}} />
      <div className={"color-list-item__name"}>{`$${name}`}</div>
      <div className={"color-item__hex"}>{color}</div>
    </ListItem>
  );
}

export default ColorListItem;
