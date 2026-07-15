import React, { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"

const ProtectedRoutes = ({ children }) => {
    const [isLogin, setIsLogin] = useState(false)
    const [isLoading, setIsLoading] = useState(true) 

    useEffect(() => {
               const token = localStorage.getItem("token")        
                if (token) {
                    setIsLogin(true)
                
                } else {
                    setIsLogin(false)
                    
                }
                setIsLoading(false)
        
    }, [])

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-50">
                <div className="text-lg font-medium text-slate-600 animate-pulse">Loading authorization...</div>
            </div>
        )
    }

    if (!isLogin) {
        return <Navigate to="/" replace />
    }

    return children
}

export default ProtectedRoutes