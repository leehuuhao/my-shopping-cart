import React from "react";
import type { CartItemType } from "./Types";
interface Props {
item: CartItemType;
}
const CartItem: React.FC<Props> = ({ item }) => {
return (
<tr>
<td>{item.name}</td>
<td>{item.price} VND</td>
<td>{item.quantity}</td>

26

</tr>
);
};
export default CartItem;