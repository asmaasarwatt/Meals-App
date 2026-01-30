import React from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { useState ,  useEffect } from 'react'
import { getCategory } from '../services/categoryApi'
import Card from '../components/Card/Card'
import { getMeal } from '../services/mealApi'
import { getMealCategory } from '../services/mealCategoryApi'

export default function Category() {

const [categories,setCategories] = useState([])
const [mealcategories,setMealCategories] = useState([])
const [meals,setMeals] = useState([])
const {name} = useParams()

const getCategories = async()=>{
  const data = await getCategory()
  console.log(data)
  setCategories(data)
}
useEffect(()=>{
  getCategories()
},[])
/////////////////////////////////////////////
const getMeals = async()=>{
 const data = await getMeal()
 console.log(data)
 setMeals(data)
}

 useEffect(()=>{
  getMeals()
 },[])
 /////////////////////////////////////////////////
useEffect(() => {
  const getMealCatogries = async () => {
    const data = await getMealCategory(name);
    setMealCategories(data || []);
  };
  getMealCatogries();
}, [name]);
  return  <>
    <div className='mt-5 ml-5 mr-5 mb-5'>
      <h1 className='text-amber-500 text-2xl font-bold mt-5 mb-10'>Learn, Cook, Eat Your Food</h1>
     <div  className='flex flex-wrap gap-6 mt-5 mb-20'>
      <NavLink to={'/'} className='text-gray-600 border border-gray-400 rounded-full w-fit py-2 px-5 text-center shadow-2xl hover:bg-white  transition duration-150 ease-in-out'>All</NavLink>
       {categories.map((Category)=> <NavLink key={Category.strCategory} className='w-fit  py-2 px-5 text-gray-600 border border-gray-400 rounded-full text-center shadow-2xl hover:bg-white scale-95 transition duration-150 ease-in-out ' to={`/category/${Category.strCategory}`}> {Category.strCategory}</NavLink>)}
     </div>
    <div className='grid grid-cols-4 gap-10 mt-5'>
         {mealcategories.length > 0 ? mealcategories.map((meal)=>{return  <Card key={meal.idMeal} meal={meal}/> }) :
         meals.map((meal)=>{return  <Card key={meal.idMeal} meal={meal}/>})}
    </div>
    </div>
       
    </>
}