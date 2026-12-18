import React from "react";
import { Routes, Route, Form } from "react-router-dom";

import Home from "./components/Home";
import Login from "./components/Login";
import Course from "./components/Course";
import Signup from "./components/Signup";
import Bonus from "./components/Bonus";
import Now from "./components/Now";
import Event from "./components/Event";
import Farm from "./components/Farm";
import Liist from "./components/Liist";

function App() {
  // return (
  // <>
  //   <Routes>
  //     <Route path="/" element={<Home />} />
  //     <Route path="/login" element={<Login />} />
  //     <Route path="/courses" element={<Course />} />
  //     <Route path="/signup" element={<Signup />} />
  //     <Route path="/bonus" element={<Bonus />} />
  //     <Route path="/now" element={<Now />} />
  //     <Route path="/event" element={<Event />} />
  //     <Route path="/form" element={<Farm />} />
  //     <Route path="/list" element={<Liist />} />
  //   </Routes>
  // </>
  // );

  //CODITION RENDERING - IF-ELSE
  // const user = true;
  // if (user) {
  //   return (
  //     <Routes>
  //       <Route path="/" element={<Home />} />
  //       <Route path="/courses" element={<Course />} />
  //     </Routes>
  //   );
  // } else {
  //   return (
  //     <Routes>
  //       <Route path="/login" element={<Login />} />
  //       <Route path="/signup" element={<Signup />} />
  //     </Routes>
  //   );
  // }

  //CODITION RENDERING - Ternary Operator
  // const user = true;
  // return (
  //   <Routes>
  //     {user ? (
  //       <>
  //         <Route path="/" element={<Home />} />
  //         <Route path="/courses" element={<Course />} />
  //       </>
  //     ) : (
  //       <>
  //         <Route path="/login" element={<Login />} />
  //         <Route path="/signup" element={<Signup />} />
  //       </>
  //     )}
  //   </Routes>
  // );

  //CODITION RENDERING - Logical &&
  const user = true;
  return (
    <Routes>
      {user && (
        <>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Course />} />
          <Route path="/list" element={<Liist />} />
        </>
      )}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;
