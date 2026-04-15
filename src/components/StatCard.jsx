function StatCard({ label, value, trend, accent }) {
  return (
    <div className="col-sm-6 col-xl-3">
      <div className={`card border-0 shadow-sm h-100 stat-card stat-card-${accent}`}>
        <div className="card-body">
          <p className="text-uppercase small fw-semibold text-muted mb-2">{label}</p>
          <h3 className="fw-bold mb-2">{value}</h3>
          <span className="small text-secondary">{trend}</span>
        </div>
      </div>
    </div>
  );
}

export default StatCard;
