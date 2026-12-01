import { useAdmin } from "@/hooks/use-admin"
import React, { createContext, useContext } from "react"

type AdminContextType=ReturnType<typeof useAdmin>

const AdminContext=createContext<AdminContextType|null>(null)

const AdminContextProvider = ({children,page}:{children:React.ReactNode,page:"games"|"api-keys"|"users"|"key-usages"}) => {
    const values=useAdmin({page})
    return (
        <AdminContext.Provider value={values}>
            {children}
        </AdminContext.Provider>
    )
}
export const useAdminContext=()=>{
    const context=useContext(AdminContext)
    if (!context){
        throw new Error("useAdminContext context must be used inside the AdminContextProvider");
        
    }
    return context
}

export default AdminContextProvider
