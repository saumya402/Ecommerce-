import React, { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"

const ProtectedRoutes = ({ children, roles }) => {
    const [isLogin, setIsLogin] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem("token")
        const role = localStorage.getItem("role")
        if (token) {
            if (role && role.includes(role)) {
                setIsLogin(true)
            }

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