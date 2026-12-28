import {Button, Footer, Modal, ModalBody} from "flowbite-react";
import {insertTable, remove, select} from "../action/index.js";
import {useEffect, useState} from "react";

import InsertName from "./InsertName.jsx";
import InsertArticle from "./InsertArticle.jsx";
import InsertItemsTable from "./InsertItemsTable.jsx";

export default function InsertsPage() {

    const menu = [
        {
            id: 0,
            name: "Все"
        }, {
            id: 1,
            name: "Профили"
        }, {
            id: 2,
            name: "Заполнения"
        }, {
            id: 3,
            name: "Стеклопакеты"
        }, {
            id: 4,
            name: "Москитные сетки"
        }, {
            id: 5,
            name: "Раскладки"
        }, {
            id: 6,
            name: "Наборы"
        }]

    let defaultValue = {
        type: "Все",
        accessoriesId: 0,
        name: "Название",
        priority: 1,
        maxLength: 0,
        maxArea: 0,
        maxWeight: 0,
        markup: 0,
        isDeleted: 0
    }
    const [value, setValue] = useState(defaultValue);
    const [element, setElement] = useState({id: 0, name: ""});
    const [openModal, setOpenModal] = useState(false);
    const [list, setList] = useState([]);
    const [tabs, setTabs] = useState("Все");
    const [accessories, setAccessories] = useState([])


    useEffect(() => {
        select("Inserts").then((res) => {
            setList(res)
        })
    }, [element.id]);


    useEffect(() => {
        select("Accessories").then((res) => {
            setAccessories(res)
        })
    }, []);

    return <>
        <div className={"container justify-center"}>
            <div className={"bg-gray-700 sm:flex justify-between"}>
                {menu.map((el) => <div onClick={()=>{
                    setTabs(el.name)
                    setValue((v)=>({...v,
                        type: el.name,
                        accessoriesId: 0,
                        name: "Название",
                        priority: 1,
                        maxLength: 0,
                        maxArea: 0,
                        maxWeight: 0,
                        markup: 0,
                        isDeleted: 0}))
                }} key={el.id + "tab-insert"} className={`text-white p-2 hover:bg-gray-950 cursor-pointer ${tabs === el.name?"bg-gray-950":""}`}>{el.name}</div>)}
            </div>
            <div className={"w-full text-white mt-2"}>
                <table className={"w-full"}>
                    <thead>
                    <tr className={"bg-gray-700 text-center"}>
                        <td className={"w-5"}>№</td>
                        <td className={"w-50"}>Артикул</td>
                        <td className={"w-50"}>Название</td>
                        <td className={"w-50"}>Удалить</td>
                    </tr>
                    </thead>
                </table>
                <div className="w-full max-h-[500px] min-h-[400px] overflow-auto">
                    <table className="w-full mb-6">
                        <tbody>
                        {list.filter((f)=>f.type === tabs).map((item, index) => <tr onClick={()=>{
                            setElement((el)=>({...el,id:item.id,name:item.name}))

                        }} key={index + item.id + item.name} className="cursor-pointer border-b-2 border-gray-500">
                            <td className="p-2 text-cente w-5">{item.id}</td>
                            <td className="p-2 text-start w-50">
                               <InsertArticle id={element.id} accessories={accessories} accessoriesId={item.accessoriesId} tb={"Inserts"} />
                            </td>
                            <td className="p-2 text-start w-50">
                             <InsertName id={item.id} name={item.name}  />
                            </td>
                            <td onClick={()=>{
                                setOpenModal(true)
                                setElement((el)=>({...el,id:item.id,name:item.name}))


                            }} className={"p-2 text-start w-50 hover:text-blue-500"}>
                                <div className="flex justify-center w-full h-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                         className="bi bi-trash3-fill" viewBox="0 0 16 16">
                                        <path
                                            d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"></path>
                                    </svg>
                                </div>
                            </td>
                        </tr>)}
                        </tbody>
                    </table>
                    <div className={"flex justify-between mx-2 mb-12"}>
                        <div>
                            <Button onClick={()=>{

                                if(element.id === value.id){
                                    setValue(defaultValue)
                                }else {
                                    insertTable("Inserts", value)
                                    setElement((el)=>({...el,id:el.id + 1,name:"Название"}))
                                }
                            }} color={"blue"}>
                                {element.id === value.id?"Очистить поля":"Добавить вставку"}
                            </Button>
                        </div>
                        {element.id === value.id?
                            <div>
                                <Button onClick={()=>{
                                    setOpenModal(true)
                                }} color={"blue"}>
                                    Удалить артикул
                                </Button>
                            </div>
                            :""}
                        <div>
                            <Button onClick={()=>{

                            }} color={"blue"}>
                                Изменить тип
                            </Button>
                        </div>
                    </div>
                </div>
                <div>
                    <InsertItemsTable id={element.id} accessories={accessories}  />
                </div>
            </div>
        </div>

        <Modal show={openModal} size="sm" onClose={() => setOpenModal(false)}>
            <ModalBody>
                <div className={"flex gap-4 justify-center"}>
                    <div>
                        {element.id}
                    </div>
                    <div>
                        {element.name}
                    </div>
                </div>

            </ModalBody>
            <Footer>
                    <div className={"flex justify-center container gap-4 p-2"}>
                        <div>
                            <Button onClick={()=>{
                               remove("Inserts",element.id)
                                setElement((el)=>({...el,id:0,name:"Название"}))
                                setOpenModal(false)
                            }} color={"red"}>
                                Удалить
                            </Button>
                        </div>
                        <div>
                            <Button onClick={()=>{
                                setOpenModal(false)
                            }} color={"blue"}>
                                Закрыть
                            </Button>
                        </div>
                    </div>
            </Footer>


        </Modal>
    </>
}