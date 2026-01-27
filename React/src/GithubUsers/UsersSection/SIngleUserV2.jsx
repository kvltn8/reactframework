import { useEffect } from "react";
function SingleUserV2(props) {

  useEffect(()=> {
console.log("component is mounted")
console.log("use effect has run")
 ,[]});
 useEffect(() => {
  return ()=>{
  console.log(" I am dead")
}});
  
  return (
    <div>
<div>
  <img src={props.avatar_url}/>
</div>
<ul>
<li>
Name <b>{props.login}</b>
</li>
<li>
  url<b>{props.url}</b>
</li>
</ul>
    </div>
  )
  
}

export default SingleUserV2;