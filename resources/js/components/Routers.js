import React from 'react';
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Example from "./Example";
import Home from './Home';
import Profile from './Profile';
import Navigation from './Navigation';

export default function Routers() {
  return (
    <Router>
        <Navigation />
        <Routes>
            <Route path="/" element={<Profile/>} />
        </Routes>
    </Router>
  )
}

if(document.getElementById("root")) {
    ReactDOM.render(<Routers />, document.getElementById("root"));
}