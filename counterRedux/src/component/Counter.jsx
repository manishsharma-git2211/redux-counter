import { increment, decrement, reset } from "../features/counterSlice";
import { useDispatch, useSelector } from "react-redux";

import React from "react";

export const Counter = () => {
  const count = useSelector((state) => state.counter.value);

  const dispatch = useDispatch();

  return (
    <>
      <div className="bg-white  h-screen flex justify-center items-center">
        <div className="bg-amber-100  flex justify-center items-center rounded-2xl shadow-xl flex-col w-96 h-60">
          {/* Heading */}
          <h1 className="text-3xl font-bold mb-10 text-center ">
            Counter from redux
          </h1>

          {/* Count Div */}
          <div className="text-3xl font-bold text-gray-700 text-center mb-10">
            {count}
          </div>

          {/* Button Div */}
          <div className="flex-row  flex gap-4 py-3 px-3">
            <button
              onClick={() => dispatch(increment())}
              className="bg-red-500 px-0.5 py-0.5 shadow-xl rounded-lg cursor-pointer hover:bg-red-600 transition active:scale-95"
            >
              Increase
            </button>
            <button
              onClick={() => dispatch(reset())}
              className="bg-green-500 px-0.5 py-0.5 shadow-xl rounded-lg cursor-pointer hover:bg-green-600 active:scale-95"
            >
              Reset
            </button>
            <button
              onClick={() => dispatch(decrement())}
              className="bg-yellow-500  px-0.5 py-0.5 shadow-xl rounded-lg cursor-pointer hover:bg-yellow-600 active:scale-95"
            >
              Decrease
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
