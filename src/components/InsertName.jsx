import {TextInput} from "flowbite-react";
import {connection} from "../Db.js";
import {useEffect, useState} from "react";

export default function InsertName({id,name}){
    const [value, setValue] = useState(name);
    useEffect(() => {
        connection.update({
               in: "Inserts",
               set: {
                   name: value
               },
               where: {
                   id: id
               }
           })
    }, [id, value]);
    
    return <>
        <TextInput onChange={(e)=>{
           setValue(e.target.value)
           
        }} value={value}  type={"text"}  color={"myColor"} className={"w-full"} />
    </>
}