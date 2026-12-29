import {Select} from "flowbite-react";
import {useEffect, useState} from "react";
import {connection} from "../Db.js";

export default function InsertItemColor({id}) {

    const [colorId, setColorId] = useState(0);
    const [value, setValue] = useState(0);
    const type = [
        {
            id: 0,
            name: "Без цвета"
        },
        {
            id: 1,
            name: "Как у изделия"
        },
        {
            id: 2,
            name: "Как у изделия изнутри"
        },
        {
            id: 3,
            name: "Как у изделия снаружи"
        },
    ]

    useEffect(() => {
        connection.select({
            from: "InsertItems",
            where: {
                id: id
            }
        }).then(result => {
            setValue(result[0].colorId)
        });
    }, [id]);

    useEffect(() => {
        connection.update({
            in: "InsertItems",
            set: {
                colorId: parseInt(value.toString())
            },
            where: {
                id: id,
            }
        })
    }, [id, value]);

    return <>
        <Select value={value} color="myColor" className={"w-full"} onChange={(e) => {
            setValue(e.target.value)
        }} id="shtulp" required>
            {type.map((el) => <option key={el.id + 'accessories-items-color'} value={el.id}>{el.name}</option>)}
        </Select>
    </>
}