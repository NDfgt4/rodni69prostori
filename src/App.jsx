import React, { useEffect, useState, useRef } from 'react'

export default function App(){
  const [lang, setLang] = useState('ru')
  const ymapRef = useRef(null)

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

  useEffect(()=>{
    // update data-* attributes text when language changes
    const els = document.querySelectorAll('[data-ru]')
    els.forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`)
    })
    // init yandex maps script
    if(!document.getElementById('ymap-script')){
      const s = document.createElement('script')
      s.id = 'ymap-script'
      s.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU'
      s.async = true
      s.onload = () => initMap()
      document.head.appendChild(s)
    } else {
      initMap()
    }
  },[lang])

  const initMap = ()=>{
    try{
      // eslint-disable-next-line no-undef
      window.ymaps.ready(() => {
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
  }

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

  return (
    <div className="antialiased font-sans">
      <header className="fixed top-0 left-0 w-full z-50 bg-[rgba(15,23,18,0.8)] backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="text-2xl font-black uppercase tracking-wider text-white flex items-center gap-2">
                <span data-ru="Родные" data-en="Rodnye">Родные</span>
                <span className="font-marker text-[var(--brand-yellow)] text-3xl mt-1">69</span>
                <span data-ru="Просторы" data-en="Prostory">Просторы</span>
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
              <span data-ru="Твоя дорога" data-en="Your road of">Твоя дорога</span>
              <span className="text-[var(--brand-yellow)] font-marker ml-2" data-ru="драйва" data-en="drive">драйва</span>
            </h1>
            <p
  className="text-lg sm:text-2xl font-semibold text-white mb-10 max-w-2xl mx-auto"
  style={{
    WebkitTextStroke: '1.5px rgba(0,0,0,0.9)',
    paintOrder: 'stroke fill',
    textShadow: '0 4px 20px rgba(0,0,0,0.8)'
  }}
  data-ru="Аренда мощных квадроциклов, лодок и комфортных домиков для отдыха на природе."
  data-en="Rent powerful ATVs, boats, and comfortable cabins for outdoor recreation."
>
  Аренда мощных квадроциклов, лодок и комфортных домиков для отдыха на природе.
</p>
            <div className="flex flex-col items-center gap-4">
              <button onClick={scrollToPrice} className="inline-block bg-[var(--brand-yellow)] text-[var(--brand-dark)] px-8 py-4 rounded-full font-bold text-lg uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)]" data-ru="Смотреть прайс" data-en="View Prices">Смотреть прайс</button>
              <button onClick={scrollToMap} className="inline-block bg-transparent border border-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all" data-ru="К карте" data-en="To map">К карте</button>
            </div>
          </div>
        </section>

        <section id="price-list" className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-black uppercase mb-4" data-ru="Прайс-лист услуг" data-en="Price List">Прайс-лист услуг</h2>
              <div className="w-24 h-1.5 bg-[var(--brand-yellow)] mx-auto rounded-full"></div>
            </div>

            <div className="bg-[rgba(27,43,32,0.5)] border border-white/10 rounded-2xl p-1 sm:p-6 backdrop-blur-sm overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="text-[var(--brand-yellow)] border-b border-white/10">
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-16" data-ru="№" data-en="No.">№</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-1/4" data-ru="Услуга" data-en="Service">Услуга</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-1/5" data-ru="Стоимость" data-en="Price">Стоимость</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-1/4" data-ru="Условия" data-en="Conditions">Условия</th>
                      <th className="p-4 font-bold uppercase text-sm tracking-wider w-auto" data-ru="Включено" data-en="Included">Включено</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-gray-300">
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">1</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors" data-ru="Аренда квадроцикла (200 см³)" data-en="ATV Rental (200 cc)">Аренда квадроцикла (200 см³)</td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]" data-ru="5 000 руб./час" data-en="5 000 RUB/hour">5 000 руб./час</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="Общий вес до 150 кг" data-en="Total weight up to 150 kg">Общий вес до 150 кг</li>
                          <li data-ru="Не более 2 человек" data-en="Max 2 people">Не более 2 человек</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm" data-ru="Квадроцикл" data-en="ATV unit">Квадроцикл</td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">2</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors" data-ru="Комплекс: домик рыбака + лодка ПНД 9,9 л/с" data-en="Complex: Fisherman's house + Boat 9.9 hp">Комплекс: домик рыбака (на 4 чел.) + лодка ПНД с двигателем 9,9 л/с</td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]" data-ru="13 000 руб./сутки" data-en="13 000 RUB/day">13 000 руб./сутки</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="Заезд: 12:00" data-en="Check-in: 12:00">Заезд: 12:00</li>
                          <li data-ru="Выезд: 14:00 следующего дня" data-en="Check-out: 14:00 next day">Выезд: 14:00 следующего дня</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="Домик на 4 чел. со всем оснащением" data-en="House for 4 with full equipment">Домик на 4 чел. со всем оснащением</li>
                          <li data-ru="Лодка ПНД 9,9 л/с + 10 л бензина" data-en="Boat 9.9 hp + 10L fuel">Лодка ПНД 9,9 л/с + 10 л бензина</li>
                          <li data-ru="Спасжилеты, мангал, обеденная зона" data-en="Life jackets, BBQ, dining area">Спасжилеты, мангал, обеденная зона</li>
                          <li data-ru="Уличный туалет и душ с подогревом" data-en="Outdoor toilet and heated shower">Уличный туалет и душ с подогревом</li>
                        </ul>
                      </td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">3</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors" data-ru="Аренда домика рыбака (на 4 человека)" data-en="Fisherman's house rental (4 people)">Аренда домика рыбака (на 4 человека)</td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]" data-ru="8 000 руб./сутки" data-en="8 000 RUB/day">8 000 руб./сутки</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="Заезд: 12:00" data-en="Check-in: 12:00">Заезд: 12:00</li>
                          <li data-ru="Выезд: 14:00 следующего дня" data-en="Check-out: 14:00 next day">Выезд: 14:00 следующего дня</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="4 кровати, белье" data-en="4 beds, bed linen">4 кровати, белье</li>
                          <li data-ru="Холодильник, СВЧ, чайник, плита" data-en="Fridge, Microwave, Kettle, Stove">Холодильник, СВЧ, чайник, плита</li>
                          <li data-ru="Туалет, душ, обеденная зона" data-en="Toilet, shower, dining area">Туалет, душ, обеденная зона</li>
                        </ul>
                      </td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors bg-white/5">
                      <td className="p-4"></td>
                      <td className="p-4 text-sm text-gray-400 italic" data-ru="+ Дополнительное место (раскладушка)" data-en="+ Extra bed (cot)">+ Дополнительное место (раскладушка)</td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]" data-ru="1 000 руб./сутки" data-en="1 000 RUB/day">1 000 руб./сутки</td>
                      <td className="p-4 text-sm text-gray-400" data-ru="При аренде домика рыбака" data-en="When renting the house">При аренде домика рыбака</td>
                      <td className="p-4 text-sm text-gray-400" data-ru="Раскладушка" data-en="Cot">Раскладушка</td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">4</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors" data-ru="Аренда лодки ПНД с двигателем 9,9 л/с" data-en="Boat rental 9.9 hp">Аренда лодки ПНД с двигателем 9,9 л/с</td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]" data-ru="3 000 руб./час" data-en="3 000 RUB/hour">3 000 руб./час</td>
                      <td className="p-4 text-sm" data-ru="Минимум 2 часа аренды" data-en="Minimum 2 hours rental">Минимум 2 часа аренды</td>
                      <td className="p-4 text-sm" data-ru="Лодка, 5 л бензина, спасжилеты" data-en="Boat, 5L fuel, life jackets">Лодка ПНД, 5 л бензина, спасжилеты</td>
                    </tr>

                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-bold text-white/50">5</td>
                      <td className="p-4 font-bold text-white group-hover:text-[var(--brand-yellow)] transition-colors" data-ru="Аренда места под палатку" data-en="Tent space rental">Аренда места под палатку</td>
                      <td className="p-4 font-bold text-[var(--brand-yellow)]" data-ru="3 000 руб./сутки" data-en="3 000 RUB/day">3 000 руб./сутки</td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="Одна машина, до 5 человек" data-en="One car, up to 5 people">Одна машина, до 5 человек</li>
                          <li data-ru="Заезд: 12:00, Выезд: 14:00" data-en="Check-in: 12:00, Check-out: 14:00">Заезд: 12:00, Выезд: 14:00</li>
                        </ul>
                      </td>
                      <td className="p-4 text-sm">
                        <ul className="list-disc pl-4 space-y-1">
                          <li data-ru="Место под палатку, розетка" data-en="Tent space, electrical outlet">Место под палатку, розетка</li>
                          <li data-ru="Доступ к туалету, душу, шатру" data-en="Access to toilet, shower, dining tent">Доступ к туалету, душу, шатру</li>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 bg-black/30 border border-white/5 p-6 rounded-xl text-sm text-gray-400">
              <p className="font-bold text-white mb-2" data-ru="Примечания:" data-en="Notes:">Примечания:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li data-ru="Цены указаны в рублях РФ." data-en="Prices are in Russian Rubles.">Цены указаны в рублях РФ.</li>
                <li data-ru="Время заезда и выезда строго регламентировано для услуг № 2, 3 и 5." data-en="Check-in and check-out times are strictly regulated for services 2, 3, and 5.">Время заезда и выезда строго регламентировано для услуг № 2, 3 и 5.</li>
                <li data-ru="Спасжилеты предоставляются бесплатно при аренде лодок (услуги № 2 и 4)." data-en="Life jackets are provided free of charge when renting boats (services 2 and 4).">Спасжилеты предоставляются бесплатно при аренде лодок (услуги № 2 и 4).</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[rgba(27,43,32,0.3)] border-t border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black uppercase mb-8" data-ru="Как нас найти" data-en="How to find us">Как нас найти</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[var(--brand-yellow)] p-3 rounded-full text-[var(--brand-dark)] mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1" data-ru="Адрес" data-en="Address">Адрес</h3>
                    <p className="text-gray-300" data-ru="Тверская область, Кимрский район, п. Лесной, 21" data-en="Tver Region, Kimrsky District, Lesnoy settlement, 21">Тверская область,<br/> Кимрский район,<br/> п. Лесной, 21</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--brand-yellow)] p-3 rounded-full text-[var(--brand-dark)] mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1" data-ru="Телефоны" data-en="Phones">Телефоны</h3>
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
                <a href="tel:+79017207722" className="w-full sm:w-auto text-center inline-block bg-[var(--brand-yellow)] text-[var(--brand-dark)] px-8 py-4 rounded-xl font-bold text-lg uppercase tracking-wider hover:bg-white transition-all shadow-lg" data-ru="Позвонить сейчас" data-en="Call Now">Позвонить сейчас</a>
              </div>
            </div>

            <div className="w-full">
              <div className="h-[480px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 ring-4 ring-[rgba(250,204,21,0.2)]">
                <div id="ymap" style={{width: '100%', height: '100%'}}></div>
              </div>

              <div className="mt-4 flex justify-center">
                <button onClick={() => buildRoute()} className="bg-[var(--brand-yellow)] text-[var(--brand-dark)] px-6 py-3 rounded-lg font-bold hover:scale-105 transition-all">Построить маршрут</button>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-black py-8 border-t border-white/10 text-center text-sm text-gray-500">
          <div className="max-w-7xl mx-auto px-4">
            <p data-ru="© 2026 Родные 69 Просторы. Все права защищены." data-en="© 2026 Rodnye 69 Prostory. All rights reserved.">© 2026 Родные 69 Просторы. Все права защищены.</p>
            <p className="mt-2" data-ru="Твоя дорога драйва" data-en="Your road of drive">Твоя дорога драйва</p>
          </div>
        </footer>
      </main>
    </div>
  )
}
