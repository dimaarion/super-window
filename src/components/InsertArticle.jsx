import {Select} from "flowbite-react";
import {updateTb} from "../action/index.js";
import {useEffect, useState} from "react";

export default function InsertArticle({id,accessoriesId,accessories,tb}){
    
    const [value, setValue] = useState(accessoriesId);
    
    useEffect(() => {
        updateTb(tb,{
            accessoriesId:parseInt(value.toString())
        },id)
    },[id, tb, value])


    
    return <>
        <Select value={value} color="myColor" className={"w-full"} onChange={(e) => {
            setValue(e.target.value)
        }} id="shtulp" required>
            {accessories.map((el) => <option key={el.id + 'accessories'} value={el.id}>{el.article}</option>)}
        </Select>
    </>
}