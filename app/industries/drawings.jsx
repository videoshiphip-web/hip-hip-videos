/* =========================================
   Simple drawings used on the industry pages
========================================= */

const cards = {
  "beauty-cosmetics": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <ellipse cx="180" cy="188" rx="150" ry="12" fill="#d4d4d4" />
        <rect x="58" y="70" width="70" height="116" rx="12" fill="#fff" />
        <rect x="78" y="34" width="30" height="36" rx="5" fill="#0a0a0a" />
        <path d="M74 112H112M74 126H100" stroke="#8a8a8a" strokeWidth="4" />
        <rect x="158" y="112" width="42" height="74" rx="5" fill="#0a0a0a" />
        <rect x="163" y="84" width="32" height="30" fill="#8a8a8a" />
        <path d="M167 84V44L191 28V84Z" fill="#bdbdbd" />
        <rect x="228" y="126" width="84" height="60" rx="12" fill="#8a8a8a" />
        <rect x="222" y="102" width="96" height="28" rx="7" fill="#fff" />
      </>
    ),
  },
  "electronics-gadgets": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <ellipse cx="180" cy="190" rx="156" ry="11" fill="#d4d4d4" />
        <rect x="40" y="38" width="122" height="150" rx="12" fill="#fff" />
        <path d="M40 68H162" stroke="#d4d4d4" strokeWidth="3" />
        <circle cx="60" cy="53" r="6" fill="#0a0a0a" />
        <rect x="112" y="48" width="36" height="10" rx="5" fill="#8a8a8a" />
        <circle cx="101" cy="126" r="42" fill="#0a0a0a" />
        <circle cx="101" cy="126" r="30" fill="#8a8a8a" />
        <path
          d="M74 132Q88 120 101 132T128 132"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
        />
        <rect x="190" y="70" width="60" height="118" rx="11" fill="#0a0a0a" />
        <rect x="196" y="78" width="48" height="102" rx="6" fill="#bdbdbd" />
        <path
          d="M274 156V138A24 24 0 0 1 322 138V156"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="7"
        />
        <rect x="266" y="150" width="17" height="38" rx="8" fill="#8a8a8a" />
        <rect x="313" y="150" width="17" height="38" rx="8" fill="#8a8a8a" />
      </>
    ),
  },
  healthcare: {
    viewBox: "0 0 360 210",
    art: (
      <>
        <ellipse cx="180" cy="190" rx="150" ry="11" fill="#d4d4d4" />
        <rect x="54" y="26" width="184" height="124" rx="14" fill="#0a0a0a" />
        <path
          d="M74 92H112L126 62L146 120L162 80L172 92H218"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M146 150V178M106 182H186"
          stroke="#8a8a8a"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <rect x="262" y="94" width="56" height="94" rx="12" fill="#fff" />
        <path d="M290 122V154M274 138H306" stroke="#0a0a0a" strokeWidth="9" />
        <rect x="274" y="74" width="32" height="20" rx="4" fill="#8a8a8a" />
      </>
    ),
  },
  "industrial-manufacturing": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <rect x="26" y="150" width="308" height="22" rx="11" fill="#0a0a0a" />
        <circle cx="46" cy="161" r="6" fill="#fff" />
        <circle cx="136" cy="161" r="6" fill="#fff" />
        <circle cx="226" cy="161" r="6" fill="#fff" />
        <circle cx="314" cy="161" r="6" fill="#fff" />
        <path d="M66 172V196M294 172V196" stroke="#8a8a8a" strokeWidth="10" />
        <rect x="52" y="104" width="46" height="46" fill="#8a8a8a" />
        <rect x="250" y="104" width="46" height="46" fill="#fff" />
        <path
          d="M170 24V66L132 92"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="14"
          strokeLinejoin="round"
        />
        <circle cx="170" cy="66" r="13" fill="#bdbdbd" />
        <path d="M132 92V116M118 116H146" stroke="#8a8a8a" strokeWidth="9" />
        <rect x="138" y="12" width="64" height="18" rx="4" fill="#8a8a8a" />
      </>
    ),
  },
  "education-edtech": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <path
          d="M180 62C140 38 90 36 46 46V176C90 166 140 168 180 192Z"
          fill="#fff"
        />
        <path
          d="M180 62C220 38 270 36 314 46V176C270 166 220 168 180 192Z"
          fill="#bdbdbd"
        />
        <path
          d="M68 78C98 72 128 76 156 88M68 104C98 98 128 102 156 114M68 130C98 124 128 128 156 140"
          fill="none"
          stroke="#8a8a8a"
          strokeWidth="4"
        />
        <circle cx="250" cy="106" r="36" fill="#0a0a0a" />
        <path d="M240 88V124L270 106Z" fill="#fff" />
      </>
    ),
  },
  "apps-saas": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <rect x="34" y="24" width="222" height="150" rx="12" fill="#fff" />
        <path d="M34 52H256" stroke="#d4d4d4" strokeWidth="3" />
        <circle cx="52" cy="38" r="5" fill="#8a8a8a" />
        <circle cx="68" cy="38" r="5" fill="#bdbdbd" />
        <rect x="50" y="68" width="46" height="90" rx="6" fill="#d4d4d4" />
        <path
          d="M116 150V118M142 150V98M168 150V110M194 150V80M220 150V92"
          stroke="#0a0a0a"
          strokeWidth="14"
        />
        <rect x="242" y="58" width="82" height="140" rx="15" fill="#0a0a0a" />
        <rect x="250" y="68" width="66" height="120" rx="8" fill="#bdbdbd" />
        <rect x="260" y="80" width="46" height="34" rx="5" fill="#fff" />
        <path d="M264 134H302M264 150H290" stroke="#0a0a0a" strokeWidth="6" />
      </>
    ),
  },
  "real-estate": {
    viewBox: "0 0 760 210",
    art: (
      <>
        <path d="M20 196H740" stroke="#bdbdbd" strokeWidth="4" />
        <rect x="70" y="92" width="92" height="104" fill="#bdbdbd" />
        <rect x="178" y="24" width="86" height="172" fill="#0a0a0a" />
        <path
          d="M196 50H246M196 76H246M196 102H246M196 128H246M196 154H246"
          stroke="#fff"
          strokeWidth="8"
        />
        <rect x="280" y="66" width="76" height="130" fill="#8a8a8a" />
        <path d="M404 196V112L468 64L532 112V196Z" fill="#fff" />
        <rect x="452" y="142" width="32" height="54" fill="#0a0a0a" />
        <rect
          x="574"
          y="36"
          width="104"
          height="160"
          fill="none"
          stroke="#8a8a8a"
          strokeWidth="3"
          strokeDasharray="8 8"
        />
        <path
          d="M574 89H678M574 142H678M626 36V196"
          stroke="#8a8a8a"
          strokeWidth="3"
          strokeDasharray="8 8"
        />
      </>
    ),
  },
};

const ideas = {
  fashion: [
    {
      background: "#fff",
      art: (
        <>
          <circle cx="208" cy="40" r="16" fill="#d4d4d4" />
          <path
            d="M96 40L74 52L44 138L62 146L84 96L70 218H170L156 96L178 146L196 138L166 52L144 40Q120 58 96 40Z"
            fill="#dcdcdc"
          />
          <path d="M120 50V104" stroke="#fff" strokeWidth="4" />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <circle cx="208" cy="40" r="16" fill="#fff" />
          <path
            d="M96 40L74 52L44 138L62 146L84 96L70 218H170L156 96L178 146L196 138L166 52L144 40Q120 58 96 40Z"
            fill="#b89a68"
          />
          <path d="M120 50V104" stroke="#fff" strokeWidth="4" />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <path d="M0 240A46 46 0 0 1 78 240Z" fill="#fff" />
          <path
            d="M96 40L74 52L44 138L62 146L84 96L70 218H170L156 96L178 146L196 138L166 52L144 40Q120 58 96 40Z"
            fill="#8f4526"
          />
          <path d="M120 50V104" stroke="#e8d5cb" strokeWidth="4" />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <path
            d="M198 28A24 24 0 1 0 214 66A20 20 0 0 1 198 28Z"
            fill="#fff"
          />
          <path
            d="M96 40L74 52L44 138L62 146L84 96L70 218H170L156 96L178 146L196 138L166 52L144 40Q120 58 96 40Z"
            fill="#4a5a94"
          />
          <path d="M120 50V104" stroke="#fff" strokeWidth="4" />
        </>
      ),
    },
  ],
  "food-beverage": [
    {
      background: "#fff",
      art: (
        <>
          <path d="M20 196H220" stroke="#d4d4d4" strokeWidth="6" />
          <path d="M120 196V70" stroke="#0a0a0a" strokeWidth="7" />
          <path
            d="M120 120C84 122 66 104 62 78C96 76 116 92 120 120ZM120 92C122 62 142 46 172 44C174 74 154 92 120 92Z"
            fill="#8a8a8a"
          />
          <circle cx="104" cy="146" r="11" fill="#8f4526" />
          <circle cx="136" cy="152" r="11" fill="#8f4526" />
          <circle cx="136" cy="128" r="11" fill="#8f4526" />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <circle cx="120" cy="120" r="78" fill="#0a0a0a" />
          <g transform="translate(92 92) rotate(20)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(142 84) rotate(-30)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(82 138) rotate(-20)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(128 126) rotate(40)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(164 130) rotate(10)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(112 166) rotate(-10)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
          <g transform="translate(152 168) rotate(35)">
            <ellipse rx="19" ry="13" fill="#8f4526" />
            <path
              d="M-17 0Q0 -6 17 0"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="3"
            />
          </g>
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <path d="M150 20L186 52L132 92Z" fill="#fff" />
          <path d="M132 90V150" stroke="#8f4526" strokeWidth="10" />
          <path
            d="M66 112H166V160A36 36 0 0 1 130 196H102A36 36 0 0 1 66 160Z"
            fill="#0a0a0a"
          />
          <path
            d="M166 126H180A20 20 0 0 1 180 166H164"
            fill="none"
            stroke="#0a0a0a"
            strokeWidth="10"
          />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <path
            d="M66 112H166V160A36 36 0 0 1 130 196H102A36 36 0 0 1 66 160Z"
            fill="#fff"
          />
          <path
            d="M166 126H180A20 20 0 0 1 180 166H164"
            fill="none"
            stroke="#fff"
            strokeWidth="10"
          />
          <path
            d="M92 92Q82 78 92 64T92 36M120 92Q110 78 120 64T120 36M148 92Q138 78 148 64T148 36"
            fill="none"
            stroke="#8a8a8a"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      ),
    },
  ],
  "d2c-brands": [
    {
      background: "#fff",
      art: (
        <>
          <rect x="16" y="200" width="208" height="8" fill="#d4d4d4" />
          <rect x="156" y="142" width="66" height="48" rx="6" fill="#bdbdbd" />
          <path
            d="M148 196H230"
            stroke="#8a8a8a"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect x="96" y="82" width="48" height="118" rx="14" fill="#0a0a0a" />
          <rect x="104" y="58" width="32" height="24" rx="5" fill="#8a8a8a" />
          <path d="M96 128H144" stroke="#fff" strokeWidth="5" />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <rect x="16" y="200" width="208" height="8" fill="#fff" />
          <path d="M32 176H88" stroke="#8a8a8a" strokeWidth="10" />
          <rect x="18" y="152" width="18" height="48" rx="5" fill="#0a0a0a" />
          <rect x="74" y="152" width="18" height="48" rx="5" fill="#0a0a0a" />
          <rect x="96" y="82" width="48" height="118" rx="14" fill="#0a0a0a" />
          <rect x="104" y="58" width="32" height="24" rx="5" fill="#8a8a8a" />
          <path d="M96 128H144" stroke="#fff" strokeWidth="5" />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <path d="M0 200H240" stroke="#8a8a8a" strokeWidth="8" />
          <path
            d="M20 222H64M98 222H142M176 222H220"
            stroke="#fff"
            strokeWidth="6"
          />
          <circle cx="196" cy="52" r="20" fill="#fff" />
          <rect x="96" y="82" width="48" height="118" rx="14" fill="#0a0a0a" />
          <rect x="104" y="58" width="32" height="24" rx="5" fill="#8a8a8a" />
          <path d="M96 128H144" stroke="#fff" strokeWidth="5" />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <path d="M0 200L62 96L104 160L152 74L240 200Z" fill="#4a4a4a" />
          <path d="M0 204H240" stroke="#8a8a8a" strokeWidth="8" />
          <rect x="96" y="82" width="48" height="118" rx="14" fill="#fff" />
          <rect x="104" y="58" width="32" height="24" rx="5" fill="#8a8a8a" />
          <path d="M96 128H144" stroke="#8a8a8a" strokeWidth="5" />
        </>
      ),
    },
  ],
  "beauty-cosmetics": [
    {
      background: "#fff",
      art: (
        <>
          <rect x="84" y="112" width="72" height="92" rx="14" fill="#bdbdbd" />
          <rect x="102" y="92" width="36" height="20" fill="#8a8a8a" />
          <g transform="translate(16 -10) rotate(14 150 50)">
            <rect
              x="112"
              y="22"
              width="24"
              height="38"
              rx="10"
              fill="#0a0a0a"
            />
            <path d="M124 60V96" stroke="#8a8a8a" strokeWidth="7" />
          </g>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <path d="M120 0V52" stroke="#8a8a8a" strokeWidth="14" />
          <path
            d="M120 78C120 78 88 120 88 150A32 32 0 0 0 152 150C152 120 120 78 120 78Z"
            fill="#0a0a0a"
          />
          <path
            d="M104 152A18 18 0 0 0 116 166"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <circle cx="120" cy="120" r="88" fill="#0a0a0a" />
          <circle cx="92" cy="96" r="20" fill="#fff" />
          <circle cx="146" cy="84" r="12" fill="#8a8a8a" />
          <circle cx="150" cy="136" r="26" fill="#8a8a8a" />
          <circle cx="100" cy="154" r="13" fill="#fff" />
          <circle cx="66" cy="132" r="8" fill="#8a8a8a" />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <path
            d="M120 30C120 30 98 62 98 82A22 22 0 0 0 142 82C142 62 120 30 120 30Z"
            fill="#fff"
          />
          <path d="M0 140Q60 126 120 140T240 140V170H0Z" fill="#d4d4d4" />
          <rect x="0" y="168" width="240" height="34" fill="#8a8a8a" />
          <rect x="0" y="202" width="240" height="38" fill="#5c5c5c" />
        </>
      ),
    },
  ],
  "electronics-gadgets": [
    {
      background: "#fff",
      art: (
        <>
          <rect x="72" y="50" width="96" height="140" rx="16" fill="#0a0a0a" />
          <circle cx="120" cy="138" r="32" fill="#8a8a8a" />
          <circle cx="120" cy="138" r="12" fill="#fff" />
          <circle cx="120" cy="80" r="12" fill="#8a8a8a" />
          <path
            d="M48 92Q34 120 48 148M192 92Q206 120 192 148"
            fill="none"
            stroke="#bdbdbd"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <rect x="28" y="50" width="52" height="140" rx="12" fill="#0a0a0a" />
          <circle cx="118" cy="120" r="32" fill="#8a8a8a" />
          <circle cx="118" cy="120" r="12" fill="#fff" />
          <rect x="164" y="50" width="52" height="140" rx="12" fill="#fff" />
          <path
            d="M80 120H86M150 120H164"
            stroke="#8a8a8a"
            strokeWidth="4"
            strokeDasharray="4 5"
          />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <circle cx="120" cy="120" r="88" fill="#0a0a0a" />
          <circle cx="120" cy="120" r="66" fill="#8a8a8a" />
          <circle cx="120" cy="120" r="46" fill="#d4d4d4" />
          <circle cx="120" cy="120" r="20" fill="#0a0a0a" />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <rect x="72" y="50" width="96" height="140" rx="16" fill="#fff" />
          <circle cx="120" cy="138" r="32" fill="#8a8a8a" />
          <circle cx="120" cy="138" r="12" fill="#fff" />
          <circle cx="120" cy="80" r="12" fill="#8a8a8a" />
          <path
            d="M48 92Q34 120 48 148M192 92Q206 120 192 148"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M30 76Q8 120 30 164M210 76Q232 120 210 164"
            fill="none"
            stroke="#8a8a8a"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      ),
    },
  ],
  healthcare: [
    {
      background: "#fff",
      art: (
        <>
          <path
            d="M120 190C60 148 48 122 48 98A36 36 0 0 1 120 84A36 36 0 0 1 192 98C192 122 180 148 120 190Z"
            fill="#0a0a0a"
          />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <path
            d="M66 28V84A44 44 0 0 0 154 84V28"
            fill="none"
            stroke="#0a0a0a"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M110 128V160A38 38 0 0 0 186 160V146"
            fill="none"
            stroke="#0a0a0a"
            strokeWidth="11"
          />
          <circle cx="186" cy="126" r="24" fill="#8a8a8a" />
          <circle cx="186" cy="126" r="10" fill="#fff" />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <rect x="28" y="50" width="184" height="126" rx="14" fill="#0a0a0a" />
          <path
            d="M44 116H86L100 82L122 150L140 100L150 116H196"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M120 176V200M78 204H162"
            stroke="#8a8a8a"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <rect x="62" y="34" width="116" height="172" rx="12" fill="#fff" />
          <rect x="94" y="22" width="52" height="24" rx="6" fill="#8a8a8a" />
          <path
            d="M78 92H100L108 74L120 112L130 86L136 92H162"
            fill="none"
            stroke="#0a0a0a"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M82 138H158M82 158H158M82 178H126"
            stroke="#bdbdbd"
            strokeWidth="7"
          />
        </>
      ),
    },
  ],
  "industrial-manufacturing": [
    {
      background: "#fff",
      art: (
        <>
          <rect x="130" y="56" width="94" height="144" rx="8" fill="#0a0a0a" />
          <rect x="118" y="110" width="22" height="34" fill="#8a8a8a" />
          <rect x="14" y="121" width="112" height="12" fill="#bdbdbd" />
          <path
            d="M28 86H78M66 74L80 86L66 98"
            fill="none"
            stroke="#8a8a8a"
            strokeWidth="6"
          />
          <circle cx="198" cy="82" r="8" fill="#fff" />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <path d="M44 40H196" stroke="#0a0a0a" strokeWidth="18" />
          <path d="M58 40V200M182 40V200" stroke="#8a8a8a" strokeWidth="14" />
          <rect x="104" y="48" width="32" height="54" fill="#8a8a8a" />
          <rect x="78" y="98" width="84" height="38" rx="4" fill="#0a0a0a" />
          <rect x="66" y="146" width="108" height="12" fill="#fff" />
          <rect x="44" y="164" width="152" height="38" rx="4" fill="#0a0a0a" />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <path
            d="M185.0 108.4L207.5 110.6L207.5 129.4L185.0 131.6L179.4 148.8L196.3 163.8L185.3 179.0L165.8 167.5L151.1 178.2L156.0 200.3L138.1 206.1L129.1 185.4L110.9 185.4L101.9 206.1L84.0 200.3L88.9 178.2L74.2 167.5L54.7 179.0L43.7 163.8L60.6 148.9L55.0 131.6L32.5 129.4L32.5 110.6L55.0 108.5L60.6 91.2L43.7 76.2L54.7 61.0L74.2 72.5L88.9 61.8L84.0 39.7L101.9 33.9L110.9 54.6L129.1 54.6L138.1 33.9L155.9 39.7L151.1 61.8L165.8 72.5L185.3 61.0L196.3 76.1L179.4 91.1Z"
            fill="#0a0a0a"
          />
          <circle cx="120" cy="120" r="28" fill="#cfcfcf" />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <path d="M120 48L198 86V162L120 202L42 162V86Z" fill="#d4d4d4" />
          <path d="M42 86L120 126L198 86L120 48Z" fill="#fff" />
          <path d="M120 126V202" stroke="#8a8a8a" strokeWidth="4" />
          <path
            d="M81 67L159 106V134"
            fill="none"
            stroke="#8a8a8a"
            strokeWidth="9"
          />
        </>
      ),
    },
  ],
  "education-edtech": [
    {
      background: "#fff",
      art: (
        <>
          <circle cx="120" cy="120" r="84" fill="#0a0a0a" />
          <path
            d="M94 98A27 27 0 1 1 132 122Q120 128 120 144"
            fill="none"
            stroke="#fff"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <circle cx="120" cy="170" r="8" fill="#fff" />
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
          <path
            d="M120 76C90 56 56 54 24 62V180C56 172 90 174 120 194Z"
            fill="#fff"
          />
          <path
            d="M120 76C150 56 184 54 216 62V180C184 172 150 174 120 194Z"
            fill="#8a8a8a"
          />
          <path
            d="M42 92C64 88 84 90 102 98M42 116C64 112 84 114 102 122M42 140C64 136 84 138 102 146"
            fill="none"
            stroke="#bdbdbd"
            strokeWidth="5"
          />
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
          <ellipse
            cx="120"
            cy="120"
            rx="96"
            ry="40"
            transform="rotate(-24 120 120)"
            fill="none"
            stroke="#8a8a8a"
            strokeWidth="5"
          />
          <circle cx="120" cy="120" r="34" fill="#0a0a0a" />
          <circle cx="206" cy="78" r="16" fill="#fff" />
          <circle cx="58" cy="170" r="10" fill="#8a8a8a" />
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
          <path d="M120 62L216 104L120 146L24 104Z" fill="#fff" />
          <path d="M66 128V166Q120 200 174 166V128L120 152Z" fill="#8a8a8a" />
          <path d="M204 110V168" stroke="#fff" strokeWidth="6" />
          <circle cx="204" cy="174" r="9" fill="#fff" />
        </>
      ),
    },
  ],
};

export function CardDrawing({ slug, className }) {
  const { viewBox, art } = cards[slug];

  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      {art}
    </svg>
  );
}

export function IdeaDrawing({ slug, index }) {
  const { background, art } = ideas[slug][index];

  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="w-full rounded-[20px]"
      style={{ background }}
    >
      {art}
    </svg>
  );
}
