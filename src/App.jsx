
import './App.css'
import Users from './components/users'

const userPromise = fetch('http://localhost:3000/user').then(res=>res.json())
function App() {
  return (
    <>
<h1>user management application </h1>
<Users userPromise={userPromise}></Users>

    </>
  )
}

export default App
