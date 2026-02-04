import React from 'react'
import { Button } from './ui/button';

interface Props{
  count: number;
  onIncrement: () => void;
}
function counter({count, onIncrement }: Props) {
  return (
    <div>
      <p>count: {count} </p>
      <Button onClick={onIncrement}>Increment</Button>
    </div>
  )
}

export default React.memo(counter);