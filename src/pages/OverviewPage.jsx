import { useSelector } from 'react-redux';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { currency } from '../utils/helpers';

function OverviewPage() {
  const { drivers, rides, feed } = useSelector((state) => state.cab);

  const revenue = rides.reduce((total, item) => total + item.fare, 0);
  const acceptedRides = rides.filter((item) => item.status === 'Accepted').length;
  const completedRides = rides.filter((item) => item.status === 'Completed').length;
  const availableDrivers = drivers.filter((item) => item.status === 'Available').length;
  const requestedRides = rides.filter((item) => item.status === 'Requested').length;

  return (
    <>
      <SectionHeader
        eyebrow="Dispatch hub"
        title="Ride-booking dashboard with live motion"
        text="A polished control room for booking rides, managing drivers, tracking accepted trips, and understanding fares at a glance."
      />

      <div className="row g-4 mb-4">
        <StatCard label="Total Bookings" value={rides.length} trend="Live ride requests are updating automatically" accent="blue" />
        <StatCard label="Drivers Available" value={availableDrivers} trend={`${drivers.length} drivers in the fleet`} accent="green" />
        <StatCard label="Requested Nearby" value={requestedRides} trend={`${acceptedRides} rides already accepted`} accent="orange" />
        <StatCard label="Fare Volume" value={currency(revenue)} trend="Includes current surge pricing" accent="red" />
      </div>

      <div className="row g-4">
        <div className="col-xl-12">
          <div className="card border-0 shadow-sm mb-4 panel-float hero-dashboard-card">
            <div className="card-body">
              <div className="hero-grid">
                <div>
                  <span className="section-eyebrow">Smart dispatch</span>
                  <h3 className="display-6 fw-semibold mt-2 mb-3">Move riders through the city with a dashboard built for speed.</h3>
                  <p className="text-secondary mb-4">
                    Users book rides, nearby drivers get the request first, and accepted trips move cleanly into started and completed rides.
                  </p>
                  <div className="hero-pill-row">
                    <span className="hero-pill">Ride Accepted / Rejected</span>
                    <span className="hero-pill">Ride Start / Complete</span>
                    <span className="hero-pill">Booking History</span>
                    <span className="hero-pill">Fare + Payment</span>
                  </div>
                </div>
                <div className="mini-map">
                  <div className="map-road road-a" />
                  <div className="map-road road-b" />
                  <div className="map-road road-c" />
                  <div className="map-pin pickup-pin">P</div>
                  <div className="map-pin drop-pin">D</div>
                  <div className="map-car">Ride</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-12">
          <div className="card border-0 shadow-sm  panel-float">
            <div className="card-body">
              <h3 className="h5 mb-4">Live Activity Feed</h3>
              <div className="timeline-list">
                {feed.map((item) => (
                  <div key={item.id} className="timeline-item">
                    <div className="timeline-dot" />
                    <div>
                      <p className="mb-1 fw-semibold">{item.label}</p>
                      <small className="text-secondary">{item.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OverviewPage;
