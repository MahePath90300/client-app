import { useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [inputDataUser, setInputDataUser] = useState("");
  const [inputDataPhone, setInputDataPhone] = useState("");
  const [responseData, setResponseData] = useState({})
  const userData = {userName:inputDataUser, phoneNumber:Number(inputDataPhone)}
 function handleClick(){
  const serverReq = axios.post("http://localhost:2020/std/save",userData)
  serverReq.then((res)=>{
    if(responseData!==null || undefined){
setResponseData(res.data);  
    }else{
      setResponseData({});  
    }
  }).catch((error)=>{
    console.error(error)
  }).finally(()=>{
    console.log("Ajax completed")
  })
 }

 function handleName(e){
 setInputDataUser(e.target.value)
 }

 function handlePhone(e){
 setInputDataPhone(e.target.value)
 }
  
  return (
    <>
     <div>
      <p>
        <label>User Name:</label>
        <input type="text" onChange={handleName} name='userName'/>
      </p>
      <p>
        <label>Phone Number:</label>
        <input type="number" onChange={handlePhone} name='phoneNumber'/>
      </p>
      <p>
        <button onClick={handleClick}>Submit</button>
      </p>
      <div>
        <p>
          {
          (responseData.userName!==undefined || null ||"")?
        responseData.userName:""
        }
        </p>
        <p>
        {(responseData.phoneNumber!==undefined || null ||"")?
        responseData.phoneNumber:""}
        </p>
      </div>
     </div>
    </>
  )
}

export default App
