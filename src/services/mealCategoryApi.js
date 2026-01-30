import axios from "axios";

export async function getMealCategory(name){
    try{
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name} `)
        return data.meals;
    }
    catch(error){
        return error
    }
}
