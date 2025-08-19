import { MinusIcon, PlusIcon, ArrowPathIcon } from '@heroicons/react/24/solid'
import { useReducer } from 'react'

// Aşağıdaki CountUp bileşeni, useReducer kullanarak sayaç (counter) bileşeni oluşturmaktadır.
// Amacınız useReducer kullanarak tam fonksiyonel bir counter bileşeni oluşturmaktır.

// ✅ Reducer fonksiyonunu doğru şekilde güncelleyin: Şu an sadece azaltma yapıyor, artırma işlemi de eklenmelidir.
// ✅ "Artır" ve "Azalt" butonları ekleyerek sayıyı dinamik olarak değiştirebilmesini sağlayın.
// ✅ useReducer içinde type değerine bağlı olarak artırma, azaltma ve sıfırlama işlemlerini gerçekleştirin.
// ✅ Sayaç belirli bir sınırın altına düşerse (örn: -10), kullanıcıya bir uyarı verin (console.warn veya ekranda bir mesaj gösterin).
// ✅ Kullanıcının sayacı sıfırlayabileceği bir "Sıfırla" butonu ekleyin.
// ✅ Eğer sayı 10'un üzerine çıkarsa, artırma butonu devre dışı bırakılsın (disabled).

// Bonus:
// ✨ Sayaç değeri belirli aralıklara ulaştığında rengini değiştirin:
//    - count < 0 ise kırmızı (text-red-600), count > 10 ise yeşil (text-green-600).
// ✨ Artırma/azaltma butonlarına basıldığında hafifçe büyüme efekti ekleyin (scale-110 transition-transform).
// ✨ Butonlar tıklanınca 200ms boyunca shadow-lg ile hafif bir gölge efekti kazansın.
// ✨ Sayaç belirli bir değere ulaştığında (örn: 5), animasyonlu bir kutlama efekti ekleyin (animate-pulse).
// ✨ group özelliğini kullanarak butona hover yapıldığında ebeveyn div'in de hafifçe renk değiştirmesini sağlayın.
// ✨ Kullanıcı Tab tuşuyla navigasyon yaparken butonların daha belirgin hale gelmesini sağlayın (focus-visible:ring-4).
// ✨ Eğer count === 0 ise, "Sıfırla" butonu devre dışı kalsın ve soluk görünsün (opacity-50 cursor-not-allowed).

function reducer(count, action) {
  switch (action.type) {
    case 'increment':
      return count < 11 ? count + 1 : count
    case 'decrement':
      return count - 1
    case 'reset':
      return 0
    default:
      return count
  }
}

export default function CountUp() {
  const [count, dispatch] = useReducer(reducer, 0)

  // Uyarı mesajı
  const warning = count < -10 ? '⚠️ Çok düşük bir sayıya ulaştınız!' : ''

  return (
    <div
      className={`text-center p-8 rounded-xl transition-colors duration-300 ${
        count > 10 ? 'bg-green-50' : count < 0 ? 'bg-red-50' : 'bg-gray-50'
      }`}
    >
      <h3
        className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
          count < 0
            ? 'text-red-600'
            : count > 10
            ? 'text-green-600'
            : 'text-gray-900'
        } ${count === 5 ? 'animate-pulse' : ''}`}
      >
        Şu anki sayı: {count}
      </h3>

      {warning && <p className="text-red-500 font-medium">{warning}</p>}

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => dispatch({ type: 'decrement' })}
          className="group inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm 
            hover:bg-red-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400
            transform transition-transform duration-200 active:scale-110 active:shadow-lg"
        >
          <MinusIcon className="-ml-0.5 mr-1.5 h-5 w-5" /> Azalt
        </button>

        <button
          onClick={() => dispatch({ type: 'increment' })}
          disabled={count >= 10}
          className={`group inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm 
            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-400 transform transition-transform duration-200 
            active:scale-110 active:shadow-lg ${
              count >= 10
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-500'
            }`}
        >
          <PlusIcon className="-ml-0.5 mr-1.5 h-5 w-5" /> Artır
        </button>

        <button
          onClick={() => dispatch({ type: 'reset' })}
          disabled={count === 0}
          className={`group inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm 
            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400 transform transition-transform duration-200 
            active:scale-110 active:shadow-lg ${
              count === 0
                ? 'bg-gray-300 text-gray-500 opacity-50 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-500'
            }`}
        >
          <ArrowPathIcon className="-ml-0.5 mr-1.5 h-5 w-5" /> Sıfırla
        </button>
      </div>
    </div>
  )
}
