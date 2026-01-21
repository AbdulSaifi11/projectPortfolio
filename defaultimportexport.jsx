function The(){
    return(
        <div>
      <form action="#">
      <label htmlFor="name">Enter Name:</label>
      <input type="text" required placeholder="Enter Name.."/>
      <label htmlFor="email">Enter Email:</label>
      <input type="email" placeholder='Enter Email..' required/>
      <button>Submit</button>
      <button>Reset</button>
     </form>
        </div>
    )
}
export default The;