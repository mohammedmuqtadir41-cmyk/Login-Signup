import { Navigate } from "react-router"

function ProtectedRoutes ({ children }) {

    const token = localStorage.token;

    if(!token){
        return <Navigate to="/" replace/>
    }

    return children;
}

export default ProtectedRoutes;