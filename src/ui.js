import { artwork, mark } from './art.js'
import { icon as svg } from './icons.js'
import './style.css'

const data = [
  ['Зимний лес', 'Карелия, Россия', 'Снег', 'snow', [-12, -18, -24]],
  ['Леса Канады', 'Британская Колумбия, Канада', 'Асфальт', 'fire', [38, 34, 27]],
  ['Русская осень', 'Тверская область, Россия', 'Грунт', 'leaf', [14, 9, 5]],
  ['Калифорния', 'Малибу, США', 'Асфальт', 'sun', [29, 24, 17]],
  ['Джунгли', 'Монтеверде, Коста-Рика', 'Мокрый грунт', 'leaf', [26, 23, 19]],
]
const covers = data.map((_, i) => `url("${artwork(i === 4 ? 'jungle' : i)}")`)
const levels = {
  motor: 'Двигатель',
  road: 'Шины и дорога',
  wind: 'Ветер',
  environment: 'Окружение',
  impact: 'Столкновения',
  glass: 'Эффекты стекла',
}
const times = ['День', 'Вечер', 'Ночь']
const help = [
  ['Газ', 'W', '↑'],
  ['Тормоз и задний ход', 'S', '↓'],
  ['Руль', 'A D', '← →'],
  ['Ручник', 'Space'],
  ['Фары · ближний, дальний, выкл.', 'L'],
  ['Дворник', 'V'],
  ['Омыватель', 'Shift + V'],
  ['Камера из салона / снаружи', 'C'],
  ['Снаружи · расстояние', 'Колесо мыши'],
  ['Сменить освещение', 'T'],
  ['Начать заново', 'R'],
  ['Скрыть интерфейс', 'H'],
  ['Осмотреться', 'Потянуть мышью'],
  ['Звук', 'M'],
  ['Полный экран', 'F'],
  ['Пауза', 'Esc'],
]
const $ = (id) => document.getElementById(id)
const btn = (id, icon, label, show = false) =>
  `<button id="${id}" title="${label}" aria-label="${label}" class="tool">${svg(icon)}${show ? '<span>' + label + '</span>' : ''}</button>`
const choice = (value, label) => `<button data-index="${value}">${label}</button>`
export function createUI(actions) {
  document.body.insertAdjacentHTML(
    'beforeend',
    `
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${mark}" alt="">Ponyatnenko</div>
        <nav>${btn('help', 'keyboard', 'Управление', true)}${btn('audio', 'audio', 'Звук')}${btn('settings', 'settings', 'Настройки')}${btn('full', 'expand', 'На весь экран')}</nav>
      </header>
      <section id="main">
        <div class="place">${svg('pin')}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${svg('road')}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${times.map((label, i) => choice(i, svg(['sun', 'sunset', 'moon'][i]) + label)).join('')}</div>
        <div class="startrow"><button id="start"><span></span>${svg('right')}</button>${btn('reset', 'refresh', 'Начать заново')}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${data.map(([name], i) => choice(i, `<div class="pic"></div><span>${name}</span><b>${svg('tick')}</b>`)).join('')}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${btn('pause', 'pause', 'Пауза')}${btn('lamp', 'lights', 'Фары')}${btn('wipe', 'wipe', 'Дворник · V')}${btn('camera', 'camera', 'Сменить камеру · C')}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${svg('left')}</button><button data-code="KeyD" aria-label="Вправо">${svg('next')}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${svg('right')}</button>
      <button id="photo">Фоторежим ${svg('camera')}</button>
      <button id="adjust">Настройки ${svg('settings')}</button>
      <button id="keys">Управление ${svg('keyboard')}</button>
      <button id="again">Начать заново ${svg('refresh')}</button>
      <button id="rescue">Эвакуация ${svg('road')}</button>
      <button id="home">В главное меню ${svg('left')}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${btn('close', 'close', 'Закрыть')}</div>
      <section id="controls">
        ${help.map(([label, ...keys]) => '<div>' + label + '<span>' + keys.map((k) => '<kbd>' + k + '</kbd>').join(' / ') + '</span></div>').join('')}
        <p>Для дрифта выберите «Ралли» в настройках стабилизации. В повороте коротко нажмите ручник. Поддерживайте занос газом и поворачивайте руль в сторону заноса. Для выхода плавно сбросьте газ и выровняйте руль.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${['Низкое', 'Среднее', 'Высокое', 'Ultra'].map((s, i) => choice(i, s)).join('')}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(levels)
          .map(
            ([id, name]) =>
              `<label for="${id}">${name}</label><input type="range" id="${id}" min="0" max="100">`,
          )
          .join('')}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `,
  )
  const ui = {
    route: 0,
    time: 1,
    quality: 1,
    volume: 65,
    assist: 2,
    lens: 0,
    glass: 74,
    motor: 100,
    wind: 64,
    environment: 82,
    road: 80,
    impact: 80,
    fov: 68,
    shake: 80,
    muted: false,
    photo: false,
    playing: false,
    current: -1,
  }
  try {
    Object.assign(ui, JSON.parse(localStorage.getItem('horizon.options') || '{}'))
  } catch {}
  const save = () => {
    const { photo, playing, current, route, time, update, ...prefs } = ui
    try {
      localStorage.setItem('horizon.options', JSON.stringify(prefs))
    } catch {}
    actions.settings(ui)
  }
  $('routes').querySelectorAll('.pic').forEach((tile, i) => {
    tile.style.backgroundImage = covers[i]
  })
  const pick = (id, i) => {
    for (const [index, b] of [...$(id).children].entries())
      b.setAttribute('aria-pressed', String(index === i))
  }
  const draw = () => {
    const [name, place, surface, icon, temp] = data[ui.route]
    $('route').textContent = name
    $('place').textContent = place
    $('surface').textContent = surface
    const n = temp[ui.time]
    $('temp').innerHTML =
      svg(ui.route === 3 && ui.time === 2 ? 'moon' : icon) + (n < 0 ? '−' : '+') + Math.abs(n) + ' °C'
    $('cover').style.backgroundImage = covers[ui.route]
    $('cover').className = ['day', '', 'night'][ui.time]
    $('degrees').value = ui.fov + '°'
    pick('routes', ui.route)
    pick('times', ui.time)
    pick('graphics', ui.quality)
    const resume = ui.current === ui.route
    $('start').firstChild.textContent = resume ? 'Продолжить' : 'Начать поездку'
    $('reset').hidden = !resume
    $('audio').innerHTML = svg(ui.muted || !ui.volume ? 'muted' : 'audio')
  }
  function dialog(help) {
    $('modalTitle').textContent = help ? 'Управление' : 'Настройки'
    $('controls').hidden = !help
    $('options').hidden = help
    $('modal').showModal()
  }
  $('modal').onclick = (e) => {
    if (e.target === $('modal')) $('modal').close()
  }
  $('close').onclick = () => $('modal').close()
  $('help').onclick = () => dialog(true)
  $('settings').onclick = () => dialog(false)
  for (const id of ['assist', 'lens']) {
    $(id).selectedIndex = ui[id]
    $(id).onchange = () => {
      ui[id] = $(id).selectedIndex
      save()
    }
  }
  for (const id of ['volume', 'fov', 'shake', ...Object.keys(levels)]) {
    $(id).value = ui[id]
    $(id).oninput = (e) => {
      ui[id] = Number(e.target.value)
      if (id === 'volume') ui.muted = false
      save()
      draw()
    }
  }
  for (const [id, key] of [
    ['routes', 'route'],
    ['times', 'time'],
    ['graphics', 'quality'],
  ]) {
    for (const b of $(id).children)
      b.onclick = () => {
        ui[key] = Number(b.dataset.index)
        draw()
        if (id === 'graphics') save()
      }
  }
  const mute = () => {
    ui.muted = !ui.muted
    if (!ui.volume) {
      ui.muted = false
      ui.volume = 65
      $('volume').value = 65
    }
    if (ui.playing) actions.volume(ui.muted ? 0 : ui.volume / 100)
    save()
    draw()
    if (ui.playing) notice(ui.muted ? 'Звук выключен' : 'Звук включён')
  }
  let timeout
  function notice(msg) {
    $('notice').textContent = msg
    clearTimeout(timeout)
    timeout = setTimeout(() => ($('notice').textContent = ''), 1650)
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      notice('Полноэкранный режим недоступен в этом браузере')
    }
  }
  document.addEventListener('fullscreenchange', () => {
    $('full').innerHTML = svg(document.fullscreenElement ? 'collapse' : 'expand')
  })
  $('full').onclick = fullscreen
  $('audio').onclick = mute
  function play(reset = false) {
    $('paused').close()
    actions.play(ui, reset || ui.current !== ui.route)
    ui.playing = true
    ui.current = ui.route
    $('menu').hidden = true
    $('hud').hidden = false
    document.activeElement?.blur()
  }
  function pause() {
    if (!ui.playing) return
    ui.playing = false
    actions.pause()
    draw()
    $('journey').textContent =
      data[ui.route][0] + '  ·  ' + times[ui.time] + '  ·  ' + $('kmh').textContent + ' км/ч'
    $('hud').hidden = true
    $('paused').showModal()
  }
  function photo(start) {
    ui.photo = start
    $('photoBar').hidden = !start
    if (start) $('paused').close()
    actions.photo(start)
    if (!start) $('paused').showModal()
  }
  $('photo').onclick = () => photo(true)
  $('leavePhoto').onclick = () => photo(false)
  $('savePhoto').onclick = actions.capture
  $('resume').onclick = () => play()
  $('adjust').onclick = () => dialog(false)
  $('keys').onclick = () => dialog(true)
  $('again').onclick = () => play(true)
  $('rescue').onclick = () => {
    actions.recover()
    play()
    notice('Машина на дороге')
  }
  $('home').onclick = () => {
    $('paused').close()
    $('menu').hidden = false
  }
  $('paused').oncancel = (e) => {
    e.preventDefault()
    play()
  }
  $('pause').onclick = pause
  $('wipe').onclick = (e) => actions.wipe(e.shiftKey)
  const view = () => {
    const outside = actions.view()
    $('camera').classList.toggle('on', outside)
    $('wipe').hidden = outside
    notice(outside ? 'Вид снаружи · потяните для обзора' : 'Вид из салона')
  }
  $('camera').onclick = view
  const lights = () => notice(['Фары выключены', 'Ближний свет', 'Дальний свет'][actions.lights()])
  $('lamp').onclick = lights
  $('start').onclick = () => play()
  $('reset').onclick = () => play(true)
  for (const b of document.querySelectorAll('[data-code]')) {
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId)
      actions.key(b.dataset.code, true)
      b.classList.add('held')
    }
    b.onlostpointercapture = () => {
      actions.key(b.dataset.code, false)
      b.classList.remove('held')
    }
  }
  addEventListener('keydown', (e) => {
    if ($('modal').open || e.metaKey || e.altKey || e.ctrlKey) return
    if (e.repeat || $('paused').open) return
    if (ui.photo) {
      if (e.code === 'Escape') {
        e.preventDefault()
        photo(false)
      }
      return
    }
    if (e.code === 'KeyF') fullscreen()
    else if (e.code === 'KeyM') mute()
    else if (ui.playing) {
      if (e.code === 'Escape') pause()
      else if (e.code === 'KeyC') view()
      else if (e.code === 'KeyV') {
        actions.wipe(e.shiftKey)
        if (e.shiftKey) notice('Омыватель')
      } else if (e.code === 'KeyR') {
        actions.restart()
        notice('С начала маршрута')
      } else if (e.code === 'KeyH') $('hud').hidden = !$('hud').hidden
      else if (e.code === 'KeyL') lights()
      else if (e.code === 'KeyT') {
        ui.time = (ui.time + 1) % 3
        actions.time(ui.time)
        notice(times[ui.time])
      } else actions.key(e.code, true)
      e.preventDefault()
    } else if (e.code === 'Enter' && document.activeElement === document.body) play()
    else if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
      ui.route = (ui.route + (e.code === 'ArrowRight' ? 1 : data.length - 1)) % data.length
      draw()
    }
  })
  addEventListener('keyup', (e) => actions.key(e.code, false))
  addEventListener('blur', pause)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause()
  })
  draw()
  save()
  ui.update = (car, lights) => {
    const speed = String(Math.round(car.speed * 3.6)),
      gear = car.reverse ? 'R' : 'D' + car.gear
    if ($('kmh').textContent !== speed) $('kmh').textContent = speed
    if ($('gear').textContent !== gear) $('gear').textContent = gear
    $('lamp').classList.toggle('on', !!lights)
  }
  return ui
}
