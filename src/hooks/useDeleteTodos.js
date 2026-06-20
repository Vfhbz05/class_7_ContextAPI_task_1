import { useState } from 'react';

export const useDeleteTodos = (setTodo) =>{
	const [isDeleting, setIsDeleting] = useState('');
	const [errorDelete, setErrorDelete] = useState('');
		
	const requestDeleteTodo = (id) => {

		if(!id) return;

		setIsDeleting(true);
		setErrorDelete(null);
    	
		fetch(`http://localhost:3005/todos/${id}`, {
			method: 'DELETE'
		})
		.then((rawResponse) => {
			if(!rawResponse.ok) throw new Error('Ошибка сервера');
			return rawResponse.json()
		})
		.then((response) => {
			console.log(`Задача с ID ${id} успешно удалена, ответ сервера:`, response);
			setTodo((prevTodos) => prevTodos.filter((item) => item.id !== id));
		})
		.catch((err) => {
			setErrorDelete('Ошибка при удалении задачи');
			console.error(err);
		})
		.finally(() => setIsDeleting(false));
	};

	return{
		requestDeleteTodo, 
		isDeleting, 
		errorDelete
	};
};
