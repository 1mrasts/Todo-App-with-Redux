import { useState } from 'react'
import { Outlet } from 'react-router'
import './App.css'
import { useAppDispatch, useAppSelector } from './app/store'
import { TaskBar } from './components/TaskBar'
import { tasksSlice } from './modules/tasks.slice'
import { notifyAboutTask } from './utils/time'

function App() {
	const [isAdd, setIsAdd] = useState<boolean>(false)
	const [date, setDate] = useState<string>('')
	const [name, setName] = useState<string>('')
	const [desc, setDesc] = useState<string>('')
	const [time, setTime] = useState<string>('')

	const selector = useAppSelector(tasksSlice.selectors.selectTasksByStore)
	const dispatch = useAppDispatch()

	function toggleAddHandle(
		name: string,
		desc: string,
		date: string,
		time: string
	) {
		const id = selector.length != 0 ? selector.length - 1 : 0
		if (isAdd === true && name.length !== 0 && date.length !== 0) {
			dispatch(tasksSlice.actions.createTask({ id, name, desc, date, time }))
			notifyAboutTask(dispatch, date, time, id)
			console.log(selector)
		}
		setIsAdd(!isAdd)
	}
	return (
		<>
			<TaskBar />
			<Outlet />
			<button
				onClick={() => {
					toggleAddHandle(name, desc, date, time)
				}}
			>
				Создать задачу
			</button>
			{isAdd ? (
				<div className='input__block'>
					<div className='inputs'>
						<input
							onChange={e => setName(e.target.value)}
							placeholder='Имя задачи'
						/>
						<input
							onChange={e => setDesc(e.target.value)}
							placeholder='Описание задачи'
						/>
					</div>
					<input type='date' onChange={e => setDate(e.target.value)} />
					<input type='time' onChange={e => setTime(e.target.value)} />
				</div>
			) : null}
		</>
	)
}

export default App
