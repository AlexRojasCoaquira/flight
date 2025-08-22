import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultLayout } from "./layouts/default";
import { Home } from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <DefaultLayout>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
        </Routes>
      </DefaultLayout>
    </BrowserRouter>
  );
}

export default App;
