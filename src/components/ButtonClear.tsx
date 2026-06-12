type BotonClearProps = {
  children: React.ReactNode;
  handleButtonClick: () => void;
};

function BotonClear({ children, handleButtonClick }: BotonClearProps) {
  return (
    <div
      onClick={handleButtonClick}
      className="boton-clear user-select-none cursor-pointer flex justify-center items-center w-full h-10 bg-red-500 hover:bg-red-400 active:bg-red-600 text-white font-bold rounded-lg"
    >
      {children}
    </div>
  );
}
export default BotonClear;
