import Hero from "../components/Hero";
import Recommended from "../components/recomanded";



const Home = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Home Section</h1>
      <p className="text-xl text-blue-800">Welcome to Issa Mluleki Velem's Shein .</p>

    <Hero />
    <Recommended />

    </div>
  );
};

export default Home;