import React, { useReducer } from "react";

const STATE = { sayac: 0 };

const reducer = (state, action) => {
  const { type } = action;
  switch (type) {
    case "ARTIR":
      return { ...state, sayac: state.sayac + 1 };
    case "AZALT":
      return { ...state, sayac: state.sayac > 0 ? state.sayac - 1 : 0 };
    case "SIFIRLA":
      return STATE;
    default:
      return state;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, STATE);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white border border-gray-200 rounded-2xl p-10 flex flex-col items-center gap-6 w-64">
        <h1 className="text-sm font-medium text-gray-400 uppercase tracking-widest">
          Sayaç
        </h1>
        <span className="text-7xl font-medium text-gray-900 tabular-nums">
          {state.sayac}
        </span>
        <div className="flex gap-2 w-full">
          <button
            onClick={() => dispatch({ type: "AZALT" })}
            className="flex-1 h-10 border border-gray-200 rounded-xl text-lg text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            −
          </button>
          <button
            onClick={() => dispatch({ type: "SIFIRLA" })}
            className="h-10 px-4 border border-gray-200 rounded-xl text-xs text-gray-400 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            Sıfırla
          </button>
          <button
            onClick={() => dispatch({ type: "ARTIR" })}
            className="flex-1 h-10 bg-gray-900 rounded-xl text-lg text-white hover:bg-gray-700 transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
