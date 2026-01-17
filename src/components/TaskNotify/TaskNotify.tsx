import { useAppDispatch, useAppSelector } from '../../app/store'
import { tasksSlice, type TaskId } from '../../modules/tasks.slice'
import styles from './TaskNotify.module.css'

type TaskNotifyProps = {
	id: TaskId
}

export function TaskNotify({ id }: TaskNotifyProps) {
	const dispatch = useAppDispatch()
	const task = useAppSelector(state =>
		tasksSlice.selectors.selectTaskById(state, id)
	)
	function hideNotifyTask() {
		dispatch(tasksSlice.actions.notifyTask({ id }))
	}

	// TODO: Сделать функцию которая по нажатию на весь блок будет его скрывать
	return (
		<div className={styles['notify']} onClick={hideNotifyTask}>
			<h4>
				{task.name} - {task.time}
			</h4>
			<h6>(кликни чтобы скрыть)</h6>
		</div>
	)
}
