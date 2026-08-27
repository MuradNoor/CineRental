import { useContext } from "react";
import MovieList from "../cine/MovieList";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Sidebar from "../Components/Sidebar";
import { ThemeContext } from "../context";

const Page = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <>
      <div className={`h-full w-full ${darkMode ? "darkMode" : ""}`}>
        <Header />
        <main>
          <div className="container grid lg:grid-cols-[218px_1fr] gap-[3.5rem]">
            <Sidebar />
            <MovieList />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Page;
