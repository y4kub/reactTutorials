export default function Todo({ todo }) {
  return (
    <>
      <input type="checkbox" />
      {todo.title}
      {console.log(todo.title)}
      <input type="text" />
      <button>Save</button>
      <button>Edit</button>
      <button>Delete</button>
    </>
  );
}
