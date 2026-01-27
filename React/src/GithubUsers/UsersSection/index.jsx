import SingleUserV2 from "./SIngleUserV2";
import users from"./../users.json"

function UsersSection(page){
  const User0= users[0]
  const User1= users[1]
  const User2 =users[2]
  if(page !== "users"){
    return null;
  }
    return(
      <div>
      <SingleUserV2
      avatar_url={User0.avatar_url}
      url={User0.html_url}
      login={User0.url}
       />
       <SingleUserV2
      avatar_url={User1.avatar_url}
      url={User1.html_url}
      login={User1.url}
       />
       <SingleUserV2
      avatar_url={User2.avatar_url}
      url={User2.html_url}
      login={User2.url}
       />
       </div>
    )
}
 export default UsersSection;