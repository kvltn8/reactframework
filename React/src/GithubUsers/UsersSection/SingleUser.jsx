function SingleUser(){
  const User = {
    "login": "atmos",
    "id": 38,
    "node_id": "MDQ6VXNlcjM4",
    "avatar_url": "https://avatars.githubusercontent.com/u/38?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/atmos",
    "html_url": "https://github.com/atmos",
    "followers_url": "https://api.github.com/users/atmos/followers",
    "following_url": "https://api.github.com/users/atmos/following{/other_user}",
    "gists_url": "https://api.github.com/users/atmos/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/atmos/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/atmos/subscriptions",
    "organizations_url": "https://api.github.com/users/atmos/orgs",
    "repos_url": "https://api.github.com/users/atmos/repos",
    "events_url": "https://api.github.com/users/atmos/events{/privacy}",
    "received_events_url": "https://api.github.com/users/atmos/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false
  };
  /*
   */
  console.log(User)
  console.log(User.avatar_url)
  console.log(User.login)
  return(
    <div>

      <div>
<img src={User.avatar_url}/>
    </div>
    <ul>
<li>
  Name; <b>Atmos</b>
  <br></br>
  Email; <b>Mojodona@gmail.com</b>
  <br></br>
  Country: <b>United States of America</b>
</li>
<li>
url<b>{User.url}</b>
</li>
</ul>
    </div>

  );
  }

  export default SingleUser;
