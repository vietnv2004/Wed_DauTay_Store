import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Head from "./assets/component/head.jsx";
import Home from "./assets/component/home.jsx";
import Contact from "./assets/component/contact.jsx";
import Introduction from "./assets/component/introduction.jsx";
import Footer from "./assets/component/footer.jsx";
import LoginModal from "./assets/component/LoginModal.jsx";

function App() {
  const [openLogin, setOpenLogin] = useState(false);

  return (
    <BrowserRouter>
      <Head onOpenLogin={() => setOpenLogin(true)} />

      <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gioi-thieu" element={<Introduction />} />
        <Route path="/lien-he" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
