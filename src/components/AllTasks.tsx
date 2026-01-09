import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '../app/store'
import { tasksSlice, type Task, type TaskId } from '../modules/tasks.slice'

export function AllTasks() {
	const allTask: Task[] = useAppSelector(
		tasksSlice.selectors.selectTasksByStore
	)
	const dispatch = useAppDispatch()

	function doneTask(id: TaskId) {
		allTask.find(item => {
			if (item.id === id) {
				dispatch(tasksSlice.actions.completeTask({ id }))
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
								{item.name} - {dayjs(item.date).format('DD.MM.YYYY')}
							</s>
						) : (
							<>
								{item.name} - {dayjs(item.date).format('DD.MM.YYYY')}
							</>
						)}
					</li>
				))}
			</ul>
		</>
	)
}
