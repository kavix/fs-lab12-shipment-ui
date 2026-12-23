import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STATUS_OPTIONS } from '../data/statuses';
import { addShipment } from '../services/ShipmentService';
import type { ShipmentInput } from '../types/Shipment';

const ShipmentFormComponent: React.FC = () => {
  const [formData, setFormData] = useState<ShipmentInput>({
    senderName: '',
    receiverName: '',
    destination: '',
    status: 'PENDING',
  });
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.senderName.trim() || !formData.receiverName.trim() || !formData.destination.trim()) {
      setErrorMessage('All fields are required!');
      return;
    }
    try {
      await addShipment(formData);
      navigate('/');
    } catch (error) {
      console.error('Failed to add shipment:', error);
      setErrorMessage('An error occurred while saving the shipment.');
    }
  };

  return (
    <div>
      <h3 className="text-primary text-center">Add Shipment</h3>
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
      <form onSubmit={handleSubmit} className="card p-3 shadow">
        <div className="form-group mb-3">
          <label htmlFor="senderName">Sender Name</label>
          <input
            type="text"
            id="senderName"
            name="senderName"
            className="form-control"
            value={formData.senderName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label htmlFor="receiverName">Receiver Name</label>
          <input
            type="text"
            id="receiverName"
            name="receiverName"
            className="form-control"
            value={formData.receiverName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label htmlFor="destination">Destination</label>
          <input
            type="text"
            id="destination"
            name="destination"
            className="form-control"
            value={formData.destination}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            className="form-select"
            value={formData.status}
            onChange={handleChange}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Add Shipment
        </button>
      </form>
    </div>
  );
};

export default ShipmentFormComponent;
