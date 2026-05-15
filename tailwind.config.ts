import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink:'#0B0B12', lime:'#C6FF3D', magenta:'#FF3DAA', cyan:'#3DE8FF', sun:'#FFB23D' }, fontFamily:{ display:['Bricolage Grotesque','sans-serif'], body:['Inter Tight','sans-serif'], mono:['JetBrains Mono','monospace'] } } },
  plugins: []
};
export default config;
