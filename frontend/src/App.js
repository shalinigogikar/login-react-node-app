import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./Login";
import Welcome from "./Welcome";

function App() {

  return (

    <Router>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/welcome" element={<Welcome />} />

      </Routes>

    </Router>

  );

}

export default App;