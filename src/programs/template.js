/**
@author opheliagame
@title  
@desc   
*/

const density = "█";

export function main(coord, context, cursor, buffer) {
  const { cols, rows, frame } = context;
  const { x, y } = coord;
  const t = context.time * 0.000002;
  const m = Math.min(context.cols, context.rows);
  const a = context.metrics.aspect;
  const st = {
    x: ((2.0 * (x - cols / 2)) / m) * a,
    y: (2.0 * (y - rows / 2)) / m,
  };

  return {
    char: density,
  };
}
