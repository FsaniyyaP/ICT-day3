import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Wel from './components/Wel'
import Api from './components/Api'
import Product from './components/Product'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      
      <Routes>
      <Route path='/lo' element={<Login />} />
        <Route path='/si' element={<Signup />} />
        <Route path='/api' element={<Api />} />
        <Route path='/wel' element={<Wel />} />
        <Route path='/cou' element={<Counter />} />
        <Route path='/st' element={<Statebasics />} />
        <Route path='/pr' element={<Product />} />
        
        


      </Routes>
    </>
  )
}

export default App
