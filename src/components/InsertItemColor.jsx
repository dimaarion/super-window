import {Select} from "flowbite-react";
import {useState} from "react";

export default function InsertItemColor({id}) {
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


    return <>
        <Select value={value} color="myColor" className={"w-full"} onChange={(e) => {
            setValue(e.target.value)
        }} id="shtulp" required>
            {type.map((el) => <option key={el.id + 'accessories-items-color'} value={el.id}>{el.name}</option>)}
        </Select>
    </>
}