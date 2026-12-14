// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
  aforoEsperado,
  aplicarMovimiento,
  estaAbierto,
  formatoHora,
  horaEnMadrid,
  luzDe,
  porcentaje,
  proximaHoraTranquila,
} from "./aforo";

// La curva de Gimnasio Centro: un valor por hora, de 7:00 a 23:00.
const curva = [18, 31, 26, 23, 21, 28, 42, 47, 30, 38, 57, 79, 94, 88, 64, 35, 12];

describe("porcentaje", () => {
  it("redondea al entero más cercano", () => {
    expect(porcentaje(52, 200)).toBe(26);
    expect(porcentaje(1, 3)).toBe(33);
    expect(porcentaje(2, 3)).toBe(67);
  });

  it("no pasa de 100 ni baja de 0 aunque los datos vengan mal", () => {
    expect(porcentaje(250, 200)).toBe(100);
    expect(porcentaje(-5, 200)).toBe(0);
  });

  it("lanza un RangeError si las plazas no son un número mayor que 0", () => {
    expect(() => porcentaje(10, 0)).toThrow(RangeError);
    expect(() => porcentaje(10, -40)).toThrow(RangeError);
    expect(() => porcentaje(10, Number.NaN)).toThrow(RangeError);
  });
});

describe("luzDe", () => {
  // Los bordes de cada luz son donde se cuelan los errores de uno (off-by-one).
  it.each([
    [0, "verde"],
    [49, "verde"],
    [50, "ambar"],
    [79, "ambar"],
    [80, "rojo"],
    [100, "rojo"],
  ])("con un %i por ciento da %s", (valor, luz) => {
    expect(luzDe(valor)).toBe(luz);
  });
});

describe("estaAbierto y aforoEsperado", () => {
  it("abre a las 7 y la última hora es la de las 23", () => {
    expect(estaAbierto(6)).toBe(false);
    expect(estaAbierto(7)).toBe(true);
    expect(estaAbierto(23)).toBe(true);
    expect(estaAbierto(0)).toBe(false);
  });

  it("no acepta horas con decimales", () => {
    expect(estaAbierto(7.5)).toBe(false);
  });

  it("lee el primer y el último valor de la curva en las horas frontera", () => {
    expect(aforoEsperado(curva, 7)).toBe(18);
    expect(aforoEsperado(curva, 23)).toBe(12);
  });

  it("da null con el gimnasio cerrado", () => {
    expect(aforoEsperado(curva, 3)).toBeNull();
  });
});

describe("proximaHoraTranquila", () => {
  it("salta las horas en ámbar y en rojo hasta la primera en verde", () => {
    // 18 ámbar, 19 rojo, 20 rojo, 21 ámbar, 22 verde
    expect(proximaHoraTranquila(curva, 17)).toBe(22);
  });

  it("no cuenta la hora de ahora, solo las siguientes", () => {
    expect(proximaHoraTranquila(curva, 7)).toBe(8);
  });

  it("de madrugada propone la hora de apertura", () => {
    expect(proximaHoraTranquila(curva, 3)).toBe(7);
  });

  it("da null si hoy ya no quedan horas o ninguna está en verde", () => {
    expect(proximaHoraTranquila(curva, 23)).toBeNull();
    expect(proximaHoraTranquila(Array(17).fill(90), 7)).toBeNull();
  });
});

describe("aplicarMovimiento", () => {
  it("suma una persona al entrar y resta una al salir", () => {
    expect(aplicarMovimiento(10, 40, "entrada")).toEqual({ ok: true, dentro: 11 });
    expect(aplicarMovimiento(10, 40, "salida")).toEqual({ ok: true, dentro: 9 });
  });

  it("no deja entrar a nadie si está lleno", () => {
    expect(aplicarMovimiento(40, 40, "entrada")).toEqual({ ok: false, motivo: "lleno" });
  });

  it("deja entrar a la última persona que cabe", () => {
    expect(aplicarMovimiento(39, 40, "entrada")).toEqual({ ok: true, dentro: 40 });
  });

  it("no deja salir a nadie si no hay nadie dentro", () => {
    expect(aplicarMovimiento(0, 40, "salida")).toEqual({ ok: false, motivo: "vacio" });
  });
});

describe("horaEnMadrid", () => {
  it("suma 1 hora a UTC en invierno", () => {
    expect(horaEnMadrid(new Date("2026-12-14T22:30:00Z"))).toBe(23);
  });

  it("suma 2 horas en verano y pasa bien a medianoche", () => {
    expect(horaEnMadrid(new Date("2026-07-01T22:30:00Z"))).toBe(0);
  });
});

describe("formatoHora", () => {
  it("pone el cero delante", () => {
    expect(formatoHora(7)).toBe("07:00");
    expect(formatoHora(23)).toBe("23:00");
  });
});
