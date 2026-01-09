import { useState } from 'react'
import { Outlet } from 'react-router'
import './App.css'
import { useAppDispatch, useAppSelector } from './app/store'
import { TaskBar } from './components/TaskBar'
import { tasksSlice } from './modules/tasks.slice'

function App() {
	const [isAdd, setIsAdd] = useState<boolean>(false)
	const [date, setDate] = useState<string>('')
	const [name, setName] = useState<string>('')
	const selector = useAppSelector(tasksSlice.selectors.selectTasksByStore)
	const dispatch = useAppDispatch()
	const desc: string = 'Это описание окда?'

	function toggleAddHandle() {
		if (isAdd === true && name.length !== 0 && date.length !== 0) {
			dispatch(tasksSlice.actions.createTask({ name, desc, date }))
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
					toggleAddHandle()
				}}
			>
				X
			</button>
			{isAdd ? (
				<>
					<input onChange={e => setName(e.target.value)} />
					<input type='date' onChange={e => setDate(e.target.value)} />
				</>
			) : null}
		</>
	)
}

export default App
