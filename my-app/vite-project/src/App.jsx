import {useState} from 'react'
export default function App() {
  console.log('inside the component')
  const [count, setCount] = useState(0);
  console.log(Math.round(Math.random()*100));
  const handleClick = () => {
    console.log('inside event handler');
    setCount((preValue) => preValue + 1)  // guranted state update 
    // setCount(count+1);   99.99%
    console.log('state updated next ')
  }
  return (
    <div>
      {console.log('inside jsx')}
      <h1>Hello World </h1>
      <h2>Counter - { count }</h2>
      <button onClick={handleClick}>+1</button>
    </div>
  )
}