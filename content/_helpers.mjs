/**
 * Etiqueta para escribir código Java en los ficheros de ejercicios.
 * Usa String.raw para que "\n" o "\t" dentro del código Java NO se interpreten en JavaScript.
 */
export const java = (strings, ...values) => String.raw({ raw: strings.raw }, ...values).replace(/^\n/, '');
