function SignIn(){
    return(
        <div>
            <h1>Sign In Page</h1>
            <label htmlFor="Username" >Username </label>
            <input id ="Username" type="text" placeholder="Mia337" />
            <br />
            <label htmlFor="Pswd">Password </label>
            <input id = "Pswd" type="Password" placeholder="wucA&122" />
            <center>
                <button>Submit</button>
            </center>
        </div>
    )
}

export default SignIn;