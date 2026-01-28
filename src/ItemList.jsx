import React from 'react'
import LineItem from './LineItem';
const ItemList = ({items,handleCheckBox,handleDelete}) => {
  return (
    <div>
        <ul className="todo-list">
        {items.map((items, index) => (
          <LineItem
          items={items}
          key={items.id}
          handleCheckBox={handleCheckBox}
          handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  )
}

export default ItemList
