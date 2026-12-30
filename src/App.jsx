import Navbar from "./components/Navbar"
import "./App.css"
import Work from "./components/Work"
import Stripes from "./components/Stripes"
import Products from "./components/Products"
import Marquees from "./components/Marquees"
import Cards from "./components/Cards"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="app-shell min-h-screen w-full overflow-x-hidden">
     <Navbar/>
     <Work/>
     <Stripes/>
     <Products/>
     <Marquees/>
     <Cards/>
     <Footer/>
    </div>
  )
}

export default App