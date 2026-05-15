const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHue": 42,
  "glassOpacity": 0.12,
  "blurStrength": 28,
  "density": 1,
  "motionIntensity": 1
}/*EDITMODE-END*/;

/* ===================================================================
   云啾 用户协议 — 液态玻璃 × 通信体验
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
};
const BRAND_ICON_SRC = './resources/mcIcon_dark.png';

const glassSurface = function(opacity, hue, blurPx) {
  return {
    background: 'linear-gradient(170deg, hsla(' + hue + ', 45%, 55%, ' + (opacity * 1.2) + '), hsla(' + hue + ', 25%, 22%, ' + (opacity * 0.55) + '))',
    backdropFilter: 'blur(' + blurPx + 'px) saturate(1.6)',
    WebkitBackdropFilter: 'blur(' + blurPx + 'px) saturate(1.6)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderTop: '1px solid rgba(255,255,255,0.14)',
    boxShadow: '0 4px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
    transition: 'all 0.35s cubic-bezier(0.23, 1, 0.32, 1)',
  };
};

/* ===================================================================
   Liquid Stage
   =================================================================== */
function LiquidStage() {
  var hue = TWEAK_DEFAULTS.accentHue;
  var h = parseInt(hue);
  return React.createElement(React.Fragment, null,
    React.createElement('div', {
      'aria-hidden': 'true',
      style: { position: 'fixed', inset: 0, zIndex: -3, background: T.darkBg }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', inset: -200, zIndex: -2,
        background: [
          'radial-gradient(ellipse 65% 50% at 15% 5%, hsla(' + (h + 18) + ', 48%, 38%, 0.28), transparent 68%)',
          'radial-gradient(ellipse 48% 65% at 85% 90%, hsla(' + (h - 12) + ', 50%, 28%, 0.20), transparent 68%)',
          'radial-gradient(ellipse 38% 38% at 52% 48%, hsla(' + h + ', 38%, 22%, 0.14), transparent 68%)',
          'radial-gradient(ellipse 28% 28% at 72% 22%, hsla(' + (h + 30) + ', 55%, 45%, 0.08), transparent 65%)'
        ].join(', '),
        animation: 'meshDrift 28s ease-in-out infinite alternate',
      }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', inset: 0, zIndex: -2, opacity: 0.04,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'g\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23g)\'/%3E%3C/svg%3E")',
        backgroundRepeat: 'repeat', backgroundSize: '180px 180px',
        pointerEvents: 'none',
      }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', zIndex: -1, pointerEvents: 'none',
        width: '200px', height: '200px', borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(' + (h + 15) + ', 50%, 50%, 0.08), transparent 70%)',
        top: '15%', left: '8%',
        filter: 'blur(40px)',
        animation: 'orbFloatA 18s ease-in-out infinite alternate',
      }
    }),
    React.createElement('div', {
      'aria-hidden': 'true',
      style: {
        position: 'fixed', zIndex: -1, pointerEvents: 'none',
        width: '260px', height: '260px', borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(' + (h - 8) + ', 40%, 35%, 0.06), transparent 70%)',
        bottom: '10%', right: '5%',
        filter: 'blur(50px)',
        animation: 'orbFloatB 22s ease-in-out 3s infinite alternate',
      }
    })
  );
}

function MorseDots(props) {
  return React.createElement('span', {
    style: { fontFamily: T.fontMono, fontSize: '12px', color: T.brassDark, letterSpacing: '5px', opacity: 0.45, userSelect: 'none' }
  }, props.pattern);
}

function GlassCard(props) {
  var hue = TWEAK_DEFAULTS.accentHue;
  var blurPx = TWEAK_DEFAULTS.blurStrength;
  var opacity = TWEAK_DEFAULTS.glassOpacity;
  var base = glassSurface(opacity, hue, blurPx);
  var style = Object.assign({}, base, {
    borderRadius: '16px', position: 'relative', overflow: 'hidden',
  }, props.style || {});
  return React.createElement('div', {
    style: style,
    className: 'glass-card',
    onMouseEnter: function(e) {
      e.currentTarget.style.transform = 'translateY(-1px)';
      e.currentTarget.style.borderTopColor = 'rgba(255,255,255,0.22)';
    },
    onMouseLeave: function(e) {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderTopColor = 'rgba(255,255,255,0.14)';
    }
  }, props.children);
}

/* ===================================================================
   Terms Data
   =================================================================== */
const TERMS_CHAPTERS = [
  { num: '\u4E00', title: '\u603B\u5219', items: [
    '\u4E91\u557E\uFF08\u4EE5\u4E0B\u7B80\u79F0\u201C\u672C\u5E73\u53F0\u201D\uFF09\u4F9D\u636E\u672C\u534F\u8BAE\u4E3A\u7528\u6237\u63D0\u4F9B\u5373\u65F6\u901A\u4FE1\u53CA\u76F8\u5173\u670D\u52A1\u3002',
    '\u8BF7\u60A8\u5728\u4F7F\u7528\u672C\u5E73\u53F0\u670D\u52A1\u524D\uFF0C\u4ED4\u7EC6\u9605\u8BFB\u5E76\u5145\u5206\u7406\u89E3\u672C\u534F\u8BAE\u7684\u5168\u90E8\u5185\u5BB9\u3002\u5982\u60A8\u4E0D\u540C\u610F\u672C\u534F\u8BAE\u7684\u4EFB\u4F55\u6761\u6B3E\uFF0C\u8BF7\u7ACB\u5373\u505C\u6B62\u4F7F\u7528\u3002',
    '\u672C\u5E73\u53F0\u6709\u6743\u6839\u636E\u6CD5\u5F8B\u6CD5\u89C4\u53D8\u5316\u6216\u4E1A\u52A1\u8C03\u6574\uFF0C\u4E0D\u65F6\u4FEE\u6539\u672C\u534F\u8BAE\u3002\u4FEE\u6539\u540E\u7684\u534F\u8BAE\u5C06\u901A\u8FC7\u5E73\u53F0\u516C\u544A\u6216\u63A8\u9001\u65B9\u5F0F\u901A\u77E5\u60A8\u3002',
  ]},
  { num: '\u4E8C', title: '\u7528\u6237\u6CE8\u518C\u4E0E\u8D26\u6237\u7BA1\u7406', items: [
    '\u60A8\u5728\u6CE8\u518C\u65F6\u987B\u63D0\u4F9B\u771F\u5B9E\u3001\u51C6\u786E\u3001\u5B8C\u6574\u7684\u4E2A\u4EBA\u4FE1\u606F\uFF0C\u5E76\u5728\u4FE1\u606F\u53D8\u66F4\u540E\u53CA\u65F6\u66F4\u65B0\u3002',
    '\u6BCF\u4E2A\u624B\u673A\u53F7\u6216\u90AE\u7BB1\u4EC5\u53EF\u6CE8\u518C\u4E00\u4E2A\u8D26\u6237\u3002\u60A8\u5BF9\u8D26\u6237\u4E0B\u7684\u4E00\u5207\u884C\u4E3A\u627F\u62C5\u5168\u90E8\u6CD5\u5F8B\u8D23\u4EFB\u3002',
    '\u5982\u60A8\u53D1\u73B0\u8D26\u6237\u5B58\u5728\u672A\u7ECF\u6388\u6743\u7684\u4F7F\u7528\u6216\u5B89\u5168\u6F0F\u6D1E\uFF0C\u8BF7\u7ACB\u5373\u901A\u77E5\u672C\u5E73\u53F0\u3002',
  ]},
  { num: '\u4E09', title: '\u670D\u52A1\u5185\u5BB9\u4E0E\u4F7F\u7528\u89C4\u8303', items: [
    '\u672C\u5E73\u53F0\u63D0\u4F9B\u7535\u62A5\u6D88\u606F\u6536\u53D1\u3001\u9891\u9053\u8BA2\u9605\u3001\u6587\u4EF6\u4F20\u8F93\u7B49\u6838\u5FC3\u670D\u52A1\uFF0C\u90E8\u5206\u9AD8\u7EA7\u529F\u80FD\u53EF\u80FD\u6536\u53D6\u8D39\u7528\u3002',
    '\u60A8\u627F\u8BFA\u4E0D\u4F1A\u5229\u7528\u672C\u5E73\u53F0\u4F20\u64AD\u8FDD\u6CD5\u4FE1\u606F\u3001\u5783\u573E\u5E7F\u544A\u3001\u6076\u610F\u8F6F\u4EF6\u6216\u4ECE\u4E8B\u4EFB\u4F55\u4FB5\u72AF\u4ED6\u4EBA\u5408\u6CD5\u6743\u76CA\u7684\u884C\u4E3A\u3002',
    '\u672C\u5E73\u53F0\u6709\u6743\u5BF9\u8FDD\u53CD\u4F7F\u7528\u89C4\u8303\u7684\u884C\u4E3A\u91C7\u53D6\u8B66\u544A\u3001\u9650\u5236\u529F\u80FD\u3001\u5C01\u7981\u8D26\u6237\u7B49\u63AA\u65BD\u3002',
  ]},
  { num: '\u56DB', title: '\u7528\u6237\u5185\u5BB9\u4E0E\u77E5\u8BC6\u4EA7\u6743', items: [
    '\u60A8\u901A\u8FC7\u672C\u5E73\u53F0\u53D1\u9001\u3001\u4E0A\u4F20\u7684\u5185\u5BB9\u7684\u77E5\u8BC6\u4EA7\u6743\u5F52\u60A8\u6216\u539F\u6743\u5229\u4EBA\u6240\u6709\u3002',
    '\u60A8\u6388\u4E88\u672C\u5E73\u53F0\u975E\u72EC\u5360\u7684\u3001\u5168\u7403\u8303\u56F4\u5185\u7684\u3001\u514D\u8BB8\u53EF\u8D39\u7684\u4F20\u64AD\u8BB8\u53EF\uFF0C\u7528\u4E8E\u5728\u5E73\u53F0\u8303\u56F4\u5185\u4F20\u8F93\u548C\u5C55\u793A\u3002',
    '\u672C\u5E73\u53F0\u7684\u5546\u6807\u3001\u6807\u8BC6\u3001\u754C\u9762\u8BBE\u8BA1\u7B49\u77E5\u8BC6\u4EA7\u6743\u5F52\u672C\u5E73\u53F0\u6240\u6709\uFF0C\u672A\u7ECF\u8BB8\u53EF\u4E0D\u5F97\u4F7F\u7528\u3002',
  ]},
  { num: '\u4E94', title: '\u9690\u79C1\u4E0E\u6570\u636E\u4FDD\u62A4', items: [
    '\u672C\u5E73\u53F0\u6536\u96C6\u7684\u4E2A\u4EBA\u4FE1\u606F\u4EC5\u7528\u4E8E\u63D0\u4F9B\u548C\u6539\u8FDB\u670D\u52A1\uFF0C\u5177\u4F53\u8303\u56F4\u8BE6\u89C1\u300A\u9690\u79C1\u653F\u7B56\u300B\u3002',
    '\u672C\u5E73\u53F0\u91C7\u53D6\u884C\u4E1A\u6807\u51C6\u7684\u5B89\u5168\u63AA\u65BD\u4FDD\u62A4\u60A8\u7684\u6570\u636E\uFF0C\u5305\u62EC\u4F20\u8F93\u52A0\u5BC6\u3001\u5B58\u50A8\u52A0\u5BC6\u548C\u8BBF\u95EE\u63A7\u5236\u3002',
    '\u672A\u7ECF\u60A8\u7684\u660E\u786E\u540C\u610F\uFF0C\u672C\u5E73\u53F0\u4E0D\u4F1A\u5C06\u60A8\u7684\u4E2A\u4EBA\u4FE1\u606F\u63D0\u4F9B\u7ED9\u7B2C\u4E09\u65B9\u3002',
  ]},
  { num: '\u516D', title: '\u8D39\u7528\u4E0E\u652F\u4ED8', items: [
    '\u57FA\u7840\u7535\u62A5\u901A\u4FE1\u670D\u52A1\u4E3A\u514D\u8D39\u63D0\u4F9B\u3002\u9AD8\u7EA7\u529F\u80FD\u53EF\u80FD\u6536\u53D6\u8BA2\u9605\u8D39\u7528\u3002',
    '\u4ED8\u8D39\u670D\u52A1\u8D39\u7528\u5728\u8D2D\u4E70\u65F6\u660E\u786E\u544A\u77E5\uFF0C\u652F\u4ED8\u540E\u539F\u5219\u4E0A\u4E0D\u4E88\u9000\u6B3E\uFF0C\u6CD5\u5F8B\u6CD5\u89C4\u53E6\u6709\u89C4\u5B9A\u7684\u9664\u5916\u3002',
    '\u672C\u5E73\u53F0\u4FDD\u7559\u8C03\u6574\u6536\u8D39\u6807\u51C6\u548C\u4ED8\u8D39\u670D\u52A1\u8303\u56F4\u7684\u6743\u5229\uFF0C\u8C03\u6574\u524D\u5C06\u63D0\u524D30\u5929\u901A\u77E5\u7528\u6237\u3002',
  ]},
  { num: '\u4E03', title: '\u514D\u8D23\u58F0\u660E\u4E0E\u8D23\u4EFB\u9650\u5236', items: [
    '\u672C\u5E73\u53F0\u6309\u201C\u73B0\u72B6\u201D\u548C\u201C\u53EF\u7528\u201D\u57FA\u7840\u63D0\u4F9B\u670D\u52A1\uFF0C\u4E0D\u4FDD\u8BC1\u670D\u52A1\u65E0\u4E2D\u65AD\u3001\u65E0\u9519\u8BEF\u6216\u5B8C\u5168\u5B89\u5168\u3002',
    '\u56E0\u4E0D\u53EF\u6297\u529B\u3001\u7B2C\u4E09\u65B9\u670D\u52A1\u6545\u969C\u3001\u7F51\u7EDC\u653B\u51FB\u7B49\u4E0D\u53EF\u63A7\u56E0\u7D20\u5BFC\u81F4\u7684\u670D\u52A1\u4E2D\u65AD\uFF0C\u672C\u5E73\u53F0\u4E0D\u627F\u62C5\u8D23\u4EFB\u3002',
    '\u5728\u4EFB\u4F55\u60C5\u51B5\u4E0B\uFF0C\u672C\u5E73\u53F0\u5BF9\u60A8\u7684\u8D54\u507F\u8D23\u4EFB\u4E0D\u8D85\u8FC7\u60A8\u5728\u8FC7\u53BB12\u4E2A\u6708\u5185\u6240\u652F\u4ED8\u7684\u8D39\u7528\u603B\u989D\u3002',
  ]},
  { num: '\u516B', title: '\u534F\u8BAE\u7EC8\u6B62\u4E0E\u4E89\u8BAE\u89E3\u51B3', items: [
    '\u60A8\u53EF\u4EE5\u968F\u65F6\u505C\u6B62\u4F7F\u7528\u672C\u5E73\u53F0\u670D\u52A1\u5E76\u7533\u8BF7\u6CE8\u9500\u8D26\u6237\u3002\u672C\u5E73\u53F0\u6709\u6743\u5728\u60A8\u8FDD\u53CD\u672C\u534F\u8BAE\u65F6\u7EC8\u6B62\u670D\u52A1\u3002',
    '\u539F\u5219\u4E0A\u901A\u8FC7\u53CB\u597D\u534F\u5546\u89E3\u51B3\u4E89\u8BAE\u3002\u534F\u5546\u4E0D\u6210\u7684\uFF0C\u4EFB\u4F55\u4E00\u65B9\u53EF\u5411\u5E73\u53F0\u6240\u5728\u5730\u6709\u7BA1\u8F96\u6743\u7684\u4EBA\u6C11\u6CD5\u9662\u63D0\u8D77\u8BC9\u8BBC\u3002',
  ]},
];

/* ===================================================================
   Terms Page
   =================================================================== */
function TermsPage() {
  var motion = TWEAK_DEFAULTS.motionIntensity;

  return React.createElement('div', { style: { minHeight: '100vh' } },

    // Hero
    React.createElement('section', {
      style: { maxWidth: '800px', margin: '0 auto', padding: '60px 24px 40px', textAlign: 'center' }
    },
      React.createElement('div', {
        style: {
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px', borderRadius: '20px',
          background: 'rgba(212,164,98,0.06)', border: '1px solid rgba(212,164,98,0.12)',
          marginBottom: '20px',
        }
      },
        React.createElement('span', { style: { fontFamily: T.fontMono, fontSize: '10px', color: T.brass, letterSpacing: '3px' } }, 'LEGAL \u00B7 TERMS')
      ),
      React.createElement('h1', {
        style: {
          fontFamily: T.fontCJK, fontSize: 'clamp(28px, 4.5vw, 44px)', fontWeight: 800,
          color: T.ink, lineHeight: 1.2, marginBottom: '12px',
          background: 'linear-gradient(180deg, ' + T.ink + ' 0%, ' + T.brassLight + ' 60%, ' + T.brass + ' 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }
      }, '\u7528\u6237\u670D\u52A1\u534F\u8BAE'),
      React.createElement('p', {
        style: { fontFamily: T.fontCJK, fontSize: '15px', color: T.inkMuted, lineHeight: 1.65, marginBottom: '8px' }
      }, '\u66F4\u65B0\u65E5\u671F\uFF1A2025\u5E743\u670815\u65E5 \u00B7 \u751F\u6548\u65E5\u671F\uFF1A2025\u5E744\u67081\u65E5'),
      React.createElement(MorseDots, { pattern: '-- ..- - ..- .- .-..' })
    ),

    // Chapters
    React.createElement('section', { style: { maxWidth: '800px', margin: '0 auto', padding: '0 24px 60px' } },
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
        TERMS_CHAPTERS.map(function(ch, i) {
          return React.createElement(GlassCard, {
            key: i,
            id: 'terms-ch-' + i,
            style: {
              padding: '26px 28px 22px',
              animation: 'ocdFadeIn ' + (0.25 * motion) + 's ease ' + (0.04 * i * motion) + 's both',
              scrollMarginTop: '100px',
            }
          },
            React.createElement('h3', {
              style: {
                fontFamily: T.fontMono, fontSize: '12px', color: T.brass,
                letterSpacing: '2.5px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px'
              }
            },
              React.createElement('span', {
                style: {
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: '28px', height: '28px', borderRadius: '9px',
                  background: 'rgba(212,164,98,0.10)',
                  fontFamily: T.fontCJK, fontSize: '14px', fontWeight: 700,
                  color: T.brassLight,
                }
              }, ch.num),
              '\u7B2C' + ch.num + '\u7AE0 \u00B7 ' + ch.title
            ),
            React.createElement('ol', {
              style: {
                paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '9px',
                borderLeft: '1px solid rgba(212,164,98,0.08)', marginLeft: '5px'
              }
            },
              ch.items.map(function(item, j) {
                return React.createElement('li', {
                  key: j,
                  style: {
                    fontFamily: T.fontCJK, fontSize: '14px', lineHeight: 1.8, color: T.inkMuted,
                    paddingLeft: '6px',
                  }
                }, item);
              })
            )
          );
        })
      )
    ),

    // Footer
    React.createElement('footer', {
      style: {
        maxWidth: '800px', margin: '0 auto', padding: '20px 24px 60px',
        borderTop: '1px solid rgba(255,255,255,0.04)', textAlign: 'center'
      }
    },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' } },
        React.createElement('span', { style: { display: 'flex', gap: '5px' } },
          React.createElement('span', { style: { color: T.signalGreen, fontSize: '8px', animation: 'signalBlink 2s ease-in-out infinite' } }, '\u25CF'),
          React.createElement('span', { style: { color: T.signalAmber, fontSize: '8px', animation: 'signalBlink 2s ease-in-out 0.5s infinite' } }, '\u25CF'),
          React.createElement('span', { style: { color: T.signalRed, fontSize: '8px', animation: 'signalBlink 2s ease-in-out 1s infinite' } }, '\u25CF')
        ),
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
      '@keyframes meshDrift { 0% { background-position: 0% 0%, 100% 100%, 50% 50%, 50% 0%; } 100% { background-position: 3% 4%, 96% 94%, 48% 52%, 52% 4%; } }',
      '@keyframes orbFloatA { 0% { transform: translate(0, 0) scale(1); opacity: 0.5; } 100% { transform: translate(40px, -28px) scale(1.4); opacity: 0.9; } }',
      '@keyframes orbFloatB { 0% { transform: translate(0, 0) scale(1); opacity: 0.4; } 100% { transform: translate(-30px, 20px) scale(1.3); opacity: 0.8; } }',
      '.glass-card { transition: all 0.35s cubic-bezier(0.23, 1, 0.32, 1); }',
      '@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }',
      '@media (max-width: 640px) { body { padding: 0; } }'
    ].join('\n')),
    React.createElement(LiquidStage, null),
    React.createElement('header', {
      style: {
        position: 'sticky', top: 0, zIndex: 100,
        padding: '14px 24px',
        backdropFilter: 'blur(24px) saturate(1.8)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.8)',
        background: 'rgba(26,15,10,0.68)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }
    },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
        React.createElement('div', {
          style: {
            width: '36px', height: '36px', borderRadius: '11px',
            background: 'linear-gradient(135deg, ' + T.brass + ', ' + T.brassDark + ')',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 18px rgba(212,164,98,0.22)',
          }
        }, React.createElement('img', {
          src: BRAND_ICON_SRC,
          alt: '\u4E91\u557E\u56FE\u6807',
          style: { width: '100%', height: '100%', borderRadius: 'inherit', objectFit: 'cover', display: 'block' }
        })),
        React.createElement('span', { style: { fontFamily: T.fontCJK, fontSize: '15px', color: T.ink, fontWeight: 600, letterSpacing: '0.5px' } }, '\u4E91\u557E'),
        React.createElement('span', { style: { fontFamily: T.fontMono, fontSize: '10px', color: T.brassDark, letterSpacing: '2px', opacity: 0.6 } }, '\u00B7\u00B7\u00B7 \u2212\u2212\u2212')
      ),
      React.createElement(MorseDots, { pattern: '-.-. . ... .' })
    ),
    React.createElement('main', { style: { position: 'relative' } },
      React.createElement(TermsPage, null)
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
