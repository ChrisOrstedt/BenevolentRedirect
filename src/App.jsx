import Navbar from './components/Navbar'
import Feed from './pages/feed'
import Links from './pages/links'
import Works from './pages/works'

function App() {
console.log(window.location)
let component

  switch (window.location.pathname){
    case "/":
      component = <Feed/>
      break
    case "/pages/feed":
      component = <Feed/>
      break
    case "/pages/works":
      component = <Works/>
      break
    case "/pages/links":
      component = <Links/>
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
