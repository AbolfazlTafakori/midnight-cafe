/**
 * WeatherLayer — 12 Unique Animated Night Atmospheres & 2D Motion-Graphics Weather
 * Midnight Cafe (کافه نیمه‌شب)
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { resolveNightThemeKey } from '../../data/nightThemes';

const WeatherLayer = React.memo(function WeatherLayer({ theme = null, weather = 'clear', isDark = true, className = '' }) {
  const activeTheme = resolveNightThemeKey(theme, weather);

  const seeds = useMemo(() => {
    return Array.from({ length: 38 }).map((_, i) => ({
      id: i,
      x: ((i * 29 + 7) % 98) + 1,
      y: ((i * 19 + 11) % 88) + 4,
      delay: (i * 0.27) % 3.8,
      duration: 1.6 + (i % 6) * 0.45,
      size: 1.8 + (i % 4) * 1.1,
      drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 14))
    }));
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}>
      {/* 1. TWILIGHT DUSK — Drifting Rose-Gold Sunset Clouds & Gentle Warm Stars */}
      {activeTheme === 'twilight_dusk' && (
        <div className="relative w-full h-full">
          <motion.div
            animate={{ x: ['-8%', '10%', '-8%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-6 left-10 w-52 h-14 rounded-full bg-rose-300/20 blur-xl"
          />
          <motion.div
            animate={{ x: ['12%', '-10%', '12%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-14 right-16 w-64 h-16 rounded-full bg-amber-300/20 blur-xl"
          />
          <svg className="w-full h-full">
            {seeds.slice(0, 12).map((p) => (
              <motion.circle
                key={p.id}
                cx={`${p.x}%`}
                cy={`${(p.y * 0.45) + 4}%`}
                r={p.size * 0.7}
                fill="#FDE68A"
                animate={{ opacity: [0.15, 0.85, 0.15] }}
                transition={{ duration: 2.5 + p.delay, repeat: Infinity, delay: p.delay }}
              />
            ))}
          </svg>
        </div>
      )}

      {/* 2. AUTUMN RAIN — Diagonal Rain Streaks + Drifting Orange Autumn Leaves */}
      {activeTheme === 'autumn_rain' && (
        <svg className="w-full h-full">
          {seeds.map((p) => (
            <motion.line
              key={`rain-${p.id}`}
              x1={`${p.x}%`}
              y1="-10%"
              x2={`${p.x - 3}%`}
              y2="110%"
              stroke={isDark ? '#60A5FA' : '#2563EB'}
              strokeWidth="1.7"
              strokeLinecap="round"
              animate={{ y: ['-10%', '110%'], opacity: [0, 0.65, 0] }}
              transition={{ duration: 0.7 + (p.id % 5) * 0.12, repeat: Infinity, delay: p.delay, ease: 'linear' }}
            />
          ))}
          {seeds.slice(0, 8).map((p) => (
            <motion.ellipse
              key={`leaf-${p.id}`}
              cx={`${p.x}%`}
              cy="-5%"
              rx="4.5"
              ry="2.5"
              fill={p.id % 2 === 0 ? '#F97316' : '#EA580C'}
              animate={{
                y: ['-5%', '105%'],
                x: [0, p.drift * 1.4, -p.drift * 0.8],
                rotate: [0, 180, 360],
                opacity: [0, 0.9, 0]
              }}
              transition={{ duration: 4.5 + p.delay, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      )}

      {/* 3. NEON FOG — Slow Layered Mist Banks + Glowing Cyan & Magenta Fog Shimmer */}
      {activeTheme === 'neon_fog' && (
        <div className="relative w-full h-full">
          <motion.div
            className="absolute -inset-12 bg-gradient-to-r from-cyan-500/15 via-slate-300/20 to-fuchsia-500/15 blur-2xl"
            animate={{ x: ['-16%', '16%', '-16%'], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-teal-400/20 via-slate-400/20 to-transparent blur-xl"
            animate={{ x: ['10%', '-10%', '10%'], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      )}

      {/* 4. THUNDERSTORM — Heavy Angled Rain + Lightning Flash */}
      {activeTheme === 'thunderstorm' && (
        <div className="relative w-full h-full">
          <motion.div
            className="absolute inset-0 bg-cyan-100 mix-blend-overlay"
            animate={{ opacity: [0, 0, 0.78, 0, 0.45, 0, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 2.8, times: [0, 0.58, 0.6, 0.63, 0.66, 0.7, 1] }}
          />
          <svg className="w-full h-full">
            {seeds.map((p) => (
              <motion.line
                key={p.id}
                x1={`${p.x}%`}
                y1="-10%"
                x2={`${p.x - 6}%`}
                y2="110%"
                stroke={isDark ? '#93C5FD' : '#1D4ED8'}
                strokeWidth="2.1"
                strokeLinecap="round"
                animate={{ y: ['-10%', '110%'], opacity: [0, 0.78, 0] }}
                transition={{ duration: 0.58 + (p.id % 4) * 0.1, repeat: Infinity, delay: p.delay, ease: 'linear' }}
              />
            ))}
          </svg>
        </div>
      )}

      {/* 5. FIREFLY MOON — Luminous Pale-Gold Moon + Floating Blinking Golden Fireflies */}
      {activeTheme === 'firefly_moon' && (
        <svg className="w-full h-full">
          <circle cx="82%" cy="24%" r="30" fill="#FEF3C7" opacity="0.22" />
          <circle cx="82%" cy="24%" r="21" fill="#FEF9C3" opacity="0.92" />
          <circle cx="80%" cy="21%" r="4" fill="#FDE047" opacity="0.45" />
          <circle cx="84%" cy="27%" r="3" fill="#FDE047" opacity="0.35" />
          {seeds.slice(0, 18).map((p) => (
            <motion.circle
              key={p.id}
              cx={`${p.x}%`}
              cy={`${p.y}%`}
              r={2.2 + (p.id % 2)}
              fill="#FDE047"
              animate={{
                opacity: [0.1, 1, 0.2],
                x: [0, p.drift, -p.drift * 0.6, 0],
                y: [0, -12, 8, 0]
              }}
              transition={{ duration: 3.2 + p.delay, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      )}

      {/* 6. WINDY LEAVES — Sweeping Wind Gust Streaks + Tumbling Maple/Autumn Leaves */}
      {activeTheme === 'windy_leaves' && (
        <svg className="w-full h-full">
          {[18, 38, 62].map((yPos, idx) => (
            <motion.path
              key={`gust-${idx}`}
              d={`M -100 ${yPos * 3} Q 250 ${yPos * 3 - 20} 600 ${yPos * 3 + 10}`}
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.8"
              strokeDasharray="36 24"
              animate={{ x: [-120, 420], opacity: [0, 0.5, 0] }}
              transition={{ duration: 2.6 + idx * 0.6, repeat: Infinity, delay: idx * 0.8, ease: 'linear' }}
            />
          ))}
          {seeds.slice(0, 18).map((p) => (
            <motion.path
              key={`maple-${p.id}`}
              d="M0,-5 L4,0 L0,5 L-4,0 Z"
              fill={p.id % 3 === 0 ? '#EF4444' : p.id % 3 === 1 ? '#F97316' : '#F59E0B'}
              initial={{ x: -20, y: p.y * 3 }}
              animate={{
                x: ['-10%', '115%'],
                y: [p.y * 2.6, p.y * 2.6 + p.drift * 2, p.y * 2.6 - p.drift],
                rotate: [0, 360]
              }}
              transition={{ duration: 3.2 + (p.id % 4) * 0.6, repeat: Infinity, delay: p.delay, ease: 'linear' }}
            />
          ))}
        </svg>
      )}

      {/* 7. COZY SNOW — Soft Multi-Depth Drifting Snowflakes + Frosted Corner Tint */}
      {activeTheme === 'cozy_snow' && (
        <div className="relative w-full h-full">
          <div className="absolute inset-0 shadow-[inset_0_0_45px_rgba(186,230,253,0.22)]" />
          <svg className="w-full h-full">
            {seeds.slice(0, 28).map((p) => (
              <motion.circle
                key={p.id}
                cx={`${p.x}%`}
                cy="-5%"
                r={p.size}
                fill="#FFFFFF"
                animate={{
                  y: ['-5%', '108%'],
                  x: [0, p.drift, -p.drift * 0.5],
                  opacity: [0, 0.9, 0.25]
                }}
                transition={{ duration: 4.2 + (p.id % 4) * 0.9, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
              />
            ))}
          </svg>
        </div>
      )}

      {/* 8. ICY BLIZZARD — Intense Angled Wind-Blown Snow Flurry + Frost Edge */}
      {activeTheme === 'icy_blizzard' && (
        <div className="relative w-full h-full">
          <div className="absolute inset-0 shadow-[inset_0_0_70px_rgba(125,211,252,0.38)]" />
          <svg className="w-full h-full">
            {seeds.map((p) => (
              <motion.circle
                key={p.id}
                cx={`${p.x}%`}
                cy="-6%"
                r={p.size * 0.95}
                fill="#E0F2FE"
                animate={{
                  y: ['-6%', '112%'],
                  x: [40, -140],
                  opacity: [0, 0.95, 0.3]
                }}
                transition={{ duration: 1.5 + (p.id % 4) * 0.35, repeat: Infinity, delay: p.delay, ease: 'linear' }}
              />
            ))}
          </svg>
        </div>
      )}

      {/* 9. AURORA NIGHT — Flowing Translucent Northern Lights Ribbons + Stars */}
      {activeTheme === 'aurora_night' && (
        <div className="relative w-full h-full">
          <motion.div
            animate={{ x: ['-12%', '12%', '-12%'], scaleY: [0.95, 1.12, 0.95], opacity: [0.45, 0.78, 0.45] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-8 -left-10 right-0 h-44 bg-gradient-to-r from-emerald-400/35 via-teal-300/45 to-violet-500/35 blur-2xl rounded-full"
          />
          <motion.div
            animate={{ x: ['14%', '-14%', '14%'], opacity: [0.3, 0.65, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-6 left-12 right-8 h-28 bg-gradient-to-r from-cyan-400/25 via-emerald-300/40 to-fuchsia-400/25 blur-xl rounded-full"
          />
          <svg className="w-full h-full">
            {seeds.slice(0, 18).map((p) => (
              <motion.circle
                key={p.id}
                cx={`${p.x}%`}
                cy={`${p.y * 0.75}%`}
                r={1.6}
                fill="#F8FAFC"
                animate={{ opacity: [0.2, 0.95, 0.2] }}
                transition={{ duration: 2 + p.delay, repeat: Infinity, delay: p.delay }}
              />
            ))}
          </svg>
        </div>
      )}

      {/* 10. METEOR SHOWER — Starfield + Diagonal Golden Shooting Stars */}
      {activeTheme === 'meteor_shower' && (
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="meteorTrailGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {seeds.slice(0, 18).map((p) => (
            <circle key={`star-${p.id}`} cx={`${p.x}%`} cy={`${p.y}%`} r="1.4" fill="#FEF3C7" opacity="0.65" />
          ))}
          {seeds.slice(0, 12).map((p) => (
            <motion.line
              key={`meteor-${p.id}`}
              x1={`${p.x}%`}
              y1="-8%"
              x2={`${p.x - 16}%`}
              y2="14%"
              stroke="url(#meteorTrailGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ x: [60, -240], y: [-20, 260], opacity: [0, 1, 0] }}
              transition={{ duration: 1.4 + (p.id % 3) * 0.4, repeat: Infinity, delay: p.delay * 1.3, ease: 'easeOut' }}
            />
          ))}
        </svg>
      )}

      {/* 11. LANTERN FESTIVAL — Rising Flickering Orange-Gold Paper Sky Lanterns */}
      {activeTheme === 'lantern_festival' && (
        <svg className="w-full h-full">
          {seeds.slice(0, 15).map((p) => (
            <motion.g
              key={`lantern-${p.id}`}
              animate={{
                y: [340, -60],
                x: [0, p.drift * 0.8, -p.drift * 0.5],
                opacity: [0, 0.95, 0.9, 0]
              }}
              transition={{ duration: 7 + (p.id % 4) * 1.4, repeat: Infinity, delay: p.delay * 1.4, ease: 'linear' }}
            >
              <circle cx={`${p.x}%`} cy="0" r={10 + (p.id % 3) * 3} fill="rgba(251, 146, 60, 0.25)" />
              <rect x={`${p.x}%`} y="-6" width="10" height="14" rx="3" fill="#FB923C" stroke="#FEF08A" strokeWidth="1" />
              <ellipse cx={`${p.x}%`} cy="6" rx="3" ry="2" fill="#FEF08A" />
            </motion.g>
          ))}
        </svg>
      )}

      {/* 12. MIDNIGHT FIREWORKS — Radial Colorful Geometric Finale Bursts */}
      {activeTheme === 'midnight_fireworks' && (
        <svg className="w-full h-full">
          {[
            { cx: '22%', cy: '30%', color: '#F472B6', delay: 0 },
            { cx: '76%', cy: '26%', color: '#38BDF8', delay: 1.1 },
            { cx: '52%', cy: '22%', color: '#FDE047', delay: 2.2 },
            { cx: '84%', cy: '44%', color: '#34D399', delay: 0.7 }
          ].map((fw, idx) => (
            <motion.g
              key={`fw-${idx}`}
              animate={{ scale: [0.15, 1.35], opacity: [0, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: fw.delay, ease: 'easeOut' }}
              style={{ originX: fw.cx, originY: fw.cy }}
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={`calc(${fw.cx} + ${Math.cos(rad) * 26}px)`}
                    cy={`calc(${fw.cy} + ${Math.sin(rad) * 26}px)`}
                    r="2.6"
                    fill={fw.color}
                  />
                );
              })}
              <circle cx={fw.cx} cy={fw.cy} r="3.5" fill="#FFFFFF" />
            </motion.g>
          ))}
          {seeds.slice(0, 16).map((p) => (
            <motion.circle
              key={`spark-${p.id}`}
              cx={`${p.x}%`}
              cy="-5%"
              r="1.8"
              fill={p.id % 2 === 0 ? '#FDE047' : '#F472B6'}
              animate={{ y: ['-5%', '105%'], opacity: [0, 0.9, 0] }}
              transition={{ duration: 3 + p.delay, repeat: Infinity, delay: p.delay }}
            />
          ))}
        </svg>
      )}
    </div>
  );
});

export default WeatherLayer;
