export default function Button({ onClick, btnText, className = "btn" }) {
  return (
    <button className={className} onClick={onClick}>
      {btnText}
    </button>
  );
}
