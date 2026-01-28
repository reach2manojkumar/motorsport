import React from 'react'
import { MdClear } from "react-icons/md";

const SearchItem = ({newSearch,setSearch}) => {
  return (
   <form className='searchForm' onSubmit={(e) => e.preventDefault()}>
            <label htmlFor='search'>Search</label>
            <input
                id='search'
                type='text'
                role='searchbox'
                placeholder='Search Items'
                value={newSearch}
                onChange={(e) => setSearch(e.target.value)}
            />
        </form>
  )
}

export default SearchItem
