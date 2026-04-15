import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from '../components/DataTable';
import RoleGate from '../components/RoleGate';
import SectionHeader from '../components/SectionHeader';
import { createRideQuote, updateRideStatus } from '../features/cab/cabSlice';
import { currency } from '../utils/helpers';

function RideDeskPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { rides } = useSelector((state) => state.cab);
  const [form, setForm] = useState({
    user: user?.role === 'user' ? user.name : '',
    pickup: '',
    dropoff: '',
    distanceKm: 8,
    etaMinutes: 18,
    payment: 'UPI',
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.user || !form.pickup || !form.dropoff) {
      return;
    }

    dispatch(createRideQuote(form));

    setForm({
      user: user?.role === 'user' ? user.name : '',
      pickup: '',
      dropoff: '',
      distanceKm: 8,
      etaMinutes: 18,
      payment: 'UPI',
    });
  };

  const canRespondToRide = (ride) =>
    user?.role === 'driver' &&
    ride.status === 'Requested' &&
    ride.nearbyDrivers.includes(user.name) &&
    !ride.rejectedBy.includes(user.name);

  return (
    <div className="row g-4">
      <div className="col-xl-8">
        <div className="card border-0 shadow-sm h-100 panel-float">
          <div className="card-body">
            <SectionHeader
              eyebrow="Ride desk"
              title="Book rides and respond to requests"
              text="Users book rides, requests go to nearby drivers, and accepted rides can be started and completed from the same desk."
            />
            <DataTable
              statusKey="status"
              columns={[
                { key: 'id', label: 'Ride ID' },
                { key: 'user', label: 'User' },
                { key: 'pickup', label: 'Pickup' },
                { key: 'dropoff', label: 'Dropoff' },
                { key: 'driver', label: 'Driver' },
                {
                  key: 'nearbyDrivers',
                  label: 'Nearby Drivers',
                  render: (row) => row.nearbyDrivers.join(', '),
                },
                { key: 'fare', label: 'Fare', render: (row) => currency(row.fare) },
                { key: 'status', label: 'Status' },
                { key: 'paymentStatus', label: 'Payment' },
                {
                  key: 'actions',
                  label: 'Driver Action',
                  render: (row) =>
                    canRespondToRide(row) ? (
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-sm ride-primary-btn"
                          onClick={() =>
                            dispatch(
                              updateRideStatus({
                                id: row.id,
                                status: 'Accepted',
                                driver: user.name,
                              }),
                            )
                          }
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm ride-danger-btn"
                          onClick={() =>
                            dispatch(
                              updateRideStatus({
                                id: row.id,
                                status: 'Rejected',
                                actor: user.name,
                              }),
                            )
                          }
                        >
                          Reject
                        </button>
                      </div>
                    ) : row.status === 'Accepted' && row.driver === user?.name ? (
                      <button
                        type="button"
                        className="btn btn-sm ride-primary-btn"
                        onClick={() =>
                          dispatch(
                            updateRideStatus({
                              id: row.id,
                              status: 'In Progress',
                            }),
                          )
                        }
                      >
                        Start Ride
                      </button>
                    ) : row.status === 'In Progress' && row.driver === user?.name ? (
                      <button
                        type="button"
                        className="btn btn-sm ride-complete-btn"
                        onClick={() =>
                          dispatch(
                            updateRideStatus({
                              id: row.id,
                              status: 'Completed',
                            }),
                          )
                        }
                      >
                        Complete Ride
                      </button>
                    ) : (
                      <span className="text-secondary small">Live status only</span>
                    ),
                },
              ]}
              rows={rides}
            />
          </div>
        </div>
      </div>

      <div className="col-xl-4">
        <RoleGate
          roles={['admin', 'user']}
          fallback={<div className="alert alert-info">Nearby-driver responses, ride start, and ride completion are handled from the table while users create bookings here.</div>}
        >
          <div className="card border-0 shadow-sm panel-float mb-4">
            <div className="card-body">
              <h3 className="h5 mb-3">Book a Ride</h3>
              <form className="d-grid gap-3" onSubmit={handleSubmit}>
                <input className="form-control ride-input" placeholder="User name" value={form.user} onChange={(event) => setForm({ ...form, user: event.target.value })} />
                <input className="form-control ride-input" placeholder="Pickup location" value={form.pickup} onChange={(event) => setForm({ ...form, pickup: event.target.value })} />
                <input className="form-control ride-input" placeholder="Dropoff location" value={form.dropoff} onChange={(event) => setForm({ ...form, dropoff: event.target.value })} />
                <input className="form-control ride-input" type="number" min="1" value={form.distanceKm} onChange={(event) => setForm({ ...form, distanceKm: Number(event.target.value) })} />
                <input className="form-control ride-input" type="number" min="1" value={form.etaMinutes} onChange={(event) => setForm({ ...form, etaMinutes: Number(event.target.value) })} />
                <select className="form-select ride-input" value={form.payment} onChange={(event) => setForm({ ...form, payment: event.target.value })}>
                  <option>UPI</option>
                  <option>Card</option>
                  <option>Cash</option>
                  <option>Wallet</option>
                </select>
                <button className="btn ride-primary-btn" type="submit">Create Ride Request</button>
              </form>
            </div>
          </div>
        </RoleGate>

        <div className="card border-0 shadow-sm panel-float map-card">
          <div className="card-body">
            <div className="map-header">
              <span className="section-eyebrow">Map integration</span>
            </div>
            <h3 className="h5 mt-2">Live route preview</h3>
            <p className="text-secondary mb-3">A designed map-style preview area is ready for Google Maps or Mapbox wiring later.</p>
            <div className="mock-map">
              <div className="map-road road-a" />
              <div className="map-road road-b" />
              <div className="map-road road-c" />
              <div className="map-pin pickup-pin">P</div>
              <div className="map-pin drop-pin">D</div>
              <div className="map-car">Cab</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RideDeskPage;
