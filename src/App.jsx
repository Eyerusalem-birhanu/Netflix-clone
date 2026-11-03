import { useState } from 'react'

import './App.css'
import MovieCard from './Components/MovieCards/MovieCards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<MovieCard/>

    </>
  )
}

export default App
