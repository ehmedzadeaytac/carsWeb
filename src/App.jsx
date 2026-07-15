import React, { useState, useRef } from "react";
import { useImmer } from "use-immer";
import CarList from "./components/carList";
import CarForm from "./components/carForm";

const initialCars = [
  {
    id: 1,
    model: "E-Class",
    vendor: "Mercedes-Benz",
    price: 35000,
    imageUrl:
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=300",
  },  
  {
    id: 2,
    model: "M5",
    vendor: "BMW",
    price: 65000,
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300",
  },
];

const initialForm = {
  model: "",
  vendor: "",
  price: "",
  imageUrl: "",
};

export default function App() {
  const [cars, setCars] = useState(initialCars);
  const [formData, setFormData] = useImmer(initialForm);
  const [selectedCarId, setSelectedCarId] = useState(null);
  const [sortBy, setSortBy] = useState("default");
  const nextId = useRef(3);

  const handleAddCar = () => {
    if (
      !formData.model ||
      !formData.vendor ||
      !formData.price ||
      !formData.imageUrl
    )
      return;

    const newCar = {
      id: nextId.current,
      model: formData.model,
      vendor: formData.vendor,
      price: Number(formData.price),
      imageUrl: formData.imageUrl,
    };

    setCars([...cars, newCar]);
    setFormData(initialForm);
    nextId.current += 1;
  };

  const handleSelectCar = (car) => {
    setSelectedCarId(car.id);
    setFormData((draft) => {
      draft.model = car.model;
      draft.vendor = car.vendor;
      draft.price = car.price;
      draft.imageUrl = car.imageUrl;
    });
  };

  const handleUpdateCar = () => {
    if (!selectedCarId) return;
    if (
      !formData.model ||
      !formData.vendor ||
      !formData.price ||
      !formData.imageUrl
    )
      return;

    setCars(
      cars.map((car) =>
        car.id === selectedCarId
          ? { ...car, ...formData, price: Number(formData.price) }
          : car,
      ),
    );
    setSelectedCarId(null);
    setFormData(initialForm);
  };

  const getSortedCars = () => {
    const sorted = [...cars];
    if (sortBy === "AZ") {
      return sorted.sort((a, b) => a.model.localeCompare(b.model));
    } else if (sortBy === "lowHigh") {
      return sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "highLow") {
      return sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5 text-dark fw-bold">Car Website</h1>
      <div className="row g-4">
        <CarList
          cars={getSortedCars()}
          onSelect={handleSelectCar}
          onSort={setSortBy}
          currentSort={sortBy}
        />
        <CarForm
          selectedCarId={selectedCarId}
          formData={formData}
          setFormData={setFormData}
          onAdd={handleAddCar}
          onUpdate={handleUpdateCar}
        />
      </div>
    </div>
  );
}
