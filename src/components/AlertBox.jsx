function AlertBox({ children, status }) {
  return <div className={`alert ${status}`}>{children}</div>;
}

export default AlertBox;
