import { Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './component/Home';
import Header from './component/Header';
import Form from './component/Form';
import Blog from './component/Blog';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<Form />} />
        <Route path="/blog/:id" element={<Blog />} />
      </Routes>
    </div>
  );
}

export default App;
