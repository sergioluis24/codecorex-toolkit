export interface Producto {
  nombre: string
  precio: number
}

export function total(productos: Producto[]): number {
  return productos.reduce((suma, p) => suma + p.precio, 0)
}
