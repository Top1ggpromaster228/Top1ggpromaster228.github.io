import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LocaleProvider } from '../i18n/LocaleContext';
import { ToastProvider } from '../context/ToastContext';
import { ReservationProvider } from '../context/ReservationContext';
import { TakeawayProvider } from '../context/TakeawayContext';
import { CartProvider } from '../context/CartContext';
import { ReservationSection } from '../components/ReservationSection';
import { getTableStatus, RESTAURANT_TABLES } from '../data/tables';
import { addDaysIso, getTodayIsoDate } from '../utils/date';

function renderReservation() {
  return render(
    <LocaleProvider>
      <ToastProvider>
        <ReservationProvider>
          <TakeawayProvider>
            <CartProvider>
              <ReservationSection />
            </CartProvider>
          </TakeawayProvider>
        </ReservationProvider>
      </ToastProvider>
    </LocaleProvider>,
  );
}

describe('Table availability and ReservationSection', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('marks tables with fewer seats than guests as too-small', () => {
    const twoTop = RESTAURANT_TABLES.find((t) => t.seats === 2)!;
    const status = getTableStatus(twoTop, '2026-12-20', '12:00', 4, null, []);
    expect(status).toBe('too-small');
  });

  it('creates a reservation for an available table and allows cancelling it', () => {
    renderReservation();

    // Use a future date so that no slot is disabled as "already passed".
    const futureDate = addDaysIso(getTodayIsoDate(), 7);
    fireEvent.change(screen.getByLabelText(/Дата визита/i), {
      target: { value: futureDate },
    });

    // Pick the first still-enabled time slot for that date.
    const slotButton = screen
      .getAllByRole('button')
      .filter((btn) => /^\d{2}:\d{2}$/.test(btn.textContent?.trim() ?? ''))
      .find((btn) => !btn.hasAttribute('disabled'));
    expect(slotButton).toBeTruthy();
    fireEvent.click(slotButton!);

    const availableTables = screen
      .getAllByRole('button')
      .filter((btn) => btn.getAttribute('aria-label')?.includes('Свободен'));
    expect(availableTables.length).toBeGreaterThan(0);

    const chosenTable = availableTables[0];
    const tableAria = chosenTable.getAttribute('aria-label') ?? '';
    fireEvent.click(chosenTable);

    fireEvent.change(screen.getByLabelText(/Ваше имя/i), {
      target: { value: 'Иван Петров' },
    });
    fireEvent.change(screen.getByLabelText(/Телефон/i), {
      target: { value: '+7 999 555 11 22' },
    });
    fireEvent.click(screen.getByRole('checkbox', { name: /Согласен/i }));

    fireEvent.click(screen.getByRole('button', { name: /Подтвердить бронь/i }));

    expect(screen.getByText(/Столик забронирован!/i)).toBeInTheDocument();
    expect(screen.getByText(/Иван Петров/i)).toBeInTheDocument();

    // Table from that slot should now be occupied in the user's bookings list & on the map
    const tableNumMatch = tableAria.match(/#(\d+)/);
    if (tableNumMatch) {
      const updatedNode = screen
        .getAllByRole('button')
        .find((btn) => btn.getAttribute('aria-label')?.startsWith(`#${tableNumMatch[1]},`));
      expect(updatedNode?.getAttribute('aria-label')).toContain('Занят');
    }

    // Cancelling asks for confirmation first
    fireEvent.click(screen.getByRole('button', { name: /Отменить бронь/i }));
    expect(screen.getByText(/Точно отменить бронь/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Да, отменить/i }));

    expect(screen.getByText(/У вас пока нет сохранённых броней/i)).toBeInTheDocument();
  });
});
