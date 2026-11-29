import { useState } from "react";
import Header from "./component/Header";
import HeroSection from "./component/HeroSection";
import MovieList from "./component/MovieList";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <HeroSection />
      <MovieList searchTerm={searchTerm} />
    </>
  );
}

export default App;
