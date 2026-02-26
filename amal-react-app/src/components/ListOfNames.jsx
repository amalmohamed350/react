function UserList() {
  const names = ["Amal", "Ali", "Hassan"];

  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
}
export default UserList;
