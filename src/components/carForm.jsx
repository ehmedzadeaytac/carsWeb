import React from "react";
import styled from "styled-components";
import { Form, FormGroup, Label, Input, Button } from "reactstrap";

const FormContainer = styled.div`
  background: #ffffff;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

const FormTitle = styled.h3`
  font-weight: 700;
  color: #212529;
  margin-bottom: 1.5rem;
`;

export default function carForm({
  selectedCarId,
  formData,
  setFormData,
  onAdd,
  onUpdate,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((draft) => {
      draft[name] = value;
    });
  };

  return (
    <div className="col-md-5">
      <FormContainer>
        <FormTitle>
          {selectedCarId ? "Edit Car" : "Add New Car"}
        </FormTitle>

        <Form onSubmit={(e) => e.preventDefault()}>
          <FormGroup>
            <Label for="model" className="fw-semibold">
              Model
            </Label>
            <Input
              id="model"
              name="model"
              placeholder="e.g., E-Class"
              type="text"
              value={formData.model}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="vendor" className="fw-semibold">
              Vendor
            </Label>
            <Input
              id="vendor"
              name="vendor"
              placeholder="e.g., Mercedes-Benz"
              type="text"
              value={formData.vendor}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="price" className="fw-semibold">
              Price ($)
            </Label>
            <Input
              id="price"
              name="price"
              placeholder="e.g., 35000"
              type="number"
              value={formData.price}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="imageUrl" className="fw-semibold">
              Image URL
            </Label>
            <Input
              id="imageUrl"
              name="imageUrl"
              placeholder="Paste image link here"
              type="url"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </FormGroup>

          <div className="d-flex gap-2 mt-4">
            <Button
              color="success"
              className="w-50 py-2 fw-bold"
              onClick={onAdd}
              disabled={!!selectedCarId}
            >
              Add
            </Button>
            <Button
              color="warning"
              className="w-50 py-2 fw-bold text-dark"
              onClick={onUpdate}
              disabled={!selectedCarId}
            >
              Update
            </Button>
          </div>
        </Form>
      </FormContainer>
    </div>
  );
}
