import React, { useReducer, useState } from "react";

const STATE = [];

const reducer = (state, action) => {
  const { type } = action;
  switch (type) {
    case "EKLE":
      return [...state, action.payload];
    case "SİL":
      return state.filter((item) => item.id !== action.payload.id);
    case "DÜZENLE_BAŞLAT":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, edit: !item.edit, editText: item.note }
          : item,
      );
    case "DÜZENLE_TEXT":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, editText: action.payload.editText }
          : item,
      );
    case "DÜZENLE_KAYDET":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, note: item.editText, edit: false }
          : item,
      );
    default:
      return state;
  }
};

const Notebook = () => {
  const [state, dispatch] = useReducer(reducer, STATE);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    dispatch({
      type: "EKLE",
      payload: { id: Date.now(), note: input, edit: false, editText: "" },
    });
    setInput("");
  };

  return (
    <div className="max-w-xl mx-auto p-6 font-sans">
      <h1 className="text-2xl font-medium text-gray-900 mb-6 tracking-tight">
        Notebook
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl p-4 mb-6 flex gap-2"
      >
        <input
          type="text"
          id="notebook"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Notunuzu giriniz..."
          className="flex-1 h-9 border border-gray-200 rounded-lg px-3 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 focus:bg-white"
        />
        <button
          type="submit"
          className="h-9 px-4 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          Kaydet
        </button>
      </form>

      {state.length === 0 ? (
        <div className="text-center py-8 text-sm text-gray-400 border border-dashed border-gray-200 rounded-xl">
          Henüz not eklenmedi.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {state.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              {item.edit ? (
                <input
                  type="text"
                  value={item.editText}
                  onChange={(e) =>
                    dispatch({
                      type: "DÜZENLE_TEXT",
                      payload: { id: item.id, editText: e.target.value },
                    })
                  }
                  className="flex-1 h-8 border border-gray-200 rounded-lg px-2 text-sm bg-gray-50 outline-none focus:border-gray-400"
                />
              ) : (
                <p className="flex-1 text-sm text-gray-800">{item.note}</p>
              )}

              <div className="flex gap-2">
                {item.edit ? (
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DÜZENLE_KAYDET",
                        payload: { id: item.id },
                      })
                    }
                    className="h-8 px-3 bg-gray-900 text-white rounded-lg text-xs font-medium hover:bg-gray-700"
                  >
                    Kaydet
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DÜZENLE_BAŞLAT",
                        payload: { id: item.id },
                      })
                    }
                    className="h-8 px-3 border border-gray-200 rounded-lg text-xs text-gray-500 hover:text-gray-900 hover:border-gray-400"
                  >
                    Düzenle
                  </button>
                )}
                <button
                  onClick={() =>
                    dispatch({ type: "SİL", payload: { id: item.id } })
                  }
                  className="h-8 px-3 border border-red-200 rounded-lg text-xs text-red-400 hover:bg-red-50"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notebook;
