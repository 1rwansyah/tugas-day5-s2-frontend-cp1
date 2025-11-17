import { useState } from "react"
import { useTodo } from "../hooks/useTodo";

export default function TodoForm() {
    const [text, setText] = useState('');
    const {createTodo, loading} = useTodo();

    const handleSubmit = (e: React.FormEvent) => {
       e.preventDefault()
       if (! text.trim()) return;
       createTodo(text)
       setText('')
    }
    return (
        <form onSubmit={handleSubmit}>
          <input 
          type="text"
          onChange={(e) => setText (e.target.value)}
          className="border"
          disabled={loading}
          value={text}
          placeholder="add new task..."
          />
          <button type="submit" disabled={loading}
           className="ml-4">add</button>
        </form>
    )
}