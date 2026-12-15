import './App.css'
import { Route, Routes } from 'react-router'
import ProtectedRoute from "./Components/ProtectedRoute"
import HomePage from "./Pages/HomePage"
import ContactPage from './Pages/ContactPage'
import UserProfilePage from "./Pages/UserProfilePage"
import NotFoundPage from './Pages/NotFoundPage'
import CountersPage from "./Pages/CountersPage"
import CocktailPage from './Pages/CocktailPage'
import Navigation from './Components/Navigation'
function App() {

  return (
    <>
     <Routes>
      <Route path="/The-Sunset-Saloon" element ={<HomePage/>}/>
      <Route path="/contact" element={<ContactPage/>}/>
      {/* :userId comes from route in address bar*/}
      <Route path="/user-profile/:userId" element={<UserProfilePage/>}/>
      <Route path="/counters" element={<CountersPage/>}/>
      <Route path="/cocktail" element={<CocktailPage/>}/>
      <Route path='*' element={<NotFoundPage/>} />
     </Routes>
     <Navigation />
    </> 
    );
}

export default App
