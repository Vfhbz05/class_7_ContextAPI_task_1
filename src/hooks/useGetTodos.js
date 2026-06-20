import { useEffect, useState } from 'react';


export const useGetTodos = (setTodo) => {
	const [isTodoLoading, setIsTodoLoading] = useState(false);
	const [todosError, setTodosError] = useState(null);

	useEffect(()=>{
		Promise.resolve().then(() => {
			setIsTodoLoading(true);
			setTodosError(null);
		});
		fetch('http://localhost:3005/todos')
		.then((loadedData) => {
			if(!loadedData.ok) throw new Error('Ошибка сервера')
			return loadedData.json()
		})
		.then((loadedTodo) => {
			setTodo(loadedTodo);
		})
		.catch(() => {
			setTodosError('Не удалось загрузить список задач');
		})
		.finally(()=> {
			setIsTodoLoading(false);
		});
	}, [setTodo]);

	return {isTodoLoading, todosError}
}
