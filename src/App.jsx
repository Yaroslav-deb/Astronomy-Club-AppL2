import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Register from './Register';
import Participants from './Participants';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register/:eventId" element={<Register />} />
        <Route path="/participants/:eventId" element={<Participants />} />
        <Route path="*" element={<div>Сторінку не знайдено (404)</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
//exp