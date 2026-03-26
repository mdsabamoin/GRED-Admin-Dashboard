const StatsCard = ({ title, value }) => {
  return (
    <div className="card-box">
      <h6>{title}</h6>
      <h3>{value}</h3>
    </div>
  );
};

export default StatsCard;
