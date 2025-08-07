/**
@author ertdfgcvb
@title  Coordinates: x, y
@desc   Use of coord.x and coord.y
*/

import { sdSegment } from '/src/modules/sdf.js'
import * as v2 from '/src/modules/vec2.js'
import * as v3 from '/src/modules/vec3.js'
import { map, fract } from '/src/modules/num.js'
const { vec3 } = v3
const { vec2 } = v2

function tri(t) {
	const p = 2
	return 2 * Math.abs(t/p - Math.floor(t/p + 1/2))
}

const density = '░▒▓█'

export function main(coord, context, cursor, buffer) {
	// To generate an output return a single character
	// or an object with a “char” field, for example {char: 'x'}

	// Shortcuts for frame, cols and coord (x, y)
	const {cols, frame } = context
	const {x, y} = coord
	const t = context.time * 0.01
	const m = Math.min(context.cols, context.rows)
    const a = context.metrics.aspect

	let st = {
		x : 2.0 * (coord.x - context.cols / 2 + 0.5) / m * a,
		y : 2.0 * (coord.y - context.rows / 2 + 0.5) / m,
	}
	
	

	let s = map(Math.sin(t), -1, 1, 0.5, 1.8)
	s = 3
	let pt = {
		x : fract(st.x * s) - 0.5,
		y : fract(st.y * s) - 0.5
	}
	
	let mv = Math.sin(t*0.5)
	pt = v2.rot(pt, ((fract(st.x * s/2) - 0.5) < 0 ? -Math.PI/4*mv : Math.PI/4*mv))
	// st = v2.rot(st, 0.6 * Math.sin(0.62 * t) * v2.length(st) * 2.5)
	// st = v2.rot(st, t * 0.2)
	const l = sdSegment(pt, vec2(-0.4, 0.0), vec2(0.4, 0.0), 0.1)
	
	const r = Math.sin(65*65*(pt.x+pt.y) * 0.0001)
	
	
	// -1 for even lines, 1 for odd lines
	const sign = y % 2 * 2 - 1
	const f1 = Math.floor(tri((x*0.7 * Math.sin(r) + fract(st.y*2 + t/8) * sign + t/10)  ) * density.length)
	const index = (f1) % density.length
	
	return f1 ? density[index] : ''



	const r = Math.sin(65*65*(pt.x*l*7) * 0.0001)
	
	
	// -1 for even lines, 1 for odd lines
	const sign = y % 2 * 2 - 1
	const f1 = Math.floor(tri((x*0.3* Math.sin(r) + fract((st.x+st.y)*3) + fract(st.y*2 + t/8)  * sign + t/10)  ) * density.length)
	const index = (f1) % density.length
	
	// return (f1/density.length) < Math.sin(r)*fract(t*3)*10 ? density[index] : ''
	return f1 ? density[index] : ''
}

