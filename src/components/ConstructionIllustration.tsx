export function ConstructionIllustration() {
  return (
    <div
      className="relative w-full max-w-[660px] mx-auto select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
      >
        <defs>
          <clipPath id="screen-clip">
            <rect x="200" y="198" width="292" height="162" rx="10" />
          </clipPath>
          <clipPath id="tape-clip">
            <rect x="200" y="271" width="292" height="24" />
          </clipPath>
        </defs>

        {/* Soft ground elliptical shadow */}
        <ellipse cx="328" cy="376" rx="268" ry="38" fill="#F0F2F9" />

        {/* Subtle distant ground horizon line */}
        <path
          d="M112 374H554"
          stroke="#CBD2EA"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Stylized minimalist tree on the left */}
        <g>
          <circle cx="152" cy="316" r="24" fill="#8C97E8" />
          <circle cx="144" cy="308" r="10" fill="#A5AEF2" opacity="0.55" />
          <path
            d="M152 374V314"
            stroke="#151B44"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M152 332L141 320"
            stroke="#151B44"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M152 325L162 315"
            stroke="#151B44"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Small pebble shrubs next to tree */}
        <ellipse cx="176" cy="371" rx="9" ry="4" fill="#C7CEED" />
        <ellipse cx="129" cy="371" rx="6" ry="3" fill="#DDE2F5" />

        {/* Crane Lattice Tower (right side behind laptop) */}
        <g stroke="#2F37B5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Mast base pedestal */}
          <rect x="498" y="362" width="38" height="12" rx="2" fill="#22298F" stroke="none" />

          {/* Vertical mast rails */}
          <line x1="506" y1="112" x2="506" y2="364" strokeWidth="3.5" />
          <line x1="528" y1="112" x2="528" y2="364" strokeWidth="3.5" />

          {/* Mast horizontal rungs and X-bracing */}
          {[122, 152, 182, 212, 242, 272, 302, 332].map((y) => (
            <g key={y}>
              <line x1="506" y1={y} x2="528" y2={y} strokeWidth="1.8" />
              <line x1="506" y1={y} x2="528" y2={y + 30} strokeWidth="1.5" opacity="0.85" />
              <line x1="528" y1={y} x2="506" y2={y + 30} strokeWidth="1.5" opacity="0.85" />
            </g>
          ))}
          <line x1="506" y1="362" x2="528" y2="362" strokeWidth="2" />

          {/* Operator cab on mast */}
          <rect
            x="490"
            y="148"
            width="24"
            height="22"
            rx="3"
            fill="#151B44"
            stroke="#2F37B5"
            strokeWidth="2"
          />
          <rect x="494" y="152" width="11" height="10" rx="1.5" fill="#9AA5F5" stroke="none" />

          {/* Top apex peak */}
          <path d="M506 112L517 82L528 112" strokeWidth="3" fill="none" />

          {/* Horizontal jib arm extending left + counterweight tail right */}
          <line x1="330" y1="116" x2="564" y2="116" strokeWidth="3.5" />
          <line x1="330" y1="132" x2="564" y2="132" strokeWidth="3.5" />

          {/* Jib truss diagonals */}
          {[336, 366, 396, 426, 456, 486, 534].map((x) => (
            <g key={x}>
              <line x1={x} y1="116" x2={x} y2="132" strokeWidth="1.6" />
              <line x1={x} y1="116" x2={x + 24} y2="132" strokeWidth="1.4" opacity="0.85" />
            </g>
          ))}

          {/* Jib nose tip cap */}
          <path d="M330 116L318 124L330 132Z" fill="#2F37B5" stroke="none" />

          {/* Counterweight block */}
          <rect x="546" y="132" width="24" height="16" rx="2" fill="#151B44" stroke="none" />
          <rect x="550" y="136" width="16" height="4" rx="1" fill="#FFD019" stroke="none" />

          {/* Suspension guy cables from apex */}
          <line x1="517" y1="84" x2="366" y2="116" strokeWidth="1.6" stroke="#4D56CC" />
          <line x1="517" y1="84" x2="438" y2="116" strokeWidth="1.4" stroke="#4D56CC" />
          <line x1="517" y1="84" x2="560" y2="116" strokeWidth="1.6" stroke="#4D56CC" />

          {/* Trolley pulley carriage on jib */}
          <rect x="379" y="132" width="26" height="11" rx="2" fill="#151B44" stroke="none" />
          <circle cx="392" cy="147" r="4" fill="#FFD019" stroke="#151B44" strokeWidth="1.6" />
        </g>

        {/* Laptop body / outer frame */}
        <g>
          {/* Outer screen shell */}
          <rect x="190" y="188" width="312" height="180" rx="14" fill="#151B44" />
          {/* Inner dark indigo screen */}
          <rect x="200" y="198" width="292" height="162" rx="10" fill="#1B2261" />

          {/* Subtle abstract UI blueprint blocks on screen */}
          <g clipPath="url(#screen-clip)" opacity="0.22">
            <rect x="220" y="216" width="66" height="7" rx="3.5" fill="#94A3FF" />
            <rect x="220" y="232" width="112" height="5" rx="2.5" fill="#94A3FF" />
            <rect x="220" y="244" width="84" height="5" rx="2.5" fill="#94A3FF" />
            <rect x="220" y="316" width="76" height="24" rx="5" fill="#6366F1" />
            <rect x="308" y="316" width="76" height="24" rx="5" fill="#4F46E5" />
            <rect x="396" y="316" width="76" height="24" rx="5" fill="#4338CA" />
          </g>

          {/* Webcam dot */}
          <circle cx="346" cy="193.5" r="2" fill="#5D69B8" />

          {/* Caution hazard stripe banner stretched across the laptop (scrolls seamlessly) */}
          <g clipPath="url(#tape-clip)">
            <rect x="196" y="271" width="300" height="24" fill="#FFD019" />
            <g className="animate-tape-scroll">
              {Array.from({ length: 13 }, (_, idx) => {
                const x = 136 + idx * 32;
                return (
                  <polygon
                    key={x}
                    points={`${x + 12},271 ${x + 27},271 ${x + 15},295 ${x},295`}
                    fill="#151B44"
                  />
                );
              })}
            </g>
          </g>
          {/* Top & bottom thin border shadow on hazard tape */}
          <line x1="186" y1="271" x2="506" y2="271" stroke="#EAB308" strokeWidth="1.5" />
          <line x1="186" y1="295" x2="506" y2="295" stroke="#101538" strokeWidth="2" opacity="0.45" />
          {/* Tape overhang tabs wrapping slightly past screen edge */}
          <rect x="186" y="271" width="14" height="24" rx="1.5" fill="#FFD019" />
          <rect x="186" y="271" width="6" height="24" fill="#151B44" opacity="0.9" />
          <rect x="492" y="271" width="14" height="24" rx="1.5" fill="#FFD019" />
          <rect x="500" y="271" width="6" height="24" fill="#151B44" opacity="0.9" />

          {/* Laptop keyboard base */}
          <path
            d="M168 364H524C524 371 517 376 508 376H184C175 376 168 371 168 364Z"
            fill="#2B35A8"
          />
          <rect x="318" y="364" width="56" height="5" rx="2.5" fill="#4D57CF" />
          <rect x="168" y="363" width="356" height="2.5" fill="#3D46BF" />
        </g>

        {/* Construction Worker sitting on top-left corner of laptop */}
        <g className="animate-worker-bob">
          {/* Legs dangling over bezel */}
          <path
            d="M234 190L248 202L244 216"
            stroke="#151B44"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M225 190L236 205L232 217"
            stroke="#222B8C"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Boots */}
          <rect x="228" y="214" width="9" height="4.5" rx="2" fill="#0E122F" />
          <rect x="240" y="213" width="9" height="4.5" rx="2" fill="#0E122F" />

          {/* Torso / high-vis vest over white shirt */}
          <path
            d="M219 169C219 165 222 162 226 162H234C238 162 241 165 241 169V190H219V169Z"
            fill="#F4F6FD"
          />
          <path
            d="M222 168H238V190H222V168Z"
            fill="#2B35A8"
          />
          <rect x="225" y="168" width="2.5" height="22" fill="#FFD019" opacity="0.9" />
          <rect x="232.5" y="168" width="2.5" height="22" fill="#FFD019" opacity="0.9" />

          {/* Head */}
          <circle cx="231" cy="152" r="8.5" fill="#FDE2C8" />
          {/* Subtle hair side */}
          <path d="M223 151C223 147 226 144 230 144H224V153Z" fill="#2A2E52" />

          {/* Yellow hard hat */}
          <path
            d="M221 150C221 143 225.5 138 231.5 138C237.5 138 241.5 143 241.5 150H221Z"
            fill="#FFD019"
          />
          <rect x="219" y="148.5" width="25" height="3.2" rx="1.6" fill="#F2B807" />
          <rect x="230" y="138" width="3" height="9" rx="1.5" fill="#FFE05C" />

          {/* Arms holding miniature laptop/tablet */}
          <path
            d="M236 171L245 179L252 178"
            stroke="#F4F6FD"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="252" cy="178" r="2.6" fill="#FDE2C8" />
          {/* Mini laptop connected to hand */}
          <path d="M248 180H262" stroke="#151B44" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M257 180L263 168" stroke="#151B44" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Left Safety Cone */}
        <g transform="translate(222, 330)">
          <rect x="-2" y="31" width="30" height="5" rx="2" fill="#151B44" />
          <path d="M10.5 0H15.5L24.5 31H1.5L10.5 0Z" fill="#FF981A" />
          <path d="M8 10.5H18L19.6 16H6.4L8 10.5Z" fill="#FFFFFF" />
          <path d="M5 21H21L22.5 26H3.5L5 21Z" fill="#FFE05C" opacity="0.95" />
        </g>

        {/* Right Safety Cone */}
        <g transform="translate(446, 330)">
          <rect x="-2" y="31" width="30" height="5" rx="2" fill="#151B44" />
          <path d="M10.5 0H15.5L24.5 31H1.5L10.5 0Z" fill="#FF981A" />
          <path d="M8 10.5H18L19.6 16H6.4L8 10.5Z" fill="#FFFFFF" />
          <path d="M5 21H21L22.5 26H3.5L5 21Z" fill="#FFE05C" opacity="0.95" />
        </g>

        {/* Hanging Yellow Diamond Warning Sign (sways gently from crane hook) */}
        <g className="animate-sign-sway">
          {/* Hook vertical stem */}
          <line x1="392" y1="150" x2="392" y2="164" stroke="#151B44" strokeWidth="2.2" />
          {/* Triangular suspension cable sling */}
          <line x1="392" y1="162" x2="366" y2="196" stroke="#2F37B5" strokeWidth="2" />
          <line x1="392" y1="162" x2="418" y2="196" stroke="#2F37B5" strokeWidth="2" />

          {/* Diamond shadow behind */}
          <g transform="translate(392, 224) rotate(45)">
            <rect
              x="-39"
              y="-39"
              width="78"
              height="78"
              rx="12"
              fill="#151B44"
              opacity="0.18"
              transform="translate(4, 4)"
            />
            {/* Main yellow diamond sign */}
            <rect
              x="-39"
              y="-39"
              width="78"
              height="78"
              rx="12"
              fill="#FFD019"
              stroke="#EAB308"
              strokeWidth="2.4"
            />
            {/* Inner subtle hairline border */}
            <rect
              x="-32"
              y="-32"
              width="64"
              height="64"
              rx="8"
              fill="none"
              stroke="#151B44"
              strokeWidth="2"
              opacity="0.18"
            />
          </g>

          {/* Exclamation mark centered cleanly in diamond */}
          <path
            d="M392 199V227"
            stroke="#151B44"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="392" cy="245" r="5.8" fill="#151B44" />
        </g>

        {/* Small floating gear accent top-left of laptop (subtle balanced detail) */}
        <g transform="translate(154, 184)" opacity="0.28">
          <circle cx="14" cy="14" r="9" stroke="#2B35A8" strokeWidth="3.5" fill="none" />
          <circle cx="14" cy="14" r="3" fill="#2B35A8" />
          <path
            d="M14 1V5M14 23V27M1 14H5M23 14H27M4.8 4.8L7.6 7.6M20.4 20.4L23.2 23.2M23.2 4.8L20.4 7.6M7.6 20.4L4.8 23.2"
            stroke="#2B35A8"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
