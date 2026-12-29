import {Button, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow} from "flowbite-react";
import {useEffect, useState} from "react";
import InsertArticle from "./InsertArticle.jsx";
import InsertItemArticle from "./InsertItemArticle.jsx";
import {insertTable, select} from "../action/index.js";
import InsertItemColor from "./InsertItemColor.jsx";


export default function InsertItemsTable({accessories,id}){
    let defaultValue = {
        insertId: 0,
        accessoriesId: 0,
        setId: id,
        colorId: 0,
        count: 0,
        sizeOffset: 0,
        coefficient: 0,
        calcMode: "element",
        angleFrom: 0,
        angleTo: 0,
    }



    const [value, setValue] = useState(defaultValue);
    const [list, setList] = useState([]);
    const [element, setElement] = useState({id: 0, name: ""});

    useEffect(() => {
        select("InsertItems").then((res) => {
            setList(res)
        })
    }, [element.id,value.setId,id]);

    useEffect(() => {
         insertTable("InsertItems", value)
        const time = setTimeout(()=>{
            setElement((el) => ({...el, id: el.id + 1, name: "Название"}))
        },10)
        return () => clearTimeout(time)
    }, [value]);
    return <>
        <div className="w-full h-1 bg-gray-950 mb-6"></div>
        <div className={"mb-2"}>
            {id !== 0?<Button color={"blue"} onClick={() => {
                setValue((v)=>({...v,
                    insertId: 0,
                    accessoriesId: 0,
                    setId: id,
                    colorId: 0,
                    count: 0,
                    sizeOffset: 0,
                    coefficient: 0,
                    calcMode: "element",
                    angleFrom: 0,
                    angleTo: 0}))
            }}>
                Добавить
            </Button>:""}
        </div>
        <div className={"h-max-[200px] overflow-auto"}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableHeadCell>Артикул</TableHeadCell>
                        <TableHeadCell>Цвет</TableHeadCell>
                        <TableHeadCell>Количество</TableHeadCell>
                        <TableHeadCell>Отступ, мм</TableHeadCell>
                        <TableHeadCell>Коэффициент</TableHeadCell>
                        <TableHeadCell>Угол</TableHeadCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {list.filter((f)=>f.setId === id && id !== 0).map((item, index) => <TableRow key={index + item.id + "InsertItems"}>
                        <TableCell ><InsertItemArticle idItem={item.id} id={id} accessories={accessories} accessoriesId={item.accessoriesId} tb={"InsertItems"} /></TableCell >
                        <TableCell ><InsertItemColor id={item.id}/></TableCell >
                        <TableCell >Количество</TableCell >
                        <TableCell >Отступ, мм</TableCell >
                        <TableCell >Коэффициент</TableCell >
                        <TableCell >Угол</TableCell >
                    </TableRow>)}

                </TableBody>
            </Table>
        </div>

    </>
}