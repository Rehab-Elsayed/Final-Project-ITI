import { useEffect, useState } from "react"
import { fetchRandomDrink } from "../services/api"

function Home() {
  const [drink, setDrink] = useState(null)

  useEffect(() => {
    const loadDrink = async () => {
      try {
        const data = await fetchRandomDrink()
        setDrink(data)
      } catch (err) {
        console.error("Failed to fetch drink:", err)
      }
    }

    loadDrink()
  }, [])

  if (!drink) return <p className="text-center">Loading...</p>

  return (
    <div className="text-center">
      <h1 className="text-black">Welcome to Rehan's Drinks 🍹!</h1>
      <h2 className="mb-3  mt-3 text-primary">Random Drink</h2>
      <p>( Every time you refresh this page you will get a new random drink)</p>
      <h4 className="mb-4">{drink.strDrink}</h4>
      <img src={drink.strDrinkThumb} alt={drink.strDrink} className="img-fluid rounded mb-4" style={{ maxWidth: "250px" }} />
      <p className="mb-4"><strong>Category:</strong> {drink.strCategory}</p>
      <p><strong>Glass:</strong> {drink.strGlass}</p>
    </div>
  )
}

export default Home

