// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.
export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};
export type CustomerField = {
  _id: string;
  name: string;
};
export type InvoiceForm = {
  customerId: string;
  amount: number;
  status: 'pending' | 'paid';
  date: string;
};
export type Invoice = {
  _id: string;
  customerId: string;
  amount: number;
  status: string;
  date: string;
};

export type Revenue = {
  month: string;
  revenue: number;
};
