import React from "react";
import { useDispatch,useSelector } from "react-redux";
import { deleteProud, selectProud,addProud } from "../Store/Action/ActionProducts";

export default function ShopCartList() {
    let arr = useSelector(s => s.proud.proudArr);
    let dis = useDispatch();
    const del = (id) => {
        dis(deleteProud(id));
    }
    const chooseProud = (proud) => {
        dis(selectProud(proud));
    }
    return (<>
        <ul>{arr.map(item => {
            return <li key={item.id}>{item.name}
                <button onClick={() => chooseProud(item)}>show</button>
                <button onClick={() => del(item.id)}>delete</button>
            </li>
        })}</ul >
    </>)
}