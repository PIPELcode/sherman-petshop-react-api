import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"


const ProtectedRoute = ({ children }) => {
    const isLoggedIn = useSelector((state) => state.user?.isLoggedIn)

    if (!isLoggedIn) {
        return <Navigate to="/access" replace/>
    }
    return children;

}

export default ProtectedRoute