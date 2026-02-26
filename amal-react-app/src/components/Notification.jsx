

function Notification({ isAdmin }) {
  

  return (
    <div>
      <h1>Dashboard</h1>

      {isAdmin && <button>Delete User</button>}
    </div>
  );
}
export default Notification
