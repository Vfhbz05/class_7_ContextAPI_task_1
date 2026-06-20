import { useState } from 'react';

export const useDeleteTodos = (setTodo) =>{
	const [deleteValue, setDeleteValue] = useState('');
	const [isDeleting, setIsDeleting] = useState('');
	const [errorDelete, setErrorDelete] = useState('');
		
	const onDeleteInput = (event) =>{
		setDeleteValue(event.target.value);
		setErrorDelete('');
	};

	const getDeleteId = (todoList) =>{

		const numberTask = Number(deleteValue.trim());
					
		if(isNaN(numberTask) || numberTask < 1){
			console.log('Неверный формат');
			setErrorDelete('Введите  номер задачи для удаления');
			return null;
		}
			
		if(!todoList || numberTask > todoList.length){
			console.log(`Задачи с номером ${numberTask} не существует`);
			setErrorDelete(`Задачи с номером ${numberTask} не существует. Максимальный номер: ${todoList.length}`);
			return null;
		}
			
		const taskDeleteId = todoList[numberTask-1]?.id;
	
		if(!taskDeleteId){
			console.log('Не удалось найти ID задачи');
			setErrorDelete('Не удалось найти ID задачи');
			return null;
		}
	
		return {
			id: taskDeleteId,
		};
	};

	const requestDeleteTodo = (currentList) => {
		const todoListForValidation = currentList || [];
		const deleteData = getDeleteId(todoListForValidation);
		
		if (!deleteData) {
    		return;
		}

    	setIsDeleting(true);
		fetch(`http://localhost:3005/todos/${deleteData.id}`, {
			method: 'DELETE'
		})
		.then((rawResponse) => rawResponse.json())
		.then((response) => {
			console.log(`Задача №${deleteValue} успешно удалена, ответ сервера:`, response);
			setTodo(prevTodos => prevTodos.filter(item => item.id !== deleteData.id));
			setDeleteValue('');
			setErrorDelete('');
		})
		.catch((err) => {
			setErrorDelete('Ошибка при удалении задачи');
			console.error(err);
		})
		.finally(() => setIsDeleting(false));
	};

	return{
		requestDeleteTodo, 
		onDeleteInput, 
		isDeleting, 
		errorDelete, 
		deleteValue
	};
};
