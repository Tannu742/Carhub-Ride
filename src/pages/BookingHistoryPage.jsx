import { useSelector } from 'react-redux';
import RoleGate from '../components/RoleGate';
import SectionHeader from '../components/SectionHeader';

const chartBars = [
  { label: 'Mon', value: 58 },
  { label: 'Tue', value: 75 },
  { label: 'Wed', value: 66 },
  { label: 'Thu', value: 84 },
  { label: 'Fri', value: 79 },
  { label: 'Sat', value: 61 },
];

function BookingHistoryPage() {
  const { rides, drivers } = useSelector((state) => state.cab);
  const completedCount = rides.filter((ride) => ride.status === 'Completed').length;
  const rejectedCount = rides.filter((ride) => ride.status === 'Rejected').length;
  const paidCount = rides.filter((ride) => ride.paymentStatus === 'Paid').length;
  const historyRows = rides.filter((ride) => ['Completed', 'Rejected'].includes(ride.status));

  return (
    <RoleGate
      roles={['admin', 'driver', 'user']}
      fallback={<div className="alert alert-info">Booking history is available for signed-in roles.</div>}
    >
      <SectionHeader
        eyebrow="History"
        title="Booking history and trip performance"
        text="Follow ride trends, trip outcomes, and fleet performance across the booking lifecycle."
      />
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100 panel-float">
            <div className="card-body">
              <h3 className="h5 mb-4">Weekly booking volume</h3>
              <div className="chart-bars mb-4">
                {chartBars.map((bar, index) => (
                  <div key={bar.label} className="chart-col">
                    <div className="chart-track">
                      <div
                        className="chart-fill"
                        style={{ height: `${bar.value}%`, animationDelay: `${index * 0.08}s` }}
                      />
                    </div>
                    <span className="small text-secondary mt-2">{bar.label}</span>
                  </div>
                ))}
              </div>
              <div className="history-list">
                {historyRows.map((ride) => (
                  <div key={ride.id} className="history-row">
                    <div>
                      <strong>{ride.id}</strong>
                      <div className="small text-secondary">{ride.pickup} to {ride.dropoff}</div>
                    </div>
                    <div className="text-end">
                      <div>{ride.status}</div>
                      <div className="small text-secondary">{ride.paymentStatus}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100 panel-float">
            <div className="card-body">
              <h3 className="h5 mb-4">History KPIs</h3>
              <div className="d-grid gap-3">
                <div className="metric-tile">
                  <span className="text-secondary">Completed rides</span>
                  <strong>{completedCount}</strong>
                </div>
                <div className="metric-tile">
                  <span className="text-secondary">Driver utilization</span>
                  <strong>{Math.round((rides.length / drivers.length) * 10)}%</strong>
                </div>
                <div className="metric-tile">
                  <span className="text-secondary">Rejected rides</span>
                  <strong>{rejectedCount}</strong>
                </div>
                <div className="metric-tile">
                  <span className="text-secondary">Payments completed</span>
                  <strong>{paidCount}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RoleGate>
  );
}

export default BookingHistoryPage;
