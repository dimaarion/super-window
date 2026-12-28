import {useEffect, useState} from "react";

import {Select} from "flowbite-react";
import {connection} from "../Db.js";

export default function InsertItemArticle({id,idItem,accessoriesId,accessories}){
    const [value, setValue] = useState(accessoriesId);

    useEffect(() => {
        connection.update({
            in: "InsertItems",
            set: {
                accessoriesId: parseInt(value.toString())
            },
            where: {
                setId: id,
                id:idItem
            }
        })

    },[id, idItem, value])



    return <>
        <Select value={value} color="myColor" className={"w-full"} onChange={(e) => {
            setValue(e.target.value)
        }} id="shtulp" required>
            {accessories.map((el) => <option key={el.id + 'accessories-items'} value={el.id}>{el.article}</option>)}
        </Select>
    </>
}