import React, { useState, useCallback, useMemo } from "react";

import { ThemeProvider } from './context/ThemeContext';
import AllProperty from './components/AllProperty';


// ---------- PARENT ----------
export default function App() {
  
  return (
    <>  <ThemeProvider>
   <AllProperty/>
    </ThemeProvider>
    </>
  );
}