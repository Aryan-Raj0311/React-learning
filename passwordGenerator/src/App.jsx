import { useState , useCallback , useEffect ,useRef} from 'react'



function App() {
  const [length , setLength] = useState(7);
  const [numberAllowed , setNumberAllowed] = useState(false);
  const [charAllowed , setCharAllowed] = useState(false);
  const [Password , setPassword] = useState("");

  // useRef hook
  //yeh refrence pass karta hai koi bhi element hai uska refrence le skta hai aur usme change kr skte hai
  const passwordRef = useRef(null)

//use callback memoize krta hai jitna ho skte unhi variable ko pass krte hai jisko menoize krbana chahte hai cache me

  const PasswordGenerator = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*_-+={}[]~'"

    for(let i = 1;i<= length ; i++){
      let char = Math.floor(Math.random() * str.length+1)

      pass += str.charAt(char)
    }

    setPassword(pass)

  },[length,numberAllowed,charAllowed,setPassword]);

  //copy kaise hota hai clipboard pe 
  //humlog core react ke anadar kaam kar rhe isiliye window likh paa rhe hai
 const copyPassswordToClipboard = useCallback(()=> {
    passwordRef.current?.select();//ye bass uss text ko blue krne ke liye hai jo select hop rha hai
    passwordRef.current?.setSelectionRange(0,length);//isase length select ho rha hai
    window.navigator.clipboard.writeText(Password)
 },[Password])

//UseEfect tab chlta jab bhi kabhi page reload ho ya phir jo parameters usme pass kiye hai bo change kare kuch tohh 

 useEffect(()=>{ 
  PasswordGenerator()
 },[length,numberAllowed,charAllowed,setPassword])

  return (
  <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'>
      
      <h1 className='text-white text-center my-3'>Password Generator</h1>

      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input 
        type="text" 
        value={Password}
        className='outline-none w-full py-1 px-3 text-orange-700'
        placeholder="password"
        readOnly
        ref = {passwordRef}
        />
        <button onClick={copyPassswordToClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 transition-all hover:bg-blue-800 text-center'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            min = {7}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) =>{setLength(e.target.value )}}
            />
            <label >Length : {length}</label>
          </div>
          <div>
            <input
             type="checkbox" 
              defaultChecked = {numberAllowed}
              id="numberInput"
              onChange={()=>{
                setNumberAllowed((prev) => !prev) //yeh bas change krta hai true ko false  aur false ko true
              }}
             />
             <label >Numbers</label>
          </div>

          {/* Characters */}
          <div>
            <input
             type="checkbox"
             defaultChecked = {charAllowed}
             id='characterInput'
             onChange={()=> {
              setCharAllowed((prev) => !prev)
             }} 
             />
          </div>
          <label >Characters</label>
      </div>
    </div>
  </>
  )
}

export default App
