import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './context/TodoContext'
import TodoItem from './components/TodoItem'
import TodoForm from './components/TodoForm'

function App() {
  //todos jo  hamari context se aa rhe hai usko store rkhne ke liye hai niche bla useState
  const [todos , setTodos] = useState([])

  //add todo value add kar rhe hai naye todos 
  // yeh useState bla todos nhi hai usme toh saare tosdos rhte hai
  const addTodo = (todo) =>{
    //prev jitne bhi  todo hai bo rhna chaiye saath me jo new add hua agar humlog
    //bas todo pass krdenge toh sara purana todo hat jayega isiliye spread operator ke sath prev aur uske aage new todo 
    //(prev) => [] aise kar dene se humlog ko previous saare todos mil gye
    //{id:Date.now() , ...todo} aisa isiliye pass kiye humlog kyuki Todos jo hai bo object hai usme id hai aur 2 chiz hai 
    // id dynamic hona chahiye isliye aise diye hai aur baaki ko spread operator se

    setTodos((prev) => [{id:Date.now() , ...todo}, ...prev] )
  }

  //updateTodo ek function hai jo todo ko update kar rha hai.
  const updateTodo = (id , todo) => {
    //loop lagaye todo pe jab id match ho gyi toh agar hai toh naya todo daal do nhi toh prevTodo jo phle tha 
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo: prevTodo )))

    // //Alternate way
    // prev.map((eachVal) =>{
    //   if(eachVal.id === id){
    //     todo
    //   }
    //   else{
    //     eachvalTodo
    //   }
    // })
  }

  const deleteTodo = (id) => {
    //jab bhi humlog ko delete karna hai toh filter use karenge 
    //filter isiliye kyuki delet kaarne ke baad bo saari id ke todos rhne chahiye jo match nhi hue hai
    //filter true statement pe hi work krta hai
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  //Checked completed ko toggle kar do

  const toggleComplete = (id) => {
    //jitni bhi value hai sab lelo map lga ke jiski bhi id match hogyi bahi ternary operator se jo previous hai usase toggle kar do aur id match nhi hui toh bahi prevTodo rhne do
    //{...prevTodo , completed: !prevTodo.completed} jab id match ho gyi toh spread operator se uske andar ka sbkuch nikalo jo bhi completed ka property hai usko toggle kar do
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo , completed: !prevTodo.completed}: prevTodo))
  }

  //local Storage start hai abb yha se
  //useEffect jo hai querry kar rha hai local storage jo jo pahle se load hai unko leke ata hai bo
  //aur humlog usko display kar dete hai

  useEffect(()=>{
    //bass key ke value se humlog ko mil jata hai jo chahiye humlog ko
    //get krna pahle jaruri hai set se 
    //yaha pahle humlog value isiliye nikl rhe hai kyuki jab mn lo 
    // page refresh hua jo todos meri pahle se add thi unnko toh dlna hoga na ui me 
    //toh usko local storage se nikal rhe hai
    //json me le rhe hai kyuki local storage se string milta hai 
    const todos = JSON.parse(localStorage.getItem("todos"))

    if(todos && todos.length > 0){
      setTodos(todos)
    }
  },[])

  //humlog chahe toh multiple useEffect bhi use kr skte hai
  //humlog ko local storag me add karbana hai apne todos ko
  //todos ke andar jaaye aur local storage me bhi chl jaye
  //Stringfy isiliye convert kiye hai kyuki humare pass toh array me aa rha na par humlog ko string me chahiye isiliye Stringfy kar diye

  useEffect(() => {
    localStorage.setItem("todos" , JSON.stringify(todos))
  },[todos])

  return (
    <TodoProvider value ={{todos , addTodo , updateTodo, deleteTodo , toggleComplete}}>
       <div className="bg-[#172842] min-h-screen py-8">
          <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
            <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm />
                   </div>
              <div className="flex flex-wrap gap-y-3">
                    {/*Loop and Add TodoItem here */}
                    {todos.map((todo) => (
                      <div key={todo.id} className='w-full'>
                          <TodoItem todo={todo} />
                      </div>
                    ))}
            </div>
          </div>
        </div>
    </ TodoProvider>    
  )
}

export default App
