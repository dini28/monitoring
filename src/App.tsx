import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CameraFeed from './components/CameraFeed';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="monitor" element={<CameraFeed />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
