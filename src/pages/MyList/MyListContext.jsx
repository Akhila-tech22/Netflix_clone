import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const MyListContext = createContext();

export const MyListProvider = ({children}) => {

        const [list , setList] = useState([])

    const addToList = (movie) => {
        let isDup = list.find(item => item.id === movie.id)

        if(isDup) {
            toast.info("Already in MyList");
            return;
        }
        setList([...list, movie])
        toast.success("Added To MyList")
    }

const removeToList = (id) => {
  setList(prev => prev.filter(movie => movie.id !== id))
  toast.error("Removed from My List")
}
    return(
        <MyListContext.Provider value={{list, addToList, removeToList}}>
            {children}
        </MyListContext.Provider>
    )
}