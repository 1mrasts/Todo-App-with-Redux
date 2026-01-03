import { useAppDispatch, useAppSelector } from '../app/store'
import { tasksSlice, type Task, type TaskId } from '../modules/tasks.slice'

export function AllTasks() {
	const allTask: Task[] = useAppSelector(tasksSlice.selectors.selectTasks)
	const dispatch = useAppDispatch()
	const selector = useAppSelector(tasksSlice.selectors.selectTasks)

	function doneTask(id: TaskId) {
		allTask.find(item => {
			if (item.id === id) {
				dispatch(tasksSlice.actions.completeTask({ id }))
				console.log(selector)
			}
		})
	}

	return (
		<>
			<p>Все задачи</p>
			<ul>
				{allTask.map(item => (
					<li onClick={() => doneTask(item.id)} key={item.id}>
						{item.isDone ? (
							<s>
								{item.name} - {item.date}
							</s>
						) : (
							<>
								{item.name} - {item.date}
							</>
						)}
					</li>
				))}
			</ul>
		</>
	)
}
