import './App.css'
import Props from './component/Props'
import UseState from './component/UseState'

function App() {
  const name='React JS Library'

  return (
    <>
      <h1>Hello {name}</h1>
      
      {/* <Props name="Abhay" rollno="25B012232432" course="B.Tech"/> */}
      <UseState/>
    </>
  )
}

export default App