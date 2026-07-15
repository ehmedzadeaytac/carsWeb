import React from "react";
import { Button } from "reactstrap";
import CarCard from "./carCard";

export default function carList({ cars, onSelect, onSort, currentSort }) {
  return (
    <div className="col-md-7">
      <div className="p-2">
        <h3 className="mb-4 text-dark fw-bold">Available Cars</h3>

        <div className="d-flex gap-2 mb-4">
          <Button
            color="primary"
            outline={currentSort !== "AZ"}
            size="sm"
            className="rounded-pill px-3"
            onClick={() => onSort("AZ")}
          >
            Sort A-Z
          </Button>
          <Button
            color="success"
            outline={currentSort !== "lowHigh"}
            size="sm"
            className="rounded-pill px-3"
            onClick={() => onSort("lowHigh")}
          >
            Price: Low to High
          </Button>
          <Button
            color="danger"
            outline={currentSort !== "highLow"}
            size="sm"
            className="rounded-pill px-3"
            onClick={() => onSort("highLow")}
          >
            Price: High to Low
          </Button>
        </div>

        <div className="row row-cols-1 row-cols-md-2 g-4">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}
