import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CompOne from './Components/CompOne/CompOne.jsx'
import CompTwo from './Components/CompTwo/CompTwo.jsx'
import CompThree from './Components/CompThree/CompThree.jsx'
import CompFour from './Components/CompFour/CompFour.jsx'
import CompFive from './Components/CompFive/CompFive.jsx'
import Footer from './Components/Footer/Footer.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CompOne/>
    <CompTwo></CompTwo>
    <CompThree></CompThree>
    <CompFour></CompFour>
    <CompFive></CompFive>
    <Footer></Footer>
  </StrictMode>
)
