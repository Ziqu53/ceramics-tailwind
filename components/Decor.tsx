export function Flower({ petals = 10, inner = "#102758" }: { petals?: number; inner?: string }) {
  return (
    <g>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse key={i} cx="0" cy="-27" rx={petals > 9 ? 11 : 14} ry="23"
          transform={`rotate(${(i * 360) / petals})`} />
      ))}
      <circle r="13" fill={inner} />
    </g>
  );
}

export function HeaderArt() {
  return (
    <svg aria-hidden="true" className="artwork" viewBox="0 0 640 186" fill="none" preserveAspectRatio="xMaxYMid slice">
      <path d="M75 199C191 74 183 94 280 86S408 117 465-6M338 200Q394 110 633 83M548 210Q549 130 551 45" stroke="#f8d3df" strokeWidth="2"/>
      <g fill="#8aabe9">
        <path d="M418 164Q419 52 506 50Q514 145 418 164ZM317 89Q289 19 223 42Q249 100 317 89ZM115 159Q38 167 24 118Q91 107 115 159Z"/>
        <path d="M152 126Q99 49 145 11Q181 52 152 126ZM561 159Q568 58 652 78Q647 157 561 159Z"/>
      </g>
      <g fill="#ffc4d0" transform="translate(345 77) rotate(12) scale(2.2)">
        <Flower petals={12} />
        <circle r="7" fill="#ffd867" />
      </g>
      <g fill="#fff5ec" transform="translate(551 35) scale(1.45)">
        <Flower petals={8} inner="#f8758a" />
      </g>
      <g transform="translate(171 161) scale(1.28)" fill="#f57b91">
        <Flower petals={9} inner="#ffe3a2" />
      </g>
      <g transform="translate(501 180) rotate(16) scale(1.06)" fill="#ffdb76">
        <Flower petals={10} />
      </g>
      <path d="M60 28q0 17 17 17-17 0-17 17 0-17-17-17 17 0 17-17M448 17q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12M597 129q0 21 21 21-21 0-21 21 0-21-21-21 21 0 21-21" fill="#fff5ec"/>
    </svg>
  );
}

export function Icon({ name, filled = false }: { name: "heart" | "bag" | "close"; filled?: boolean }) {
  const d = {
    heart: "M20.7 5.7a5.6 5.6 0 0 0-8 .1L12 6.6l-.8-.8a5.6 5.6 0 0 0-8 .1c-2.2 2.4-1.6 5.8.4 8L12 21l8.4-7.2c2.1-2.1 2.4-5.8.3-8.1Z",
    bag: "M4 7.5h16l1.2 13.7H2.8L4 7.5ZM8.5 10V6a3.5 3.5 0 0 1 7 0v4",
    close: "M5 5 19 19M19 5 5 19",
  };
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d[name]} /></svg>;
}
