import { useState } from 'react';

export const useAddTodos = (setTodo) => {
	const [isLoading, setIsLoading] = useState(false);
	const [errorAdd, setErrorAdd] = useState(null);

	const requestAddTodo = (taskText) => {
		const safeText = typeof taskText === 'string' ? taskText : String(taskText || '');
		if(!safeText || safeText.trim().length <2) {
			setErrorAdd('Текст задачи должен содержать минимум 2 символа');
			return;
		}

		setIsLoading(true);
		setErrorAdd(null);

		fetch('http://localhost:3005/todos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json; charset=utf-8'},
			body: JSON.stringify({
				title: safeText.trim(),
			})
		})
		.then((rawResponse)=>{
			if(!rawResponse.ok) throw new Error('Ошибка сервера при добавлении задачи');
			return rawResponse.json();
		})
		.then((newTodo)=>{
			setTodo(prevTodos => [...prevTodos, newTodo]);
		})
		.catch(()=>{
			setErrorAdd('Ошибка при добавлении задачи');
		})
		.finally(() => setIsLoading(false));
		}
		return {
			requestAddTodo, 
			isLoading,
			errorAdd
		}
}
