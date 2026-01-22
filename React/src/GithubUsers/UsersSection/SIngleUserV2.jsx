
function SingleUserV2(props) {

  const navigate = () => {
    console.log("Navigate to url", props.url);
    window.open(props.url, "_blank");
  };

  function mouseOverCB() {
    console.log("mouse over", props.login);
  }

  return (
    <div
      className="m-2 rounded-md shadow-md"
      onMouseEnter={mouseOverCB}
    >
      <div className="rounded-md">
        <img
          className="rounded-md"
          src={props.avatar_url}
          alt={props.login}
        />
      </div>

      <div className="p-4">
        Name <b>{props.login}</b>
      </div>

      <div className="p-4">
        <button
          onClick={navigate}
          className="px-4 py-2 rounded-md text-white bg-blue-600 cursor-pointer active:opacity-50"
        >
          Github
        </button>
      </div>
    </div>
  );
}

export default SingleUserV2;