import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

function DrinkDetails() {
  const { id } = useParams( )
  const [drink, setDrink] = useState(null)

  useEffect(() => {
    const fetchDrink = async () => {
      try {
        const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        setDrink(response.data.drinks[0])
      } catch (error) {
        console.error('Error fetching drink details:', error)
      }
    }

    fetchDrink()
       },  [id])

  if (!drink) {
    return <p className="text-center">Loading...</p>
  }


  return (
    <div className="container text-center">
      <h2 className="mb-6">{drink.strDrink}</h2>
      <img
        src={drink.strDrinkThumb}
        alt={drink.strDrink}
        className="img-fluid mb-4"
        style={{ maxWidth: '450px', borderRadius: '30px' }}
      />

      <h3 className="mt-6">Ingredients:</h3>
      <ul className="list-unstyled">
        {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
          const ingredient = drink[`strIngredient${num}`]
          const measure = drink[`strMeasure${num}`]
          return (
            ingredient && (
              <li key={num}>
                {ingredient} {measure ? `- ${measure}` : ''}
              </li>
            )
          )
        })}
      </ul>
           
           <p><strong>Instructions:</strong> <br></br>     {drink.strInstructions}</p>

    </div>
  )
}

export default DrinkDetails




