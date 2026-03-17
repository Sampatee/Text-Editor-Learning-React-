export default function InfoDiv({ stats, className }) {
  return (
    <div className={className}>
      {stats.map(({ key, label, value }) => (
        <p key={key}>
          {label}: {value}
        </p>
      ))}
    </div>
  );
}
