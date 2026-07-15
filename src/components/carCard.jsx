import React from "react";
import styled from "styled-components";
import { Card, CardBody, CardTitle, CardSubtitle, CardText } from "reactstrap";

const StyledCardImg = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-top-left-radius: calc(0.375rem - 1px);
  border-top-right-radius: calc(0.375rem - 1px);
`;

const ClickableCard = styled(Card)`
  cursor: pointer;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s ease-in-out,
    box-shadow 0.2s ease-in-out;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

export default function carCard({ car, onSelect }) {
  return (
    <div className="col" onClick={() => onSelect(car)}>
      <ClickableCard>
        <StyledCardImg src={car.imageUrl} alt={car.model} />
        <CardBody>
          <CardTitle tag="h5" className="fw-bold mb-1">
            {car.model}
          </CardTitle>
          <CardSubtitle className="mb-3 text-muted" tag="h6">
            {car.vendor}
          </CardSubtitle>
          <CardText className="text-primary fw-bold h5 m-0">
            ${car.price}
          </CardText>
        </CardBody>
      </ClickableCard>
    </div>
  );
}
