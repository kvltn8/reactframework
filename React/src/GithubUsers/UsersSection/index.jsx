import SingleUserV2 from "./SIngleUserV2";
import users from"./../users.json"

function UsersSection(){
  function toMap(item,index){
    return(
      <SingleUserV2
      key={item.id}
      avatar_url={item.avatar_url}
      url={item.url}
      login={item.url}
       />
    )
  }
  return <div className="flex flex-wrap">{users.map(toMap)}</div>
}
 export default UsersSection;