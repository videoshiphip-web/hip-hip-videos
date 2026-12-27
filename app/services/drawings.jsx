/* =========================================
   Drawings used on the redesigned Services pages
========================================= */

const ideas = {
  "product-ads": [
    {
      background: "#d4d4d4",
      art: (
        <>
        <path d="M0 190H240V240H0Z" fill="#bdbdbd"/>
        <ellipse cx="146" cy="196" rx="74" ry="13" fill="#8a8a8a"/>
        <path d="M96 60H150V190H96Z" fill="#8a8a8a" transform="skewX(-14) translate(40 0)"/>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <circle cx="112" cy="110" r="66" fill="#fff"/>
        <path d="M112 44A66 66 0 0 1 112 176Z" fill="#0a0a0a"/>
        <path d="M112 88H178M112 130H178" stroke="#8a8a8a" strokeWidth="10"/>
        <circle cx="112" cy="110" r="66" fill="none" stroke="#0a0a0a" strokeWidth="11"/>
        <path d="M160 158L206 206" stroke="#0a0a0a" strokeWidth="18" strokeLinecap="round"/>
        </>
      ),
    },
    {
      background: "#fff",
      art: (
        <>
        <circle cx="120" cy="124" r="70" fill="#d4d4d4"/>
        <path d="M50 116A70 70 0 0 1 190 116Q160 82 120 88T50 116Z" fill="#0a0a0a"/>
        <circle cx="96" cy="126" r="8" fill="#0a0a0a"/>
        <circle cx="144" cy="126" r="8" fill="#0a0a0a"/>
        <ellipse cx="120" cy="160" rx="13" ry="16" fill="#0a0a0a"/>
        <path d="M34 60L22 48M206 60L218 48M120 40V24" stroke="#8a8a8a" strokeWidth="7" strokeLinecap="round"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <path d="M84 0H156L206 200H34Z" fill="#262626"/>
        <ellipse cx="120" cy="200" rx="86" ry="15" fill="#3d3d3d"/>
        <rect x="88" y="64" width="64" height="126" rx="10" fill="#fff"/>
        <rect x="94" y="56" width="52" height="12" rx="4" fill="#bdbdbd"/>
        <rect x="88" y="104" width="64" height="36" fill="#8f4526"/>
        </>
      ),
    },
  ],
  "product-demos": [
    {
      background: "#fff",
      art: (
        <>
        <ellipse cx="120" cy="204" rx="60" ry="9" fill="#d4d4d4"/>
        <rect x="60" y="72" width="64" height="126" rx="10" fill="#0a0a0a"/>
        <rect x="66" y="64" width="52" height="12" rx="4" fill="#bdbdbd"/>
        <rect x="60" y="112" width="64" height="36" fill="#8a8a8a"/>
        <rect x="136" y="34" width="76" height="72" rx="18" fill="#0a0a0a"/>
        <path d="M162 104L156 132L190 104Z" fill="#0a0a0a"/>
        <g transform="translate(174 66) scale(0.8)">
        <path d="M-16 -14A17 17 0 1 1 8 2Q0 6 0 16" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="0" cy="33" r="5" fill="#fff"/></g>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <circle cx="96" cy="88" r="52" fill="#fff"/>
        <circle cx="96" cy="88" r="30" fill="#0a0a0a"/>
        <path d="M96 74V90" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
        <path d="M86 80A15 15 0 1 0 106 80" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"/>
        <path d="M92 214V154Q92 140 104 140V118Q112 108 120 118V140H144Q156 142 156 158V184L146 214Z" fill="#8a8a8a"/>
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
        <path d="M88 74H120V208H98Q88 208 88 198Z" fill="#0a0a0a"/>
        <path d="M120 74H152V198Q152 208 142 208H120Z" fill="#fff"/>
        <path d="M120 92H144M120 112H144" stroke="#8a8a8a" strokeWidth="8"/>
        <circle cx="132" cy="144" r="12" fill="#8f4526"/>
        <rect x="122" y="168" width="22" height="26" fill="#bdbdbd"/>
        <path d="M144 144H190M144 180H190" stroke="#0a0a0a" strokeWidth="3"/>
        <circle cx="196" cy="144" r="6" fill="#0a0a0a"/>
        <circle cx="196" cy="180" r="6" fill="#0a0a0a"/>
        <path d="M94 40H146V56H94Z" fill="#8a8a8a"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <path d="M120 28L192 54V116C192 164 160 194 120 212C80 194 48 164 48 116V54Z" fill="#fff"/>
        <path d="M90 118L112 140L150 96" fill="none" stroke="#0a0a0a" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        </>
      ),
    },
  ],
  "franchise": [
    {
      background: "#d4d4d4",
      art: (
        <>
        <rect x="44" y="70" width="152" height="130" fill="#bdbdbd"/>
        <rect x="44" y="52" width="152" height="24" fill="#8a8a8a"/>
        <rect x="58" y="96" width="80" height="60" fill="#efefef"/>
        <path d="M58 96L138 156M138 96L58 156" stroke="#8a8a8a" strokeWidth="5"/>
        <rect x="152" y="110" width="32" height="90" fill="#8a8a8a"/>
        <rect x="70" y="112" width="56" height="26" fill="#fff"/>
        <path d="M80 125H116" stroke="#0a0a0a" strokeWidth="6"/>
        <path d="M20 202H220" stroke="#8a8a8a" strokeWidth="6"/>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <rect x="38" y="52" width="164" height="124" rx="6" fill="#fff"/>
        <path d="M56 70H130V158H56Z" fill="none" stroke="#0a0a0a" strokeWidth="6"/>
        <path d="M56 112H98M98 112V136M130 88V70M130 128V158" stroke="#0a0a0a" strokeWidth="6"/>
        <path d="M148 78H186M148 96H186M148 114H172" stroke="#bdbdbd" strokeWidth="7"/>
        <path d="M166 196L212 150L226 164L180 210L162 214Z" fill="#8f4526"/>
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
        <rect x="48" y="28" width="144" height="86" rx="8" fill="#fff"/>
        <path d="M66 92V74M90 92V60M114 92V68M138 92V50" stroke="#0a0a0a" strokeWidth="12"/>
        <g transform="translate(62 200) scale(0.85)">
        <circle cx="0" cy="-58" r="17" fill="#0a0a0a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#0a0a0a"/></g>
        <g transform="translate(120 200) scale(0.85)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <g transform="translate(178 200) scale(0.85)">
        <circle cx="0" cy="-58" r="17" fill="#0a0a0a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#0a0a0a"/></g>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <rect x="46" y="102.0" width="148" height="98.0" fill="#fff"/>
        <path d="M39 60H201L209 102H31Z" fill="#8f4526"/>
        <rect x="138" y="130" width="36" height="70" fill="#0a0a0a"/>
        <rect x="64" y="130" width="56" height="39" fill="#f0d9a8"/>
        <path d="M22 44L34 50L46 44L58 50L70 44L82 50L94 44L106 50L118 44L130 50L142 44L154 50L166 44L178 50L190 44L202 50L214 44" fill="none" stroke="#8a8a8a" strokeWidth="3"/>
        <path d="M36 46L50 46L43 62Z" fill="#fff"/>
        <path d="M70 46L84 46L77 62Z" fill="#f0d9a8"/>
        <path d="M104 46L118 46L111 62Z" fill="#fff"/>
        <path d="M138 46L152 46L145 62Z" fill="#f0d9a8"/>
        <path d="M172 46L186 46L179 62Z" fill="#fff"/>
        <path d="M20 204H220" stroke="#8a8a8a" strokeWidth="6"/>
        </>
      ),
    },
  ],
  "pitch": [
    {
      background: "#fff",
      art: (
        <>
        <circle cx="186" cy="58" r="22" fill="#f0d9a8"/>
        <path d="M0 200H240V240H0Z" fill="#d4d4d4"/>
        <rect x="28" y="110" width="30" height="90" fill="#bdbdbd"/>
        <rect x="66" y="76" width="34" height="124" fill="#0a0a0a"/>
        <rect x="108" y="128" width="30" height="72" fill="#8a8a8a"/>
        <path d="M74 92H92M74 112H92M74 132H92" stroke="#fff" strokeWidth="6"/>
        <path d="M180 200V146" stroke="#8a8a8a" strokeWidth="6"/>
        <circle cx="180" cy="134" r="24" fill="#8a8a8a"/>
        <circle cx="206" cy="152" r="16" fill="#bdbdbd"/>
        <path d="M206 200V160" stroke="#bdbdbd" strokeWidth="5"/>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <circle cx="120" cy="120" r="78" fill="#fff"/>
        <circle cx="120" cy="120" r="78" fill="none" stroke="#0a0a0a" strokeWidth="11"/>
        <path d="M120 72V120L88 140" fill="none" stroke="#0a0a0a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M60 34L34 40L46 66" fill="none" stroke="#8f4526" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 42Q70 12 120 14" fill="none" stroke="#8f4526" strokeWidth="10" strokeLinecap="round"/>
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
        <path d="M120 36A58 58 0 0 0 86 141Q98 151 98 166H142Q142 151 154 141A58 58 0 0 0 120 36Z" fill="#fff"/>
        <path d="M104 110L120 126L136 110M120 126V166" fill="none" stroke="#8a8a8a" strokeWidth="6"/>
        <rect x="98" y="172" width="44" height="12" rx="6" fill="#0a0a0a"/>
        <rect x="104" y="190" width="32" height="12" rx="6" fill="#0a0a0a"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <path d="M24 208V174H72V140H120V106H168V72H216V208Z" fill="#3d3d3d"/>
        <path d="M24 174H72V140H120V106H168V72H216" fill="none" stroke="#8a8a8a" strokeWidth="6"/>
        <path d="M192 72V26" stroke="#fff" strokeWidth="6"/>
        <path d="M192 26L226 38L192 50Z" fill="#8f4526"/>
        <g transform="translate(48 162) scale(0.6)">
        <circle cx="0" cy="-58" r="17" fill="#fff"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#fff"/></g>
        </>
      ),
    },
  ],
  "explainers": [
    {
      background: "#fff",
      art: (
        <>
        <g transform="translate(56 204) scale(0.8)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <g transform="translate(176 204) scale(1.15)">
        <circle cx="0" cy="-58" r="17" fill="#0a0a0a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#0a0a0a"/></g>
        <rect x="26" y="44" width="86" height="70" rx="18" fill="#d4d4d4"/>
        <path d="M52 112L46 140L80 112Z" fill="#d4d4d4"/>
        <g transform="translate(70 74) scale(0.75)">
        <path d="M-16 -14A17 17 0 1 1 8 2Q0 6 0 16" fill="none" stroke="#0a0a0a" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="0" cy="33" r="5" fill="#0a0a0a"/></g>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <g transform="translate(56 204) scale(0.8)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <g transform="translate(176 204) scale(1.15)">
        <circle cx="0" cy="-58" r="17" fill="#0a0a0a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#0a0a0a"/></g>
        <rect x="18" y="34" width="104" height="78" rx="18" fill="#0a0a0a"/>
        <path d="M44 110L38 138L72 110Z" fill="#0a0a0a"/>
        <g transform="translate(50 68) scale(0.7)">
        <path d="M-16 -14A17 17 0 1 1 8 2Q0 6 0 16" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="0" cy="33" r="5" fill="#fff"/></g>
        <g transform="translate(90 68) scale(0.7)">
        <path d="M-16 -14A17 17 0 1 1 8 2Q0 6 0 16" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="0" cy="33" r="5" fill="#fff"/></g>
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
        <g transform="translate(56 204) scale(0.8)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <g transform="translate(176 204) scale(1.15)">
        <circle cx="0" cy="-58" r="17" fill="#0a0a0a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#0a0a0a"/></g>
        <rect x="26" y="36" width="96" height="78" rx="18" fill="#fff"/>
        <path d="M52 112L46 140L80 112Z" fill="#fff"/>
        <rect x="42" y="52" width="26" height="26" fill="#0a0a0a"/>
        <circle cx="96" cy="65" r="14" fill="#8f4526"/>
        <path d="M42 96H106" stroke="#bdbdbd" strokeWidth="7"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <g transform="translate(56 204) scale(0.8)">
        <circle cx="0" cy="-58" r="17" fill="#bdbdbd"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#bdbdbd"/></g>
        <g transform="translate(176 204) scale(1.15)">
        <circle cx="0" cy="-58" r="17" fill="#fff"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#fff"/></g>
        <rect x="26" y="44" width="86" height="70" rx="18" fill="#fff"/>
        <path d="M52 112L46 140L80 112Z" fill="#fff"/>
        <path d="M52.2 80L65.4 93.2L88.2 66.8" fill="none" stroke="#0a0a0a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        </>
      ),
    },
  ],
  "animation": [
    {
      background: "#fff",
      art: (
        <>
        <g transform="translate(120 124) scale(1.7)">
        <path d="M-26 -44H26V-24H-26Z" fill="#0a0a0a"/>
        <path d="M-12 -24H12V34L0 50L-12 34Z" fill="#8a8a8a"/>
        <path d="M-12 -10L12 -18M-12 6L12 -2M-12 22L12 14" stroke="#0a0a0a" strokeWidth="4"/></g>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <rect x="40" y="132" width="160" height="62" rx="8" fill="#0a0a0a"/>
        <rect x="108" y="132" width="24" height="40" fill="#3d3d3d"/>
        <g transform="translate(120 78) scale(1)">
        <path d="M-26 -44H26V-24H-26Z" fill="#0a0a0a"/>
        <path d="M-12 -24H12V34L0 50L-12 34Z" fill="#8a8a8a"/>
        <path d="M-12 -10L12 -18M-12 6L12 -2M-12 22L12 14" stroke="#0a0a0a" strokeWidth="4"/></g>
        <path d="M64 163H88M152 163H176" stroke="#8a8a8a" strokeWidth="8" strokeLinecap="round"/>
        </>
      ),
    },
    {
      background: "#cfcfcf",
      art: (
        <>
        <path d="M120 130L192 166L120 202L48 166Z" fill="#8a8a8a"/>
        <path d="M48 166L120 202V220L48 184Z" fill="#3d3d3d"/>
        <path d="M192 166L120 202V220L192 184Z" fill="#5c5c5c"/>
        <path d="M120 82L192 118L120 154L48 118Z" fill="#fff"/>
        <path d="M48 118L120 154V172L48 136Z" fill="#d4d4d4"/>
        <path d="M192 118L120 154V172L192 136Z" fill="#efefef"/>
        <path d="M120 34L192 70L120 106L48 70Z" fill="#8a8a8a"/>
        <path d="M48 70L120 106V120L48 84Z" fill="#3d3d3d"/>
        <path d="M192 70L120 106V120L192 84Z" fill="#5c5c5c"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <ellipse cx="120" cy="198" rx="78" ry="12" fill="#262626"/>
        <path d="M70 82H150V150A40 40 0 0 1 110 190A40 40 0 0 1 70 150Z" fill="#fff"/>
        <path d="M150 98H166A22 22 0 0 1 166 142H150" fill="none" stroke="#fff" strokeWidth="11"/>
        <rect x="64" y="66" width="92" height="18" rx="9" fill="#8a8a8a"/>
        <rect x="100" y="50" width="20" height="18" rx="6" fill="#8f4526"/>
        <circle cx="110" cy="130" r="16" fill="#8a8a8a"/>
        </>
      ),
    },
  ],
  "apps-saas": [
    {
      background: "#bdbdbd",
      art: (
        <>
        <rect x="20" y="28" width="78" height="54" rx="6" fill="#fff"/>
        <path d="M20 41H98" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="29" cy="35" r="2.5" fill="#8a8a8a"/>
        <path d="M30 54H78M30 66H64" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="82" y="48" width="78" height="54" rx="6" fill="#efefef"/>
        <path d="M82 61H160" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="91" cy="55" r="2.5" fill="#8a8a8a"/>
        <path d="M92 74H140M92 86H126" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="146" y="24" width="78" height="54" rx="6" fill="#fff"/>
        <path d="M146 37H224" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="155" cy="31" r="2.5" fill="#8a8a8a"/>
        <path d="M156 50H204M156 62H190" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="34" y="100" width="78" height="54" rx="6" fill="#efefef"/>
        <path d="M34 113H112" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="43" cy="107" r="2.5" fill="#8a8a8a"/>
        <path d="M44 126H92M44 138H78" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="100" y="112" width="78" height="54" rx="6" fill="#fff"/>
        <path d="M100 125H178" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="109" cy="119" r="2.5" fill="#8a8a8a"/>
        <path d="M110 138H158M110 150H144" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="150" y="92" width="78" height="54" rx="6" fill="#efefef"/>
        <path d="M150 105H228" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="159" cy="99" r="2.5" fill="#8a8a8a"/>
        <path d="M160 118H208M160 130H194" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="22" y="166" width="78" height="54" rx="6" fill="#fff"/>
        <path d="M22 179H100" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="31" cy="173" r="2.5" fill="#8a8a8a"/>
        <path d="M32 192H80M32 204H66" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="88" y="174" width="78" height="54" rx="6" fill="#efefef"/>
        <path d="M88 187H166" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="97" cy="181" r="2.5" fill="#8a8a8a"/>
        <path d="M98 200H146M98 212H132" stroke="#bdbdbd" strokeWidth="5"/>
        <rect x="148" y="160" width="78" height="54" rx="6" fill="#fff"/>
        <path d="M148 173H226" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="157" cy="167" r="2.5" fill="#8a8a8a"/>
        <path d="M158 186H206M158 198H192" stroke="#bdbdbd" strokeWidth="5"/>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <rect x="40" y="84" width="160" height="60" rx="30" fill="#0a0a0a"/>
        <path d="M96 114L112 130L144 98" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M150 122V166L161 156L169 174L178 170L170 153H185Z" fill="#0a0a0a" stroke="#fff" strokeWidth="3" strokeLinejoin="round"/>
        </>
      ),
    },
    {
      background: "#d4d4d4",
      art: (
        <>
        <rect x="70" y="84" width="100" height="72" rx="6" fill="#fff"/>
        <path d="M70 97H170" stroke="#bdbdbd" strokeWidth="2"/>
        <circle cx="79" cy="91" r="2.5" fill="#8a8a8a"/>
        <path d="M80 110H150M80 122H136" stroke="#bdbdbd" strokeWidth="5"/>
        <path d="M36 44L56 64M56 44L36 64M184 44L204 64M204 44L184 64M36 176L56 196M56 176L36 196M184 176L204 196M204 176L184 196" stroke="#8a8a8a" strokeWidth="6" strokeLinecap="round"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <rect x="72" y="30" width="96" height="180" rx="18" fill="#fff"/>
        <rect x="80" y="42" width="80" height="156" rx="9" fill="#d4d4d4"/>
        <circle cx="120" cy="104" r="26" fill="#0a0a0a"/>
        <path d="M108 105L117 114L133 96" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M96 150H144M104 166H136" stroke="#8a8a8a" strokeWidth="6" strokeLinecap="round"/>
        </>
      ),
    },
  ],
  "real-estate": [
    {
      background: "#fff",
      art: (
        <>
        <circle cx="190" cy="54" r="18" fill="#d4d4d4"/>
        <path d="M0 188H240V240H0Z" fill="#bdbdbd"/>
        <path d="M34 188V158M206 188V158" stroke="#8a8a8a" strokeWidth="6"/>
        <path d="M34 164H206" stroke="#8a8a8a" strokeWidth="3" strokeDasharray="7 7"/>
        <path d="M84 188V126" stroke="#0a0a0a" strokeWidth="6"/>
        <rect x="58" y="98" width="54" height="34" rx="4" fill="#0a0a0a"/>
        <path d="M144 188Q148 170 142 160M148 188Q156 174 164 168" fill="none" stroke="#8a8a8a" strokeWidth="4"/>
        </>
      ),
    },
    {
      background: "#e0e0e0",
      art: (
        <>
        <path d="M0 206H240V240H0Z" fill="#bdbdbd"/>
        <rect x="58" y="112" width="92" height="94" fill="#fff"/>
        <path d="M58 112H150M58 143H150M58 174H150M104 112V206" stroke="#8a8a8a" strokeWidth="5"/>
        <path d="M70 112V84M104 112V84M138 112V84" stroke="#8a8a8a" strokeWidth="4"/>
        <path d="M182 206V34M118 50H222" stroke="#0a0a0a" strokeWidth="8"/>
        <path d="M182 34L132 50M182 34L214 50M132 50V78" fill="none" stroke="#0a0a0a" strokeWidth="4"/>
        <rect x="118" y="76" width="28" height="10" fill="#0a0a0a"/>
        </>
      ),
    },
    {
      background: "#3d3d3d",
      art: (
        <>
        <path d="M0 206H240V240H0Z" fill="#0a0a0a"/>
        <circle cx="196" cy="48" r="16" fill="#bdbdbd"/>
        <rect x="66" y="52" width="108" height="154" fill="#8a8a8a"/>
        <rect x="80" y="66" width="18" height="15" fill="#f0d9a8"/>
        <rect x="112" y="66" width="18" height="15" fill="#3d3d3d"/>
        <rect x="144" y="66" width="18" height="15" fill="#3d3d3d"/>
        <rect x="80" y="92" width="18" height="15" fill="#3d3d3d"/>
        <rect x="112" y="92" width="18" height="15" fill="#3d3d3d"/>
        <rect x="144" y="92" width="18" height="15" fill="#f0d9a8"/>
        <rect x="80" y="118" width="18" height="15" fill="#3d3d3d"/>
        <rect x="112" y="118" width="18" height="15" fill="#f0d9a8"/>
        <rect x="144" y="118" width="18" height="15" fill="#3d3d3d"/>
        <rect x="80" y="144" width="18" height="15" fill="#f0d9a8"/>
        <rect x="112" y="144" width="18" height="15" fill="#3d3d3d"/>
        <rect x="144" y="144" width="18" height="15" fill="#f0d9a8"/>
        <rect x="80" y="170" width="18" height="15" fill="#3d3d3d"/>
        <rect x="112" y="170" width="18" height="15" fill="#f0d9a8"/>
        <rect x="144" y="170" width="18" height="15" fill="#3d3d3d"/>
        </>
      ),
    },
    {
      background: "#0a0a0a",
      art: (
        <>
        <path d="M36 114L120 44L204 114" fill="none" stroke="#fff" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round"/>
        <path d="M56 104V204H184V104L120 52Z" fill="#d4d4d4"/>
        <rect x="72" y="120" width="34" height="34" fill="#f0d9a8"/>
        <path d="M89 120V154M72 137H106" stroke="#0a0a0a" strokeWidth="3"/>
        <rect x="126" y="132" width="42" height="72" fill="#8f4526"/>
        <circle cx="158" cy="170" r="4" fill="#fff"/>
        <path d="M20 206H220" stroke="#8a8a8a" strokeWidth="6"/>
        </>
      ),
    },
  ],
};

const scenes = {
  "franchise": [
    (
      <>
        <path d="M0 306H480" stroke="#5c5c5c" strokeWidth="6"/>
        <rect x="30" y="90" width="130" height="216" fill="#3d3d3d"/>
        <path d="M50 116H140M50 146H140" stroke="#5c5c5c" strokeWidth="12"/>
        <path d="M178 306V130L240 96L302 130V306Z" fill="#3d3d3d"/>
        <rect x="320" y="60" width="130" height="246" fill="#3d3d3d"/>
        <rect x="338" y="82" width="22" height="18" fill="#5c5c5c"/>
        <rect x="374" y="82" width="22" height="18" fill="#5c5c5c"/>
        <rect x="410" y="82" width="22" height="18" fill="#5c5c5c"/>
        <rect x="338" y="116" width="22" height="18" fill="#5c5c5c"/>
        <rect x="374" y="116" width="22" height="18" fill="#5c5c5c"/>
        <rect x="410" y="116" width="22" height="18" fill="#5c5c5c"/>
        <rect x="338" y="150" width="22" height="18" fill="#5c5c5c"/>
        <rect x="374" y="150" width="22" height="18" fill="#5c5c5c"/>
        <rect x="410" y="150" width="22" height="18" fill="#5c5c5c"/>
        <rect x="52" y="236.0" width="86" height="70.0" fill="#fff"/>
        <path d="M48 206H142L147 236H43Z" fill="#8f4526"/>
        <rect x="105" y="256" width="21" height="50" fill="#0a0a0a"/>
        <rect x="62" y="256" width="33" height="28" fill="#f0d9a8"/>
        <rect x="197" y="236.0" width="86" height="70.0" fill="#fff"/>
        <path d="M193 206H287L292 236H188Z" fill="#8f4526"/>
        <rect x="250" y="256" width="21" height="50" fill="#0a0a0a"/>
        <rect x="207" y="256" width="33" height="28" fill="#f0d9a8"/>
        <rect x="342" y="236.0" width="86" height="70.0" fill="#fff"/>
        <path d="M338 206H432L437 236H333Z" fill="#8f4526"/>
        <rect x="395" y="256" width="21" height="50" fill="#0a0a0a"/>
        <rect x="352" y="256" width="33" height="28" fill="#f0d9a8"/>
      </>
    ),
    (
      <>
        <path d="M80 180H400" stroke="#5c5c5c" strokeWidth="6"/>
        <path d="M80 180H296" stroke="#fff" strokeWidth="6"/>
        <circle cx="80" cy="180" r="40" fill="#fff"/>
        <path d="M62 188Q70 166 76 184T90 180Q94 176 100 184" fill="none" stroke="#0a0a0a" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="187" cy="180" r="40" fill="#fff"/>
        <path d="M172 196L200 168" stroke="#0a0a0a" strokeWidth="11" strokeLinecap="round"/>
        <path d="M190 158L212 180" stroke="#0a0a0a" strokeWidth="13"/>
        <circle cx="293" cy="180" r="40" fill="#fff"/>
        <path d="M293 162L322 175L293 188L264 175Z" fill="#0a0a0a"/>
        <path d="M276 183V196Q293 206 310 196V183" fill="#0a0a0a"/>
        <circle cx="400" cy="180" r="40" fill="#8f4526"/>
        <rect x="382" y="171.4" width="36" height="26.6" fill="#fff"/>
        <path d="M380 160H420L422 171H378Z" fill="#fff"/>
        <rect x="404" y="179" width="9" height="19" fill="#8f4526"/>
        <rect x="386" y="179" width="14" height="11" fill="#8f4526"/>
      </>
    ),
    (
      <>
        <path d="M168 40L250 30L330 62L372 120L352 176L300 214L262 318L228 322L196 236L142 196L110 140Z" fill="#3d3d3d"/>
        <path d="M234 176L196 120M234 176L298 116M234 176L320 164M234 176L246 262M234 176L178 184" stroke="#8a8a8a" strokeWidth="4" strokeDasharray="7 7"/>
        <circle cx="234" cy="176" r="19" fill="#8f4526"/>
        <circle cx="234" cy="176" r="8" fill="#fff"/>
        <circle cx="196" cy="120" r="12" fill="#fff"/>
        <circle cx="298" cy="116" r="12" fill="#fff"/>
        <circle cx="320" cy="164" r="12" fill="#fff"/>
        <circle cx="246" cy="262" r="12" fill="#fff"/>
        <circle cx="178" cy="184" r="12" fill="#fff"/>
      </>
    ),
  ],
  "pitch": [
    (
      <>
        <rect x="150" y="196" width="220" height="12" fill="#8a8a8a"/>
        <path d="M166 208V300M354 208V300" stroke="#8a8a8a" strokeWidth="9"/>
        <path d="M300 196V84H352V196Z" fill="#5c5c5c"/>
        <path d="M296 176H356M298 156H354M300 136H352M300 116H352" stroke="#1c1c1c" strokeWidth="4"/>
        <circle cx="222" cy="136" r="26" fill="#fff"/>
        <path d="M170 300V228Q172 172 214 170H232Q262 172 268 196H210V300Z" fill="#fff"/>
        <path d="M196 92Q188 78 200 68Q196 50 216 50Q226 38 240 50Q258 50 254 68Q264 80 252 92Z" fill="#8a8a8a"/>
        <path d="M212 66L220 76M238 64L230 76M226 60V74" stroke="#1c1c1c" strokeWidth="5"/>
        <rect x="100" y="60" width="50" height="50" rx="25" fill="none" stroke="#5c5c5c" strokeWidth="5"/>
        <path d="M125 70V86L136 92" fill="none" stroke="#5c5c5c" strokeWidth="5"/>
      </>
    ),
    (
      <>
        <path d="M96 304V214Q96 196 118 196H150V304Z" fill="#8a8a8a"/>
        <rect x="120" y="40" width="152" height="272" rx="24" fill="#fff"/>
        <rect x="132" y="58" width="128" height="236" rx="12" fill="#d4d4d4"/>
        <rect x="146" y="76" width="100" height="74" rx="10" fill="#0a0a0a"/>
        <path d="M184 96V130L212 113Z" fill="#fff"/>
        <path d="M146 172H246M146 192H214" stroke="#8a8a8a" strokeWidth="8"/>
        <rect x="146" y="228" width="100" height="40" rx="20" fill="#8f4526"/>
        <path d="M272 180Q300 180 300 206V304H272Z" fill="#8a8a8a"/>
        <rect x="330" y="96" width="106" height="48" rx="24" fill="none" stroke="#8a8a8a" strokeWidth="4" strokeDasharray="8 7"/>
        <path d="M352 120H414" stroke="#8a8a8a" strokeWidth="7" strokeLinecap="round"/>
        <path d="M330 120H284" stroke="#8a8a8a" strokeWidth="4" strokeDasharray="8 7"/>
      </>
    ),
    (
      <>
        <path d="M60 300H430" stroke="#5c5c5c" strokeWidth="5"/>
        <rect x="84" y="232" width="46" height="68" fill="#5c5c5c"/>
        <rect x="152" y="200" width="46" height="100" fill="#5c5c5c"/>
        <rect x="220" y="160" width="46" height="140" fill="#8a8a8a"/>
        <rect x="288" y="112" width="46" height="188" fill="#8a8a8a"/>
        <rect x="356" y="62" width="46" height="238" fill="#fff"/>
        <path d="M106 192L175 160L243 120L311 74L372 34" fill="none" stroke="#8f4526" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M350 30L378 30L370 58" fill="none" stroke="#8f4526" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ),
  ],
  "explainers": [
    (
      <>
        <path d="M128 180H166M242 180H280M356 180H380" stroke="#5c5c5c" strokeWidth="6"/>
        <path d="M156 170L168 180L156 190M270 170L282 180L270 190" fill="none" stroke="#5c5c5c" strokeWidth="6"/>
        <rect x="42" y="136" width="86" height="88" rx="12" fill="#fff"/>
        <path d="M60 162H110M60 182H110M60 202H90" stroke="#0a0a0a" strokeWidth="7"/>
        <path d="M206 144L246 164L206 184L166 164Z" fill="#d4d4d4"/>
        <path d="M166 164L206 184V222L166 202Z" fill="#8a8a8a"/>
        <path d="M246 164L206 184V222L246 202Z" fill="#bdbdbd"/>
        <rect x="288" y="146" width="52" height="58" fill="#fff"/>
        <path d="M340 164H364L382 184V204H340Z" fill="#bdbdbd"/>
        <circle cx="308" cy="208" r="13" fill="#1c1c1c" stroke="#d4d4d4" strokeWidth="5"/>
        <circle cx="362" cy="208" r="13" fill="#1c1c1c" stroke="#d4d4d4" strokeWidth="5"/>
        <path d="M400 206V168L426 146L452 168V206Z" fill="#8f4526"/>
      </>
    ),
    (
      <>
        <path d="M112 160A128 116 0 0 1 368 160Z" fill="#fff"/>
        <path d="M176 160Q180 84 240 44M304 160Q300 84 240 44" fill="none" stroke="#bdbdbd" strokeWidth="5"/>
        <path d="M112 160Q144 136 176 160Q208 136 240 160Q272 136 304 160Q336 136 368 160" fill="#1c1c1c"/>
        <path d="M240 160V288Q240 312 262 312T284 292" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"/>
        <path d="M172 296V244L202 220L232 244V296Z" fill="#8a8a8a"/>
        <path d="M196 296V266H210V296Z" fill="#1c1c1c"/>
        <g transform="translate(306 276) scale(0.75)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <path d="M78 60L66 84M124 28L114 48M394 60L406 84M352 28L362 48M420 120L428 138M60 124L52 142" stroke="#5c5c5c" strokeWidth="6" strokeLinecap="round"/>
      </>
    ),
    (
      <>
        <rect x="156" y="52" width="168" height="254" fill="#3d3d3d"/>
        <rect x="178" y="76" width="30" height="24" fill="#5c5c5c"/>
        <rect x="224" y="76" width="30" height="24" fill="#f0d9a8"/>
        <rect x="270" y="76" width="30" height="24" fill="#5c5c5c"/>
        <rect x="178" y="118" width="30" height="24" fill="#5c5c5c"/>
        <rect x="224" y="118" width="30" height="24" fill="#5c5c5c"/>
        <rect x="270" y="118" width="30" height="24" fill="#f0d9a8"/>
        <rect x="178" y="160" width="30" height="24" fill="#f0d9a8"/>
        <rect x="224" y="160" width="30" height="24" fill="#5c5c5c"/>
        <rect x="270" y="160" width="30" height="24" fill="#5c5c5c"/>
        <rect x="178" y="202" width="30" height="24" fill="#5c5c5c"/>
        <rect x="224" y="202" width="30" height="24" fill="#f0d9a8"/>
        <rect x="270" y="202" width="30" height="24" fill="#5c5c5c"/>
        <rect x="222" y="256" width="36" height="50" fill="#fff"/>
        <path d="M30 306H450" stroke="#5c5c5c" strokeWidth="6"/>
        <g transform="translate(70 286) scale(0.9)">
        <circle cx="0" cy="-58" r="17" fill="#fff"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#fff"/></g>
        <g transform="translate(122 286) scale(0.9)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <g transform="translate(358 286) scale(0.9)">
        <circle cx="0" cy="-58" r="17" fill="#8a8a8a"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#8a8a8a"/></g>
        <g transform="translate(410 286) scale(0.9)">
        <circle cx="0" cy="-58" r="17" fill="#fff"/>
        <path d="M-28 20V-8A28 28 0 0 1 28 -8V20Z" fill="#fff"/></g>
      </>
    ),
  ],
  "animation": [
    (
      <>
        <path d="M240 198L344 250L240 302L136 250Z" fill="#8a8a8a"/>
        <path d="M136 250L240 302V326L136 274Z" fill="#3d3d3d"/>
        <path d="M344 250L240 302V326L344 274Z" fill="#5c5c5c"/>
        <path d="M240 134L324 176L240 218L156 176Z" fill="#fff"/>
        <path d="M156 176L240 218V242L156 200Z" fill="#d4d4d4"/>
        <path d="M324 176L240 218V242L324 200Z" fill="#efefef"/>
        <path d="M240 73L302 104L240 135L178 104Z" fill="#8f4526"/>
        <path d="M178 104L240 135V153L178 122Z" fill="#6d341c"/>
        <path d="M302 104L240 135V153L302 122Z" fill="#7d3c21"/>
        <path d="M156 206V236M324 206V236M178 126V160M302 126V160" stroke="#8a8a8a" strokeWidth="4" strokeDasharray="6 6"/>
        <path d="M400 120A170 90 0 0 1 392 240" fill="none" stroke="#8a8a8a" strokeWidth="5"/>
        <path d="M404 226L390 244L376 226" fill="none" stroke="#8a8a8a" strokeWidth="5"/>
      </>
    ),
    (
      <>
        <circle cx="372" cy="92" r="32" fill="#f0d9a8"/>
        <path d="M0 268Q120 216 240 262T480 246V360H0Z" fill="#3d3d3d"/>
        <path d="M96 262V210" stroke="#8a8a8a" strokeWidth="8"/>
        <circle cx="96" cy="186" r="34" fill="#8a8a8a"/>
        <circle cx="236" cy="128" r="32" fill="#fff"/>
        <path d="M204 124A32 32 0 0 1 268 124Q252 104 236 108T204 124Z" fill="#8f4526"/>
        <circle cx="226" cy="132" r="4" fill="#0a0a0a"/>
        <circle cx="247" cy="132" r="4" fill="#0a0a0a"/>
        <path d="M228 146Q236 153 245 146" fill="none" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round"/>
        <path d="M206 262V198Q206 168 236 168T266 198V262Z" fill="#fff"/>
        <path d="M266 192L316 156" stroke="#fff" strokeWidth="13" strokeLinecap="round"/>
        <path d="M206 194L176 226" stroke="#fff" strokeWidth="13" strokeLinecap="round"/>
        <path d="M222 262V292M250 262V292" stroke="#8a8a8a" strokeWidth="12" strokeLinecap="round"/>
      </>
    ),
    (
      <>
        <circle cx="138" cy="146" r="60" fill="none" stroke="#3d3d3d" strokeWidth="24"/>
        <path d="M138 86A60 60 0 1 1 86 176" fill="none" stroke="#fff" strokeWidth="24"/>
        <path d="M244 206V160M282 206V126M320 206V146M358 206V96M396 206V70" stroke="#8a8a8a" strokeWidth="22"/>
        <path d="M396 206V70" stroke="#8f4526" strokeWidth="22"/>
        <rect x="60" y="256" width="150" height="44" rx="22" fill="#fff"/>
        <path d="M84 278H186" stroke="#0a0a0a" strokeWidth="8" strokeLinecap="round"/>
        <path d="M232 278H420" stroke="#3d3d3d" strokeWidth="10" strokeLinecap="round"/>
        <path d="M232 278H340" stroke="#bdbdbd" strokeWidth="10" strokeLinecap="round"/>
        <circle cx="340" cy="278" r="12" fill="#fff"/>
      </>
    ),
  ],
  "apps-saas": [
    (
      <>
        <rect x="34" y="70" width="190" height="220" rx="12" fill="#3d3d3d"/>
        <path d="M34 98H224" stroke="#5c5c5c" strokeWidth="3"/>
        <rect x="50" y="114" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="92" y="114" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="134" y="114" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="176" y="114" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="50" y="156" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="92" y="156" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="134" y="156" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="176" y="156" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="50" y="198" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="92" y="198" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="134" y="198" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="176" y="198" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="50" y="240" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="92" y="240" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="134" y="240" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <rect x="176" y="240" width="32" height="30" rx="4" fill="#5c5c5c"/>
        <path d="M240 180H272M260 168L272 180L260 192" fill="none" stroke="#8a8a8a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="290" y="70" width="156" height="220" rx="12" fill="#fff"/>
        <circle cx="368" cy="152" r="36" fill="none" stroke="#d4d4d4" strokeWidth="14"/>
        <path d="M368 116A36 36 0 1 1 332 152" fill="none" stroke="#0a0a0a" strokeWidth="14"/>
        <rect x="316" y="226" width="104" height="34" rx="17" fill="#0a0a0a"/>
        <path d="M340 243H396" stroke="#fff" strokeWidth="6" strokeLinecap="round"/>
      </>
    ),
    (
      <>
        <path d="M108 100C190 100 170 180 240 180M108 260C190 260 170 180 240 180M240 180C310 180 290 100 372 100M240 180C310 180 290 260 372 260" fill="none" stroke="#5c5c5c" strokeWidth="4" strokeDasharray="9 9"/>
        <rect x="46" y="66" width="76" height="68" rx="12" fill="#8a8a8a"/>
        <path d="M46 80L84 106L122 80" fill="none" stroke="#1c1c1c" strokeWidth="5"/>
        <rect x="46" y="226" width="76" height="68" rx="12" fill="#8a8a8a"/>
        <path d="M62 246H106M62 262H106M62 278H88" stroke="#1c1c1c" strokeWidth="5"/>
        <circle cx="240" cy="180" r="54" fill="#fff"/>
        <path d="M216 181L233 198L266 164" fill="none" stroke="#0a0a0a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="358" y="66" width="76" height="68" rx="12" fill="#8a8a8a"/>
        <path d="M374 120V104M390 120V88M406 120V96M420 120V80" stroke="#1c1c1c" strokeWidth="8"/>
        <rect x="358" y="226" width="76" height="68" rx="12" fill="#8a8a8a"/>
        <path d="M358 246H434" stroke="#1c1c1c" strokeWidth="10"/>
        <path d="M372 276H398" stroke="#1c1c1c" strokeWidth="6"/>
        <circle cx="178" cy="136" r="9" fill="#fff"/>
        <circle cx="306" cy="226" r="9" fill="#fff"/>
      </>
    ),
    (
      <>
        <path d="M240 48V312" stroke="#5c5c5c" strokeWidth="3" strokeDasharray="8 8"/>
        <g transform="translate(46 74) rotate(-12)"><rect width="74" height="50" rx="5" fill="#8a8a8a"/>
        <path d="M10 16H54M10 30H42" stroke="#3d3d3d" strokeWidth="5"/>
        </g><g transform="translate(118 64) rotate(9)"><rect width="74" height="50" rx="5" fill="#bdbdbd"/>
        <path d="M10 16H54M10 30H42" stroke="#3d3d3d" strokeWidth="5"/>
        </g><g transform="translate(60 144) rotate(14)"><rect width="74" height="50" rx="5" fill="#bdbdbd"/>
        <path d="M10 16H54M10 30H42" stroke="#3d3d3d" strokeWidth="5"/>
        </g><g transform="translate(134 146) rotate(-8)"><rect width="74" height="50" rx="5" fill="#8a8a8a"/>
        <path d="M10 16H54M10 30H42" stroke="#3d3d3d" strokeWidth="5"/>
        </g><g transform="translate(42 222) rotate(-6)"><rect width="74" height="50" rx="5" fill="#8a8a8a"/>
        <path d="M10 16H54M10 30H42" stroke="#3d3d3d" strokeWidth="5"/>
        </g><g transform="translate(122 226) rotate(12)"><rect width="74" height="50" rx="5" fill="#bdbdbd"/>
        <path d="M10 16H54M10 30H42" stroke="#3d3d3d" strokeWidth="5"/>
        </g><rect x="284" y="86" width="150" height="188" rx="14" fill="#fff"/>
        <circle cx="312" cy="122" r="11" fill="#0a0a0a"/>
        <path d="M306 122L311 127L319 118" fill="none" stroke="#fff" strokeWidth="3"/>
        <path d="M336 122H408" stroke="#bdbdbd" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="312" cy="162" r="11" fill="#0a0a0a"/>
        <path d="M306 162L311 167L319 158" fill="none" stroke="#fff" strokeWidth="3"/>
        <path d="M336 162H390" stroke="#bdbdbd" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="312" cy="202" r="11" fill="#0a0a0a"/>
        <path d="M306 202L311 207L319 198" fill="none" stroke="#fff" strokeWidth="3"/>
        <path d="M336 202H412" stroke="#bdbdbd" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="312" cy="242" r="11" fill="#0a0a0a"/>
        <path d="M306 242L311 247L319 238" fill="none" stroke="#fff" strokeWidth="3"/>
        <path d="M336 242H376" stroke="#bdbdbd" strokeWidth="8" strokeLinecap="round"/>
      </>
    ),
  ],
  "real-estate": [
    (
      <>
        <g fill="none" stroke="#8a8a8a" strokeWidth="5"><path d="M40 96H196V264H40Z"/>
        <path d="M118 96V160M118 196V264M40 180H82"/>
        <path d="M118 196A36 36 0 0 1 154 160" strokeWidth="3"/>
        </g><path d="M212 180H244M232 168L244 180L232 192" fill="none" stroke="#8a8a8a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M262 214L352 262L446 214L356 170Z" fill="#bdbdbd"/>
        <path d="M262 214V130L356 86V170Z" fill="#fff"/>
        <path d="M356 86L446 130V214L356 170Z" fill="#d4d4d4"/>
        <path d="M286 172V136L320 120V156Z" fill="#1c1c1c"/>
        <path d="M318 214L358 194L398 214L358 234Z" fill="#8f4526"/>
        <path d="M318 214V228L358 248V234ZM398 214V228L358 248V234Z" fill="#6d341c"/>
        <path d="M420 200V166M408 166H432L426 148H414Z" stroke="#0a0a0a" strokeWidth="4" fill="#b89a68"/>
      </>
    ),
    (
      <>
        <rect x="38" y="70" width="126" height="220" rx="12" fill="#e6d6bd"/>
        <circle cx="82" cy="150" r="22" fill="#fff"/>
        <path d="M38 236H164" stroke="#3d3d3d" strokeWidth="6"/>
        <path d="M54 236V290M78 236V290M102 236V290M126 236V290M150 236V290" stroke="#3d3d3d" strokeWidth="4"/>
        <path d="M38 210V176H62V150H90V188H118V164H142V196H164V210Z" fill="#8a8a8a"/>
        <rect x="177" y="70" width="126" height="220" rx="12" fill="#fff"/>
        <circle cx="262" cy="108" r="18" fill="#bdbdbd"/>
        <path d="M177 236H303" stroke="#8a8a8a" strokeWidth="6"/>
        <path d="M193 236V290M217 236V290M241 236V290M265 236V290M289 236V290" stroke="#8a8a8a" strokeWidth="4"/>
        <path d="M177 210V176H201V150H229V188H257V164H281V196H303V210Z" fill="#d4d4d4"/>
        <rect x="316" y="70" width="126" height="220" rx="12" fill="#0a0a0a"/>
        <path d="M404 92A20 20 0 1 0 418 124A17 17 0 0 1 404 92Z" fill="#fff"/>
        <circle cx="342" cy="106" r="2.5" fill="#fff"/>
        <circle cx="364" cy="128" r="2.5" fill="#fff"/>
        <path d="M350 164H358M396 178H404M346 190H354" stroke="#f0d9a8" strokeWidth="6"/>
        <path d="M316 236H442" stroke="#8a8a8a" strokeWidth="6"/>
        <path d="M332 236V290M356 236V290M380 236V290M404 236V290M428 236V290" stroke="#8a8a8a" strokeWidth="4"/>
        <path d="M316 210V176H340V150H368V188H396V164H420V196H442V210Z" fill="#3d3d3d"/>
      </>
    ),
    (
      <>
        <rect x="38" y="60" width="404" height="240" rx="14" fill="#3d3d3d"/>
        <path d="M38 142H442M148 60V300M330 60V300M38 244L442 206" stroke="#5c5c5c" strokeWidth="11"/>
        <path d="M38 100Q180 118 240 176T442 268" fill="none" stroke="#8a8a8a" strokeWidth="5" strokeDasharray="12 8"/>
        <path d="M240 214C206 178 200 164 200 148A40 40 0 0 1 280 148C280 164 274 178 240 214Z" fill="#fff"/>
        <path d="M222 156V142L240 128L258 142V156Z" fill="#0a0a0a"/>
        <circle cx="94" cy="190" r="21" fill="#d4d4d4"/>
        <path d="M82 188L94 182L106 188L94 194ZM86 192V199Q94 204 102 199V192" fill="#0a0a0a"/>
        <circle cx="384" cy="104" r="21" fill="#d4d4d4"/>
        <path d="M384 93V115M373 104H395" stroke="#0a0a0a" strokeWidth="6"/>
        <circle cx="376" cy="250" r="21" fill="#d4d4d4"/>
        <rect x="367" y="239" width="18" height="18" rx="4" fill="#0a0a0a"/>
        <path d="M369 263L373 257M383 263L379 257" stroke="#0a0a0a" strokeWidth="3"/>
      </>
    ),
  ],
};

const cards = {
  "apps-saas": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <rect x="34" y="24" width="222" height="150" rx="12" fill="#fff"/>
        <path d="M34 52H256" stroke="#d4d4d4" strokeWidth="3"/>
        <circle cx="52" cy="38" r="5" fill="#8a8a8a"/>
        <circle cx="68" cy="38" r="5" fill="#bdbdbd"/>
        <rect x="50" y="68" width="46" height="90" rx="6" fill="#d4d4d4"/>
        <path d="M116 150V118M142 150V98M168 150V110M194 150V80M220 150V92" stroke="#0a0a0a" strokeWidth="14"/>
        <rect x="242" y="58" width="82" height="140" rx="15" fill="#0a0a0a"/>
        <rect x="250" y="68" width="66" height="120" rx="8" fill="#bdbdbd"/>
        <rect x="260" y="80" width="46" height="34" rx="5" fill="#fff"/>
        <path d="M264 134H302M264 150H290" stroke="#0a0a0a" strokeWidth="6"/>
      </>
    ),
  },
  "real-estate": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <path d="M14 194H346" stroke="#bdbdbd" strokeWidth="4"/>
        <rect x="30" y="92" width="62" height="102" fill="#bdbdbd"/>
        <rect x="104" y="20" width="70" height="174" fill="#0a0a0a"/>
        <path d="M118 46H160M118 72H160M118 98H160M118 124H160M118 150H160" stroke="#fff" strokeWidth="8"/>
        <path d="M190 194V116L234 76L278 116V194Z" fill="#fff"/>
        <rect x="222" y="146" width="24" height="48" fill="#0a0a0a"/>
        <rect x="292" y="50" width="42" height="144" fill="none" stroke="#8a8a8a" strokeWidth="3" strokeDasharray="7 7"/>
      </>
    ),
  },
  "franchise": {
    viewBox: "0 0 360 210",
    art: (
      <>
        <path d="M180 96V124H62V140M180 124V140M180 124H298V140" fill="none" stroke="#8a8a8a" strokeWidth="4"/>
        <rect x="128" y="34" width="104" height="62" fill="#fff"/>
        <path d="M120 14H240L248 40H112Z" fill="#0a0a0a"/>
        <rect x="166" y="60" width="28" height="36" fill="#0a0a0a"/>
        <g>
        <rect x="28" y="158" width="68" height="38" fill="#fff"/>
        <path d="M24 140H100L104 160H20Z" fill="#8a8a8a"/>
        <rect x="54" y="172" width="16" height="24" fill="#8a8a8a"/></g>
        <g>
        <rect x="146" y="158" width="68" height="38" fill="#fff"/>
        <path d="M142 140H218L222 160H138Z" fill="#8a8a8a"/>
        <rect x="172" y="172" width="16" height="24" fill="#8a8a8a"/></g>
        <g>
        <rect x="264" y="158" width="68" height="38" fill="#fff"/>
        <path d="M260 140H336L340 160H256Z" fill="#8a8a8a"/>
        <rect x="290" y="172" width="16" height="24" fill="#8a8a8a"/></g>
      </>
    ),
  },
  "pitch": {
    viewBox: "0 0 560 210",
    art: (
      <>
        <rect x="110" y="10" width="340" height="160" rx="12" fill="#fff"/>
        <path d="M140 140C214 136 246 116 296 104S380 72 418 38" fill="none" stroke="#0a0a0a" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="140" cy="140" r="9" fill="#8a8a8a"/>
        <circle cx="296" cy="104" r="9" fill="#8a8a8a"/>
        <circle cx="418" cy="38" r="13" fill="#0a0a0a"/>
        <path d="M280 170V196M230 200H330" stroke="#8a8a8a" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="58" cy="116" r="19" fill="#0a0a0a"/>
        <path d="M26 206V172A32 32 0 0 1 90 172V206Z" fill="#0a0a0a"/>
      </>
    ),
  },
  "explainers": {
    viewBox: "0 0 560 210",
    art: (
      <>
        <path d="M150 105H214M346 105H410" stroke="#8a8a8a" strokeWidth="5" strokeDasharray="8 9"/>
        <circle cx="92" cy="105" r="56" fill="#0a0a0a"/>
        <path d="M76 90A17 17 0 1 1 100 106Q92 110 92 120" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="92" cy="137" r="5" fill="#fff"/>
        <rect x="220" y="45" width="120" height="120" rx="18" fill="#fff"/>
        <path d="M262 78V132L306 105Z" fill="#0a0a0a"/>
        <circle cx="468" cy="105" r="56" fill="#8a8a8a"/>
        <path d="M442 106L460 124L496 86" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ),
  },
  "animation": {
    viewBox: "0 0 480 360",
    art: (
      <>
        <path d="M96 236L240 304L384 236L240 168Z" fill="#3d3d3d"/>
        <path d="M124 176V214L240 270L356 214V176L240 232Z" fill="#8a8a8a"/>
        <path d="M124 176L240 120L356 176L240 232Z" fill="#bdbdbd"/>
        <path d="M240 120V232" stroke="#8a8a8a" strokeWidth="3"/>
        <path d="M160 96L240 58L320 96L240 134Z" fill="#fff"/>
        <path d="M160 96V122L240 160L320 122V96L240 134Z" fill="#d4d4d4"/>
        <path d="M240 160V200M168 128V160M312 128V160" stroke="#fff" strokeWidth="3" strokeDasharray="6 7"/>
        <path d="M60 64C96 34 130 40 150 62" fill="none" stroke="#8a8a8a" strokeWidth="4"/>
        <rect x="52" y="56" width="16" height="16" fill="#fff"/>
        <rect x="142" y="54" width="16" height="16" fill="#fff"/>
        <circle cx="404" cy="84" r="30" fill="none" stroke="#8a8a8a" strokeWidth="4"/>
        <path d="M396 70V98L418 84Z" fill="#fff"/>
      </>
    ),
  },
};

export function ServiceDrawing({ slug, className }) {
  const { viewBox, art } = cards[slug];

  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      {art}
    </svg>
  );
}

export function StepDrawing({ slug, index }) {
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

export function SceneDrawing({ slug, index }) {
  return (
    <svg
      viewBox="0 0 480 360"
      aria-hidden="true"
      className="w-full rounded-[20px] bg-[#1c1c1c] sm:rounded-3xl"
    >
      {scenes[slug][index]}
    </svg>
  );
}
