# ⚛️ React useReducer Patterns — Progressive CRUD Applications

Four progressively complex CRUD applications, each built entirely with `useReducer`. No external state management libraries. No shortcuts. Just React doing what React does best — when you actually understand it.

🇹🇷 Türkçe açıklama aşağıda / Turkish description below

---

## 🎯 Purpose

`useReducer` is one of the most underused and misunderstood hooks in React. Most developers reach for `useState` by default and only switch to `useReducer` when things get messy — by which point the state is already tangled and hard to reason about.

This project takes the opposite approach: **start with `useReducer` from day one**, even for something as simple as a counter. The goal is to internalize the action-dispatch-reducer mental model so deeply that it becomes the first instinct, not the last resort.

The four applications are ordered deliberately. Each one introduces a new layer of complexity on top of the previous:

1. **Counter** — the reducer mental model in its purest form
2. **Todo List** — multiple action types, toggle state, derived data
3. **Notebook** — per-item edit mode, transitioning individual items between states
4. **Admin Panel** — multi-field inline editing, numeric state management, composite item state
   By the end, the same pattern that handled a simple increment is managing a full product inventory — and it still reads cleanly.

---

## 🧠 What's Being Practiced

### The Reducer Mental Model

Every application in this project follows the same discipline: **state never changes directly**. Every mutation goes through a named action. This forces a clean separation between _what happened_ (the action) and _how the state responds_ (the reducer). The result is state logic that is predictable, traceable, and easy to debug.

### Progressive Complexity

**Counter (`useReducer` baseline)**
Three actions — `ARTIR`, `AZALT`, `SIFIRLA`. The reducer handles a single numeric value. The point here is not the counter itself — it's the discipline of naming state transitions instead of writing `setSayac(sayac + 1)`. That discipline, learned here, scales to every other component in this project.

**Todo List (collections + toggle)**
The state becomes an array. Two new challenges emerge: adding items to a collection (`EKLE`), removing them (`SİL`), and toggling a boolean property on an individual item (`TAMAMLANDI`) without mutating the rest of the list. The `map` + spread pattern for immutable updates is introduced here and carried through every component that follows. Derived data — the completed count — is computed from state rather than stored separately, keeping the state minimal.

**Notebook (per-item edit mode)**
This is where `useReducer` starts to earn its keep over `useState`. Each note can independently enter and exit edit mode. That means every item in the state array carries its own `edit` boolean and `editText` buffer. Three new actions manage this flow: `DÜZENLE_BAŞLAT` toggles edit mode and seeds the buffer, `DÜZENLE_TEXT` updates the buffer as the user types, and `DÜZENLE_KAYDET` commits the buffer back to the note and exits edit mode. The key insight: the edit buffer lives in the reducer state, not in a separate `useState` — which keeps the logic co-located and eliminates an entire class of sync bugs.

**Admin Panel (composite state, multi-field editing)**
The most complex component. Each product carries six fields: `name`, `price`, `stok`, `edit`, `editName`, `editPrice`. Stock management adds two more actions (`STOK_ARTIR`, `STOK_AZALT`) with boundary logic — stock never goes below zero. Inline editing now covers two fields simultaneously. The form uses a single controlled `data` object with a generic `handleChange` that reads `e.target.name` to know which field to update — a clean pattern for multi-field forms that avoids writing a separate handler for every input.

### Immutable State Updates

Every reducer in this project uses the same three primitives:

- **`[...state, newItem]`** — add to a collection
- **`state.filter(...)`** — remove from a collection
- **`state.map(item => item.id === id ? { ...item, changes } : item)`** — update a specific item
  These three patterns cover the vast majority of real-world CRUD operations. Mastering them here makes them automatic in any future project.

### Form State Without a Library

The Admin Panel manages multi-field form state with a single `useState` object and a generic `handleChange` that mirrors `e.target.name` to the state key. No `react-hook-form`, no `formik` — just controlled inputs and a well-structured state object.

---

## 🛠️ Tech Stack

- **React** — UI library
- **`useReducer`** — All state management
- **`useState`** — Form input buffers only
- **Tailwind CSS** — Utility-first styling
- **Vite** — Build tool and development server

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Counter.jsx       # useReducer baseline — single value, three actions
│   ├── Todolist.jsx      # Collections, toggle state, derived data
│   ├── Notebook.jsx      # Per-item edit mode with text buffer in reducer state
│   └── AdminPanel.jsx    # Multi-field inline editing, stock management
└── App.jsx               # Composes all four components
```

---

## 💡 Key Takeaways

**Name your state transitions.** Writing `dispatch({ type: "STOK_AZALT" })` instead of `setStok(stok - 1)` might seem verbose at first. But six months later, when you're reading the code, `STOK_AZALT` tells you exactly what happened and why. `setStok(stok - 1)` tells you nothing about intent.

**Keep edit buffers in the reducer.** When an item needs edit mode, the temptation is to manage the buffer in a separate `useState`. The Notebook and Admin Panel show why that's a mistake: the buffer belongs to the item, not to the component. Putting it in the reducer keeps the logic co-located and eliminates sync bugs.

**Derive, don't store.** The Todo List computes `tamamlanan` from `state.filter(...)` on every render instead of storing it separately. This is a correctness concern, not a performance one. Derived state can never get out of sync with the source state it comes from.

**The same pattern scales.** The reducer handling `ARTIR` in the Counter is structurally identical to the one handling `DÜZENLE_BİTİR` in the Admin Panel. The mental model doesn't change as complexity grows — it just handles more cases. That's the whole point.

---

## 👤 Author

**Mert Kaya**
Frontend Developer
[LinkedIn](https://www.linkedin.com/in/merttkaya20/) · [GitHub](https://github.com/mertkaya20)

---

# 🇹🇷 Türkçe

---

# ⚛️ React useReducer Patterns — Aşamalı CRUD Uygulamaları

Tamamı `useReducer` ile inşa edilmiş, giderek karmaşıklaşan dört CRUD uygulaması. Harici state yönetim kütüphanesi yok. Kısayol yok. Sadece React — gerçekten anladığınızda neler yapabildiğini gösteriyor.

---

## 🎯 Neden Yapıldı?

`useReducer`, React'teki en az kullanılan ve en çok yanlış anlaşılan hook'lardan biridir. Çoğu geliştirici varsayılan olarak `useState`'e uzanır ve işler karmaşıklaştığında — state zaten içinden çıkılmaz hale geldikten sonra — `useReducer`'a geçer.

Bu proje tam tersini yapıyor: **en başından `useReducer` ile başla**, sayaç kadar basit bir şey için bile. Hedef, aksiyon-dispatch-reducer zihinsel modelini o kadar derinlemesine içselleştirmek ki bu, son çare değil ilk içgüdü haline gelsin.

Dört uygulama kasıtlı olarak sıralanmıştır. Her biri bir öncekinin üzerine yeni bir karmaşıklık katmanı ekler:

1. **Counter** — reducer zihinsel modeli en saf haliyle
2. **Todo List** — birden fazla aksiyon tipi, toggle state, türetilmiş veri
3. **Notebook** — öğe bazlı düzenleme modu, bireysel öğeleri state'ler arasında geçirme
4. **Admin Panel** — çok alanlı inline düzenleme, sayısal state yönetimi, bileşik öğe state'i
   Sonunda, basit bir artırma işlemini yöneten aynı pattern tam bir ürün envanterini yönetiyor — ve hâlâ temiz okunuyor.

---

## 🧠 Neler Pratik Edildi?

### Reducer Zihinsel Modeli

Bu projedeki her uygulama aynı disiplini takip eder: **state hiçbir zaman doğrudan değişmez**. Her mutasyon isimlendirilmiş bir aksiyon üzerinden geçer. Bu, _ne olduğu_ (aksiyon) ile _state'in nasıl yanıt verdiği_ (reducer) arasında temiz bir ayrım yaratır. Sonuç: öngörülebilir, izlenebilir ve hata ayıklaması kolay bir state mantığı.

### Aşamalı Karmaşıklık

**Counter (`useReducer` temeli)**
Üç aksiyon — `ARTIR`, `AZALT`, `SIFIRLA`. Reducer tek bir sayısal değeri yönetir. Buradaki asıl mesele sayacın kendisi değil — `setSayac(sayac + 1)` yazmak yerine state geçişlerini isimlendirme disiplinidir. Bu disiplin, bu projede öğrenilir ve sonrasındaki her bileşene taşınır.

**Todo List (koleksiyonlar + toggle)**
State bir diziye dönüşür. İki yeni zorluk ortaya çıkar: koleksiyona öğe ekleme (`EKLE`), çıkarma (`SİL`) ve listedeki tek bir öğenin boolean özelliğini değiştirme (`TAMAMLANDI`) — listenin geri kalanına dokunmadan. Değişmez güncellemeler için `map` + spread pattern'i burada tanıtılır ve sonraki her bileşene taşınır. Tamamlanan görev sayısı gibi türetilmiş veri, ayrıca saklanmak yerine state'ten hesaplanır; bu state'i minimal tutar.

**Notebook (öğe bazlı düzenleme modu)**
`useReducer`'ın `useState`'e karşı gerçek değerini kanıtlamaya başladığı yer burasıdır. Her not bağımsız olarak düzenleme moduna girip çıkabilir. Bu, state dizisindeki her öğenin kendi `edit` boolean'ını ve `editText` tamponunu taşıdığı anlamına gelir. Üç yeni aksiyon bu akışı yönetir: `DÜZENLE_BAŞLAT` düzenleme modunu açar ve tamponu besler, `DÜZENLE_TEXT` kullanıcı yazarken tamponu günceller, `DÜZENLE_KAYDET` tamponu nota geri işler ve düzenleme modunu kapatır. Temel içgörü: düzenleme tamponu ayrı bir `useState`'te değil, reducer state'inde yaşar — bileşen temiz kalır, mantık tek bir yerde toplanır.

**Admin Panel (bileşik state, çok alanlı düzenleme)**
En karmaşık bileşen. Her ürün altı alan taşır: `name`, `price`, `stok`, `edit`, `editName`, `editPrice`. Stok yönetimi iki aksiyon daha ekler (`STOK_ARTIR`, `STOK_AZALT`) — stok hiçbir zaman sıfırın altına düşmez. Inline düzenleme artık iki alanı aynı anda kapsar. Form, `e.target.name`'i okuyarak hangi alanın güncelleneceğini bilen genel bir `handleChange` fonksiyonu kullanan tek bir kontrollü `data` nesnesi kullanır — her input için ayrı handler yazmaktan kaçınan temiz bir pattern.

### Değişmez State Güncellemeleri

Bu projedeki her reducer, değişmez güncellemeler için aynı üç temel yapıyı kullanır:

- **`[...state, newItem]`** — koleksiyona ekleme
- **`state.filter(...)`** — koleksiyondan çıkarma
- **`state.map(item => item.id === id ? { ...item, changes } : item)`** — belirli bir öğeyi güncelleme
  Bu üç pattern, gerçek dünyadaki CRUD işlemlerinin büyük çoğunluğunu kapsar. Burada ustalaşmak, gelecekteki her projede otomatik hale getirir.

### Kütüphane Olmadan Form State'i

Admin Panel, tek bir `useState` nesnesi ve `e.target.name`'i okuyarak hangi alanın güncelleneceğini bilen genel bir `handleChange` fonksiyonu kullanarak çok alanlı form state'ini temiz bir şekilde yönetir. `react-hook-form` yok, `formik` yok — sadece kontrollü input'lar ve iyi yapılandırılmış bir state nesnesi.

---

## 🛠️ Kullanılan Teknolojiler

- **React** — Kullanıcı arayüzü kütüphanesi
- **`useReducer`** — Tüm state yönetimi
- **`useState`** — Yalnızca form input tamponları
- **Tailwind CSS** — Utility-first stil yazımı
- **Vite** — Derleme aracı ve geliştirme sunucusu

---

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── Counter.jsx       # useReducer temeli — tek değer, üç aksiyon
│   ├── Todolist.jsx      # Koleksiyonlar, toggle state, türetilmiş veri
│   ├── Notebook.jsx      # Reducer state'inde metin tamponu ile öğe bazlı düzenleme modu
│   └── AdminPanel.jsx    # Çok alanlı inline düzenleme, stok yönetimi
└── App.jsx               # Dört bileşeni bir araya getirir
```

---

## 💡 Temel Çıkarımlar

**State geçişlerini isimlendir.** `setStok(stok - 1)` yerine `dispatch({ type: "STOK_AZALT" })` yazmak başta gereksiz ayrıntılı görünebilir. Ama altı ay sonra kodu okurken `STOK_AZALT` tam olarak ne olduğunu ve neden olduğunu anlatır. `setStok(stok - 1)` ise niyet hakkında hiçbir şey söylemez.

**Düzenleme tamponlarını reducer'da tut.** Bir öğenin düzenleme moduna ihtiyaç duyduğu durumlarda, tamponu ayrı bir `useState` ile yönetme isteği uyanır. Notebook ve Admin Panel bunun neden hatalı olduğunu gösteriyor: tampon bileşene değil, öğeye aittir. Reducer'a koymak mantığı aynı yerde tutar ve senkron hatalarının tüm bir sınıfını ortadan kaldırır.

**Türet, saklama.** Todo List, `tamamlanan` sayısını ayrı bir state olarak saklamak yerine her render'da `state.filter(...)` ile hesaplar. Bu bir performans kaygısı değil — bir doğruluk kaygısıdır. Türetilmiş state, kaynağı olan state ile hiçbir zaman senkrondan çıkamaz.

**Aynı pattern ölçeklenir.** Counter'daki `ARTIR`'ı yöneten reducer, Admin Panel'deki `DÜZENLE_BİTİR`'i yöneten reducer ile yapısal olarak özdeştir. Zihinsel model, karmaşıklık arttıkça değişmez — sadece daha fazla case yönetir. İşte tüm mesele bu.

---

## 👤 Geliştirici

**Mert Kaya**
Frontend Developer
[LinkedIn](https://www.linkedin.com/in/merttkaya20/) · [GitHub](https://github.com/mertkaya20)
