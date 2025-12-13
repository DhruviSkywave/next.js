export type Revenue = {
  _id: string;  // string version of ObjectId
  month: string;
  revenue: number;
};

export interface Invoice {
  _id: string;       // MongoDB _id
  customer: string;  // customer name
  amount: number;    // invoice amount
  status: string;    // Paid, Pending, etc.
  date: string;      // ISO date string
  image?: string;    // customer image URL
}


export type Customer = {
  _id: string;
  name: string;
  email?: string;
  image_url?: string;
};
