const svg = document.getElementById("box")

let drawing = false
let x1, y1

svg.addEventListener("mousedown", (e) => {
  drawing = true
  x1 = e.offsetX
  y1 = e.offsetY
})

svg.addEventListener("mousemove", (e) => {
  if (!drawing) return

  let x2 = e.offsetX
  let y2 = e.offsetY

  let line = document.createElementNS("http://www.w3.org/2000/svg", "line")
  line.setAttribute("x1", x1)
  line.setAttribute("y1", y1)
  line.setAttribute("x2", x2)
  line.setAttribute("y2", y2)
  line.setAttribute("stroke", "black")

  svg.appendChild(line)

  x1 = x2
  y1 = y2
})

svg.addEventListener("mouseup", () => {
  drawing = false
})
