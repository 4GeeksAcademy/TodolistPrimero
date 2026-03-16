import React, { useState } from "react";

const Home = () => {

	const [tasks, setTasks] = useState([]);

	const addTask = (e) => {
		if (e.key === "Enter" && e.target.value !== "") {
			setTasks([...tasks, e.target.value]);
			e.target.value = "";
		}
	};

	const deleteTask = (index) => {
		setTasks(tasks.filter((task, i) => i !== index));
	};

	return (
		<div className="container text-center mt-5">

			<h1 className="titulo">Cosas Que Hacer</h1>

			<div className="todo-container mx-auto">

				<input
					type="text"
					placeholder="¿Que hay que hacer?"
					onKeyDown={addTask}
					className="input-task"
				/>

				<ul className="list-group">

					{tasks.length === 0 ? (
						<li className="list-group-item text-muted">
							No tasks, add a task
						</li>
					) : (
						tasks.map((task, index) => (
							<li
								key={index}
								className="list-group-item task"
							>
								{task}

								<span
									className="delete"
									onClick={() => deleteTask(index)}>
									❌
								</span>

							</li>
						))
					)}

				</ul>

				<div className="footer">
					{tasks.length} items left
				</div>

			</div>

		</div>
	);
};

export default Home;