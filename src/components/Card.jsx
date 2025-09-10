function Card({ title, value, icon }) {
  return (
    <div className="card">
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon}
        <h4>{title}</h4>
      </div>
      <h2>{value}</h2>
    </div>
  );
}

export default Card;