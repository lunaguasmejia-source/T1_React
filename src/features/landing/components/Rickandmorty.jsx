import {useState} from 'react'

export const Rickandmorty = () => {
    const [color, setColor] = useState("red");
  return (
    <div> <h1>My favorite color is {color}!</h1>
    <button type= "button" onClick={() =>
        setColor("blue")}>Blue</button>
    </div>
  )
}