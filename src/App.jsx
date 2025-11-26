import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SuccessPage from './pages/SuccessPage'; 

import { ToastContainer } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';
const App = () => {
  return (
    <Router>
      <main className="pt-16 bg-gray-50 min-h-screen"> 
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Signup />} />
          <Route path="/success" element={<SuccessPage />} /> 
      
        </Routes>
        <ToastContainer 
        position="top-right" 
        autoClose={3000}    
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={true} 
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      </main>
    </Router>
  );
};

export default App;