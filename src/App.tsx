import React from 'react';
import logo from './logo.svg';
import './App.css';
import User_directory from './User_directory';
import Userdetail from './User_detail';
import Error from './Error';
import { BrowserRouter,Routes ,Route } from 'react-router-dom';
function App() {
  return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<User_directory />} />
    <Route path="/user/:id" element={<Userdetail />} />
    <Route path="*" element={<Error />} />
  </Routes>
  </BrowserRouter>
  );
}

export default App;
