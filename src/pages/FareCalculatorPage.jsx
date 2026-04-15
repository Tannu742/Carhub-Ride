import { useSelector } from 'react-redux';
import RoleGate from '../components/RoleGate';
import SectionHeader from '../components/SectionHeader';
import { calculateFare, currency } from '../utils/helpers';

function FareCalculatorPage() {
  const { fareRules, rides } = useSelector((state) => state.cab);
  const averageFare = Math.round(
    rides.reduce((total, ride) => total + ride.fare, 0) / rides.length,
  );
  const sampleFare = calculateFare({
    distanceKm: 10,
    etaMinutes: 22,
    ...fareRules,
  });

  return (
    <RoleGate
      roles={['admin', 'user']}
      fallback={<div className="alert alert-warning">Fare details are available to admin and user roles.</div>}
    >
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100 panel-float">
            <div className="card-body">
              <SectionHeader
                eyebrow="Fare engine"
                title="Transparent ride fare calculation"
                text="This screen explains how every booking quote is generated before the user confirms a ride."
              />
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="metric-block h-100">
                    <span className="text-secondary">Base fare</span>
                    <h3 className="mt-2">{currency(fareRules.baseFare)}</h3>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="metric-block h-100">
                    <span className="text-secondary">Per kilometer</span>
                    <h3 className="mt-2">{currency(fareRules.perKm)}</h3>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="metric-block h-100">
                    <span className="text-secondary">Per minute</span>
                    <h3 className="mt-2">{currency(fareRules.perMinute)}</h3>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="metric-block h-100">
                    <span className="text-secondary">Surge multiplier</span>
                    <h3 className="mt-2">{fareRules.surgeMultiplier}x</h3>
                  </div>
                </div>
              </div>
              <div className="formula-card mt-4">
                Fare = Base Fare + (Distance x Per Km) + (ETA x Per Minute), then surge pricing is applied.
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100 panel-float">
            <div className="card-body">
              <h3 className="h5 mb-4">Fare snapshot</h3>
              <div className="d-grid gap-3">
                <div className="metric-tile">
                  <span className="text-secondary">10 km sample fare</span>
                  <strong>{currency(sampleFare)}</strong>
                </div>
                <div className="metric-tile">
                  <span className="text-secondary">Average ride fare</span>
                  <strong>{currency(averageFare)}</strong>
                </div>
                <div className="metric-tile">
                  <span className="text-secondary">Highest ride fare</span>
                  <strong>{currency(Math.max(...rides.map((ride) => ride.fare)))}</strong>
                </div>
                <div className="metric-tile">
                  <span className="text-secondary">Accepted trip value</span>
                  <strong>
                    {currency(
                      rides
                        .filter((ride) => ride.status === 'Accepted')
                        .reduce((total, ride) => total + ride.fare, 0),
                    )}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RoleGate>
  );
}

export default FareCalculatorPage;
