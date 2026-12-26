import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AudioMix } from '../src/audio.js'
import { Car } from '../src/physics.js'
import { Road } from '../src/road.js'

function channel() {
  function parameter() {
    return {
      setTargetAtTime(value) {
        assert.ok(Number.isFinite(value))
        this.value = value
      },
    }
  }
  return { pitch: parameter(), gain: parameter(), freq: parameter() }
}

test('Audio works before the first physics tick and keeps steady driving free of skid noise', () => {
  const audio = new AudioMix()
  audio.ctx = { currentTime: 0 }
  for (const name of ['engine', 'low', 'wind', 'boost', 'tires', 'skid', 'env', 'air']) {
    audio[name] = channel()
  }
  for (let id = 0; id < 5; id++) {
    const car = new Car(new Road(id))
    audio.update(car, 0)
    assert.equal(audio.wind.gain.value, 0)
    car.throttle = 0.5
    for (const speed of [40, 80, 120, 150]) {
      car.u = speed / 3.6
      audio.update(car, 1)
      assert.equal(audio.skid.gain.value, 0)
      assert.ok(audio.wind.gain.value < 0.2)
      assert.ok(audio.tires.gain.value < audio.engine.gain.value)
    }
    car.wheels[2].slip = 0.4
    audio.update(car, 2)
    assert.ok(audio.skid.gain.value > 0)
  }
})
