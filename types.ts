export interface GuestEntry {
  id: string;
  name: string;
  origin: string; // Asal / Instansi
  destination: string; // Tujuan
  purpose: string; // Keperluan
  timestamp: string;
  dateObject: Date;
}

export interface GuestFormData {
  name: string;
  origin: string;
  destination: string;
  purpose: string;
  dateTime: string; // From datetime-local input
}