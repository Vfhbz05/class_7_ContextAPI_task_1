import { useState } from 'react';


export const useUpdateTodos = (setTodo) =>{
	const [isUpdating, setIsUpdating] = useState(false);
	const [error, setError] = useState(null);

	const requestUpdateTodo = (id, newTitle) => {
		if(!newTitle || newTitle.trim() === ''){
			setError('Текст задачи не может быть пустым');
			return;
		}

		setIsUpdating(true);
		setError(null);

		fetch(`http://localhost:3005/todos/${id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json; charset=utf-8' },
			body: JSON.stringify({
				title: newTitle.trim(),
			}),
		})
		.then((rawResponse) => {
			if(!rawResponse.ok) throw new Error ('Ошибка сервера при обновлении')
			return rawResponse.json()
		})
		.then((updatedTodo) => {
			console.log('Задача обновилась, ответ сервера:', updatedTodo);
			setTodo((prevTodos) =>
				prevTodos.map((item) => (item.id === id ? updatedTodo : item))
			);
		})
		.catch((err) => {
			setError('Ошибка при обновлении задачи');
			console.error(err);
		})
		.finally(() => setIsUpdating(false));
		};

	return {
    isUpdating,
    requestUpdateTodo,
	error
  };
};

