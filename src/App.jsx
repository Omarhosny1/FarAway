import "./App.css"
import Logo from './Component/Logo';
import Form from './Component/Form';
import PackingList from './Component/PackingList';
import { useState } from "react";
import State from "./Component/State";


const App = () => {
  const [item, setItem] = useState([]);

  function handleAddItem(i) {
    setItem((item) => [...item, i])
  }

  function handleDeleteItem(id) {
    setItem((item) => item.filter((i) => i.id !== id))
  }

  function handleCheckedItem(id) {
    setItem((item) => {
      return item.map((i) =>
        i.id === id ? { ...i, packed: !i.packed } : i
      )
    })
  }

  function handleClearItems() {
    let confirm = window.confirm(
      "Are you sure you want to delete all items?"
    );
    if (confirm) setItem([])
  }
  return (
    <div className="app">
      <Logo />
      <Form onHandleAdd={handleAddItem} />
      <PackingList Item={item} onHandleDelete={handleDeleteItem} onHandleChecked={handleCheckedItem} onClearList={handleClearItems} />
      <State Item={item} />
    </div>
  )
}

export default App
