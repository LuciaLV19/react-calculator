type ButtonProps = {
  value: string;
  children: React.ReactNode;
  handleButtonClick: (value: string) => void;
};
function Button({ value, children, handleButtonClick }: ButtonProps) {
  function isOperation(value: string) {
    return (
      isNaN(Number(value)) &&
      value !== "." &&
      value !== "=" &&
      value !== "Clear"
    );
  }
  return (
    <button
      className={`button-container w-10 h-10 rounded-xl border-2 ${
        isOperation(value)
          ? "bg-teal-200 hover:bg-teal-100 active:bg-teal-300 border-teal-700 text-teal-900"
          : "bg-teal-700 hover:bg-teal-600 active:bg-teal-800 border-teal-200 text-white"
      } font-bold text-lg justify-center items-center flex`}
      data-value={value}
      onClick={() => handleButtonClick(value)}
    >
      {children}
    </button>
  );
}

export default Button;
