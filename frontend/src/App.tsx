import { lazy } from "react";
import { SignUp } from "./components/Signup";
const ContentPage = lazy(() => import('./components/ContentPage'))
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SignIn } from "./components/Signin";

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignUp/>}/>
          <Route path="/log-in" element={<SignIn/>}/>
          <Route path="/content-page" element={<ContentPage/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

// function AllPage(){
//   const navigate = useNavigate() ;
//   return (
//     <>
//       <button onClick={() => {
//         navigate("/content-page")
//       }}>Back</button>
//       <button onClick={() => {
//         navigate("/sign-up")
//       }}>Signup</button>
//     </>
//   )
// }



export default App
