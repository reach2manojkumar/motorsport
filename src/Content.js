
import './Content.css'
import ItemList from './ItemList';

function Content({items,handleCheckBox,handleDelete}) {
  return (
    <>
    {(items.length) ? (
    <ItemList
    items={items}
    handleCheckBox={handleCheckBox}
    handleDelete={handleDelete}
    />
      ) : (
        <p> List is empty</p>
      )}
    </>
  );
}

export default Content;
