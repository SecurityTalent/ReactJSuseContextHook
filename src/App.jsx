import './App.css'
import Child from './Component/Child'
import ThemeContext from './Component/ThemeContex'
import { useState } from 'react';

import NavBar from './Auth/NavBar';
import { AuthProvider } from './Auth/AuthContex';

function App() {
  const user ="MD Mehedi Hasan"
  const [theme, setTheme] = useState("light");


  return (
    <>
    <ThemeContext.Provider value={{user, theme, setTheme}}>
      <Child />
    </ThemeContext.Provider>

    <AuthProvider>
      <NavBar />
    </AuthProvider>


    
    </>
  );
}

export default App;
