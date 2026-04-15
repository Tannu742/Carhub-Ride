import { useDispatch, useSelector } from 'react-redux';
import DataTable from '../components/DataTable';
import RoleGate from '../components/RoleGate';
import SectionHeader from '../components/SectionHeader';
import { toggleDriverStatus } from '../features/cab/cabSlice';

function DriverManagementPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { drivers } = useSelector((state) => state.cab);

  return (
    <RoleGate
      roles={['admin', 'driver']}
      fallback={<div className="alert alert-warning">Only admin and driver roles can access driver operations.</div>}
    >
      <div className="card border-0 shadow-sm panel-float">
        <div className="card-body">
          <SectionHeader
            eyebrow="Fleet control"
            title="Manage drivers, cars, and availability"
            text="Admins can change driver status while drivers can monitor which nearby zones are receiving new requests."
          />
          <DataTable
            statusKey="status"
            columns={[
              { key: 'id', label: 'Driver ID' },
              { key: 'name', label: 'Driver' },
              { key: 'car', label: 'Car' },
              { key: 'plate', label: 'Number Plate' },
              { key: 'zone', label: 'Zone' },
              { key: 'status', label: 'Availability' },
              { key: 'trips', label: 'Trips' },
              { key: 'rating', label: 'Rating' },
              {
                key: 'actions',
                label: 'Admin Action',
                render: (row) =>
                  user?.role === 'admin' ? (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-light ride-secondary-btn"
                      onClick={() =>
                        dispatch(
                          toggleDriverStatus({
                            id: row.id,
                            status: row.status === 'Available' ? 'Offline' : 'Available',
                          }),
                        )
                      }
                    >
                      Set {row.status === 'Available' ? 'Offline' : 'Available'}
                    </button>
                  ) : (
                    <span className="text-secondary small">Admin controlled</span>
                  ),
              },
            ]}
            rows={drivers}
          />
        </div>
      </div>
    </RoleGate>
  );
}

export default DriverManagementPage;
