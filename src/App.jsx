import Navbar from './components/Navbar'
import Feed from './pages/feed'
import Links from './pages/links'
import Works from './pages/works'
import Events from './pages/events'

function App() {
console.log(window.location)
let component

  switch (window.location.pathname){
    case "/":
      component = <Feed/>
      break
    case "/feed":
      component = <Feed/>
      break
    case "/works":
      component = <Works/>
      break
    case "/links":
      component = <Links/>
      break
    case "/events":
      component = <Events/>
      break

  }  
  return (
    <> 
      <Navbar/> 
      {component}
    </>
  )
}

export default App
