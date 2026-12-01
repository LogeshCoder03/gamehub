import { useParams } from "react-router"
import AdminPresenter from "@/components/admin/AdminPresenter"
import AdminContextProvider from "./AdminContext"

const AdminPage = () => {
    const pages=["games","api-keys","users","key-usages"]
    const {page}=useParams<{page:"games"|"api-keys"|"users"|"key-usages"}>()
    if (!pages.includes(page!)) return
    return (
        <AdminContextProvider page={page!} >
            <AdminPresenter 
            filter="id"
            page={page!}
            />
        </AdminContextProvider>
    )
}

export default AdminPage