/** Round tick used in every list of benefits. `minus` is its counterpart for points against something. */
export const Tick = ({ minus }: { minus?: boolean }) => (
  <svg className="icon tick" viewBox="0 0 20 20" aria-hidden>
    <circle cx="10" cy="10" r="10" />
    <path d={minus ? "M6.4 10h7.2" : "M6 10.4l2.7 2.7L14 7.6"} />
  </svg>
);
