import { useAppDispatch, useAppSelector } from '../app/store'
import { tasksSlice, type Task, type TaskId } from '../modules/tasks.slice'

export function TodayTasks() {
	const allTask: Task[] = useAppSelector(tasksSlice.selectors.selectTasks)
	const dispatch = useAppDispatch()
	const selector = useAppSelector(tasksSlice.selectors.selectTasks)

	// TODO: Сделать выполнение таска по клику
	function doneTask(id: TaskId) {
		allTask.find(item => {
			if (item.id === id) {
				console.log(selector)
				dispatch(tasksSlice.actions.completeTask({ id }))
			}
		})
	}

	return (
		<>
			<p>today</p>
			<ul>
				{allTask.map(item => (
					<li onClick={() => doneTask(item.id)} key={item.id}>
						{item.isDone ? <s>{item.name}</s> : item.name}
					</li>
				))}
			</ul>
		</>
	)
}
