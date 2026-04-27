import React, { useReducer, useState } from "react";

const STATE = [];

const reducer = (state, action) => {
  const { type } = action;
  switch (type) {
    case "EKLE":
      return [...state, action.payload];
    case "SİL":
      return state.filter((item) => item.id !== action.payload.id);
    case "TAMAMLANDI":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, tamamlandi: !item.tamamlandi }
          : item,
      );
    default:
      return state;
  }
};

const Todolist = () => {
  const [state, dispatch] = useReducer(reducer, STATE);
  const [todo, setTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!todo.trim()) return;
    dispatch({
      type: "EKLE",
      payload: { id: Date.now(), text: todo, tamamlandi: false },
    });
    setTodo("");
  };

  const tamamlanan = state.filter((t) => t.tamamlandi).length;

  return (
    <div className="max-w-md mx-auto p-6 font-sans">
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="text-2xl font-medium text-gray-900 tracking-tight">
          Görevler
        </h1>
        {state.length > 0 && (
          <span className="text-sm text-gray-400">
            {tamamlanan}/{state.length} tamamlandı
          </span>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl p-4 mb-6 flex gap-2"
      >
        <input
          id="input"
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Yeni görev ekle..."
          className="flex-1 h-9 border border-gray-200 rounded-lg px-3 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 focus:bg-white"
        />
        <button
          type="submit"
          className="h-9 px-4 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          Ekle
        </button>
      </form>

      {state.length === 0 ? (
        <div className="text-center py-8 text-sm text-gray-400 border border-dashed border-gray-200 rounded-xl">
          Henüz görev eklenmedi.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {state.map((todo) => (
            <div
              key={todo.id}
              className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <button
                onClick={() =>
                  dispatch({ type: "TAMAMLANDI", payload: { id: todo.id } })
                }
                className={`w-5 h-5 rounded-full border shrink-0 flex items-center justify-center transition-colors ${
                  todo.tamamlandi
                    ? "bg-gray-900 border-gray-900"
                    : "border-gray-300 hover:border-gray-500"
                }`}
              >
                {todo.tamamlandi && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              <span
                className={`flex-1 text-sm transition-colors ${
                  todo.tamamlandi
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>

              <button
                onClick={() =>
                  dispatch({ type: "SİL", payload: { id: todo.id } })
                }
                className="h-8 px-3 border border-red-200 rounded-lg text-xs text-red-400 hover:bg-red-50"
              >
                Sil
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Todolist;
