import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { isTableOccupied, RESTAURANT_TABLES } from '../data/tables';
import { readStorageJson, writeStorageJson } from '../utils/storage';
import type { PreOrderItem, Reservation } from '../types/restaurant';

const RESERVATIONS_STORAGE_KEY = 'terra_bistro_reservations';

export interface CreateReservationInput {
  tableId: string;
  date: string;
  timeSlot: string;
  guests: number;
  guestName: string;
  phone: string;
  email: string;
  notes: string;
  preOrderItems: PreOrderItem[];
}

export type CreateReservationResult =
  | { ok: true; reservation: Reservation }
  | { ok: false; reason: 'invalid-table' | 'conflict' };

interface ReservationContextValue {
  reservations: Reservation[];
  createReservation: (input: CreateReservationInput) => CreateReservationResult;
  cancelReservation: (reservationId: string) => void;
  clearAllReservations: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

function loadStoredReservations(): Reservation[] {
  const parsed = readStorageJson<Reservation[]>(RESERVATIONS_STORAGE_KEY, []);
  return Array.isArray(parsed) ? parsed : [];
}

function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `TR-${digits}`;
}

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [reservations, setReservations] = useState<Reservation[]>(loadStoredReservations);

  useEffect(() => {
    writeStorageJson(RESERVATIONS_STORAGE_KEY, reservations);
  }, [reservations]);

  const createReservation = (input: CreateReservationInput): CreateReservationResult => {
    const table = RESTAURANT_TABLES.find((t) => t.id === input.tableId);
    if (!table || table.seats < input.guests) {
      return { ok: false, reason: 'invalid-table' };
    }

    if (isTableOccupied(table.id, input.date, input.timeSlot, reservations)) {
      return { ok: false, reason: 'conflict' };
    }

    const preOrderTotal = input.preOrderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const reservation: Reservation = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      code: generateBookingCode(),
      tableId: table.id,
      tableNumber: table.number,
      zone: table.zone,
      date: input.date,
      timeSlot: input.timeSlot,
      guests: input.guests,
      guestName: input.guestName.trim(),
      phone: input.phone.trim(),
      email: input.email.trim(),
      notes: input.notes.trim(),
      preOrderItems: input.preOrderItems,
      preOrderTotal,
      createdAt: new Date().toISOString(),
    };

    setReservations((prev) => [reservation, ...prev]);
    return { ok: true, reservation };
  };

  const cancelReservation = (reservationId: string) => {
    setReservations((prev) => prev.filter((item) => item.id !== reservationId));
  };

  const clearAllReservations = () => {
    setReservations([]);
  };

  return (
    <ReservationContext.Provider
      value={{
        reservations,
        createReservation,
        cancelReservation,
        clearAllReservations,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservations(): ReservationContextValue {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error('useReservations must be used inside ReservationProvider');
  }
  return ctx;
}
