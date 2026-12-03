// Demo data — no backend required

export type ListingStatus = "Active" | "Pending" | "Sold";

export interface Listing {
  id: string;
  address: string;
  price: string;
  mls: string;
  status: ListingStatus;
  image: string;
  hasAccess: boolean; // false = missing access instructions
  lockboxLabel?: string; // present only when hasAccess = true
}

export interface Showing {
  id: string;
  day: string;
  date: string;
  status: "awaiting" | "confirmed";
  statusLabel: string;
  address: string;
  time: string;
}

export const listings: Listing[] = [
  {
    id: "1",
    address: "123 Toronto st.",
    price: "$1,000,000",
    mls: "MLS ABC | 123456",
    status: "Active",
    image: "/assets/ae23a.png",
    hasAccess: false,
  },
  {
    id: "2",
    address: "123 Toronto st.",
    price: "$1,000,000",
    mls: "MLS ABC | 123456",
    status: "Active",
    image: "/assets/6479b.png",
    hasAccess: true,
    lockboxLabel: "Invoy 1940924",
  },
  {
    id: "3",
    address: "123 Toronto st.",
    price: "$1,000,000",
    mls: "MLS ABC | 123456",
    status: "Active",
    image: "/assets/86198.png",
    hasAccess: true,
    lockboxLabel: "Invoy 1940924",
  },
];

export const showings: Showing[] = [
  { id: "1", day: "Wed", date: "03", status: "awaiting", statusLabel: "Awaiting approval", address: "189 Strawberry Lane", time: "8:15-8:30 AM" },
  { id: "2", day: "Thu", date: "04", status: "awaiting", statusLabel: "Awaiting approval", address: "1001 Alex", time: "8:30-9 AM" },
  { id: "3", day: "Sat", date: "13", status: "confirmed", statusLabel: "Confirmed", address: "123", time: "7:45-8:45 AM" },
  { id: "4", day: "Tue", date: "16", status: "confirmed", statusLabel: "Confirmed", address: "1234 Tuscany Lane", time: "8:30-9:30 AM" },
];
