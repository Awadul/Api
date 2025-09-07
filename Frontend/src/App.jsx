import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar';
import MainPageContainer from './components/Body/MainPageContainer';
import { useEffect } from 'react';
import axios from 'axios'
function App() {
  
  const [blogs, setBlogs] = useState({});

  return (


    <>
      {/* <h1>working on api</h1> */}
      <Navbar />
      <MainPageContainer />
    </>
  )
}

export default App
