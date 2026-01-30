import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import NotFound from './components/NotFound/NotFound'
import MealDetails from './Pages/MealDetails'
import Category from './Pages/category'
import { RouterProvider } from 'react-router-dom'
let routers=createBrowserRouter([
  {path:'/' , element:<Layout/>,children:[
    {index:true,element:<Category/>},
    {path:'mealdetails/:id',element:<MealDetails/>},
    {path:'category/:name',element:<Category/>},
    {path:'*',element:<NotFound/>}
  ]}
])




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <RouterProvider router={routers}/>

    </>
  )
}

export default App
