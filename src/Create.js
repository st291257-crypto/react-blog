import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Create = () => {
	const [title, setTitle] = useState('');
	const [body, setBody] = useState('');
	const [author, setAuthor] = useState('Mary Jane');
	const [isPending, setIspending] = useState(false);
	const navigate = useNavigate();

	const clearForm = () => {
		setTitle('');
		setBody('');
		setAuthor('');
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const blog = { title, body, author };
		setIspending(true);

		fetch('http://localhost:8000/posts', {
			method: 'Post',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(blog),
		}).then(() => {
			console.log('New post wass added!');
			setIspending(false);
			clearForm();
			navigate('/');
		});
	};

	return (
		<div className="create">
			<h2>Add a new post!</h2>
			<form onSubmit={handleSubmit}>
				<label>Post Title</label>
				<input
					type="text"
					required
					value={title}
					onChange={(e) => {
						setTitle(e.target.value);
					}}
				/>

				<label>Post content</label>
				<textarea
					value={body}
					onChange={(e) => {
						setBody(e.target.value);
					}}
				></textarea>

				<label>Author</label>
				<select
					value={author}
					onChange={(e) => {
						setAuthor(e.target.value);
					}}
				>
					<option value="John Doe">John Doe</option>
					<option value="Mary Jane">Mary Jane</option>
					<option value="Tom Soyer">Tom Soyer</option>
				</select>
				{isPending && <button disabled>Adding post...</button>}
				{!isPending && <button>Create Post</button>}
			</form>
		</div>
	);
};

export default Create;
