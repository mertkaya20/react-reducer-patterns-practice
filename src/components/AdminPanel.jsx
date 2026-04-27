import React, { useReducer, useState } from "react";

const STATE = [];

const reducer = (state, action) => {
  const { type } = action;
  switch (type) {
    case "EKLE":
      return [...state, action.payload];
    case "SİL":
      return state.filter((urun) => urun.id !== action.payload.id);
    case "STOK_ARTIR":
      return state.map((urun) =>
        urun.id === action.payload.id ? { ...urun, stok: urun.stok + 1 } : urun,
      );
    case "STOK_AZALT":
      return state.map((urun) =>
        urun.id === action.payload.id
          ? { ...urun, stok: urun.stok > 0 ? urun.stok - 1 : 0 }
          : urun,
      );
    case "DÜZENLE_BAŞLAT":
      return state.map((urun) =>
        urun.id === action.payload.id
          ? { ...urun, edit: true, editName: urun.name, editPrice: urun.price }
          : urun,
      );
    case "DÜZENLE_NAME":
      return state.map((urun) =>
        urun.id === action.payload.id
          ? { ...urun, editName: action.payload.editName }
          : urun,
      );
    case "DÜZENLE_FİYAT":
      return state.map((urun) =>
        urun.id === action.payload.id
          ? { ...urun, editPrice: action.payload.editPrice }
          : urun,
      );
    case "DÜZENLE_BİTİR":
      return state.map((urun) =>
        urun.id === action.payload.id
          ? { ...urun, edit: false, name: urun.editName, price: urun.editPrice }
          : urun,
      );
    default:
      return state;
  }
};

const AdminPanel = () => {
  const [state, dispatch] = useReducer(reducer, STATE);
  const [data, setData] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.name || !data.price || !data.stok) return;
    dispatch({
      type: "EKLE",
      payload: {
        id: Date.now(),
        name: data.name,
        price: parseFloat(data.price),
        stok: parseInt(data.stok),
        edit: false,
        editName: "",
        editPrice: "",
      },
    });
    setData({});
    e.target.reset();
  };

  return (
    <div className="max-w-2xl mx-auto p-6 font-sans">
      <h1 className="text-2xl font-medium text-gray-900 mb-6 tracking-tight">
        Ürün Yönetimi
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl p-5 mb-6"
      >
        <div className="grid grid-cols-3 gap-3 mb-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Ürün adı
            </label>
            <input
              type="text"
              name="name"
              placeholder="Örn: Laptop"
              onChange={handleChange}
              className="h-9 border border-gray-200 rounded-lg px-3 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 focus:bg-white"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Fiyat (TL)
            </label>
            <input
              type="number"
              name="price"
              placeholder="0"
              onChange={handleChange}
              className="h-9 border border-gray-200 rounded-lg px-3 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 focus:bg-white"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Stok adedi
            </label>
            <input
              type="number"
              name="stok"
              placeholder="0"
              onChange={handleChange}
              className="h-9 border border-gray-200 rounded-lg px-3 text-sm text-gray-900 bg-gray-50 outline-none focus:border-gray-400 focus:bg-white"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full h-9 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          Ürün ekle
        </button>
      </form>

      {/* Liste */}
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
        Ürünler
      </p>

      {state.length === 0 ? (
        <div className="text-center py-8 text-sm text-gray-400 border border-dashed border-gray-200 rounded-xl">
          Henüz ürün eklenmedi.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {state.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl px-5 py-4 flex items-center gap-4"
            >
              {/* İsim & Fiyat ya da Edit Input */}
              {item.edit ? (
                <div className="flex gap-2 flex-1">
                  <input
                    type="text"
                    value={item.editName}
                    onChange={(e) =>
                      dispatch({
                        type: "DÜZENLE_NAME",
                        payload: { id: item.id, editName: e.target.value },
                      })
                    }
                    className="flex-1 h-8 border border-gray-200 rounded-lg px-2 text-sm bg-gray-50 outline-none focus:border-gray-400"
                  />
                  <input
                    type="number"
                    value={item.editPrice}
                    onChange={(e) =>
                      dispatch({
                        type: "DÜZENLE_FİYAT",
                        payload: {
                          id: item.id,
                          editPrice: parseFloat(e.target.value),
                        },
                      })
                    }
                    className="w-24 h-8 border border-gray-200 rounded-lg px-2 text-sm bg-gray-50 outline-none focus:border-gray-400"
                  />
                </div>
              ) : (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {item.price.toLocaleString("tr-TR")} TL
                  </p>
                </div>
              )}

              {/* Stok Kontrolü */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    dispatch({ type: "STOK_AZALT", payload: { id: item.id } })
                  }
                  className="w-7 h-7 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 text-base flex items-center justify-center"
                >
                  −
                </button>
                {item.stok === 0 ? (
                  <span className="text-xs font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded-md">
                    Stokta yok
                  </span>
                ) : (
                  <span className="text-sm font-medium text-gray-900 min-w-6 text-center">
                    {item.stok}
                  </span>
                )}
                <button
                  onClick={() =>
                    dispatch({ type: "STOK_ARTIR", payload: { id: item.id } })
                  }
                  className="w-7 h-7 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 text-base flex items-center justify-center"
                >
                  +
                </button>
              </div>

              {/* Aksiyonlar */}
              <div className="flex gap-2">
                {item.edit ? (
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DÜZENLE_BİTİR",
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

export default AdminPanel;
