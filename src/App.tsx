import React, { Suspense, useCallback, useState } from 'react'
import ExpensiveCalculation from './components/ExpensiveCalculation';
import LazyComponents from './components/LazyComponents';
import Counter from './components/COunter';
import { Button } from './components/ui/button';


function App() {
  const [count, setCount] = useState(0);
  const [showLazy, setShowLazy] = useState(false);
  const increment = useCallback (() => {
setCount ((prev) => prev +1);

  }, []);
  return (
    <div className="">
<h1> React Performance Optimization </h1>
<Counter count={count} onIncrement = {increment}/>
<ExpensiveCalculation number = {count || 1}/>
<Button onClick={() => setShowLazy ((prev)=> !prev)}>
  Toggle Lazy Component
</Button>
{showLazy &&(
  <Suspense fallback={<div>Loading...</div>}>
<LazyComponents/>
  </Suspense>
)}
    </div>
  );
}

export default App