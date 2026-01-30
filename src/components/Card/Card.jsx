import React from 'react'
import { Link } from 'react-router-dom'

export default function Card({meal}) {
  return (
   <>
   <div className='relative text-center  rounded-[40px] flex flex-col gap-6 py-5 pt-25 bg-white  shadow-l  hover:shadow-2xl  transition duration-150'>
    <div className='absolute top-[-25.5px] left-29 -translate-x-15 text-center m-auto rounded-full w-28 h-28 overflow-hidden hover:rotate-360 duration-500'>
        <img className='w-full rounded-full'  src={meal.strMealThumb} alt="meal" />
    </div>
    <h2>{meal.strMeal}</h2>
    <h2 className='text-green-600'>   {meal.strArea}</h2>
    <Link to={`/mealdetails/${meal.idMeal}`} className="w-fit m-auto  font-semibold py-2 px-8 bg-green-400 rounded-full text-white hover:bg-green-600 transition duration-100">View <br></br>Recipe</Link>
   </div>
   
   
   </>
  )
}
