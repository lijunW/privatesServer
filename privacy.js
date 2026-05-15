const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHue": 42,
  "glassOpacity": 0.12,
  "blurStrength": 28,
  "density": 1,
  "motionIntensity": 1
}/*EDITMODE-END*/;

/* ===================================================================
   云啾 隐私政策 — 液态玻璃 × 通信体验
   独立页面
   =================================================================== */
const T = {
  darkBg: '#1a0f0a',
  woodBg: '#2c1810',
  woodLight: '#3d2218',
  brass: '#d4a462',
  brassLight: '#e8c48a',
  brassDark: '#b8894a',
  ink: '#f5ede0',
  inkMuted: '#a89888',
  inkDim: '#7a6a5a',
  surface: '#332018',
  surfaceRaised: '#3d281e',
  border: '#4a3226',
  signalGreen: '#4ade80',
  signalAmber: '#f59e0b',
  signalRed: '#ef4444',
  fontCJK: '"PingFang SC", "Noto Sans SC", "Source Han Sans SC", system-ui, sans-serif',
  fontMono: '"SF Mono", "Cascadia Code", "JetBrains Mono", "Noto Sans Mono", monospace',
  glassOverlay: 'rgba(255,255,255,0.06)',
  glassBorder: 'rgba(255,255,255,0.10)',
  glassHighlight: 'rgba(255,255,255,0.18)',
};
const BRAND_ICON_SRC = './resources/mcIcon_dark.png';

const glassSurface = function(opacity, hue, blurPx, saturate) {
  saturate = saturate || 1.6;
  return {
    background: 'linear-gradient(135deg, hsla(' + hue + ', 45%, 55%, ' + opacity + '), hsla(' + hue + ', 30%, 35%, ' + (opacity * 0.4) + '))',
    backdropFilter: 'blur(' + blurPx + 'px) saturate(' + saturate + ')',
    WebkitBackdropFilter: 'blur(' + blurPx + 'px) saturate(' + saturate + ')',
    border: '1px solid ' + T.glassBorder,
    borderTop: '1px solid ' + T.glassHighlight,
    borderBottom: '1px solid rgba(0,0,0,0.20)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.12)',
  };
};

const glassOverlay = function(opacity, hue, blurPx) {
  return {
    background: 'linear-gradient(135deg, hsla(' + hue + ', 45%, 55%, ' + (opacity * 0.7) + '), hsla(' + hue + ', 30%, 35%, ' + (opacity * 0.3) + '))',
    backdropFilter: 'blur(' + blurPx + 'px) saturate(1.8)',
    WebkitBackdropFilter: 'blur(' + blurPx + 'px) saturate(1.8)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderTop: '1px solid rgba(255,255,255,0.12)',
    boxShadow: '0 12px 48px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.06)',
  };
};

function LiquidStage() {
  var hue = TWEAK_DEFAULTS.accentHue;
  return React.createElement(React.Fragment, null,
    React.createElement('div', {
      'aria-hidden': 'true',
      style: { position: 'fixed', inset: 0, zIndex: -2, background: T.darkBg }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', inset: -200, zIndex: -1,
        background: [
          'radial-gradient(ellipse 70% 55% at 18% 8%, hsla(' + (parseInt(hue) + 20) + ', 50%, 40%, 0.30), transparent 70%)',
          'radial-gradient(ellipse 50% 70% at 82% 88%, hsla(' + (parseInt(hue) - 10) + ', 55%, 30%, 0.22), transparent 70%)',
          'radial-gradient(ellipse 40% 40% at 50% 50%, hsla(' + hue + ', 40%, 25%, 0.16), transparent 70%)'
        ].join(', '),
        animation: 'meshDrift 20s ease-in-out infinite alternate',
      }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', top: '15%', left: '10%', zIndex: -1,
        width: '40vmax', height: '40vmax', borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(' + hue + ', 55%, 50%, 0.08), transparent 70%)',
        animation: 'orbFloat 16s ease-in-out infinite alternate',
        pointerEvents: 'none',
      }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', bottom: '10%', right: '5%', zIndex: -1,
        width: '35vmax', height: '35vmax', borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(' + (parseInt(hue) + 30) + ', 45%, 45%, 0.06), transparent 70%)',
        animation: 'orbFloat 20s ease-in-out 4s infinite alternate',
        pointerEvents: 'none',
      }
    })
  );
}

function MorseDots(props) {
  return React.createElement('span', {
    style: { fontFamily: T.fontMono, fontSize: '12px', color: T.brassDark, letterSpacing: '4px', opacity: 0.5, userSelect: 'none' }
  }, props.pattern);
}

function GlassCard(props) {
  var hue = TWEAK_DEFAULTS.accentHue;
  var blurPx = TWEAK_DEFAULTS.blurStrength;
  var opacity = TWEAK_DEFAULTS.glassOpacity;
  var depth = props.depth || 'surface';
  var base = depth === 'overlay' ? glassOverlay(opacity, hue, blurPx) : glassSurface(opacity, hue, blurPx);
  return React.createElement('div', Object.assign({}, props, {
    style: Object.assign({}, base, { borderRadius: '16px', position: 'relative', overflow: 'hidden' }, props.style || {}),
    depth: undefined
  }));
}

/* ===================================================================
   Privacy Data
   =================================================================== */
const PRIVACY_SECTIONS = [
  { num: '1', title: '\u4FE1\u606F\u6536\u96C6\u8303\u56F4',
    subs: ['\u6CE8\u518C\u4FE1\u606F\uFF1A\u624B\u673A\u53F7/\u90AE\u7BB1\u3001\u7528\u6237\u540D\u548C\u5934\u50CF', '\u8BBE\u5907\u4FE1\u606F\uFF1A\u8BBE\u5907\u578B\u53F7\u3001\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C\u3001\u552F\u4E00\u6807\u8BC6\u7B26', '\u4F7F\u7528\u4FE1\u606F\uFF1A\u6D88\u606F\u6536\u53D1\u8BB0\u5F55\u3001\u9891\u9053\u8BA2\u9605\u548C\u767B\u5F55\u65E5\u5FD7', '\u4E0A\u4F20\u5185\u5BB9\uFF1A\u60A8\u4E3B\u52A8\u53D1\u9001\u7684\u6587\u5B57\u3001\u56FE\u7247\u548C\u6587\u4EF6'],
    highlights: ['\u6700\u5C11\u6536\u96C6\u539F\u5219', '\u4EC5\u9650\u670D\u52A1\u5FC5\u9700', '\u7528\u6237\u53EF\u81EA\u4E3B\u63A7\u5236'] },
  { num: '2', title: '\u4FE1\u606F\u4F7F\u7528\u76EE\u7684',
    subs: ['\u521B\u5EFA\u548C\u7EF4\u62A4\u8D26\u6237\uFF0C\u63D0\u4F9B\u7535\u62A5\u901A\u4FE1\u670D\u52A1', '\u4F18\u5316\u670D\u52A1\u4F53\u9A8C\uFF0C\u6539\u8FDB\u4EA7\u54C1\u529F\u80FD\u548C\u6027\u80FD', '\u53D1\u9001\u670D\u52A1\u901A\u77E5\u3001\u5B89\u5168\u63D0\u9192\u548C\u91CD\u8981\u66F4\u65B0', '\u68C0\u6D4B\u548C\u9632\u8303\u6B3A\u8BC8\u3001\u6EE5\u7528\u7B49\u8FDD\u89C4\u884C\u4E3A'],
    highlights: ['\u660E\u793A\u7528\u9014', '\u4E0D\u8D85\u8303\u56F4', '\u53EF\u64A4\u56DE\u540C\u610F'] },
  { num: '3', title: '\u4FE1\u606F\u5171\u4EAB\u4E0E\u62AB\u9732',
    subs: ['\u83B7\u5F97\u60A8\u660E\u786E\u7684\u5355\u72EC\u540C\u610F\u540E', '\u4E3A\u63D0\u4F9B\u670D\u52A1\u6240\u5FC5\u9700\u7684\u5408\u4F5C\u65B9\uFF08\u5982\u4E91\u5B58\u50A8\uFF09\uFF0C\u53D7\u4FDD\u5BC6\u534F\u8BAE\u7EA6\u675F', '\u6839\u636E\u6CD5\u5F8B\u6CD5\u89C4\u3001\u53F8\u6CD5\u6216\u884C\u653F\u673A\u5173\u7684\u8981\u6C42', '\u5728\u5408\u5E76\u3001\u6536\u8D2D\u573A\u666F\u4E0B\uFF0C\u8981\u6C42\u7EE7\u4EFB\u65B9\u7EE7\u7EED\u53D7\u672C\u653F\u7B56\u7EA6\u675F'],
    highlights: ['\u4E0D\u552E\u5356\u6570\u636E', '\u9650\u5FC5\u8981\u5171\u4EAB', '\u7EE7\u4EFB\u65B9\u627F\u63A5\u4E49\u52A1'] },
  { num: '4', title: '\u6570\u636E\u5B58\u50A8\u4E0E\u5B89\u5168',
    subs: ['\u6570\u636E\u5B58\u50A8\u4E8E\u53D7\u63A7\u5B89\u5168\u670D\u52A1\u5668', '\u4F20\u8F93\u5C42\u52A0\u5BC6\uFF08TLS 1.3\uFF09+ \u5B58\u50A8\u52A0\u5BC6', '\u7AEF\u5230\u7AEF\u52A0\u5BC6\u9002\u7528\u4E8E\u7279\u5B9A\u6D88\u606F\u7C7B\u578B', '\u8BBF\u95EE\u63A7\u5236\u5BA1\u8BA1\u548C\u5B9A\u671F\u5B89\u5168\u8BC4\u4F30'],
    highlights: ['\u5B89\u5168\u5B58\u50A8', '\u591A\u5C42\u52A0\u5BC6', '\u5B9A\u671F\u5B89\u5168\u8BC4\u4F30'] },
  { num: '5', title: '\u60A8\u7684\u6570\u636E\u6743\u5229',
    subs: ['\u67E5\u9605\u6743\u2014\u2014\u67E5\u770B\u6211\u4EEC\u6301\u6709\u7684\u60A8\u7684\u4E2A\u4EBA\u4FE1\u606F', '\u66F4\u6B63\u6743\u2014\u2014\u66F4\u6B63\u4E0D\u51C6\u786E\u6216\u4E0D\u5B8C\u6574\u7684\u4FE1\u606F', '\u5220\u9664\u6743\u2014\u2014\u5728\u7B26\u5408\u6761\u4EF6\u4E0B\u5220\u9664\u60A8\u7684\u6570\u636E', '\u53EF\u643A\u5E26\u6743\u2014\u2014\u83B7\u53D6\u6570\u636E\u7ED3\u6784\u5316\u526F\u672C'],
    highlights: ['\u67E5\u9605\u6743', '\u66F4\u6B63\u6743', '\u5220\u9664\u6743', '\u53EF\u643A\u5E26\u6743'] },
  { num: '6', title: 'Cookie \u4E0E\u8FFD\u8E2A',
    subs: ['\u4F7F\u7528\u5FC5\u8981\u7684 Cookie \u7EF4\u6301\u670D\u52A1\u8FD0\u884C', '\u4E0D\u4F7F\u7528\u7B2C\u4E09\u65B9\u8FFD\u8E2A Cookie \u8DE8\u7AD9\u8FFD\u8E2A', '\u53EF\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u7BA1\u7406 Cookie \u504F\u597D'],
    highlights: ['\u4EC5\u5FC5\u8981 Cookie', '\u65E0\u8DE8\u7AD9\u8FFD\u8E2A', '\u7528\u6237\u53EF\u63A7'] },
  { num: '7', title: '\u513F\u7AE5\u9690\u79C1\u4FDD\u62A4',
    subs: ['\u672C\u5E73\u53F0\u4E0D\u9762\u541114\u5468\u5C81\u4EE5\u4E0B\u513F\u7AE5', '\u53D1\u73B0\u6536\u96C6\u513F\u7AE5\u4FE1\u606F\u540E\u5C06\u7ACB\u5373\u5220\u9664', '\u76D1\u62A4\u4EBA\u53EF\u8054\u7CFB\u6211\u4EEC\u5904\u7406'],
    highlights: ['14\u5468\u5C81\u4E0B\u9650', '\u5373\u65F6\u5220\u9664', '\u76D1\u62A4\u4EBA\u901A\u9053'] },
  { num: '8', title: '\u653F\u7B56\u66F4\u65B0\u4E0E\u8054\u7CFB\u65B9\u5F0F',
    subs: ['\u91CD\u5927\u53D8\u66F4\u901A\u8FC7\u516C\u544A\u6216\u90AE\u4EF6\u63D0\u524D\u544A\u77E5', '\u7591\u95EE\u6216\u6295\u8BC9\uFF1Asupport@morsetelegraph.com', '\u5185\u7F6E\u53CD\u9988\u529F\u80FD\u63D0\u4EA4\uFF0C15\u4E2A\u5DE5\u4F5C\u65E5\u5185\u56DE\u590D'],
    highlights: ['\u63D0\u524D\u544A\u77E5', '\u90AE\u4EF6\u53CD\u9988', '15\u65E5\u56DE\u590D'] },
];

/* ===================================================================
   Privacy Page
   =================================================================== */
function PrivacyPage() {
  var _React = React;
  var useState = _React.useState;
  var _a = useState(null), expandedIdx = _a[0], setExpandedIdx = _a[1];
  var motion = TWEAK_DEFAULTS.motionIntensity;

  var toggleSection = function(idx) {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return React.createElement('div', { style: { minHeight: '100vh' } },
    // Title
    React.createElement('section', { style: { maxWidth: '800px', margin: '0 auto', padding: '56px 24px 20px' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' } },
        React.createElement('span', { style: { fontFamily: T.fontMono, fontSize: '28px', color: T.brass } }, '\uD83D\uDD12'),
        React.createElement('h1', {
          style: {
            fontFamily: T.fontCJK, fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800,
            color: T.ink, lineHeight: 1.2, letterSpacing: '-0.3px',
          }
        }, '\u9690\u79C1\u653F\u7B56')
      ),
      React.createElement('p', {
        style: { fontFamily: T.fontMono, fontSize: '12px', color: T.inkDim, letterSpacing: '2px' }
      }, '\u751F\u6548\u65E5\u671F\uFF1A2025\u5E7401\u670801\u65E5 \u00B7 \u7248\u672C\uFF1Av4.1.0')
    ),

    // Privacy Dashboard
    React.createElement('section', { style: { maxWidth: '800px', margin: '0 auto', padding: '0 24px 28px' } },
      React.createElement(GlassCard, { depth: 'overlay', style: { padding: '28px 28px 22px' } },
        React.createElement('h2', { style: { fontFamily: T.fontMono, fontSize: '11px', color: T.inkDim, letterSpacing: '2px', marginBottom: '18px' } }, '// PRIVACY DASHBOARD'),
        React.createElement('div', {
          style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', textAlign: 'center' }
        },
          [{ value: '\uD83D\uDEE1', label: '\u4E0D\u552E\u5356\u6570\u636E', sub: '\u60A8\u7684\u6570\u636E\u4EC5\u4E3A\u670D\u52A1', color: T.signalGreen },
           { value: '\uD83D\uDD10', label: '\u591A\u5C42\u52A0\u5BC6', sub: 'TLS 1.3 + \u5B58\u50A8\u52A0\u5BC6', color: T.signalGreen },
           { value: '\uD83D\uDCC1', label: '\u5B89\u5168\u5B58\u50A8', sub: '\u5206\u7EA7\u5B58\u50A8\u4E0E\u6743\u9650\u63A7\u5236', color: T.brassLight },
           { value: '\u2705', label: '\u7528\u6237\u53EF\u63A7', sub: '\u67E5\u9605 \u00B7 \u66F4\u6B63 \u00B7 \u5220\u9664', color: T.signalAmber }].map(function(d, i) {
            return React.createElement('div', {
              key: i,
              style: { animation: 'ocdFadeIn ' + (0.3 * motion) + 's ease ' + (0.06 * i * motion) + 's both' }
            },
              React.createElement('div', { style: { fontSize: '28px', marginBottom: '4px' } }, d.value),
              React.createElement('div', { style: { fontFamily: T.fontCJK, fontSize: '13px', fontWeight: 600, color: d.color, marginBottom: '2px' } }, d.label),
              React.createElement('div', { style: { fontFamily: T.fontCJK, fontSize: '11px', color: T.inkDim } }, d.sub)
            );
          })
        )
      )
    ),

    // Accordion Sections
    React.createElement('section', { style: { maxWidth: '800px', margin: '0 auto', padding: '0 24px 60px' } },
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
        PRIVACY_SECTIONS.map(function(sec, i) {
          var isOpen = expandedIdx === i;
          return React.createElement(GlassCard, {
            key: i,
            depth: 'surface',
            style: {
              animation: 'ocdFadeIn ' + (0.25 * motion) + 's ease ' + (0.04 * i * motion) + 's both',
              transition: 'all 0.35s cubic-bezier(0.23, 1, 0.32, 1)',
            }
          },
            React.createElement('button', {
              onClick: function() { toggleSection(i); },
              'aria-expanded': isOpen ? 'true' : 'false',
              style: {
                width: '100%', padding: '20px 24px', border: 'none', background: 'transparent',
                cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                fontFamily: T.fontCJK,
              }
            },
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
                React.createElement('span', {
                  style: {
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: '28px', height: '28px', borderRadius: '8px',
                    background: isOpen ? 'rgba(212,164,98,0.16)' : 'rgba(255,255,255,0.04)',
                    fontFamily: T.fontMono, fontSize: '14px', fontWeight: 700,
                    color: isOpen ? T.brassLight : T.inkDim,
                    transition: 'all 0.25s',
                    flexShrink: 0,
                  }
                }, sec.num),
                React.createElement('div', null,
                  React.createElement('h3', {
                    style: { fontFamily: T.fontCJK, fontSize: '15px', fontWeight: 600, color: isOpen ? T.ink : T.inkMuted, transition: 'color 0.25s' }
                  }, sec.title),
                  React.createElement('div', {
                    style: { display: 'flex', gap: '6px', marginTop: '4px' }
                  },
                    sec.highlights.map(function(h, j) {
                      return React.createElement('span', {
                        key: j,
                        style: {
                          fontFamily: T.fontCJK, fontSize: '10px',
                          padding: '2px 8px', borderRadius: '10px',
                          background: isOpen ? 'rgba(212,164,98,0.10)' : 'rgba(255,255,255,0.03)',
                          color: isOpen ? T.brassLight : T.inkDim,
                          transition: 'all 0.25s',
                        }
                      }, h);
                    })
                  )
                )
              ),
              React.createElement('span', {
                style: {
                  fontFamily: T.fontMono, fontSize: '18px', color: isOpen ? T.brass : T.inkDim,
                  transition: 'transform 0.35s cubic-bezier(0.23, 1, 0.32, 1)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  flexShrink: 0,
                }
              }, '+')
            ),
            React.createElement('div', {
              style: {
                maxHeight: isOpen ? '600px' : '0px',
                overflow: 'hidden',
                transition: 'max-height 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
              }
            },
              React.createElement('ul', {
                style: {
                  padding: '0 24px 20px 64px',
                  display: 'flex', flexDirection: 'column', gap: '8px',
                }
              },
                sec.subs.map(function(sub, j) {
                  return React.createElement('li', {
                    key: j,
                    style: {
                      fontFamily: T.fontCJK, fontSize: '14px', lineHeight: 1.7, color: T.inkMuted,
                      listStyle: 'none', position: 'relative', paddingLeft: '14px',
                    }
                  },
                    React.createElement('span', {
                      style: { position: 'absolute', left: 0, top: '0.5em', width: '5px', height: '5px', borderRadius: '50%', background: T.brassDark, opacity: 0.5 }
                    }),
                    sub
                  );
                })
              )
            )
          );
        })
      )
    ),

    // Contact
    React.createElement('section', { style: { maxWidth: '800px', margin: '0 auto', padding: '0 24px 60px' } },
      React.createElement(GlassCard, { depth: 'overlay', style: { padding: '32px 28px', textAlign: 'center' } },
        React.createElement('div', { style: { fontFamily: T.fontCJK, fontSize: '15px', color: T.ink, fontWeight: 600, marginBottom: '6px' } }, '\u6709\u9690\u79C1\u7591\u95EE\uFF1F'),
        React.createElement('p', { style: { fontFamily: T.fontCJK, fontSize: '13px', color: T.inkMuted, lineHeight: 1.7, marginBottom: '6px' } }, '\u6211\u4EEC\u627F\u8BBA\u572815\u4E2A\u5DE5\u4F5C\u65E5\u5185\u56DE\u590D\u3002'),
        React.createElement('p', { style: { fontFamily: T.fontMono, fontSize: '13px', color: T.brassLight, letterSpacing: '1px' } }, 'support@morsetelegraph.com')
      )
    ),

    // Footer
    React.createElement('footer', {
      style: {
        maxWidth: '800px', margin: '0 auto', padding: '20px 24px 60px',
        borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center'
      }
    },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' } },
        React.createElement('span', { style: { display: 'flex', gap: '5px' } },
          React.createElement('span', { style: { color: T.signalGreen, fontSize: '8px', animation: 'signalBlink 2s ease-in-out infinite' } }, '\u25CF'),
          React.createElement('span', { style: { color: T.signalAmber, fontSize: '8px', animation: 'signalBlink 2s ease-in-out 0.5s infinite' } }, '\u25CF'),
          React.createElement('span', { style: { color: T.signalRed, fontSize: '8px', animation: 'signalBlink 2s ease-in-out 1s infinite' } }, '\u25CF')
        ),
        React.createElement(MorseDots, { pattern: '-- -- ..' }),
        React.createElement('span', { style: { fontFamily: T.fontMono, fontSize: '11px', color: T.inkDim, letterSpacing: '3px' } }, 'CHANNEL OPEN'),
        React.createElement(MorseDots, { pattern: '.. --' })
      ),
      React.createElement('p', {
        style: { fontFamily: T.fontCJK, fontSize: '13px', color: T.inkDim, lineHeight: 1.6 }
      }, '\u00A9 2025 \u4E91\u557E. \u4FDD\u7559\u6240\u6709\u6743\u5229\u3002\u7A33\u5B9A\u901A\u4FE1\uFF0C\u5B89\u5FC3\u4EA4\u6D41\u3002')
    )
  );
}

/* ===================================================================
   App Root
   =================================================================== */
function App() {
  return React.createElement('div', {
    style: { background: T.darkBg, minHeight: '100vh', color: T.ink, fontFamily: T.fontCJK, position: 'relative' }
  },
    React.createElement('style', null, [
      '* { box-sizing: border-box; margin: 0; padding: 0; }',
      'body { background: ' + T.darkBg + '; color: ' + T.ink + '; font-family: ' + T.fontCJK + '; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }',
      '::-webkit-scrollbar { width: 6px; }',
      '::-webkit-scrollbar-track { background: ' + T.darkBg + '; }',
      '::-webkit-scrollbar-thumb { background: ' + T.border + '; border-radius: 3px; }',
      '::-webkit-scrollbar-thumb:hover { background: ' + T.brassDark + '; }',
      ':focus-visible { outline: 2px solid ' + T.brass + '; outline-offset: 2px; border-radius: 4px; }',
      '::selection { background: ' + T.brass + '44; color: ' + T.ink + '; }',
      '@keyframes ocdFadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }',
      '@keyframes signalBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }',
      '@keyframes meshDrift { 0% { background-position: 0% 0%, 100% 100%, 50% 50%; } 100% { background-position: 5% 3%, 95% 95%, 45% 55%; } }',
      '@keyframes orbFloat { 0% { transform: translate(0, 0) scale(1); opacity: 0.6; } 100% { transform: translate(30px, -20px) scale(1.3); opacity: 0.9; } }',
      '@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }'
    ].join('\n')),
    React.createElement(LiquidStage, null),
    React.createElement('header', {
      style: {
        position: 'sticky', top: 0, zIndex: 100,
        padding: '16px 24px',
        backdropFilter: 'blur(24px) saturate(1.8)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.8)',
        background: 'rgba(26,15,10,0.72)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }
    },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
        React.createElement('div', {
          style: {
            width: '34px', height: '34px', borderRadius: '10px',
            background: 'linear-gradient(135deg, ' + T.brass + ', ' + T.brassDark + ')',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(212,164,98,0.2)',
          }
        }, React.createElement('img', {
          src: BRAND_ICON_SRC,
          alt: '\u4E91\u557E\u56FE\u6807',
          style: { width: '100%', height: '100%', borderRadius: 'inherit', objectFit: 'cover', display: 'block' }
        })),
        React.createElement('span', { style: { fontFamily: T.fontCJK, fontSize: '15px', color: T.ink, fontWeight: 600, letterSpacing: '0.5px' } }, '\u4E91\u557E')
      ),
      React.createElement('span', { style: { fontFamily: T.fontMono, fontSize: '10px', color: T.brassDark, letterSpacing: '2px', opacity: 0.6 } }, '\uD83D\uDD12 PRIVACY')
    ),
    React.createElement('main', { style: { position: 'relative' } },
      React.createElement(PrivacyPage, null)
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
