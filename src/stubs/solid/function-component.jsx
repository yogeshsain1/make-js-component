import { createSignal } from "solid-js";

export default function ComponentName(props) {
  const [count, setCount] = createSignal(0);
  return (
    <div>
      <div>Hello ComponentName</div>
      <button onClick={() => setCount(count() + 1)}>Clicked {count()}</button>
    </div>
  );
}

import { createSignal } from "solid-js";

export default function ComponentName(props) {
  const [count, setCount] = createSignal(0);
  return (
    <div>
      <div>Hello ComponentName</div>
      <button onClick={() => setCount(count() + 1)}>Clicked {count()}</button>
    </div>
  );
}
```jsx
export default function ComponentName(props) {
  return <div>Hello ComponentName</div>;
}

```
