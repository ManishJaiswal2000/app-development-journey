
import { createContext, useContext } from "react";

const UserContext = createContext()



function Bonus(){
    const fname="Manish Jaiswal"
    return <>
        <UserContext.Provider value={fname}>
            <Parent/>
        </UserContext.Provider>
    </>
}
export default Bonus;

function Parent(){
    return <>
    <h2>Parent to Child</h2>
    <Child/>
    </>
}

function Child(){
    return <>
    <h2>Child to Greet</h2>
    <Greet />
    </>
}
 
function Greet(){
    const name = useContext(UserContext)
    return <>
    <h2>Inside Greet</h2>
    <h3>Hello, {name}</h3>
    </>
}