import { useState } from 'react'

import './App.css'
import Footer from './Components/Footer/Footer'
import Banner from './Components/banner/Banner';
import DisplayRow from "./Components/DisplayRow/DisplayRow";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Banner/>
      <DisplayRow/>
      <Footer />
    </>
  );
}

export default App
