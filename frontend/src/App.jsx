import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { Provider } from "react-redux";
import store from './store';
import AdminPage from './pages/AdminPage';
import MainsPage from './pages/MainsPage';
import MainsQuestionsPage from './pages/MainsQuestionsPage';

const App = () => {
  return (
    <Provider store={store}>        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/admin' element={<AdminPage />} />
          <Route path='/mains' element={<MainsPage />} />
          {/* Route for questions of a specific subject */}
          <Route path='/mains/:subject' element={<MainsQuestionsPage />} />
        </Routes>
    
    </Provider>
  );
};

export default App;
