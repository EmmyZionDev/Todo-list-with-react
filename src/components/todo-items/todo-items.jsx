import "./todo-items.css";
import Button from '../button/button';

const TodoItems = ({ info, toEdit, editTodos, onSave, deleteTodos, toggleCompleted }) => {
  return (
    <div className='todo-items'>
      <input style={{ cursor: "pointer" }}
        type="checkbox"
        checked={info.completed}
        onChange={() => toggleCompleted(info.id)}
      />

      {info.onEdit
        ? <input value={info.text} onChange={(e) => editTodos(info.id, e.target.value)} />
        : <p style={{ textDecoration: info.completed ? "line-through" : "none" }}>{info.text}</p>
      }

      <div className="todo-items-buttons">
        <Button style={{
          backgroundColor: "tomato",
          color: "white",
          border: "none",
          paddingBlock: 10,
          paddingInline: 10,
          borderRadius: 4,
          cursor: "pointer"
        }} action={() => deleteTodos(info.id)}>Delete</Button>

        <Button style={{
          backgroundColor: "#000",
          color: "white",
          border: "none",
          paddingBlock: 10,
          paddingInline: 10,
          borderRadius: 4,
          cursor: "pointer"
        }} action={info.onEdit ? () => onSave(info.id) : () => toEdit(info.id)} id={info.id}>
          {info.onEdit ? "Save" : "Edit"}
        </Button>
      </div>
    </div>
  )
}

export default TodoItems
