import ErrorFallback from "@/components/ErrorFallback"
import Loader from "@/components/Loader"
import { useAuth } from "@/hooks/use-auth"
import { Outlet } from "react-router"

const AuthProtectRoute = () => {
    const {isSuccess,isLoading,error,isError}=useAuth()
    if (isLoading) return <Loader/>
    if (isError) return <ErrorFallback message={error?.message}/>
    if (!isSuccess)return<Outlet/> 
}

export default AuthProtectRoute