// https://www.wada-sanzo-colors.com/combinations/346

const p1 = () => {
  const t  = context.time * 0.000002
  const beat = Math.floor(t*100) * 6
  const stx = st.y < 0 ? st.x : 1.0-st.x
  const cindex = y + Math.floor((tri(stx + Math.floor(t*1000)*3)) * cols * beat)
}

const p2 = () => {
  const t  = context.time * 0.000002
  const beat = (Math.floor(t*500) * 3) % 32
  const stx = st.y < 0 ? st.x : 1.0-st.x
  const res = 3 + beat
  const cindex = 
      floor(abs(fract(st.x*res) - 0.5) * cols) 
    + floor(abs(tri(fract(st.y * res/2) - 0.5)) * rows/res)
}

// not finished
const t  = context.time * 0.000002
	const beat = (Math.floor(t*500) * 3) % 32
	const stx = st.y < 0 ? st.x : 1.0-st.x
	const res = 13
	const amp = floor(abs(sin(st.x * res) * cols))
	let cindex = 
		  floor(y + (y % 2 == 0 ? 10 : abs(-4))) 
	    + floor(tri(st.x) * amp ) 


      /**
@author ertdfgcvb
@title  Coordinates: x, y
@desc   Use of coord.x and coord.y
*/

const colors = ['#b73f74', '#b5decc', '#c7d14f']

const density = 'Ñ@#W$9876543210?!abc;:+=-,._ '

const tri = (v) => {
	return Math.max(1-Math.abs(v), 0)
}

export function main(coord, context, cursor, buffer) {
	// contex.metrics.aspect holds the font (or cell) aspect ratio
	const aspectRatio = cursor.pressed ? 1 : context.metrics.aspect

	// Transform coordinate space to (-1, 1)
	// width corrected screen aspect (m) and cell aspect (aspectRatio)
    const m = Math.min(context.cols * aspectRatio, context.rows)
	const st = {
        x : 2.0 * (coord.x - context.cols / 2) / m * aspectRatio, // apply aspect
        y : 2.0 * (coord.y - context.rows / 2) / m
    }
	
	
	const t  = context.time * 0.000002
  	const beat = Math.floor(t*100) * 6
  	const stx = st.y < 0 ? st.x : 1.0-st.x
  	const cindex = coord.y + Math.floor((tri(stx + Math.floor(t*1000)*3)) * context.cols * beat)

	return {
		char: '',
		backgroundColor: colors[cindex % colors.length]
	}
}
