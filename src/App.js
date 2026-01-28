import { useState } from 'react';
import './App.css';
import Content from './Content';
import Header from './Header';
import Footer from './Footer';
function App() {
  const [items, setItem] = useState([
    { id: 1, checked: true, message: "Seat Cover" },
    { id: 2, checked: false, message: "Sunflim" },
    { id: 3, checked: true, message: "Andriod and music" }
  ]);
   const handleCheckBox =(id) =>{
      const listItem = items.map((items)=> items.id === id ?
       {...items,checked:!items.checked}:items)
      setItem(listItem)
      localStorage.setItem('todo_check',JSON.stringify(listItem))
    }
    const handleDelete =(id)=>{
      const listItem= items.filter((items)=> items.id !== id )
      setItem(listItem)
      localStorage.setItem('todo_List',JSON.stringify(listItem))
    
    }
  return (
    <div className="App">
      <Header title="88 Car Decor " />
      <Content
        items={items}
        setItem={setItem}
        handleCheckBox={handleCheckBox}
        handleDelete={handleDelete}
        />
        <Footer length={items.length}/>
    </div>
  );
}

export default App;
