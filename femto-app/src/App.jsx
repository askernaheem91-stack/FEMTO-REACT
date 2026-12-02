// // // // function Header() {
// // // //  return(

// // // // import Mapping from "./Components/Mapping";

// // // // import EmployeeList from "./Components/Employee";



// // // //   <h1> This is header Folder  </h1>

// // // //    );
// // // // }
// // // // function Profile(){
// // // //   return(
  
// // // //     <h2>
// // // //       this is my profile function
// // // //       </h2>
// // // //   );
// // // // }

// // // // function App(){
// // // //   return(
// // // //     <div>
// // // //       <Header/>
// // // //       <Profile/>

// // // //     </div>
// // // //   );
// // // // }
// // // // export default App;


// // // // function Profile(props){
// // // //  return(
// // // //   <div > 
// // // //     <h2>
// // // //       Hello My name is {props.name}
// // // //     </h2>
// // // //     <h2> Hello my age is {props.age} </h2>
// // // //   </div>
// // // //  );
// // // // }


// // // // function app(){
// // // //   return(

// // // //     <div>
// // // //       <Profile name = "isthiak" age ="69">
// // // //       </Profile>
// // // //       <Profile name = "sekar" age =" 90">
// // // //       </Profile>
// // // //     </div>

// // // //   );

// // // // }
// // // // export default app;


// // // // import { useState } from "react";

// // // // function App() {

// // // //   const [count, setCount] = useState(0);

// // // //   return (
// // // //     <div>
// // // //       <h1>Counter Application</h1>

// // // //       <h2>{count}</h2>

// // // //       <button onClick={() => setCount(count + 1)}>
// // // //         Increment
// // // //       </button>

// // // //       <button onClick={() => setCount(count - 1)}>
// // // //         Decrement
// // // //       </button>

// // // //       <button onClick={() => setCount(0)}>
// // // //         Reset
// // // //       </button>

// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;

// // // //  import Profile from "./Profile"
// // // // function App(){

// // // // return (
// // // //   <div>

// // // // <div className="profile-container">

// // // // <Profile name ="Naheem" email="naheem@annexmed.com" bio="I am java developer "/>

// // // // </div>

// // // //   </div>
// // // // );
// // // // }
// // // // export default App;



// // // // import State from "./Components/State";

// // // // function App(){
// // // //   return(
// // // // <div>
// // // //   <State/>
// // // // </div>
// // // //   );
// // // // }
// // // // export default App;

// // // // import { useState, useEffect } from "react";
// // // //  import Registration from "./Components/Registration-form";
// // // // import Greeeting from "./Components/useeff";

// // // // import UseEffect from "./Components/UseEffect";
// // //  import Login from "./Components/Login";
// // // function App(){
// // //   return(
// // // <div>
// // //  {/* <UseEffect/>  */}
// // // {/* <Greeeting/> */}
// // //  {/* <Registration/>  */}
// // //  <Login/> 
// // // {/* <EmployeeList/> */}
// // // {/* <Mapping/> */}
// // // </div>

// // //   );
  
// // // }
// // // export default App;


// // import React, { useState } from "react";

// // import Login from "./Components/Register";
// // import Profile from "./Components/Profile";

// // function App() {

// //   const [user, setUser] = useState(null);

// //   function handleLogout() {
// //     setUser(null);
// //   }

// //   return (
// //     <div>

// //       {user === null ? (
// //         <LOGINN onLogin={setUser} />
// //       ) : (
// //         <PROFILEE
// //           user={user}
// //           onLogout={handleLogout}
// //         />
// //       )}

// //     </div>
// //   );
// // }

// // export default App;
// import React, { useState } from "react";

// import Register from "./Components/Register";
// import Profile from "./Components/Profile";
// function App() {

//   const [user, setUser] = useState(null);

//   return (
//     <div>
//       {user ? (
//         <Profile user={user} />
//       ) : (
//         <Register onLogin={setUser} />
//       )}
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";

import Registration from "./Components/Register";
import Login from "./Components/Login";
import BookingPage from "./Components/BookingPage";

function App() {
  const [page, setPage] = useState("register");
  const [user, setUser] = useState(null);

  return (
    <div>
      {page === "register" && (
        <Registration
          onRegister={() => setPage("login")}
        />
      )}

      {page === "login" && (
        <Login
          onLogin={(userData) => {
            setUser(userData);
            setPage("booking");
          }}
          onGoRegister={() => setPage("register")}
        />
      )}

      {page === "booking" && (
        <BookingPage user={user} />
      )}
    </div>
  );
}

export default App;
