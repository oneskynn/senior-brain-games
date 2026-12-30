// 카드 그림 20종. 모두 120×120 좌표 안에 그린다.
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn((360 / n) * i, i))
const LEAF = '#4F7A3E'

const Songpyeon = ({ x, y, r, fill, shade }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-28 8C-28-16-12-24 0-24S28-16 28 8C20 17-20 17-28 8Z" fill={fill} stroke={shade} strokeWidth="2" />
    <path d="M-23 4C-14-8 14-8 23 4" fill="none" stroke={shade} strokeWidth="3" strokeLinecap="round" />
  </g>
)

const Shoe = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M2 10C2 2 10 0 16 6C26 17 44 20 58 14C68 9 80 4 84 8C88 13 82 22 78 28C72 37 58 38 44 38H14C4 38 2 30 2 10Z" fill="#33383D" />
    <path d="M10 10C20 25 44 28 62 18C54 31 22 32 12 24C9 20 8 14 10 10Z" fill="#8D969C" />
    <path d="M4 32C16 36 60 37 77 29" fill="none" stroke="#6B747B" strokeWidth="2.5" strokeLinecap="round" />
  </g>
)

const ART = {
  apple: (
    <>
      <path d="M60 36C50 24 16 26 16 62C16 88 36 110 50 108C56 107 58 105 60 105S64 107 70 108C84 110 104 88 104 62C104 26 70 24 60 36Z" fill="#CE2F33" />
      <path d="M28 58C28 46 34 40 42 38" fill="none" stroke="#F08C82" strokeWidth="6" strokeLinecap="round" />
      <path d="M46 37C52 44 68 44 74 37C68 35 63 34 60 36C57 34 52 35 46 37Z" fill="#8F1D24" />
      <path d="M60 39C59 28 61 20 67 12" fill="none" stroke="#6B4426" strokeWidth="5" strokeLinecap="round" />
      <path d="M66 24C72 10 88 8 98 12C94 26 80 32 66 24Z" fill={LEAF} />
    </>
  ),
  pear: (
    <>
      <path d="M60 30C86 26 106 44 106 68C106 92 86 108 60 108S14 92 14 68C14 44 34 26 60 30Z" fill="#D9A648" />
      <path d="M27 66C27 52 35 43 45 41" fill="none" stroke="#F3D58F" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="60" cy="35" rx="14" ry="5" fill="#A87525" />
      <path d="M60 36C59 26 57 18 52 10" fill="none" stroke="#6B4426" strokeWidth="6" strokeLinecap="round" />
      <g fill="#A87525">
        {[[42, 60], [58, 54], [76, 52], [90, 66], [72, 70], [52, 76], [34, 82], [66, 90], [84, 84], [48, 96], [94, 78], [28, 72]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="1.9" />
        ))}
      </g>
    </>
  ),
  persimmon: (
    <>
      <path d="M60 34C88 28 110 42 110 68C110 92 88 106 60 106S10 92 10 68C10 42 32 28 60 34Z" fill="#EC6A1E" />
      <path d="M22 72C22 60 27 52 34 48" fill="none" stroke="#FFB27A" strokeWidth="6" strokeLinecap="round" />
      <path d="M60 40C50 22 34 24 26 34C34 44 44 46 50 45C48 54 52 60 60 64C68 60 72 54 70 45C76 46 86 44 94 34C86 24 70 22 60 40Z" fill="#5D7B3A" stroke="#40592A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 40V20" stroke="#6B4426" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  tangerine: (
    <>
      <ellipse cx="46" cy="54" rx="38" ry="34" fill="#F79A1C" />
      <path d="M18 54C18 42 25 34 34 31" fill="none" stroke="#FFD08A" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 24C48 8 64 6 74 10C70 24 56 30 44 24Z" fill={LEAF} />
      <circle cx="44" cy="25" r="4" fill="#40592A" />
      <circle cx="80" cy="78" r="33" fill="#F79A1C" />
      <circle cx="80" cy="78" r="28" fill="#FFF1D2" />
      {ring(8, (a) => (
        <path key={a} d="M80 74L71 56C75 52 85 52 89 56Z" fill="#FB8B12" stroke="#FB8B12" strokeWidth="2" strokeLinejoin="round" transform={`rotate(${a} 80 78)`} />
      ))}
    </>
  ),
  watermelon: (
    <>
      <path d="M6 38H114C114 74 90 100 60 100S6 74 6 38Z" fill="#2F6B35" />
      <path d="M13 38H107C107 70 86 92 60 92S13 70 13 38Z" fill="#E9F0C9" />
      <path d="M19 38H101C101 66 82 85 60 85S19 66 19 38Z" fill="#DE3B41" />
      <g fill="#2B1B17">
        {[[36, 50, 20], [52, 48, 8], [69, 48, -8], [85, 50, -20], [44, 64, 16], [60, 63, 0], [76, 64, -16], [60, 76, 0]].map(([x, y, r]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.8" ry="4.6" transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>
    </>
  ),
  bungeoppang: (
    <>
      <path d="M82 60C92 42 104 34 114 32C110 46 110 74 114 88C104 86 92 78 82 60Z" fill="#B86F28" stroke="#7E4615" strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 32C46 16 64 18 70 34Z" fill="#B86F28" stroke="#7E4615" strokeWidth="3" strokeLinejoin="round" />
      <path d="M6 62C12 38 32 28 52 28C74 28 90 46 96 60C90 76 74 92 52 92C32 92 12 84 6 62Z" fill="#D08A3A" stroke="#7E4615" strokeWidth="3" />
      <path d="M36 34C46 48 46 74 36 87" fill="none" stroke="#7E4615" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="24" cy="54" r="5" fill="#4A270B" />
      <path d="M9 70C14 73 19 73 23 70" fill="none" stroke="#7E4615" strokeWidth="3" strokeLinecap="round" />
      <g fill="none" stroke="#94561D" strokeWidth="3" strokeLinecap="round">
        {[[50, 46], [66, 46], [50, 60], [66, 60], [80, 58], [50, 74], [66, 74]].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x} ${y - 6}C${x + 8} ${y - 5} ${x + 8} ${y + 5} ${x} ${y + 6}`} />
        ))}
        <path d="M94 56L106 46M96 61H108M94 66L106 76" />
      </g>
    </>
  ),
  ricecake: (
    <>
      <ellipse cx="60" cy="98" rx="54" ry="11" fill="#7A4B2A" />
      <ellipse cx="60" cy="94" rx="54" ry="11" fill="#9C6539" />
      <path d="M18 38L60 52V96L18 82Z" fill="#F7F1E3" />
      <path d="M102 38L60 52V96L102 82Z" fill="#E6DCC6" />
      <path d="M18 38L60 52V63L18 49Z" fill="#EE8FA2" />
      <path d="M102 38L60 52V63L102 49Z" fill="#D9748A" />
      <path d="M18 60L60 74V85L18 71Z" fill="#8DB46B" />
      <path d="M102 60L60 74V85L102 71Z" fill="#739A53" />
      <path d="M60 24L102 38L60 52L18 38Z" fill="#F9B7C2" />
      <ellipse cx="60" cy="38" rx="8" ry="4.5" fill="#A32B2F" />
      <path d="M38 37L47 38M73 38L82 37" stroke="#4F7A3E" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  sweetpotato: (
    <>
      <path d="M8 40C18 22 48 14 76 26C96 34 112 48 114 56C100 66 70 70 44 64C24 60 10 52 8 40Z" fill="#8C2F57" />
      <path d="M26 38C38 30 54 28 66 32" fill="none" stroke="#C06A8D" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 38L88 42M40 54L52 57M84 54L94 55" stroke="#5F1B39" strokeWidth="3" strokeLinecap="round" />
      <path d="M6 88C12 72 34 66 56 68L62 104C36 108 10 104 6 88Z" fill="#8C2F57" />
      <ellipse cx="60" cy="86" rx="16" ry="19" fill="#8C2F57" />
      <ellipse cx="61" cy="86" rx="12.5" ry="15.5" fill="#F6C544" />
      <ellipse cx="61" cy="86" rx="6" ry="8.5" fill="#FBDD84" />
      <path d="M20 84C26 78 34 76 41 76" fill="none" stroke="#C06A8D" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  songpyeon: (
    <>
      <ellipse cx="60" cy="92" rx="55" ry="17" fill="#9C6539" />
      <ellipse cx="60" cy="88" rx="55" ry="17" fill="#C08B55" />
      <g stroke="#3F6B35" strokeWidth="3" strokeLinecap="round">
        <path d="M14 86L42 98M22 80L36 100M106 86L78 98M98 80L84 100M50 101L72 97M48 97L70 101" />
      </g>
      <Songpyeon x="60" y="44" r="0" fill="#F2A9B7" shade="#BE6379" />
      <Songpyeon x="35" y="76" r="-6" fill="#FFFDF4" shade="#A79C82" />
      <Songpyeon x="85" y="76" r="6" fill="#8FB56C" shade="#54793A" />
    </>
  ),
  rose: (
    <>
      <path d="M60 64C62 84 60 100 58 114" fill="none" stroke={LEAF} strokeWidth="6" strokeLinecap="round" />
      <path d="M60 96C68 78 88 76 100 80C94 96 76 104 60 96ZM59 104C50 88 34 86 22 90C28 104 44 112 59 104Z" fill={LEAF} />
      <path d="M60 6C76 6 98 16 98 42C98 64 82 78 60 78S22 64 22 42C22 16 44 6 60 6Z" fill="#C4203F" />
      <path d="M22 38C34 36 50 48 60 78C38 78 22 62 22 38Z" fill="#DF3F5B" />
      <path d="M98 38C86 36 70 48 60 78C82 78 98 62 98 38Z" fill="#A81433" />
      <path d="M36 30C40 14 80 14 84 30C84 48 72 58 60 60C48 58 36 48 36 30Z" fill="#DF3F5B" />
      <path d="M45 30C48 20 73 20 75 31C75 42 66 48 59 47C51 46 48 38 54 34C60 31 67 35 64 40" fill="none" stroke="#8E0F2A" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  sunflower: (
    <>
      <path d="M60 70V116" stroke={LEAF} strokeWidth="7" strokeLinecap="round" />
      <path d="M60 110C68 94 86 92 98 96C92 110 76 116 60 110Z" fill={LEAF} />
      {ring(14, (a) => (
        <path key={a} d="M60 50C50 34 52 14 60 4C68 14 70 34 60 50Z" fill={a % 51 < 26 ? '#F6B91B' : '#EFA70C'} stroke="#CF8706" strokeWidth="1.2" transform={`rotate(${a} 60 50)`} />
      ))}
      <circle cx="60" cy="50" r="21" fill="#5B3316" />
      <g fill="#A36A2C">
        {ring(12, (a) => <circle key={a} cx="60" cy="35" r="2.2" transform={`rotate(${a} 60 50)`} />)}
        {ring(7, (a) => <circle key={a} cx="60" cy="42" r="2.2" transform={`rotate(${a} 60 50)`} />)}
        <circle cx="60" cy="50" r="2.4" />
      </g>
    </>
  ),
  cosmos: (
    <>
      <path d="M60 60C64 80 60 98 54 116" fill="none" stroke={LEAF} strokeWidth="5" strokeLinecap="round" />
      <path d="M59 104L84 88M70 97L72 86M76 93L88 96M58 110L34 98M46 104L40 110M42 102L42 92" stroke={LEAF} strokeWidth="3" strokeLinecap="round" />
      {ring(8, (a) => (
        <g key={a} transform={`rotate(${a} 60 50)`}>
          <path d="M60 50L47 14L52 8L56 11L60 6L64 11L68 8L73 14Z" fill="#EE86B4" stroke="#C04E86" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M60 38V20" stroke="#C04E86" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="60" cy="50" r="10" fill="#F4C22B" stroke="#C48A0A" strokeWidth="2" />
    </>
  ),
  shoes: (
    <>
      <Shoe x="28" y="22" />
      <Shoe x="4" y="62" />
    </>
  ),
  kettle: (
    <>
      <path d="M28 46C28 4 92 4 92 46" fill="none" stroke="#8A6410" strokeWidth="6" />
      <path d="M88 66C100 64 100 44 114 38L117 46C110 56 108 82 88 88Z" fill="#D9A61F" stroke="#8A6410" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M22 60C22 46 40 42 60 42S98 46 98 60C104 84 94 106 84 108H36C26 106 16 84 22 60Z" fill="#EDC03A" stroke="#8A6410" strokeWidth="2.5" />
      <path d="M36 45C38 32 82 32 84 45C74 50 46 50 36 45Z" fill="#D9A61F" stroke="#8A6410" strokeWidth="2.5" />
      <circle cx="60" cy="31" r="5.5" fill="#33383D" />
      <path d="M32 64C29 76 31 88 35 96" fill="none" stroke="#FFF0B3" strokeWidth="6" strokeLinecap="round" />
      <path d="M46 72L52 78M58 70L63 76M72 74L77 80M56 88L61 93M76 92L80 97" stroke="#C4951B" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  fan: (
    <>
      <path d="M60 84V114" stroke="#6B4426" strokeWidth="9" strokeLinecap="round" />
      <circle cx="60" cy="48" r="44" fill="#F4C22B" stroke="#6B4426" strokeWidth="4" />
      <path d="M60 48C38 58 24 40 26 24A42 42 0 0 1 98 30C84 24 66 30 60 48Z" fill="#CF2E38" />
      <path d="M60 48C54 24 74 16 90 19A42 42 0 0 1 91 77C93 62 80 48 60 48Z" fill="#1F4F94" />
      <path d="M60 48C80 50 86 70 76 87A42 42 0 0 1 21 64C34 70 54 68 60 48Z" fill="#F4C22B" />
      <path d="M60 48C54 66 34 70 21 64A42 42 0 0 1 27 22C24 40 42 54 60 48Z" fill="#CF2E38" />
      <circle cx="60" cy="48" r="44" fill="none" stroke="#6B4426" strokeWidth="4" />
    </>
  ),
  basket: (
    <>
      <path d="M26 54C26 2 94 2 94 54" fill="none" stroke="#8A5426" strokeWidth="8" />
      <path d="M26 54C26 2 94 2 94 54" fill="none" stroke="#D9A566" strokeWidth="3" strokeDasharray="6 6" />
      <path d="M12 54H108L96 106H24Z" fill="#C88B4A" />
      <g fill="#8A5426">
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect key={`${row}${col}`} x={24 + col * 20 + (row % 2) * 10 - (row === 2 ? 0 : 2)} y={63 + row * 14} width="10" height="9" rx="2" />
          )),
        )}
      </g>
      <rect x="8" y="48" width="104" height="12" rx="6" fill="#A96C33" />
      <path d="M18 54H102" stroke="#E7BE86" strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
      <rect x="22" y="101" width="76" height="9" rx="4.5" fill="#A96C33" />
    </>
  ),
  rabbit: (
    <>
      <g fill="#F7F3EA" stroke="#8C8072" strokeWidth="2.5">
        <ellipse cx="43" cy="31" rx="12" ry="27" transform="rotate(-8 43 31)" />
        <ellipse cx="77" cy="31" rx="12" ry="27" transform="rotate(8 77 31)" />
        <path d="M60 46C86 46 100 62 100 80C100 100 82 112 60 112S20 100 20 80C20 62 34 46 60 46Z" />
      </g>
      <ellipse cx="43" cy="32" rx="5.5" ry="18" fill="#EFA9B0" transform="rotate(-8 43 32)" />
      <ellipse cx="77" cy="32" rx="5.5" ry="18" fill="#EFA9B0" transform="rotate(8 77 32)" />
      <circle cx="42" cy="76" r="5" fill="#33241C" />
      <circle cx="78" cy="76" r="5" fill="#33241C" />
      <path d="M54 84H66L60 91Z" fill="#D9707E" stroke="#D9707E" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 91V96C57 101 52 101 49 98M60 96C63 101 68 101 71 98" fill="none" stroke="#6B5D50" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M36 89L14 86M36 94L15 98M84 89L106 86M84 94L105 98" stroke="#8C8072" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  chick: (
    <>
      <path d="M52 100V113M42 114H60M72 100V113M64 114H82" stroke="#D9781E" strokeWidth="5" strokeLinecap="round" />
      <path d="M20 58C26 60 32 62 38 60C34 50 34 42 36 36C40 18 56 8 72 12C90 16 98 32 94 46C92 52 92 56 96 64C104 86 86 104 62 104C36 104 18 86 20 58Z" fill="#F9D142" stroke="#C4951B" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M36 66C44 74 58 74 68 66C70 82 60 90 50 88C42 86 37 78 36 66Z" fill="#EDB92C" stroke="#C4951B" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M94 32L112 40L93 47Z" fill="#E8842A" stroke="#B85F12" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="78" cy="33" r="5" fill="#33241C" />
    </>
  ),
  cat: (
    <>
      <path d="M20 58L22 12L48 32H72L98 12L100 58C106 88 86 108 60 108S14 88 20 58Z" fill="#E59A45" stroke="#8F5218" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M28 38L29 24L41 34ZM92 38L91 24L79 34Z" fill="#F3B9A6" />
      <path d="M60 34V50M48 35L51 47M72 35L69 47" stroke="#A85F1E" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="60" cy="86" rx="22" ry="16" fill="#FFF3DF" />
      <ellipse cx="40" cy="64" rx="7" ry="8" fill="#DCE39A" />
      <ellipse cx="80" cy="64" rx="7" ry="8" fill="#DCE39A" />
      <ellipse cx="40" cy="64" rx="3" ry="7.5" fill="#2A1C12" />
      <ellipse cx="80" cy="64" rx="3" ry="7.5" fill="#2A1C12" />
      <path d="M54 76H66L60 83Z" fill="#C9606A" stroke="#C9606A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 83V88C57 93 52 93 49 90M60 88C63 93 68 93 71 90" fill="none" stroke="#6B3E16" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M36 82L8 76M36 88L8 92M84 82L112 76M84 88L112 92" stroke="#6B3E16" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  pig: (
    <>
      <path d="M22 50C12 36 12 22 18 14C32 16 42 24 46 34ZM98 50C108 36 108 22 102 14C88 16 78 24 74 34Z" fill="#E58D98" stroke="#A9505E" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 24C90 24 108 44 108 66C108 92 86 108 60 108S12 92 12 66C12 44 30 24 60 24Z" fill="#F4B0B6" stroke="#A9505E" strokeWidth="2.5" />
      <circle cx="37" cy="56" r="5" fill="#33241C" />
      <circle cx="83" cy="56" r="5" fill="#33241C" />
      <ellipse cx="60" cy="74" rx="22" ry="16" fill="#E58D98" stroke="#A9505E" strokeWidth="2.5" />
      <ellipse cx="52" cy="74" rx="4" ry="6" fill="#8A3846" />
      <ellipse cx="68" cy="74" rx="4" ry="6" fill="#8A3846" />
      <path d="M48 96C55 101 65 101 72 96" fill="none" stroke="#A9505E" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
}

export default function Picture({ id }) {
  return (
    <svg className="picture" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {ART[id]}
    </svg>
  )
}

// 단계를 마치면 꽃잎이 한 장씩 천천히 펼쳐진다.
export function Bloom() {
  return (
    <svg className="bloom" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {ring(8, (a, i) => (
        <g key={a} transform={`rotate(${a} 60 60)`}>
          <path className="petal" style={{ animationDelay: `${i * 0.13}s` }} d="M60 60L42 14L49 6L55 10L60 3L65 10L71 6L78 14Z" fill={i % 2 ? '#EE86B4' : '#E66FA3'} stroke="#B9447C" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      ))}
      <circle cx="60" cy="60" r="12" fill="#F4C22B" stroke="#C48A0A" strokeWidth="2" />
    </svg>
  )
}

// 모든 카드 뒷면이 같은 조각보 무늬를 쓴다.
export function CardBack() {
  return (
    <svg className="patchwork" viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path fill="#1F4068" d="M0 0H100V120H0Z" />
      <path fill="#2F5A86" d="M0 0H38V46H0ZM62 74H100V120H62Z" />
      <path fill="#5E7D4F" d="M62 0H100V30H62Z" />
      <path fill="#B3323B" d="M0 90H30V120H0Z" />
      <path fill="#E3A92B" d="M38 46H62V74H38Z" />
      <path fill="#D5DED9" d="M0 46H38V62H0ZM62 58H100V74H62Z" />
      <path d="M38 0V74M62 30V120M0 46H62M38 74H100M62 30H100M0 62H38M62 58H100M30 90V120M0 90H62" fill="none" stroke="#FBF6E6" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
