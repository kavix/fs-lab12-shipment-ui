import axios from 'axios';
import type { Shipment, ShipmentInput } from '../types/Shipment';

const API_URL = 'http://localhost:8080/api/shipments';

export const getShipments = async (): Promise<Shipment[]> => {
  const response = await axios.get<Shipment[]>(API_URL);
  return response.data;
};

export const addShipment = async (shipment: ShipmentInput): Promise<Shipment> => {
  const response = await axios.post<Shipment>(API_URL, shipment);
  return response.data;
};
