import { useState } from 'react';
import './App.css';
import Content from './Content';
import Header from './Header';
import Footer from './Footer';
import AddItem from './AddItem';
import SearchItem from './SearchItem';
function App() {
  const [newItem, setNewItem] = useState('')
  const [newSearch, setSearch] = useState('')
  const [items, setItem] = useState(JSON.parse(localStorage.getItem("Todo_list")) || []);

  const addItem = (message) => {
    console.log('Inside add item')
    console.log(message)

    const id = items.length ? items[items.length - 1].id + 1 : 1
    console.log('id ')
    console.log(id)
    const addNewItem = { id, checked: false, message }
    console.log(addNewItem)
    const listItem = [...items, addNewItem]
    setItem(listItem)
    localStorage.setItem("Todo_list", JSON.stringify(listItem))


  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newItem) return
    console.log(newItem)
    addItem(newItem)
    setNewItem('')
  }
  const handleCheckBox = (id) => {
    const listItem = items.map((items) => items.id === id ?
      { ...items, checked: !items.checked } : items)
    setItem(listItem)
    localStorage.setItem('Todo_list', JSON.stringify(listItem))
  }
  const handleDelete = (id) => {
    const listItem = items.filter((items) => items.id !== id)
    setItem(listItem)
    localStorage.setItem('Todo_list', JSON.stringify(listItem))

  }

  return (
    <div className="App">
      <Header title="88 Car Decor " />
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItem
        newSearch={newSearch}
        setSearch={setSearch}

      />
      <Content
        items={items.filter(item =>
          item.message.toLowerCase().includes(newSearch.toLowerCase())
        )}
        setItem={setItem}
        handleCheckBox={handleCheckBox}
        handleDelete={handleDelete}
      />
      <Footer length={items.length} />
    </div>
  );
}

export default App;
