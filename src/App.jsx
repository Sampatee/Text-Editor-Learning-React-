import React, { Fragment } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import TextEditor from "./components/Text-Editor";
import About from "./components/About";
import Contact from "./components/Contact";
import Address from "./components/Address";

function App() {
  return (
    <Fragment>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<TextEditor />} />
          <Route path="/about" element={<About />}>
            <Route path="" element={<Contact />} />
            <Route path="address" element={<Address />} />
          </Route>
        </Routes>
      </Router>
    </Fragment>
  );
}

export default App;
