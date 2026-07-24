import { useEffect, useState } from 'react'
import AppRoutes from './router/AppRoutes'
import { AuthContext } from './AuthContext'
import { ThemeContent } from './components/user/ThemeContent'
import { useDispatch } from 'react-redux'
import { fetchUserData } from './components/redux/ContentSlice'

function App() {
  const [theme, settheme] = useState(localStorage.getItem("theme") || "light")
  const [token, settoken] = useState("")
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(fetchUserData())
  },[])

  return (
    <AuthContext.Provider value={{ token, settoken }}>
      <ThemeContent.Provider value={{ theme, settheme }}>
        <div
          style={{
            backgroundColor: theme === "light" ? "white" : "black",
            color: theme === "light" ? "black" : "white",
          }}
        >
          <AppRoutes />
        </div>
      </ThemeContent.Provider>
    </AuthContext.Provider>
  )
}

export default App