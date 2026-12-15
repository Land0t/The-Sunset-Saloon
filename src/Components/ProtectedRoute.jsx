import { Navigate, useLocation } from 'react-router-dom'

function ProtectedRoute({isLoggedIn, children}) {
    //Get current location, where the user tried to go
    const location = useLocation();

    //If user isn't logged in, redirect to the login page

    if(!isLoggedIn){
        // We pass the current location in state so login page knows where to redirect user after successful login. The 'replace' prevents the protected page from appearing in history
        return <Navigate to="/HomePage" state={{ from: location}} replace />
    }

    return children;
}

export default ProtectedRoute;