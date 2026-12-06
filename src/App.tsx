import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Templates from "./pages/Templates";
import Editor from "./pages/Editor";
import Cursor from "./components/layout/Cursor";
import TapEffect from "./components/layout/TapEffect";

function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <TapEffect />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/editor/:id" element={<Editor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
