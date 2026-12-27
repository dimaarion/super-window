import CreateProject from "./CreateProject.jsx";
import DbSettings from "./DbSettings.jsx";
import {useSelector} from "react-redux";
import SavedProjects from "./SavedProjects.jsx";

export default function Home() {
    const pageList = useSelector(state => state.pageList.value)

    if(pageList === "new-project"){
        return <CreateProject  />
    }else if(pageList === "bd-settings"){
        return <DbSettings />
    }else if(pageList === "saved-project"){
        return <div className={"flex justify-center"}> <SavedProjects /></div>
    }else if(pageList === "update-project"){
        return <CreateProject  />
    } else {
       return <div className={"flex justify-center"}>
           <SavedProjects />
       </div>
    }




}