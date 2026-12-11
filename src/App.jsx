import Banner from "./components/Banner";
import BrandLogo from "./components/BrandLogo";
import Header from "./components/Header";
import TestData from "./components/TestData";
function App() {
  return (
    <div className="min-h-screen w-full  bg-[#F5F5F7]">
      <Header />
      <Banner />
      <BrandLogo />
      {/* <TestData /> */}
    </div>
  );
}

export default App;
