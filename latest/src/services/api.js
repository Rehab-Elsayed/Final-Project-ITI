import axios from "axios"
export const fetchRandomDrink = async () => {
  const res = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php")
  return res.data.drinks[0]
}