/**
 * Cola justa para el runner. Solo hay unos pocos huecos de ejecución (2 en producción); con una
 * cola por orden de llegada, quien mande muchas peticiones seguidas se los queda todos. Aquí
 * cada cliente (alumno con sesión, o IP sin sesión) tiene su propia fila y los huecos se reparten
 * por turnos entre las filas: a cada uno le toca uno de cada N, mande lo que mande.
 *
 *   const cola = createFairQueue({ slots, maxQueued });
 *   await cola.run(clave, límite, signal, () => trabajo());
 *
 * Lanza QueueError('full') si la cola entera está llena, QueueError('mine') si ese cliente ya
 * tiene `límite` trabajos en marcha o esperando, y QueueError('aborted') si `signal` se dispara
 * mientras espera (el trabajo ya en marcha se corta él mismo con la misma señal).
 */
export class QueueError extends Error {
  constructor(reason) {
    super(reason);
    this.reason = reason;
  }
}

export function createFairQueue({ slots, maxQueued }) {
  const rows = new Map(); // clave -> trabajos esperando (en orden). El orden del Map es el turno.
  const perKey = new Map(); // clave -> trabajos en marcha + esperando
  let active = 0;
  let queued = 0;

  const pump = () => {
    while (active < slots && rows.size) {
      const [key, row] = rows.entries().next().value;
      rows.delete(key);
      const job = row.shift();
      // Si le quedan trabajos, vuelve al final del turno.
      if (row.length) rows.set(key, row);
      queued--;
      active++;
      job.start();
    }
  };

  const done = (key) => {
    const n = perKey.get(key) - 1;
    if (n) perKey.set(key, n);
    else perKey.delete(key);
  };

  return {
    async run(key, limit, signal, fn) {
      if (signal?.aborted) throw new QueueError('aborted');
      if ((perKey.get(key) ?? 0) >= limit) throw new QueueError('mine');
      if (active >= slots && queued >= maxQueued) throw new QueueError('full');
      perKey.set(key, (perKey.get(key) ?? 0) + 1);

      try {
        await new Promise((resolve, reject) => {
          const job = {
            start: () => {
              signal?.removeEventListener('abort', leave);
              resolve();
            },
          };
          const leave = () => {
            const row = rows.get(key);
            const i = row ? row.indexOf(job) : -1;
            if (i < 0) return; // ya había empezado
            row.splice(i, 1);
            if (!row.length) rows.delete(key);
            queued--;
            reject(new QueueError('aborted'));
          };
          signal?.addEventListener('abort', leave, { once: true });
          if (!rows.has(key)) rows.set(key, []);
          rows.get(key).push(job);
          queued++;
          pump();
        });
      } catch (e) {
        done(key);
        throw e;
      }

      try {
        return await fn();
      } finally {
        active--;
        done(key);
        pump();
      }
    },
    /** Estado, para pruebas. */
    stats: () => ({ active, queued, keys: perKey.size }),
  };
}
