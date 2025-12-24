const Logo = ({ className }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
    >
      {/* Top Curve */}
      <path
        d="M8 14C8 9.58 11.58 6 16 6H32C36.42 6 40 9.58 40 14C40 18.42 36.42 22 32 22H20"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Bottom Curve */}
      <path
        d="M40 34C40 38.42 36.42 42 32 42H16C11.58 42 8 38.42 8 34C8 29.58 11.58 26 16 26H28"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Logo;
