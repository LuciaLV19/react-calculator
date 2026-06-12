type HistoryProps = {
  history: string[];
  clearHistory: () => void;
};

function History({ history, clearHistory }: HistoryProps) {
  return (
    <div className="history-container flex flex-col gap-2 bg-teal-950 p-4 rounded-2xl min-w-60 min-h-75 items-center">
      <h2 className="text-lg font-bold text-amber-50 tracking-tight">
        Historial
      </h2>
      <div className="history text-white text-sm flex-1 overflow-y-auto">
        {history.map((operation, index) => (
          <p key={index}>{operation}</p>
        ))}
      </div>
      <button
        onClick={clearHistory}
        className="boton-clear text-sm user-select-none cursor-pointer flex justify-center items-center w-full h-8 bg-red-500 hover:bg-red-400 active:bg-red-600 text-white font-bold rounded-lg"
      >
        Clear History
      </button>
    </div>
  );
}

export default History;
