import UsersSection from "./UsersSection"
import SearchSection from "./SearchSection";
import Navigation from "./Navigation";
import { useEffect, useState } from "react";
import StateNumber from "./LearningSection/StateNumber";
import Colors from "./LearningSection/Colors";

function GithubUsers (){
  const [page, setPage] = useState("users")
  const [n, setN] = useState(0)
  console.log(page)
  
  useEffect(()=>{
console.log("page has change to", page);
},[page])
useEffect(()=>{
console.log("N has changed to",n);
},[n]);

  return (
   <div>
    <h1></h1>
    <Navigation setPage ={setPage} />
   <SearchSection  page ={page}/>
   <UsersSection page ={page} />
   <div>
    <button className="rounded p-4 shadow-md "onClick={() => setN(n+1)}>+</button>
    <span>{n}</span>
    
    <button className="rounded p-4 shadow-md" onClick={() => setN(n-1)}>-</button>
   </div>
   </div>
  )
}

export default GithubUsers;