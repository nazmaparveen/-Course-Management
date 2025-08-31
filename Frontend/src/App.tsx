// src/App.js
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// import PatientPage from "./page/PatientPage";
// import MedicationPage from "./page/MedicationPage";
// import AssignmentPage from "./page/AssignmentPage";
import LoginForm from "./page/LoginForm";
// import ProfilePage from "./page/ProfilePage";
import RegisterForm from "./page/RegisterForm";
import UserListPage from "./page/UserListPage";
import CoursePage from "./page/CoursePage";


const App = () => {
  return (
    <Router>
      <Routes>
      
        {/* <Route path="/patients" element={<PatientPage />} />
        <Route path="/medications" element={<MedicationPage />} />
        <Route path="/assignments" element={<AssignmentPage />} />
        <Route path="/profile" element={<ProfilePage />} /> */}
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/user" element={<UserListPage />} />
         <Route path="/course" element={<CoursePage />} />
      </Routes>
    </Router>
  );
};

export default App;
