import React from "react";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";

function Home() {
  return (
    <main className="home">
      <section className="car-list">
        {cars.map((car, index) => (
          <CarCard key={index} car={car} />
        ))}
      </section>
    </main>
  );
}

export default Home;
