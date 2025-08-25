import React from 'react'
import { useState } from 'react'

function Todo() {
    const [todo, setTodo] = useState("")
    const [todos, setTodos] = useState([])
    const [editingId, setEditingId] = useState(null)
    const [editingText, setEditingText] = useState("")

    const generateId = () => Math.random().toString(36).substr(2, 9)

    const handleEdit = (id, text) => {
        setEditingId(id)
        setEditingText(text)
    }

    const handleSaveEdit = () => {
        setTodos(todos.map(item => 
            item.id === editingId 
                ? { ...item, todo: editingText }
                : item
        ))
        setEditingId(null)
        setEditingText("")
    }

    const handleCancelEdit = () => {
        setEditingId(null)
        setEditingText("")
    }

    const handleDelete = (id) => {
        setTodos(todos.filter(item => item.id !== id))
    }

    const handleAdd = () => {
        if (todo.trim() !== "") {
            setTodos([...todos, { id: generateId(), todo: todo.trim(), isCompleted: false }])
            setTodo("")
        }
    }

    const handleChange = (e) => {
        setTodo(e.target.value)
    }

    const handleCheckbox = (id) => {
        setTodos(todos.map(item =>
            item.id === id 
                ? { ...item, isCompleted: !item.isCompleted }
                : item
        ))
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAdd()
        }
    }

    return (
        <div className="container mt-5 mx-auto my-5 rounded-xl min-h-[80vh] bg-gray-800 p-5 max-w-4xl">
            <div className="addTodo mb-8">
                <h2 className='text-2xl font-bold text-white mb-4'>Add a Todo</h2>
                <div className="flex gap-3">
                    <input 
                        onChange={handleChange} 
                        onKeyPress={handleKeyPress}
                        value={todo} 
                        type="text" 
                        placeholder="Enter your todo" 
                        className="flex-1 px-3 py-2 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    />
                    <button 
                        onClick={handleAdd} 
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors"
                    >
                        Add
                    </button>
                </div>
            </div>

            <h2 className='text-2xl font-bold text-white mb-4'>Your Todos</h2>
            
            <div className="todos space-y-3">
                {todos.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">No todos yet. Add one above!</p>
                ) : (
                    todos.map(todoItem => (
                        <div key={todoItem.id} className="todo flex items-center gap-3 p-3 bg-gray-700 rounded-lg">
                            <input 
                                onChange={() => handleCheckbox(todoItem.id)} 
                                type="checkbox" 
                                checked={todoItem.isCompleted}
                                className="w-4 h-4 text-blue-600 bg-gray-600 border-gray-500 rounded focus:ring-blue-500"
                            />
                            
                            <div className="flex-1">
                                {editingId === todoItem.id ? (
                                    <input
                                        type="text"
                                        value={editingText}
                                        onChange={(e) => setEditingText(e.target.value)}
                                        className="w-full px-2 py-1 rounded border border-gray-600 bg-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') handleSaveEdit()
                                            if (e.key === 'Escape') handleCancelEdit()
                                        }}
                                        autoFocus
                                    />
                                ) : (
                                    <span className={`text-white ${todoItem.isCompleted ? "line-through text-gray-400" : ""}`}>
                                        {todoItem.todo}
                                    </span>
                                )}
                            </div>
                            
                            <div className="buttons flex gap-2">
                                {editingId === todoItem.id ? (
                                    <>
                                        <button 
                                            onClick={handleSaveEdit} 
                                            className="bg-green-600 hover:bg-green-700 px-3 py-1 text-sm font-bold text-white rounded-md transition-colors"
                                        >
                                            Save
                                        </button>
                                        <button 
                                            onClick={handleCancelEdit} 
                                            className="bg-gray-600 hover:bg-gray-700 px-3 py-1 text-sm font-bold text-white rounded-md transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button 
                                            onClick={() => handleEdit(todoItem.id, todoItem.todo)} 
                                            className="bg-blue-600 hover:bg-blue-700 px-3 py-1 text-sm font-bold text-white rounded-md transition-colors"
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(todoItem.id)} 
                                            className="bg-red-600 hover:bg-red-700 px-3 py-1 text-sm font-bold text-white rounded-md transition-colors"
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default Todo