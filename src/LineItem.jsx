import React from 'react'

const LineItem = ({ items, handleCheckBox, handleDelete }) => {
    return (
        <li className="todo-item">
            <input className="todo-checkbox"
                key={items.id}
                type="Checkbox"
                checked={items.checked}
                onChange={() => handleCheckBox(items.id)}
            />
            <label className={`todo-label ${items.checked ? "completed" : ""}`}>{items.message}</label>

            {/* <button className="btn add">+</button> */}
            <button
                className="btn remove"
                onClick={() => { handleDelete(items.id) }}
                aria-label={`Delete ${items.item}`}
            >-</button>
        </li>
    )
}

export default LineItem
