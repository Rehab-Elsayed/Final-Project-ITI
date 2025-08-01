import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Search() {
  const [searchTerm, setSearchTerm] = useState('')
  const [results, setResults] = useState([ ])

  const handleSearch = async () => {
    try {
      const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchTerm}`)
      setResults(response.data.drinks || [ ])
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  return (
    <div className="text-center">
      <h2 className="mb-4">Search for a Drink</h2>

      <div className="input-group mb-3 w-75 mx-auto">
        <input  className="form-control"
          type="text"
          placeholder="Enter drink name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="row" >
        {results.map((drink) => (
          <div className="col-md-4 mb-4 d-flex justify-content-center" key={drink.idDrink}>
            <div className="card ">
              <img
                src={drink.strDrinkThumb}
                className="card-img-top  img-fluid rounded mb-4"
                alt={drink.strDrink}
                style={{ maxWidth: '250px', borderRadius: '30px' }}
              />
              <div className="card-body">
                <h5 className="card-title">{drink.strDrink}</h5>
                <Link
                  to={`/drink/${drink.idDrink}`}
                  className="btn btn-outline-secondary"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Search


