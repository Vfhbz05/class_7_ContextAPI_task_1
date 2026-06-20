import { useState } from 'react';

function debounce(func, wait) {
  	let timeout;
  	return function(...args) {
   	 	clearTimeout(timeout);
   	 	timeout = setTimeout(() => func(...args), wait);
 	};
}

export const useSearchTodos = () =>{
	const [search, setSearch] = useState('');
	

	const debounceSetSearch = debounce((request)=>{
		setSearch(request);
	}, 30);
	
	const handleSearch = (event) => {
    debounceSetSearch(event.target.value);
  };

  	const filteredTodos = (todos) => {
    if (!search || !search.trim()) {
      return todos;
    }
	
    const lowerRequest = search.toLowerCase();
    return todos.filter(item => item.title.toLowerCase().includes(lowerRequest));
};

	const clearSearch = () => {
    	setSearch('');
  	};

  return {
    search,
    handleSearch,
    filteredTodos,
    clearSearch
  };
};

