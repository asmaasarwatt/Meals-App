import React, { useState } from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getMealDetails } from '../services/mealDetails'
import { Link } from 'react-router-dom'

export default function MealDetails() {

  const {id} = useParams();
  const [meal,setMeal] = useState(null);
  const [ingredients,setIngredients] = useState(null);
  const [loading,setLoading] = useState(true);
  
  const getMeallDetails = async()=>{
    setLoading(true)
   const data = await getMealDetails(id)
   setMeal(data.meals[0])
   setLoading(false)
    }

    useEffect(()=>{
      getMeallDetails()
    },[id])
     
  if(loading){
    return <h2>loading</h2>
  }
/////////////////////////////////////////////
// const getIngredients = async ()=>{
//   const data = await getIngredients();
//   setIngredients(data)
// };
// getIngredients



  return (
    <>

    <div>
      <h1 className='mt-5 mb-5 ml-10'>{meal.strMeal}</h1>
      <div className='flex flex-row gap-4 ml-6'>
       <div className='flex-1'>
       <div className='rounded-xl overflow-hidden'>
        <img src={meal.strMealThumb} alt="" className='w-80 h-80 rounded-3xl'/>
       </div>
       <div className='mt-10 flex gap-4 ml-15'>
       <a href={meal.strYoutube} className='rounded px-5 py-2 bg-red-700 text-white'>Youtube</a> 
       <a href={meal.strSource}  className='rounded px-5 py-2 bg-green-700 text-white'>Source</a>
       
       </div>
       </div>
       <div className='flex-1'>
       <p>{meal.strInstructions}</p>
       </div>
       <div className='flex-1'>
     
         </div> 
       </div>
      </div>
    </>
  )
}
