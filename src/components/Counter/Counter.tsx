interface ICounterProps {
  count: number;
  setCount: (count: number) => void;
}

const Counter = ({ count, setCount }: ICounterProps) => {
  return (
    <>
      <button
        className="w-10"
        onClick={() => setCount(count - 1)}
        disabled={count === 0}
      >
        -
      </button>
      <input
        type="number"
        className="w-10 text-center"
        value={count}
        onChange={(e) => setCount(+e.target.value)}
      />
      <button
        className="w-10"
        onClick={() => setCount(count + 1)}
        disabled={count === 99}
      >
        +
      </button>
    </>
  );
};

export default Counter;
