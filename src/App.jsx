import React, { useEffect, useState, useRef } from 'react'

export default function App(){
  const [lang, setLang] = useState('ru')
  const [mapLoaded, setMapLoaded] = useState(false)
  const ymapRef = useRef(null)

  // Helper translation function
  const t = (ru, en) => (lang === 'ru' ? ru : en)

  useEffect(()=>{
    const onScroll = ()=>{
      const header = document.querySelector('header')
      if(!header) return
      if(window.scrollY > 50){
        header.classList.add('bg-[rgba(15,23,18,0.95)]','shadow-lg')
        header.classList.remove('bg-[rgba(15,23,18,0.8)]')
      } else {
        header.classList.remove('bg-[rgba(15,23,18,0.95)]','shadow-lg')
        header.classList.add('bg-[rgba(15,23,18,0.8)]')
      }
    }
    window.addEventListener('scroll', onScroll)
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  useEffect(() => {
    // Check if script is already loaded
    let script = document.getElementById('ymap-script')
    if (!script) {
      script = document.createElement('script')
      script.id = 'ymap-script'
      script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU'
      script.async = true
      document.head.appendChild(script)
    }

    const handleLoad = () => {
      setMapLoaded(true)
    }

    script.addEventListener('load', handleLoad)
    
    // If window.ymaps is already available, trigger load immediately
    if (window.ymaps) {
      setMapLoaded(true)
    }

    return () => {
      if (script) {
        script.removeEventListener('load', handleLoad)
      }
    }
  }, [])

  useEffect(() => {
    if (!mapLoaded || ymapRef.current) return

    try {
      // eslint-disable-next-line no-undef
      window.ymaps.ready(() => {
        if (ymapRef.current) return // Prevent multiple maps
        
        const coords = [56.969770, 37.518334]
        const map = new window.ymaps.Map('ymap', {
          center: coords,
          zoom: 14,
          controls: ['zoomControl','routeButtonControl']
        }, {searchControlProvider: 'yandex#search'})

        const placemark = new window.ymaps.Placemark(coords, {
          hintContent: 'Родные 69 Просторы',
          balloonContent: 'Тверская область, Кимрский район, п. Лесной, 21'
        }, {
          preset: 'islands#redIcon'
        })

        map.geoObjects.removeAll()
        map.geoObjects.add(placemark)
        ymapRef.current = map
      })
    } catch(e){
      console.warn('ymaps not ready', e)
    }
  }, [mapLoaded])

  const copyPhone1 = ()=>{
    navigator.clipboard.writeText('+7 (901) 720-77-22').then(()=>{
      alert('Номер скопирован!')
    })
  }

  const copyPhone2 = ()=>{
    navigator.clipboard.writeText('+7 (977) 512-22-88').then(()=>{
      alert('Номер скопирован!')
    })
  }

  const scrollToMap = ()=>{
    const el = document.getElementById('ymap')
    if(el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToPrice = ()=>{
    const el = document.getElementById('price-list')
    if(el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const buildRoute = ()=>{
    window.open('https://yandex.ru/maps/?rtext=~56.969770,37.518334', '_blank')
  }

  return (
    <div className="antialiased font-sans">
      <header className="fixed top-0 left-0 w-full z-50 bg-[rgba(15,23,18,0.8)] backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="text-2xl font-black uppercase tracking-wider text-white flex items-center gap-2">
                <span>{t("Родные", "Rodnye")}</span>
                <span className="font-marker text-[var(--brand-yellow)] text-3xl mt-1">69</span>
                <span>{t("Просторы", "Prostory")}</span>
              </a>
            </div>
            <div className="flex items-center gap-4 sm:gap-8">
              <div className="hidden md:flex flex-col text-right">
                <a href="tel:+79017207722" className="text-[var(--brand-yellow)] font-bold hover:text-white transition-colors">+7 (901) 720-77-22</a>
                <a href="tel:+79775122288" className="text-[var(--brand-yellow)] font-bold hover:text-white transition-colors">+7 (977) 512-22-88</a>
              </div>
              <button id="langToggle" onClick={()=>setLang(lang==='ru'?'en':'ru')} className="px-3 py-1 rounded-full border border-white/20 hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] transition-all text-sm font-bold tracking-widest">{lang==='ru'? 'EN':'RU'}</button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="relative min-h-screen flex items-center justify-center">
          <div className="hero-bg" style={{backgroundImage: `url('/poster.jpg')`}}></div>
          <div className="hero-overlay"></div>
          <div className="text-center px-4 fade-in hero-content max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tight mb-4 drop-shadow-2xl">
              <span>{t("Твоя дорога", "Your road of")}</span>
              <span className="text-[var(--brand-yellow)] font-marker ml-2">{t("драйва", "drive")}</span>
            </h1>
            <p
              className="text-lg sm:text-2xl font-semibold text-white mb-10 max-w-2xl mx-auto"
              style={{
                WebkitTextStroke: '1.5px rgba(0,0,0,0.9)',
                paintOrder: 'stroke fill',
                textShadow: '0 4px 20px rgba(0,0,0,0.8)'
              }}
            >
              {t(
                "Аренда мощных квадроциклов, лодок и комфортных домиков для отдыха на природе.",
                "Rent powerful ATVs, boats, and comfortable cabins for outdoor recreation."
              )}
            </p>
            <div className="flex flex-col items-center gap-4">
              <button onClick={scrollToPrice} className="inline-block bg-[var(--brand-yellow)] text-[var(--brand-dark)] px-8 py-4 rounded-full font-bold text-lg uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)]">
                {t("Смотреть прайс", "View Prices")}
              </button>
              <button onClick={scrollToMap} className="inline-block bg-transparent border border-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
                {t("К карте", "To map")}
              </button>
            </div>
          </div>
        </section>

        <section id="price-list" className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-black uppercase mb-4">
                {t("Прайс-лист услуг", "Price List")}
              </h2>
              <div className="w-24 h-1.5 bg-[var(--brand-yellow)] mx-auto rounded-full"></div>
            </div>

            <div className="bg-[rgba(27,43,32,0.5)] border border-white/10 rounded-2xl p-1 sm:p-6 backdrop-blur-sm overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="text-[var(--brand-yellow)] border-b border-white/10">
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-16">{t("№", "No.")}</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-1/4">{t("Услуга", "Service")}</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-1/5">{t("Стоимость", "Price")}</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-1/4">{t("Условия", "Conditions")}</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-auto">{t("Включено", "Included")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-gray-300">
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">1</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors">
                        {t("Аренда квадроцикла (200 см³)", "ATV Rental (200 cc)")}
                      </td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]">{t("5 000 руб./час", "5 000 RUB/hour")}</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("Общий вес до 150 кг", "Total weight up to 150 kg")}</li>
                          <li>{t("Не более 2 человек", "Max 2 people")}</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">{t("Квадроцикл", "ATV unit")}</td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">2</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors">
                        {t(
                          "Комплекс: домик рыбака (на 4 чел.) + лодка ПНД с двигателем 9,9 л/с",
                          "Complex: Fisherman's house + Boat 9.9 hp"
                        )}
                      </td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]">{t("13 000 руб./сутки", "13 000 RUB/day")}</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("Заезд: 12:00", "Check-in: 12:00")}</li>
                          <li>{t("Выезд: 14:00 следующего дня", "Check-out: 14:00 next day")}</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("Домик на 4 чел. со всем оснащением", "House for 4 with full equipment")}</li>
                          <li>{t("Лодка ПНД 9,9 л/с + 10 л бензина", "Boat 9.9 hp + 10L fuel")}</li>
                          <li>{t("Спасжилеты, мангал, обеденная зона", "Life jackets, BBQ, dining area")}</li>
                          <li>{t("Уличный туалет и душ с подогревом", "Outdoor toilet and heated shower")}</li>
                        </ul>
                      </td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">3</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors">
                        {t("Аренда домика рыбака (на 4 человека)", "Fisherman's house rental (4 people)")}
                      </td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]">{t("8 000 руб./сутки", "8 000 RUB/day")}</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("Заезд: 12:00", "Check-in: 12:00")}</li>
                          <li>{t("Выезд: 14:00 следующего дня", "Check-out: 14:00 next day")}</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("4 кровати, белье", "4 beds, bed linen")}</li>
                          <li>{t("Холодильник, СВЧ, чайник, плита", "Fridge, Microwave, Kettle, Stove")}</li>
                          <li>{t("Туалет, душ, обеденная зона", "Toilet, shower, dining area")}</li>
                        </ul>
                      </td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors bg-white/5">
                      <td className="p-4"></td>
                      <td className="p-4 text-sm text-gray-400 italic">
                        {t("+ Дополнительное место (раскладушка)", "+ Extra bed (cot)")}
                      </td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]">{t("1 000 руб./сутки", "1 000 RUB/day")}</td>
                      <td className="p-4 text-sm text-gray-400">{t("При аренде домика рыбака", "When renting the house")}</td>
                      <td className="p-4 text-sm text-gray-400">{t("Раскладушка", "Cot")}</td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">4</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors">
                        {t("Аренда лодки ПНД с двигателем 9,9 л/с", "Boat rental 9.9 hp")}
                      </td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]">{t("3 000 руб./час", "3 000 RUB/hour")}</td>
                      <td className="p-4 text-sm">{t("Минимум 2 часа аренды", "Minimum 2 hours rental")}</td>
                      <td className="p-4 text-sm">{t("Лодка ПНД, 5 л бензина, спасжилеты", "Boat, 5L fuel, life jackets")}</td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">5</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors">
                        {t("Аренда места под палатку", "Tent space rental")}
                      </td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]">{t("3 000 руб./сутки", "3 000 RUB/day")}</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("Одна машина, до 5 человек", "One car, up to 5 people")}</li>
                          <li>{t("Заезд: 12:00, Выезд: 14:00", "Check-in: 12:00, Check-out: 14:00")}</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t("Место под палатку, розетка", "Tent space, electrical outlet")}</li>
                          <li>{t("Доступ к туалету, душу, шатру", "Access to toilet, shower, dining tent")}</li>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 bg-black/30 border border-white/5 p-6 rounded-xl text-sm text-gray-400">
              <p className="font-bold text-white mb-2">{t("Примечания:", "Notes:")}</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>{t("Цены указаны в рублях РФ.", "Prices are in Russian Rubles.")}</li>
                <li>
                  {t(
                    "Время заезда и выезда строго регламентировано для услуг № 2, 3 и 5.",
                    "Check-in and check-out times are strictly regulated for services 2, 3, and 5."
                  )}
                </li>
                <li>
                  {t(
                    "Спасжилеты предоставляются бесплатно при аренде лодок (услуги № 2 и 4).",
                    "Life jackets are provided free of charge when renting boats (services 2 and 4)."
                  )}
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[rgba(27,43,32,0.3)] border-t border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black uppercase mb-8">
                {t("Как нас найти", "How to find us")}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[var(--brand-yellow)] p-3 rounded-full text-[var(--brand-dark)] mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{t("Адрес", "Address")}</h3>
                    <p className="text-gray-300">
                      {lang === 'ru' ? (
                        <>Тверская область,<br/> Кимрский район,<br/> п. Лесной, 21</>
                      ) : (
                        <>Tver Region,<br/> Kimrsky District,<br/> Lesnoy settlement, 21</>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--brand-yellow)] p-3 rounded-full text-[var(--brand-dark)] mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{t("Телефоны", "Phones")}</h3>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <a href="tel:+79017207722" className="text-gray-300 hover:text-[var(--brand-yellow)] transition-colors font-bold text-lg">+7 (901) 720-77-22</a>
                        <button onClick={copyPhone1} className="text-[var(--brand-yellow)] hover:text-white transition-colors" title="Скопировать">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125h-9.75M9 5.25h.375c.621 0 1.125.504 1.125 1.125V9.75m0 0H3.75M9 12v6m0 6H3.75" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <a href="tel:+79775122288" className="text-gray-300 hover:text-[var(--brand-yellow)] transition-colors font-bold text-lg">+7 (977) 512-22-88</a>
                        <button onClick={copyPhone2} className="text-[var(--brand-yellow)] hover:text-white transition-colors" title="Скопировать">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125h-9.75M9 5.25h.375c.621 0 1.125.504 1.125 1.125V9.75m0 0H3.75M9 12v6m0 6H3.75" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <a href="tel:+79017207722" className="w-full sm:w-auto text-center inline-block bg-[var(--brand-yellow)] text-[var(--brand-dark)] px-8 py-4 rounded-xl font-bold text-lg uppercase tracking-wider hover:bg-white transition-all shadow-lg">
                  {t("Позвонить сейчас", "Call Now")}
                </a>
              </div>
            </div>

            <div className="w-full">
              <div className="h-[480px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 ring-4 ring-[rgba(250,204,21,0.2)]">
                <div id="ymap" style={{width: '100%', height: '100%'}}></div>
              </div>

              <div className="mt-4 flex justify-center">
                <button onClick={() => buildRoute()} className="bg-[var(--brand-yellow)] text-[var(--brand-dark)] px-6 py-3 rounded-lg font-bold hover:scale-105 transition-all">
                  Построить маршрут
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-black py-8 border-t border-white/10 text-center text-sm text-gray-500">
          <div className="max-w-7xl mx-auto px-4">
            <p>{t("© 2026 Родные 69 Просторы. Все права защищены.", "© 2026 Rodnye 69 Prostory. All rights reserved.")}</p>
            <p className="mt-2">{t("Твоя дорога драйва", "Your road of drive")}</p>
          </div>
        </footer>
      </main>
    </div>
  )
}
