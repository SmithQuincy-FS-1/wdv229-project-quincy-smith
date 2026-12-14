import { useEffect, useState } from 'react'
import axios from 'axios'
import { Search, ChefHat, Utensils } from 'lucide-react'
import './App.css'

function App() {
  const [query, setQuery] = useState('chicken')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchMeals = async (searchTerm) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
      )
      setMeals(response.data.meals || [])
    } catch (err) {
      setError('Could not load recipes right now.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMeals('chicken')
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    fetchMeals(query.trim() || 'chicken')
  }

  return (
    <main>
      <header>
        <h1>
          <ChefHat size={24} /> Recipe Explorer
        </h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes..."
          />
          <button type="submit">
            <Search size={16} /> Search
          </button>
        </form>
      </header>

      {loading && <p>Loading recipes...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && meals.length === 0 && (
        <p>No recipes found for "{query}". Try another search.</p>
      )}

      <section>
        {meals.map((meal) => (
          <article key={meal.idMeal}>
            <img src={meal.strMealThumb} alt={meal.strMeal} width="240" />
            <h2>{meal.strMeal}</h2>
            <p>
              <Utensils size={14} /> {meal.strCategory} · {meal.strArea}
            </p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App
