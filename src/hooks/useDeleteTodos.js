import { useState } from 'react';

export const useDeleteTodos = (todo, setTodo) =>{
	const [deleteValue, setDeleteValue] = useState('');
	const [isDeleting, setIsDeleting] = useState('');
	const [errorDelete, setErrorDelete] = useState('');
		
	const onDeleteInput = (event) =>{
		setDeleteValue(event.target.value);
	}
	const getDeleteId = (userNumberTask) =>{

		const numberTask = Number(userNumberTask.trim());
					
		if(isNaN(numberTask)){
			console.log('Неверный формат');
			setErrorDelete('Введите  номер задачи для удаления');
			return null
		}
			
		if(numberTask > todo.length){
			console.log(`Задачи с номером ${numberTask} не существует`);
			setErrorDelete(`Задачи с номером ${numberTask} не существует. Максимальный номер: ${todo.length}`);
			return null;
		}
			
		const taskDeleteId = todo[numberTask-1]?.id;
	
		if(!taskDeleteId){
			console.log('Не удалось найти ID задачи');
			setErrorDelete('Не удалось найти ID задачи');
			return null
		}
	
		return {
			id: taskDeleteId,
		}
	}
	
	const getDeleteWithSorted = (userNumberTask, sortedList) =>{

		const nomerTask = Number(userNumberTask.trim());

		if(isNaN(userNumberTask)){
			console.log('Неверный формат');
			setErrorDelete('Введите  номер задачи для удаления');
			return null
		}
			
		if(userNumberTask > sortedList.length){
			console.log(`Задачи с номером ${nomerTask} не существует`);
			setErrorDelete(`Задачи с номером ${nomerTask} не существует. Максимальный номер: ${sortedList.length}`);
			return null;
		}

		const taskFromSortedList = sortedList[nomerTask-1];
		
		if(!taskFromSortedList || !taskFromSortedList.id){
			setErrorDelete('Не удалось найти ID задачи');
			return null;
		}
		return {
			id: taskFromSortedList.id
		}
	}
		const requestDeleteTodo = (sortedList = null) =>{
			const deleteData = sortedList 
            ? getDeleteWithSorted(deleteValue, sortedList)
            : getDeleteId(deleteValue);

			if(!deleteData){
				return;
			}
	
			setIsDeleting(true);
	
			fetch(`http://localhost:3005/todos/${deleteData.id}`, {
				method: 'DELETE'
			})
			.then((rawResponse)=>rawResponse.json())
			.then((response)=>{
				console.log(`Задача №${deleteValue} успешно удалена, ответ сервера:`, response);
				setTodo(prevTodos => prevTodos.filter(item => item.id !== deleteData.id));
				setDeleteValue('');
				setErrorDelete('');
			})
			.finally(()=>setIsDeleting(false));
		}
	return{
		requestDeleteTodo, onDeleteInput, isDeleting, errorDelete, deleteValue
	}
}
