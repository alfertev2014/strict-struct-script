export interface I {
  [key: string]: unknown
}

export function f() {

}

export const fu = function() { }

const s: I = {}

export const fun = () => {
  if ('something' in f) {
    const c = { ...s }
    delete c.something
    return this
  }
}

export class C {

}

export const clazz = class { }

