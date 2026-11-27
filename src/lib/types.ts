export type User = {
  _id: string;
  name: string;
  email: string;
  photoURL: string;
};

export type Studio = {
  _id: string;
  title: string;
  category: string;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  imageUrl: string;
  gallery: string[];
  amenities: string[];
  overview: string;
  rating: number;
  ownerEmail: string;
  ownerName: string;
  createdAt?: string;
  updatedAt?: string;
};

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export type Booking = {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  hourlyRate: number;
  userEmail: string;
  userName: string;
  ownerEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  note?: string;
  status: BookingStatus;
  createdAt?: string;
  cancelledAt?: string;
};

export type ApiErrorShape = { message?: string };
