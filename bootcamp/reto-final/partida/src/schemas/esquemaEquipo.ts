import { z } from 'zod';
import { CATEGORIAS } from '../config';

export const esquemaEquipo = z.object({
  nombre: z.string().trim().min(3, 'MÃ­nimo 3 caracteres'),
  marca: z.string().trim().min(2, 'Obligatorio'),
  precio: z.preprocess((valor) => valor === '' || valor == null ? undefined : Number(valor), z.number().min(0, 'No puede ser negativo')),
  tipo: z.enum(CATEGORIAS, { error: 'Elige una opciÃ³n' }),
});

/** Lo que escribe el formulario */
export type EntradaEquipo = z.input<typeof esquemaEquipo>;
/** Lo que sale validado */
export type SalidaEquipo = z.output<typeof esquemaEquipo>;

