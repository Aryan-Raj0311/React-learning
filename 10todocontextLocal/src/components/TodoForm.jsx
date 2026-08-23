import React, { useState } from 'react'
import { useTodo } from '../context';

function TodoForm() {
    //yeh individual todo ke liye hai state define kar rhe hai
    const[todo , setTodo] = useState("")
    //add karna tha na todo ko dlne ke baad humlog isiliye aise kiye hai add liye hai useTodo se add kr diye hai
    const {addTodo} = useTodo()

    const add = (e) =>{
        e.preventDefault()

        if(!todo) return

        //Date.now yaha dene ke jarut nhi hai kyuki app.jsx me hai aur todo:todo field and value have same name todo:todo todo
        //addTodo function hai usme kya kya pass kiye hai bahi same pass karenge jo jo addd karna hai usme 
        //todo me jo todo aya pass kaar diye
        addTodo({id: Date.now() , todo:todo, completed: false})

        //ek baar add ho gya todo me toh jo hai box jisme add btn hai usase add toh ko bapas khali kar do 
        setTodo("")
    }

  return (
    //Submit hone ke baad add ko call karo bo apna kaam karega
        <form onSubmit={add} className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm