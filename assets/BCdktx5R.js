import{g as t,o as X,p as le,E as n,C as ze,q as Ce,r as Le,u as de,j as e,s as Fe,t as C,v as Me,w as Ee,x as o,y as Ie,a as Re,z as O,A as Te,T as We,W as Ye,D as Pe,J as Xe,K as Be,L as He,N as Ne,O as Z,Q as De,R as _e,U as Q,V as qe,X as $,Y as Ae,Z as Ge,_ as Ke,$ as Je,d as Ue,a0 as Oe}from"./BDzM_A8H.js";const Ze="/assets/D23lH-wW.webp",Qe=t.div`
  padding: 0 0 84px;

  @media (max-width: 991px) {
    padding: 0 0 72px;
  }
`,ea=t(X.section)`
  position: relative;
  display: grid;
  justify-items: center;
  align-items: stretch;
  min-height: calc(100svh - 76px);
  padding: clamp(22px, 5vw, 48px) 0;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
  transform: none;
  overflow: hidden;
  isolation: isolate;
  background:
    linear-gradient(90deg, rgba(4, 7, 13, 0.9) 0%, rgba(4, 7, 13, 0.74) 42%, rgba(4, 7, 13, 0.34) 76%, rgba(4, 7, 13, 0.7) 100%),
    linear-gradient(180deg, rgba(4, 7, 13, 0.28) 0%, rgba(4, 7, 13, 0.18) 48%, rgba(4, 7, 13, 0.86) 100%),
    url(${Ze});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @media (max-width: 991px) {
    min-height: calc(100svh - 72px);
  }

  @media (max-width: 767px) {
    min-height: calc(100svh - 66px);
    padding: 18px 0;
  }
`,aa=t.div`
  position: relative;
  overflow: hidden;
  min-height: calc(100svh - 112px);
  box-sizing: border-box;
  width: min(1440px, calc(100vw - 40px));
  max-width: none;
  margin-left: auto;
  margin-right: auto;
  transform: none;
  padding: 28px;
  border-radius: 36px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background:
    radial-gradient(circle at 0% 0%, rgba(255, 188, 97, 0.12), transparent 24%),
    radial-gradient(circle at 100% 0%, rgba(72, 129, 255, 0.16), transparent 30%),
    linear-gradient(120deg, rgba(255, 255, 255, 0.05), transparent 36%),
    rgba(5, 9, 18, 0.34);
  backdrop-filter: blur(2px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 32px 80px rgba(2, 8, 22, 0.36);

  &::before {
    content: '';
    position: absolute;
    inset: 18px;
    border-radius: 28px;
    border: 1px solid rgba(255, 255, 255, 0.04);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: auto 28px 0 28px;
    height: 1px;
    background: linear-gradient(90deg, rgba(255, 188, 97, 0), rgba(255, 188, 97, 0.18), rgba(72, 129, 255, 0.18), rgba(72, 129, 255, 0));
    pointer-events: none;
  }

  @media (max-width: 767px) {
    min-height: auto;
    width: calc(100vw - 24px);
    margin-left: auto;
    margin-right: auto;
    transform: none;
    padding: 20px;
    border-radius: 24px;
  }
`,ta=t.div`
  display: grid;
  min-height: 100%;
  grid-template-columns: 1fr;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 28px;
  align-items: stretch;

  @media (max-width: 1279px) {
    gap: 24px;
  }

  @media (max-width: 991px) {
    min-height: auto;
    gap: 24px;
  }
`,ra=t.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 10px 0 0;
`,ia=t.div`
  position: relative;
  overflow: hidden;
  display: grid;
  align-self: stretch;
  grid-template-columns: minmax(420px, 1.12fr) minmax(420px, 1fr);
  gap: 20px;
  align-items: stretch;
  padding: 14px;
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background:
    radial-gradient(circle at top right, rgba(255, 188, 97, 0.08), transparent 24%),
    linear-gradient(180deg, rgba(8, 13, 25, 0.82), rgba(6, 10, 20, 0.86));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
    background-size: 22px 22px;
    mask-image: linear-gradient(180deg, rgba(255, 255, 255, 0.22), transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 1279px) {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 12px;
  }
`,na=t.div`
  align-self: stretch;
  position: relative;
  z-index: 1;
`,oa=t.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  padding: 7px 14px;
  margin-bottom: 18px;
  border-radius: 999px;
  background: rgba(255, 180, 80, 0.12);
  border: 1px solid rgba(255, 180, 80, 0.25);
  color: #ffd8ab;
  font-size: var(--type-small);
  font-weight: 600;
  line-height: 1.4;
`,sa=t.h1`
  width: min(100%, 48ch);
  margin: 0;
  margin-inline: auto;
  margin-bottom: 16px;
  font-size: var(--type-display-l);
  line-height: var(--leading-display);
  letter-spacing: -0.04em;
  /* text-wrap: balance; */

  @media (max-width: 1279px) {
    width: min(100%, 15ch);
  }

  @media (max-width: 767px) {
    max-width: 12ch;
  }
`,la=t.p`
  max-width: 620px;
  margin: 0;
  margin-bottom: 0;
  color: var(--champagne-text);
  font-size: var(--type-body-lg);
  line-height: var(--leading-body);

  @media (max-width: 767px) {
    max-width: 52ch;
  }
`,ce=le`
  padding: 24px;
  border-radius: 28px;
  border-color: rgba(255, 255, 255, 0.09);
  background:
    radial-gradient(circle at top right, rgba(255, 180, 80, 0.14), transparent 34%),
    linear-gradient(180deg, rgba(15, 21, 37, 0.96), rgba(9, 13, 24, 0.94));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 22px 52px rgba(2, 8, 22, 0.26);

  @media (max-width: 767px) {
    padding: 24px;
  }
`,da=t(ze)`
  ${ce}
`,ca=t(X.form)`
  ${ce}
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-height: 100%;
  position: relative;
  z-index: 1;
  backdrop-filter: blur(20px);
`,ee=t(da)`
  display: grid;
  gap: 14px;
`,P=t.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  margin-bottom: 10px;
  color: #ffcf94;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`,ae=t.h2`
  margin: 0 0 10px;
  font-size: clamp(24px, 2.4vw, 34px);
  line-height: 1.02;
`;t.p`
  margin: 0 0 12px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 12px;
  line-height: 1.35;
`;const b=t.div`
  display: grid;
  gap: 4px;
`,m=t.label`
  color: rgba(255, 255, 255, 0.72);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 6px;
`,h=t(Ce)`
  gap: 8px;
  min-height: 46px;
  padding: 7px 12px;
  border-radius: 16px;
  border-color: rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.045);

  svg {
    color: rgba(255, 200, 138, 0.88);
  }

  input,
  textarea,
  select {
    font: inherit;
  }

  input,
  select {
    min-height: 26px;
  }

  input::placeholder,
  textarea::placeholder {
    color: rgba(255, 255, 255, 0.42);
  }

  select {
    width: 100%;
    border: 0;
    background: transparent;
    color: #ffffff;
    color-scheme: dark;
    outline: none;
  }

  select option {
    background-color: #17171b;
    color: #f5f0e5;
  }

  &:focus-within {
    border-color: #e6bd70;
    box-shadow: 0 0 0 3px rgba(246, 211, 101, .12);
  }

  textarea {
    min-height: 110px;
    max-height: 250px;
    resize: vertical;
  }
`;t.p`
  margin: 6px 0 0;
  color: rgba(255, 255, 255, 0.58);
  max-width: 36ch;
  font-size: 11px;
  line-height: 1.35;
`;const te=t.p`
  margin: 8px 0 0;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid
    ${({$tone:a})=>a==="success"?"rgba(104, 211, 145, 0.35)":"rgba(255, 150, 150, 0.32)"};
  background: ${({$tone:a})=>a==="success"?"rgba(104, 211, 145, 0.12)":"rgba(255, 120, 120, 0.12)"};
  color: ${({$tone:a})=>a==="success"?"#bef7d0":"#ffd0d0"};
  font-size: 12px;
  line-height: 1.45;
`,pa=t.div`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,W=t(Le)`
  width: fit-content;
  min-height: auto;
  padding: 12px 18px;
  border-radius: 14px;
  font-weight: 600;
  margin-top: 10px;

  &:disabled {
    cursor: wait;
    opacity: 0.7;
    transform: none;
    animation: none;
    box-shadow: none;
    filter: saturate(0.8);
  }

  @media (max-width: 767px) {
    width: 100%;
  }
`,ga=t.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 16px;
  background: rgba(255, 180, 80, 0.12);
  border: 1px solid rgba(255, 180, 80, 0.25);
  color: #ffd8ab;
  font-weight: 600;
  line-height: 1.5;
`,xa=t.div`
  display: grid;
  gap: 8px;
`,pe=le`
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 12px;
  align-items: start;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
  transition:
    transform var(--dur-mid) var(--ease-smooth),
    border-color var(--dur-mid) var(--ease-smooth),
    background var(--dur-mid) var(--ease-smooth);

  svg {
    margin-top: 3px;
    color: #ffb450;
  }

  strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }

  span {
    display: block;
    margin-top: 4px;
    color: rgba(255, 255, 255, 0.64);
    font-size: 13px;
    line-height: 1.45;
  }
`;t.div`
  ${pe}
`;const Y=t.a`
  ${pe}
  text-decoration: none;

  &:hover,
  &:focus-visible {
    transform: translateY(-2px);
    border-color: rgba(255, 180, 80, 0.3);
    background: rgba(255, 255, 255, 0.07);
  }
`,ua=t.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ba=t.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.78);
  font-size: 13px;
  line-height: 1.4;

  svg {
    color: #ffcf94;
  }
`,ma=t(X.section)`
  padding-top: 8px;
`,ha=t.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 991px) {
    grid-template-columns: 1fr;
  }
`,fa=t(P)`
  color: rgba(255, 211, 148, 0.88);
`,va=t.h3`
  margin: 0;
  font-size: clamp(22px, 2.8vw, 30px);
  line-height: 1.12;
`,wa=t.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: 15px;
  line-height: 1.55;
`,ya=t.div`
  display: grid;
  gap: 10px;
`,ja=t.div`
  display: grid;
  grid-template-columns: 42px 1fr;
  gap: 12px;
  align-items: start;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    color: #121723;
    font-size: 13px;
    font-weight: 700;
    background: linear-gradient(135deg, rgba(255, 190, 100, 0.96), rgba(255, 221, 173, 0.78));
  }

  p {
    margin: 0;
    color: rgba(255, 255, 255, 0.78);
    font-size: 14px;
    line-height: 1.5;
  }
`,ge=n`
  0%, 100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  30% {
    transform: translate3d(8px, -6px, 0) scale(1.03);
  }
  50% {
    transform: translate3d(14px, -10px, 0) scale(1.06);
  }
  70% {
    transform: translate3d(7px, -4px, 0) scale(1.025);
  }
`,ka=n`
  0%, 100% {
    transform: perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1);
  }
  18% {
    transform: perspective(1200px) rotateX(0.8deg) rotateY(-1.2deg) translateY(-3px) scale(1.006);
  }
  36% {
    transform: perspective(1200px) rotateX(1.6deg) rotateY(-2deg) translateY(-6px) scale(1.012);
  }
  54% {
    transform: perspective(1200px) rotateX(-1.2deg) rotateY(2deg) translateY(6px) scale(0.996);
  }
  74% {
    transform: perspective(1200px) rotateX(0.7deg) rotateY(1.1deg) translateY(-2px) scale(1.004);
  }
`,$a=n`
  0%, 100% {
    transform: scaleX(0.18);
    opacity: 0.42;
  }
  50% {
    transform: scaleX(1);
    opacity: 1;
  }
`,Sa=n`
  0%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.72;
  }
  50% {
    transform: translateY(-2px) scale(1.06);
    opacity: 1;
  }
`,Va=n`
  0% {
    background-position: 0% 50%;
    opacity: 0.28;
  }
  50% {
    background-position: 100% 50%;
    opacity: 0.9;
  }
  100% {
    background-position: 0% 50%;
    opacity: 0.28;
  }
`,za=n`
  0% {
    transform: translateX(0) scale(0.84);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  55% {
    transform: translateX(calc(var(--beam-width) * 0.56)) scale(1.24);
    opacity: 1;
  }
  100% {
    transform: translateX(var(--beam-width)) scale(0.92);
    opacity: 0;
  }
`,Ca=n`
  0% {
    transform: translate(-50%, -50%) scale(0.64);
    opacity: 0;
  }
  18% {
    opacity: 0.5;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.76);
    opacity: 0;
  }
`,La=n`
  0%, 100% {
    transform: translate(-50%, -50%) scale(0.92);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.28);
  }
`,Fa=n`
  0% {
    transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
    opacity: 0.96;
  }
  18% {
    transform: translate3d(calc(var(--move-one-x) * 0.42), calc(var(--move-one-y) * 0.42), 0) scale(1.014)
      rotate(calc(var(--rotate-one) * 0.4));
    opacity: 0.98;
  }
  36% {
    transform: translate3d(calc(var(--move-one-x) * 0.82), calc(var(--move-one-y) * 0.82), 0) scale(1.026)
      rotate(calc(var(--rotate-one) * 0.82));
    opacity: 1;
  }
  58% {
    transform: translate3d(calc(var(--move-two-x) * 0.9), calc(var(--move-two-y) * 0.9), 0) scale(0.99)
      rotate(calc(var(--rotate-two) * 0.9));
    opacity: 0.96;
  }
  78% {
    transform: translate3d(calc(var(--move-three-x) * 0.88), calc(var(--move-three-y) * 0.88), 0) scale(1.016)
      rotate(calc(var(--rotate-three) * 0.88));
    opacity: 1;
  }
  100% {
    transform: translate3d(var(--move-three-x), var(--move-three-y), 0) scale(1.02) rotate(var(--rotate-three));
    opacity: 0.98;
  }
`,xe=n`
  0%, 100% {
    transform: translateX(-160%) skewX(-18deg);
    opacity: 0;
  }
  34% {
    opacity: 0;
  }
  48% {
    opacity: 0.4;
  }
  60% {
    opacity: 0;
  }
  100% {
    transform: translateX(220%) skewX(-18deg);
  }
`,Ma=n`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
`,Ea=t.div`
  position: relative;
  overflow: hidden;
  height: 100%;
  min-height: 100%;
  padding: 20px;
  border-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background:
    linear-gradient(180deg, rgba(10, 16, 30, 0.92), rgba(7, 11, 20, 0.96)),
    radial-gradient(circle at 20% 12%, rgba(255, 195, 110, 0.1), transparent 42%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 22px 52px rgba(2, 8, 22, 0.28);
  isolation: isolate;
  backdrop-filter: blur(18px);
`,ue=t.div`
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
  filter: blur(64px);
  opacity: 0.26;
  z-index: 0;
`,Ia=t(ue)`
  width: 240px;
  height: 180px;
  top: 4%;
  left: 8%;
  background: radial-gradient(circle, rgba(255, 190, 98, 0.54), rgba(255, 190, 98, 0));
  animation: ${ge} 12s ease-in-out infinite;
`,Ra=t(ue)`
  width: 280px;
  height: 220px;
  right: 0;
  bottom: 6%;
  background: radial-gradient(circle, rgba(68, 120, 255, 0.46), rgba(68, 120, 255, 0));
  animation: ${ge} 14s ease-in-out infinite reverse;
`,Ta=t.div`
  position: relative;
  z-index: 1;
  display: grid;
  gap: 3px;
  margin-bottom: 12px;
`,Wa=t.span`
  color: rgba(255, 208, 148, 0.78);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`,Ya=t.p`
  margin: 0;
  max-width: 24ch;
  color: rgba(255, 255, 255, 0.88);
  font-size: 12px;
  line-height: 1.3;
`,Pa=t.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  align-items: start;
`,Xa=t.div`
  display: grid;
  gap: 8px;
`,Ba=t.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 34px minmax(98px, 0.78fr);
  gap: 8px;
  align-items: center;
  padding: 10px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr) 30px minmax(96px, 0.86fr);
  }
`,re=t.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 12px;
  border: 1px solid
    ${({$tone:a})=>{switch(a){case"blue":return"rgba(102, 156, 255, 0.24)";case"green":return"rgba(84, 219, 174, 0.24)";case"gold":default:return"rgba(255, 188, 97, 0.24)"}}};
  background:
    ${({$tone:a})=>{switch(a){case"blue":return"linear-gradient(180deg, rgba(55, 96, 176, 0.18), rgba(18, 27, 45, 0.74))";case"green":return"linear-gradient(180deg, rgba(28, 118, 89, 0.18), rgba(18, 27, 45, 0.74))";case"gold":default:return"linear-gradient(180deg, rgba(143, 102, 34, 0.18), rgba(18, 27, 45, 0.74))"}}};
  color: rgba(255, 255, 255, 0.92);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
`,Ha=t.div`
  position: relative;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(255, 188, 97, 0.36), rgba(88, 145, 255, 0.92));

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -2px;
    width: 10px;
    height: 10px;
    border-top: 2px solid rgba(88, 145, 255, 0.9);
    border-right: 2px solid rgba(88, 145, 255, 0.9);
    transform: translateY(-50%) rotate(45deg);
  }
`,Na=t.div`
  position: relative;
  overflow: hidden;
  display: grid;
  gap: 10px;
  padding: 18px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    radial-gradient(circle at top center, rgba(255, 188, 97, 0.16), transparent 34%),
    linear-gradient(180deg, rgba(13, 18, 31, 0.92), rgba(9, 12, 22, 0.96));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 24px 56px rgba(3, 9, 20, 0.24);
`,Da=t.span`
  color: rgba(255, 211, 148, 0.82);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`,_a=t.strong`
  color: rgba(255, 255, 255, 0.96);
  font-size: 18px;
  line-height: 1.05;
`,qa=t.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.66);
  font-size: 11px;
  line-height: 1.3;
`,Aa=t.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`,ie=t.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.78);
  font-size: 11px;
  line-height: 1.3;
`,Ga=t.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
`,Ka=t.div`
  display: grid;
  gap: 2px;
  padding: 8px 10px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);

  strong {
    color: rgba(255, 255, 255, 0.96);
    font-size: 14px;
    line-height: 1.2;
  }

  span {
    color: rgba(255, 255, 255, 0.6);
    font-size: 10px;
    line-height: 1.25;
  }
`;t.div`
  position: relative;
  min-height: 346px;
  z-index: 1;
  animation: ${ka} 12.6s ease-in-out infinite;
  transform-style: preserve-3d;
`;t.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  min-height: 260px;
`;t.div`
  position: relative;
  overflow: hidden;
  padding: 14px 14px 16px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), transparent 46%, rgba(255, 255, 255, 0.02));
    pointer-events: none;
  }
`;t.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
`;t.strong`
  display: block;
  color: rgba(255, 255, 255, 0.94);
  font-size: 13px;
  font-weight: 700;
`;t.span`
  display: block;
  margin-top: 2px;
  color: rgba(255, 255, 255, 0.56);
  font-size: 11px;
`;t.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  height: 28px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(255, 186, 94, 0.14);
  border: 1px solid rgba(255, 186, 94, 0.22);
  color: #ffd59d;
  font-size: 11px;
  font-weight: 700;
  animation: ${Sa} 1.8s ease-in-out infinite;
`;t.div`
  display: grid;
  gap: 10px;
`;t.div`
  position: relative;
  overflow: hidden;
  height: 42px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(10, 15, 28, 0.7);
`;t.div`
  position: absolute;
  inset: 0 auto 0 0;
  width: ${({$width:a})=>`${a}%`};
  border-radius: inherit;
  transform-origin: left center;
  background: ${({$tone:a})=>{switch(a){case"blue":return"linear-gradient(90deg, rgba(72, 129, 255, 0.18), rgba(108, 183, 255, 0.62))";case"green":return"linear-gradient(90deg, rgba(42, 189, 141, 0.18), rgba(88, 227, 178, 0.62))";case"gold":default:return"linear-gradient(90deg, rgba(255, 184, 87, 0.16), rgba(255, 214, 144, 0.62))"}}};
  animation: ${$a} 1.6s ease-in-out infinite;
  animation-delay: ${({$delay:a})=>`${a}s`};
`;t.div`
  --beam-width: ${({$width:a})=>`${a}px`};
  position: absolute;
  width: ${({$width:a})=>`${a}px`};
  height: 4px;
  border-radius: 999px;
  transform: rotate(${({$rotate:a})=>`${a}deg`});
  transform-origin: left center;
  background: linear-gradient(90deg, rgba(255, 188, 97, 0.08), rgba(87, 147, 255, 0.84), rgba(255, 188, 97, 0.08));
  background-size: 200% 100%;
  animation: ${Va} ${({$duration:a})=>`${a}s`} ease-in-out infinite;
  animation-delay: ${({$delay:a})=>`${a}s`};
  pointer-events: none;
  opacity: 0.44;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 220, 168, 1), rgba(255, 184, 87, 0.2));
    box-shadow: 0 0 18px rgba(255, 205, 126, 0.56);
    transform: translateY(-50%);
    animation: ${za} ${({$duration:a})=>`${Math.max(a-.4,1.2)}s`} linear infinite;
    animation-delay: ${({$delay:a})=>`${a*.5}s`};
  }
`;t.div`
  position: absolute;
  width: ${({$size:a})=>`${a}px`};
  height: ${({$size:a})=>`${a}px`};
  pointer-events: none;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    border-radius: 50%;
  }

  &::before {
    inset: 0;
    border: 1px solid rgba(98, 160, 255, 0.3);
    box-shadow: 0 0 20px rgba(98, 160, 255, 0.14);
    animation: ${Ca} ${({$duration:a})=>`${a}s`} ease-out infinite;
    animation-delay: ${({$delay:a})=>`${a}s`};
  }

  &::after {
    width: 10px;
    height: 10px;
    background: radial-gradient(circle, rgba(255, 220, 168, 1), rgba(255, 178, 80, 0.2));
    box-shadow: 0 0 18px rgba(255, 200, 120, 0.58);
    animation: ${La} ${({$duration:a})=>`${Math.max(a-.4,1.1)}s`} ease-in-out infinite;
    animation-delay: ${({$delay:a})=>`${(a*.5).toFixed(2)}s`};
  }
`;t.div`
  --move-one-x: ${({$x1:a})=>`${a}px`};
  --move-one-y: ${({$y1:a})=>`${a}px`};
  --move-two-x: ${({$x2:a})=>`${a}px`};
  --move-two-y: ${({$y2:a})=>`${a}px`};
  --move-three-x: ${({$x3:a})=>`${a}px`};
  --move-three-y: ${({$y3:a})=>`${a}px`};
  --rotate-one: ${({$r1:a})=>`${a}deg`};
  --rotate-two: ${({$r2:a})=>`${a}deg`};
  --rotate-three: ${({$r3:a})=>`${a}deg`};
  position: absolute;
  overflow: hidden;
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(12, 16, 28, 0.62);
  backdrop-filter: blur(18px);
  box-shadow:
    0 22px 44px rgba(3, 9, 20, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: ${Fa} ${({$duration:a})=>`${a}s`} cubic-bezier(0.42, 0.08, 0.58, 0.92) infinite alternate both;
  animation-delay: ${({$delay:a})=>`${a}s`};
  will-change: transform, opacity;

  &::after {
    content: '';
    position: absolute;
    top: -30%;
    bottom: -30%;
    width: 34%;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0));
    filter: blur(6px);
    animation: ${xe} ${({$duration:a})=>`${Math.max(a-.4,1.4)}s`} linear infinite;
    animation-delay: ${({$delay:a})=>`${a}s`};
    pointer-events: none;
  }
`;t.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  color: #fff;
  background: ${({$tone:a})=>{switch(a){case"blue":return"linear-gradient(135deg, rgba(66, 132, 255, 0.88), rgba(92, 181, 255, 0.7))";case"green":return"linear-gradient(135deg, rgba(52, 211, 153, 0.88), rgba(96, 230, 188, 0.66))";case"violet":return"linear-gradient(135deg, rgba(117, 92, 255, 0.84), rgba(173, 110, 255, 0.66))";case"gold":default:return"linear-gradient(135deg, rgba(255, 188, 97, 0.92), rgba(255, 211, 136, 0.7))"}}}; 
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
  animation: ${Ma} 2.4s ease-in-out infinite;
`;t.div`
  display: grid;
  gap: 3px;
`;t.strong`
  color: rgba(255, 255, 255, 0.94);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
`;t.span`
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  line-height: 1.35;
`;const Ja=n`
  from {
    transform: translate3d(calc(-50% - (var(--lane-gap) / 2)), 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
`,Ua=n`
  0%, 100% {
    opacity: 0.24;
    transform: scaleX(0.92);
  }
  50% {
    opacity: 0.54;
    transform: scaleX(1);
  }
`,Oa=n`
  0%, 100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(0, -3px, 0);
  }
`,Za=n`
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-6px) scale(1.01);
  }
`,ne=n`
  0% {
    transform: translate(-50%, -50%) scale(0.88);
    opacity: 0.18;
  }
  70% {
    transform: translate(-50%, -50%) scale(1.28);
    opacity: 0.48;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.42);
    opacity: 0;
  }
`,Qa=n`
  0%, 100% {
    transform: translateY(0);
    border-color: rgba(255, 255, 255, 0.08);
  }
  50% {
    transform: translateY(-3px);
    border-color: rgba(255, 188, 97, 0.18);
  }
`,et=n`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
`;t.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(220px, 0.88fr);
  gap: 18px;
  min-height: 344px;
`;t.div`
  display: grid;
  gap: 14px;
  align-content: start;
`;t.div`
  position: relative;
  overflow: hidden;
  padding: 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    linear-gradient(180deg, rgba(16, 21, 36, 0.78), rgba(10, 14, 24, 0.84)),
    radial-gradient(circle at left center, rgba(255, 188, 97, 0.08), transparent 44%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  animation: ${Oa} 6.2s ease-in-out infinite;
  will-change: transform;

  &::before {
    content: '';
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 12px;
    height: 1px;
    background: linear-gradient(90deg, rgba(255, 188, 97, 0), rgba(255, 188, 97, 0.36), rgba(71, 133, 255, 0));
    animation: ${Ua} 3.4s ease-in-out infinite;
    pointer-events: none;
  }
`;t.div`
  display: grid;
  gap: 3px;
  margin-bottom: 12px;
`;t.span`
  color: rgba(255, 211, 148, 0.86);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;t.span`
  color: rgba(255, 255, 255, 0.56);
  font-size: 12px;
  line-height: 1.4;
`;t.div`
  position: relative;
  overflow: hidden;
  border-radius: 16px;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 40px;
    z-index: 2;
    pointer-events: none;
  }

  &::before {
    left: 0;
    background: linear-gradient(90deg, rgba(10, 14, 24, 0.94), rgba(10, 14, 24, 0));
  }

  &::after {
    right: 0;
    background: linear-gradient(270deg, rgba(10, 14, 24, 0.94), rgba(10, 14, 24, 0));
  }
`;t.div`
  --lane-gap: 12px;
  display: flex;
  gap: var(--lane-gap);
  width: max-content;
  transform: translate3d(calc(-50% - (var(--lane-gap) / 2)), 0, 0);
  animation: ${Ja} ${({$duration:a})=>`${a}s`} linear infinite;
  animation-delay: ${({$delay:a})=>`${a}s`};
  will-change: transform;
`;t.div`
  display: flex;
  flex-shrink: 0;
  gap: 12px;
`;t.div`
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 12px;
  align-items: center;
  min-width: 188px;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(18px);
  box-shadow:
    0 16px 32px rgba(3, 9, 20, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  animation: ${et} 3.6s ease-in-out infinite;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0));
    transform: translateX(-120%);
    animation: ${xe} 6.8s linear infinite;
    pointer-events: none;
  }
`;t.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  color: #fff;
  background: ${({$tone:a})=>{switch(a){case"blue":return"linear-gradient(135deg, rgba(66, 132, 255, 0.92), rgba(92, 181, 255, 0.72))";case"green":return"linear-gradient(135deg, rgba(52, 211, 153, 0.92), rgba(96, 230, 188, 0.68))";case"violet":return"linear-gradient(135deg, rgba(117, 92, 255, 0.88), rgba(173, 110, 255, 0.68))";case"gold":default:return"linear-gradient(135deg, rgba(255, 188, 97, 0.94), rgba(255, 211, 136, 0.72))"}}};
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
`;t.div`
  display: grid;
  gap: 2px;
`;t.strong`
  color: rgba(255, 255, 255, 0.94);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
`;t.span`
  color: rgba(255, 255, 255, 0.58);
  font-size: 11px;
  line-height: 1.35;
`;t.div`
  position: relative;
  overflow: hidden;
  display: grid;
  align-content: start;
  gap: 16px;
  padding: 18px;
  border-radius: 22px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    radial-gradient(circle at 50% 28%, rgba(255, 186, 94, 0.12), transparent 34%),
    linear-gradient(180deg, rgba(13, 18, 31, 0.86), rgba(9, 12, 22, 0.92));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 24px 56px rgba(3, 9, 20, 0.24);
  animation: ${Za} 8.6s ease-in-out infinite;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 42%;
    border-radius: 50%;
    pointer-events: none;
  }

  &::before {
    width: 112px;
    height: 112px;
    border: 1px solid rgba(255, 188, 97, 0.14);
    animation: ${ne} 4.8s ease-out infinite;
  }

  &::after {
    width: 152px;
    height: 152px;
    border: 1px solid rgba(76, 134, 255, 0.12);
    animation: ${ne} 5.8s ease-out infinite;
    animation-delay: 1.1s;
  }
`;t.span`
  position: relative;
  z-index: 1;
  color: rgba(255, 211, 148, 0.82);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;t.p`
  position: relative;
  z-index: 1;
  margin: 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: 15px;
  line-height: 1.5;
`;t.div`
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  gap: 4px;
  min-height: 116px;
  padding: 18px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(16px);
  text-align: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
`;t.strong`
  color: rgba(255, 255, 255, 0.96);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
`;t.span`
  color: rgba(255, 255, 255, 0.58);
  font-size: 12px;
  line-height: 1.4;
`;t.div`
  position: relative;
  z-index: 1;
  display: grid;
  gap: 10px;
`;t.div`
  display: grid;
  gap: 2px;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  animation: ${Qa} 3.8s ease-in-out infinite;
  animation-delay: ${({$delay:a})=>`${a}s`};
`;t.strong`
  color: rgba(255, 255, 255, 0.95);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.2;
`;t.span`
  color: rgba(255, 255, 255, 0.58);
  font-size: 12px;
  line-height: 1.35;
`;const p={eyebrow:"Lead Flow",title:"Website, Ads und Calls gehen direkt in den CRM-Flow.",lanes:[{source:"Website",target:"Lead",tone:"gold"},{source:"Ads",target:"Lead",tone:"blue"},{source:"Calls",target:"Lead",tone:"green"}],routerEyebrow:"CRM Hub",routerTitle:"CRM Router",routerMeta:"Capture, Routing und Rueckmeldung.",miniMeta:["1-2h Antwort","Live in CRM"],stats:[{value:"1-2h",label:"Response"},{value:"Live",label:"Assigned in CRM"}]},at=()=>{const{t:a}=de();return e.jsxs(Ea,{"aria-hidden":"true",children:[e.jsx(Ia,{}),e.jsx(Ra,{}),e.jsxs(Ta,{children:[e.jsx(Wa,{children:a("contact.visual.eyebrow",{defaultValue:p.eyebrow})}),e.jsx(Ya,{children:a("contact.visual.title",{defaultValue:p.title})})]}),e.jsxs(Pa,{children:[e.jsx(Xa,{children:p.lanes.map((c,u)=>e.jsxs(Ba,{children:[e.jsx(re,{$tone:c.tone,children:a(`contact.visual.lanes.${u}.source`,{defaultValue:c.source})}),e.jsx(Ha,{}),e.jsx(re,{children:a(`contact.visual.lanes.${u}.target`,{defaultValue:c.target})})]},c.source))}),e.jsxs(Na,{children:[e.jsx(Da,{children:a("contact.visual.routerEyebrow",{defaultValue:p.routerEyebrow})}),e.jsx(_a,{children:a("contact.visual.routerTitle",{defaultValue:p.routerTitle})}),e.jsx(qa,{children:a("contact.visual.routerMeta",{defaultValue:p.routerMeta})}),e.jsxs(Aa,{children:[e.jsxs(ie,{children:[e.jsx(Fe,{}),a("contact.visual.miniMeta.0",{defaultValue:p.miniMeta[0]})]}),e.jsxs(ie,{children:[e.jsx(C,{}),a("contact.visual.miniMeta.1",{defaultValue:p.miniMeta[1]})]})]}),e.jsx(Ga,{children:p.stats.map((c,u)=>e.jsxs(Ka,{children:[e.jsx("strong",{children:a(`contact.visual.stats.${u}.value`,{defaultValue:c.value})}),e.jsx("span",{children:a(`contact.visual.stats.${u}.label`,{defaultValue:c.label})})]},c.label))})]})]})]})},oe={hidden:{opacity:0,y:20},show:{opacity:1,y:0}},i={headline:"Erzaehlen Sie uns von Ihrem Projekt",responseTime:"Durchschnittliche Antwortzeit: 1-2h",subtitle:"Kurz beschreiben, was Sie planen. Sie erhalten schnell eine Ersteinschaetzung und den nächsten Schritt.",quickContacts:"Direkter Kontakt",responseNote:"Antwort meist innerhalb von 1-2 Stunden",formTitle:"Projektanfrage",nextStepsTitle:"So geht es weiter",nextStepsLead:"Nach Ihrer Anfrage sehen Sie sofort, wie der erste Kontakt, die Priorisierung und die Rueckmeldung organisiert sind.",labels:{name:"Ihr Name",business:"Unternehmen",email:"E-Mail",phone:"Telefon optional",website:"Website optional",service:"Gewünschte Leistung",message:"Projekt oder Ziel"},submitLoading:"Wird gesendet...",submitSuccess:"Vielen Dank. Ihre Anfrage wurde erfolgreich versendet.",submitError:"Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",contactMeta:{email:"Projektanfragen per E-Mail",phone:"Kurzes Erstgespraech oder Rueckruf"},trustItems:["Direkte Kommunikation","Klare Ersteinschaetzung","Schnelle Rueckmeldung"],nextSteps:["Ihre Anfrage landet direkt im Intake-Flow.","Wir melden uns meist innerhalb von 1-2 Stunden zurueck.","Sie erhalten einen klaren nächsten Schritt statt langer Rückfragen."]},se=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,tt={linkedin:Je,facebook:Ke,instagram:Ge,youtube:Ae},it=()=>{const{t:a}=de(),c=Me(),u=Ee(),B=o.useRef(!1),l=c.state,S=(l==null?void 0:l.prefillNeed)||"",g=Ie(),[s,be]=o.useState(1),[me,he]=o.useState(1),[f,H]=o.useState(""),[v,N]=o.useState(""),[w,D]=o.useState(""),[L,_]=o.useState(""),[F,M]=o.useState((l==null?void 0:l.prefillService)==="aiMusic"?"KI-Songs & Jingles":"Website erstellen lassen"),[V,E]=o.useState(S),[I,q]=o.useState(""),[A,G]=o.useState(""),[y,R]=o.useState(!1),[fe,K]=o.useState(!1),[ve,j]=o.useState(!1),[we,k]=o.useState("");o.useEffect(()=>{S&&E(S),l!=null&&l.prefillService&&M(l.prefillService==="aiMusic"?"KI-Songs & Jingles":"Website erstellen lassen")},[S,l==null?void 0:l.prefillService]);const T=r=>{he(r>s?1:-1),j(!1),k(""),be(r)},ye=()=>["/.netlify/functions/contact","/api/contact"],je=async r=>{var U;if(r.preventDefault(),y)return;const d=!!V.trim(),J=!!(f.trim()&&v.trim()&&se.test(w.trim())),ke=d?f.trim()?v.trim()?se.test(w.trim())?"":"contact-email":"contact-business":"contact-name":"contact-message";if(s===1&&!d||s===2&&!J){j(!0),k(g.required),(U=document.getElementById(ke))==null||U.focus();return}if(s<3){T(s+1);return}if(!d||!J){T(d?2:1),j(!0),k(g.required);return}if(K(!1),j(!1),k(""),R(!0),A.trim()){R(!1);return}try{const z=crypto.randomUUID(),$e=JSON.stringify({name:f.trim(),business:v.trim(),email:w.trim(),phone:L.trim(),service:F.trim(),message:V.trim(),website:I.trim(),attribution:Oe(),conversionId:z}),Se=ye();let x=null;for(const Ve of Se)if(x=await fetch(Ve,{method:"POST",headers:{"Content-Type":"application/json"},body:$e}),x.ok||x.status!==404)break;if(!x||!x.ok)throw new Error(`Request failed with status ${(x==null?void 0:x.status)??"unknown"}`);H(""),N(""),D(""),_(""),M("Website erstellen lassen"),E(""),q(""),G(""),K(!0),Q("generate_lead",{lead_source:"contact_form",form_id:"contact-form",page_location:window.location.href},z),u("/danke",{replace:!0,state:{confirmedSubmission:!0}})}catch(z){console.error("Contact form submit failed",z),j(!0),k(a("contact.form.error",{defaultValue:i.submitError}))}finally{R(!1)}};return e.jsx(Qe,{children:e.jsxs(Re,{children:[e.jsx(ea,{initial:"hidden",animate:"show",variants:oe,transition:{duration:.62,ease:O},children:e.jsx(aa,{children:e.jsxs(ta,{children:[e.jsxs(ra,{children:[e.jsxs(oa,{children:[e.jsx(Te,{}),e.jsx("span",{children:a("contact.responseTime",{defaultValue:i.responseTime})})]}),e.jsx(sa,{children:e.jsx(We,{text:a("contact.h1",{defaultValue:i.headline}),durationMs:2200,storageKey:"kontakt_h1_once"})}),e.jsx(la,{children:a("contact.subtitle",{defaultValue:i.subtitle})})]}),e.jsxs(ia,{children:[e.jsxs(ca,{id:"contact-form",onSubmit:je,onFocusCapture:()=>{B.current||(B.current=!0,Q("form_start",{lead_source:"contact_form",form_id:"contact-form",page_location:window.location.href}))},noValidate:!0,children:[e.jsx(P,{children:"VS Web Studio"}),e.jsx(ae,{children:a("contact.form.title",{defaultValue:i.formTitle})}),e.jsxs(pa,{"aria-hidden":"true",children:[e.jsx("label",{htmlFor:"contact-website",children:"Website"}),e.jsx("input",{id:"contact-website",type:"text",name:"website",value:A,onChange:r=>G(r.target.value),tabIndex:-1,autoComplete:"off"})]}),e.jsx(Ye,{step:s,total:3,direction:me,title:s===1?g.project:s===2?g.contact:g.review,children:s===1?e.jsxs(e.Fragment,{children:[e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-service",children:a("contact.form.labels.service",{defaultValue:i.labels.service})}),e.jsxs(h,{children:[e.jsx(Pe,{}),e.jsxs("select",{id:"contact-service",name:"service",value:F,onChange:r=>M(r.target.value),"aria-label":a("contact.form.labels.service",{defaultValue:i.labels.service}),children:[e.jsx("option",{children:"Website erstellen lassen"}),e.jsx("option",{children:"Landingpage"}),e.jsx("option",{children:"SEO-Grundstruktur"}),e.jsx("option",{children:"Lead-System"}),e.jsx("option",{children:"Website modernisieren"}),e.jsx("option",{value:"KI-Songs & Jingles",children:a("home.configurator.options.service.aiMusic",{defaultValue:"KI-Songs & Jingles"})}),e.jsx("option",{children:"Sonstiges"})]})]})]}),e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-visible-website",children:a("contact.form.labels.website",{defaultValue:i.labels.website})}),e.jsxs(h,{children:[e.jsx(Xe,{}),e.jsx("input",{id:"contact-visible-website",type:"url",name:"visibleWebsite",value:I,onChange:r=>q(r.target.value),placeholder:"https://","aria-label":a("contact.form.labels.website",{defaultValue:i.labels.website}),autoComplete:"url"})]})]}),e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-message",children:a("contact.form.labels.message",{defaultValue:i.labels.message})}),e.jsxs(h,{children:[e.jsx(Be,{}),e.jsx("textarea",{id:"contact-message",name:"message",placeholder:a("contact.form.need",{defaultValue:i.labels.message}),value:V,onChange:r=>E(r.target.value),"aria-label":a("contact.form.labels.message",{defaultValue:i.labels.message}),required:!0})]})]})]}):s===2?e.jsxs(e.Fragment,{children:[e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-name",children:a("contact.form.labels.name",{defaultValue:i.labels.name})}),e.jsxs(h,{children:[e.jsx(He,{}),e.jsx("input",{id:"contact-name",type:"text",name:"name",autoComplete:"name",value:f,onChange:r=>H(r.target.value),placeholder:a("contact.form.name",{defaultValue:i.labels.name}),"aria-label":a("contact.form.labels.name",{defaultValue:i.labels.name}),required:!0})]})]}),e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-business",children:a("contact.form.labels.business",{defaultValue:i.labels.business})}),e.jsxs(h,{children:[e.jsx(Ne,{}),e.jsx("input",{id:"contact-business",type:"text",name:"business",autoComplete:"organization",value:v,onChange:r=>N(r.target.value),placeholder:a("contact.form.business",{defaultValue:i.labels.business}),"aria-label":a("contact.form.labels.business",{defaultValue:i.labels.business}),required:!0})]})]}),e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-email",children:a("contact.form.labels.email",{defaultValue:i.labels.email})}),e.jsxs(h,{children:[e.jsx(C,{}),e.jsx("input",{id:"contact-email",type:"email",name:"email",value:w,onChange:r=>D(r.target.value),placeholder:a("contact.form.email",{defaultValue:i.labels.email}),"aria-label":a("contact.form.labels.email",{defaultValue:i.labels.email}),autoComplete:"email",required:!0})]})]}),e.jsxs(b,{children:[e.jsx(m,{htmlFor:"contact-phone",children:a("contact.form.labels.phone",{defaultValue:i.labels.phone})}),e.jsxs(h,{children:[e.jsx(Z,{}),e.jsx("input",{id:"contact-phone",type:"tel",name:"phone",value:L,onChange:r=>_(r.target.value),placeholder:a("contact.form.phone",{defaultValue:i.labels.phone}),"aria-label":a("contact.form.labels.phone",{defaultValue:i.labels.phone}),autoComplete:"tel"})]})]})]}):e.jsx(De,{children:[["service",F],["website",I],["message",V],["name",f],["business",v],["email",w],["phone",L]].filter(([,r])=>r.trim()).map(([r,d])=>e.jsxs("div",{children:[e.jsx("dt",{children:a("contact.form.labels."+r,{defaultValue:i.labels[r]})}),e.jsx("dd",{children:d})]},r))})}),fe?e.jsx(te,{$tone:"success",role:"status","aria-live":"polite",children:a("contact.form.success",{defaultValue:i.submitSuccess})}):null,ve?e.jsx(te,{$tone:"error",role:"alert",children:we||a("contact.form.error",{defaultValue:i.submitError})}):null,e.jsxs(_e,{children:[s>1&&e.jsxs(W,{className:"wizard-back",type:"button",disabled:y,onClick:()=>T(s-1),children:["← ",g.back]}),s<3?e.jsxs(W,{type:"submit",children:[s===2?g.review:g.next," →"]}):e.jsxs(W,{type:"submit",disabled:y,"aria-busy":y,children:[e.jsx(C,{}),y?a("contact.form.submitLoading",{defaultValue:i.submitLoading}):a("contact.form.submit",{defaultValue:"Projekt anfragen"})]})]})]}),e.jsx(na,{children:e.jsx(at,{})})]})]})})}),e.jsx(ma,{initial:"hidden",whileInView:"show",viewport:{once:!0,amount:.18},variants:oe,transition:{duration:.52,ease:O},children:e.jsxs(ha,{children:[e.jsxs(ee,{children:[e.jsx(P,{children:"VS Web Studio"}),e.jsx(ae,{children:a("contact.quickContacts",{defaultValue:i.quickContacts})}),e.jsxs(ga,{children:[e.jsx(qe,{}),e.jsx("span",{children:a("contact.responseNote",{defaultValue:i.responseNote})})]}),e.jsxs(xa,{children:[e.jsxs(Y,{href:$.emailHref,children:[e.jsx(C,{}),e.jsxs("div",{children:[e.jsx("strong",{children:$.email}),e.jsx("span",{children:a("contact.contactMeta.email",{defaultValue:i.contactMeta.email})})]})]}),e.jsxs(Y,{href:$.phoneHref,children:[e.jsx(Z,{}),e.jsxs("div",{children:[e.jsx("strong",{children:$.phone}),e.jsx("span",{children:a("contact.contactMeta.phone",{defaultValue:i.contactMeta.phone})})]})]}),$.socialLinks.map(r=>{const d=tt[r.id];return e.jsxs(Y,{href:r.url,target:"_blank",rel:"me noopener noreferrer",children:[e.jsx(d,{}),e.jsxs("div",{children:[e.jsx("strong",{children:r.label}),e.jsx("span",{children:"VS Web Studio"})]})]},r.id)})]}),e.jsx(ua,{children:i.trustItems.map((r,d)=>e.jsxs(ba,{children:[e.jsx(Ue,{}),a(`contact.trustItems.${d}`,{defaultValue:r})]},r))})]}),e.jsxs(ee,{children:[e.jsx(fa,{children:a("contact.nextStepsEyebrow",{defaultValue:"Lead Intake"})}),e.jsx(va,{children:a("contact.nextStepsTitle",{defaultValue:i.nextStepsTitle})}),e.jsx(wa,{children:a("contact.nextStepsLead",{defaultValue:i.nextStepsLead})}),e.jsx(ya,{children:i.nextSteps.map((r,d)=>e.jsxs(ja,{children:[e.jsxs("span",{children:["0",d+1]}),e.jsx("p",{children:a(`contact.nextSteps.${d}`,{defaultValue:r})})]},r))})]})]})})]})})};export{it as default};
