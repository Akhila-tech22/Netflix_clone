import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth'
import {auth} from './firebase'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Details from './pages/Details/Details'
import MyList from './pages/MyList/MyList'
import { MyListProvider } from './pages/MyList/MyListContext'


const App = () => {

  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) =>{ /* need callback fun*/
      if(user) {
        console.log("Logged In");
        navigate('/')
         } else {
          console.log("Logged Out")
          navigate('/login')
         }
    } )
  }, [])
  return (
    <div>
       <ToastContainer theme='dark' />
     <MyListProvider>
       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/player/:id' element={<Player/>} />
        <Route path='/detail/:id' element={<Details/>} />
        <Route path='/mylist' element={<MyList/>} />
        <Route path="/mylist/:id" element={<MyList />} />
      </Routes>
     </MyListProvider>
      

    </div>
  )
}

export default App