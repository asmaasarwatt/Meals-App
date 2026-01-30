import axios from "axios";
export async function getMealDetails(id){
    try{
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        return data;
    }
    catch(error){
        return error
    }
}