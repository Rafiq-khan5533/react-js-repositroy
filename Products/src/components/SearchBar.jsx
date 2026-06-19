import React from 'react'
import { useState } from 'react'
function SearchBar({search, setSearch}) {
  return (
    <div>
        <input type="text" onChange={(e)=>setSearch(e.target.value)} value={search} />
    </div>
  )
}

export default SearchBar