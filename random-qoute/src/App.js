import {useState , useEffect} from "react";
import './App.css'
function App(){
  const[quote , setQuote] = useState(null)
  const[load , setLoad] = useState(false)
  
  function fetchQoute (){
    setLoad(true)
    fetch('https://dummyjson.com/quotes/random')
    .then((response)=> response.json())
    .then((data)=>{
      setQuote(data)
      setLoad(false)
    }
  )
  }

  useEffect (()=>{
    fetchQoute()
  }, [])

  return(
    <div className="container">
    <h1>Random Quote App</h1>
    {load ? 
    <h3>Loading..</h3>:(
      <>
    {quote && <h2>quote :{quote.quote}</h2>}
    {quote && <h2>author : {quote.author}</h2>}
    </>
    )
    }
    <button onClick={fetchQoute}>New Quote</button>
    </div>
  )
}
export default App