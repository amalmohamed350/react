import { useRef,useState } from "react";

function UncontrolledInput() {
  const inputRef = useRef();
  const [surName, setSurname] = useState("");

   const handlaSubmit = (e) => {
    setSurname(e.target.value);
  }

  // function handleSubmit(e) {
  //   // e.preventDefault();
  //   // alert(inputRef.current.value);
 

  return (
    <form onSubmit={surName}>
      <p>{surName}</p>
      <input type="text" ref={inputRef} />
      <input type="text" onChange={handlaSubmit} />
      <button type="submit">Submit</button>
    </form>
  );
}
export default UncontrolledInput
