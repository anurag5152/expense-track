import LoginPage from './pages/loginpage';
import SignupPage from './pages/signuppage';
import { Routes, Route } from 'react-router-dom';
function App() {
  return (
    <Routes>
      <Route path='/' element ={<LoginPage />} />
      <Route path='/signup' element ={<SignupPage />} />
    </Routes>
  );
}

export default App;
