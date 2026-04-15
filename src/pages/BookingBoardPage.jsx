import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import DataTable from '../components/DataTable';
import SectionHeader from '../components/SectionHeader';
import { currency } from '../utils/helpers';

function BookingBoardPage() {
  const { rides } = useSelector((state) => state.cab);
  const [query, setQuery] = useState('');

  const filteredRides = useMemo(
    () =>
      rides.filter((ride) =>
        [ride.user, ride.pickup, ride.dropoff, ride.driver, ride.status]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [rides, query],
  );

  return (
    <div className="card border-0 shadow-sm panel-float">
      <div className="card-body">
        <SectionHeader
          eyebrow="Booking board"
          title="Live bookings with realtime trip state"
          text="Search and review every ride request, accepted trip, and completed journey from a single dispatch-friendly view."
          action={
            <input
              className="form-control ride-input"
              placeholder="Search rider, route, driver, status"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          }
        />
        <DataTable
          statusKey="status"
          columns={[
            { key: 'id', label: 'Booking ID' },
            { key: 'user', label: 'User' },
            { key: 'pickup', label: 'Pickup' },
            { key: 'dropoff', label: 'Dropoff' },
            { key: 'driver', label: 'Driver' },
            {
              key: 'nearbyDrivers',
              label: 'Dispatch Queue',
              render: (row) => `${row.nearbyDrivers.length} nearby drivers`,
            },
            { key: 'status', label: 'Live Status' },
            { key: 'paymentStatus', label: 'Payment' },
            { key: 'fare', label: 'Fare', render: (row) => currency(row.fare) },
            { key: 'bookedAt', label: 'Booked At' },
          ]}
          rows={filteredRides}
        />
      </div>
    </div>
  );
}

export default BookingBoardPage;
