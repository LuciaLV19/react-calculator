type Props = {
  input: string;
};

function Input({ input }: Props) {
  return (
    <div className="input p-3 h-12 rounded-4xl border-b-2-white text-white text-lg font-bold pr-5 justify-end items-center flex bg-teal-950">
      {input}
    </div>
  );
}
export default Input;
