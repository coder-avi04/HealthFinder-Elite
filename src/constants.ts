import { Doctor } from "./types";

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    specialty: "Cardiologist",
    experience: 12,
    rating: 4.9,
    location: "New York, NY",
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=200&h=200",
    availability: "Next available: Today"
  },
  {
    id: "2",
    name: "Dr. James Wilson",
    specialty: "Neurologist",
    experience: 15,
    rating: 4.8,
    location: "San Francisco, CA",
    imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200",
    availability: "Next available: Tomorrow"
  },
  {
    id: "3",
    name: "Dr. Elena Rodriguez",
    specialty: "Dermatologist",
    experience: 8,
    rating: 4.7,
    location: "Miami, FL",
    imageUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200",
    availability: "Next available: May 12"
  },
  {
    id: "4",
    name: "Dr. Michael Brown",
    specialty: "General Physician",
    experience: 20,
    rating: 4.9,
    location: "Chicago, IL",
    imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200",
    availability: "Next available: Today"
  },
  {
    id: "5",
    name: "Dr. Emily Taylor",
    specialty: "Pediatrician",
    experience: 10,
    rating: 4.8,
    location: "Austin, TX",
    imageUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=200&h=200",
    availability: "Next available: Wednesday"
  }
];
