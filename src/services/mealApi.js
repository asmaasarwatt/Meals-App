import axios from "axios";

export async function getMeal(){
    try{
      const {data} = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s ')
      return data.meals;
    }
    catch(error){
    return error
    }
}