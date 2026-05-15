const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHue": 42,
  "glassOpacity": 0.12,
  "blurStrength": 28,
  "density": 1,
  "motionIntensity": 1
}/*EDITMODE-END*/;

/* ===================================================================
   云啾 技术支持 — 液态玻璃 × 通信体验
   独立页面 · 联系邮箱 frankisajoker@gmail.com · QQ 850594374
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
  glassOverlayBg: 'rgba(255,255,255,0.06)',
  glassBorder: 'rgba(255,255,255,0.10)',
  glassHighlight: 'rgba(255,255,255,0.18)',
};
const BRAND_ICON_SRC = './resources/mcIcon_dark.png';

var hue = TWEAK_DEFAULTS.accentHue;
var gOp = TWEAK_DEFAULTS.glassOpacity;
var gBlur = TWEAK_DEFAULTS.blurStrength;
var density = TWEAK_DEFAULTS.density;
var motion = TWEAK_DEFAULTS.motionIntensity;

var glassSurface = function(opacity, hueVal, blurPx, saturate) {
  saturate = saturate || 1.6;
  return {
    background: 'linear-gradient(135deg, hsla(' + hueVal + ', 45%, 55%, ' + opacity + '), hsla(' + hueVal + ', 30%, 35%, ' + (opacity * 0.4) + '))',
    backdropFilter: 'blur(' + blurPx + 'px) saturate(' + saturate + ')',
    WebkitBackdropFilter: 'blur(' + blurPx + 'px) saturate(' + saturate + ')',
    border: '1px solid ' + T.glassBorder,
    borderTop: '1px solid ' + T.glassHighlight,
    borderBottom: '1px solid rgba(0,0,0,0.20)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.12)',
  };
};

var glassOverlay = function(opacity, hueVal, blurPx) {
  return {
    background: 'linear-gradient(135deg, hsla(' + hueVal + ', 45%, 55%, ' + (opacity * 0.7) + '), hsla(' + hueVal + ', 30%, 35%, ' + (opacity * 0.3) + '))',
    backdropFilter: 'blur(' + blurPx + 'px) saturate(1.8)',
    WebkitBackdropFilter: 'blur(' + blurPx + 'px) saturate(1.8)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderTop: '1px solid rgba(255,255,255,0.12)',
    boxShadow: '0 12px 48px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.06)',
  };
};

function LiquidStage() {
  return React.createElement('div', { style: {
    position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden',
    background: T.darkBg,
  } },
    React.createElement('div', { style: {
      position: 'absolute', width: '900px', height: '900px',
      borderRadius: '50%', filter: 'blur(180px)',
      background: 'radial-gradient(circle, hsla(' + hue + ', 55%, 55%, 0.25), transparent 70%)',
      top: '-250px', left: '-200px',
      animation: 'orbFloat1 ' + (18 / motion) + 's ease-in-out infinite',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', width: '700px', height: '700px',
      borderRadius: '50%', filter: 'blur(140px)',
      background: 'radial-gradient(circle, hsla(' + (hue - 15) + ', 45%, 40%, 0.18), transparent 70%)',
      bottom: '-200px', right: '-150px',
      animation: 'orbFloat2 ' + (22 / motion) + 's ease-in-out infinite',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', width: '500px', height: '500px',
      borderRadius: '50%', filter: 'blur(120px)',
      background: 'radial-gradient(circle, hsla(' + (hue + 20) + ', 50%, 50%, 0.15), transparent 70%)',
      top: '40%', left: '50%', transform: 'translate(-50%, -50%)',
      animation: 'orbFloat3 ' + (16 / motion) + 's ease-in-out infinite',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', inset: 0,
      backgroundImage: 'radial-gradient(circle at 30% 40%, hsla(' + hue + ', 45%, 60%, 0.06) 0%, transparent 50%), radial-gradient(circle at 70% 60%, hsla(' + hue + ', 30%, 40%, 0.05) 0%, transparent 50%)',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none',
      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.5\'/%3E%3C/svg%3E")',
      backgroundRepeat: 'repeat', backgroundSize: '200px 200px',
    }})
  );
}

function MorseDots(props) {
  var text = props.text || '';
  return React.createElement('span', {
    style: Object.assign({
      fontFamily: T.fontMono, letterSpacing: '5px', opacity: 0.45,
      color: T.brass, userSelect: 'none',
    }, props.style)
  }, text);
}

function GlassCard(props) {
  var depth = props.depth === 'overlay' ? glassOverlay(gOp, hue, gBlur) : glassSurface(gOp, hue, gBlur);
  return React.createElement('div', {
    style: Object.assign({
      borderRadius: '20px', padding: '28px ' + (28 * density) + 'px',
      transition: 'transform ' + (0.35 / motion) + 's ease, box-shadow ' + (0.35 / motion) + 's ease',
      cursor: props.onClick ? 'pointer' : 'default',
    }, depth, props.style),
    onClick: props.onClick,
    onMouseEnter: function(e) {
      e.currentTarget.style.transform = 'translateY(-3px) scale(1.015)';
      e.currentTarget.style.boxShadow = '0 16px 56px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.18)';
    },
    onMouseLeave: function(e) {
      e.currentTarget.style.transform = 'translateY(0px) scale(1)';
      e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.12)';
    },
  }, props.children);
}

/* ========== FAQ 手风琴 ========== */
var faqItems = [
  { q: '\u5982\u4F55\u4E0B\u8F7D\u5E76\u5B89\u88C5 \u4E91\u557E\uFF1F', a: '\u8BF7\u8BBF\u95EE\u6211\u4EEC\u7684\u5B98\u7F51\u4E0B\u8F7D\u9875\u9762\uFF0C\u9009\u62E9\u60A8\u7684\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C\uFF08macOS / Windows / iOS / Android\uFF09\uFF0C\u4E0B\u8F7D\u540E\u6309\u7167\u5B89\u88C5\u5411\u5BFC\u5B8C\u6210\u8BBE\u7F6E\u3002\u5982\u9047\u95EE\u9898\uFF0C\u8BF7\u968F\u65F6\u8054\u7CFB\u6211\u4EEC\u3002' },
  { q: '\u5982\u4F55\u8F93\u5165\u548C\u7F16\u8BD1\u83AB\u5C14\u65AF\u7535\u7801\uFF1F', a: '\u6253\u5F00\u5E94\u7528\u540E\uFF0C\u70B9\u51FB\u201C\u7535\u952E\u201D\u6216\u201C\u624B\u5199\u201D\u6A21\u5F0F\u3002\u70B9\u51FB\u77ED\u6682\u4EA7\u751F\u70B9\uFF0C\u957F\u6309\u4EA7\u751F\u5212\u3002\u5B9E\u65F6\u7FFB\u8BD1\u4F1A\u663E\u793A\u5728\u5C4F\u5E55\u4E0A\u65B9\u3002\u53F3\u4FA7\u9762\u677F\u63D0\u4F9B\u5E38\u7528\u5B57\u6BCD\u4E0E\u6570\u5B57\u7684\u83AB\u5C14\u65AF\u7801\u5FEB\u901F\u53C2\u8003\u3002' },
  { q: '\u4E3A\u4EC0\u4E48\u6211\u6536\u4E0D\u5230\u6D88\u606F\u901A\u77E5\uFF1F', a: '\u8BF7\u68C0\u67E5\u8BBE\u5907\u7684\u901A\u77E5\u6743\u9650\u8BBE\u7F6E\uFF0C\u786E\u4FDD \u4E91\u557E \u5DF2\u83B7\u5F97\u901A\u77E5\u6388\u6743\u3002\u8FDB\u5165\u5E94\u7528\u201C\u8BBE\u7F6E \u2192 \u901A\u77E5\u201D\u786E\u8BA4\u5404\u9879\u63D0\u9192\u5DF2\u5F00\u542F\u3002\u82E5\u4ECD\u6709\u95EE\u9898\uFF0C\u5C1D\u8BD5\u91CD\u542F\u8BBE\u5907\u6216\u91CD\u65B0\u5B89\u88C5\u5E94\u7528\u3002' },
  { q: '\u5982\u4F55\u6062\u590D\u4ED8\u8D39\u8BA2\u9605\uFF1F', a: '\u8FDB\u5165\u201C\u8BBE\u7F6E \u2192 \u8D26\u6237 \u2192 \u6062\u590D\u8D2D\u4E70\u201D\uFF0C\u70B9\u51FB\u5373\u53EF\u6062\u590D\u3002\u8BA2\u9605\u4E0E\u60A8\u7684\u5E94\u7528\u5546\u5E97\u8D26\u6237\u7ED1\u5B9A\uFF0C\u6362\u8BBE\u5907\u540E\u767B\u5F55\u540C\u4E00\u8D26\u6237\u5373\u53EF\u81EA\u52A8\u6062\u590D\u3002\u5982\u9047\u8D26\u6237\u51B2\u7A81\uFF0C\u8BF7\u8054\u7CFB\u6280\u672F\u652F\u6301\u3002' },
  { q: '\u6570\u636E\u4F1A\u88AB\u4E0A\u4F20\u5230\u670D\u52A1\u5668\u5417\uFF1F', a: '\u6240\u6709\u83AB\u5C14\u65AF\u7535\u7801\u7F16\u8BD1\u5747\u5728\u8BBE\u5907\u672C\u5730\u5B8C\u6210\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u670D\u52A1\u5668\u3002\u60A8\u7684\u6D88\u606F\u5185\u5BB9\u4EC5\u5B58\u50A8\u5728\u672C\u5730\u3002\u8BE6\u60C5\u8BF7\u53C2\u9605\u6211\u4EEC\u7684\u9690\u79C1\u653F\u7B56\u3002' },
  { q: '\u652F\u6301\u54EA\u4E9B\u5E73\u53F0\uFF1F', a: '\u76EE\u524D\u652F\u6301 macOS 12+ \u3001Windows 10+ \u3001iOS 16+ \u548C Android 12+\u3002Web \u7248\u6B63\u5728\u5F00\u53D1\u4E2D\uFF0C\u656C\u8BF7\u671F\u5F85\u3002' },
];

function SupportPage() {
  var [openFaq, setOpenFaq] = React.useState(null);
  var [copied, setCopied] = React.useState(null);

  var copyToClipboard = function(text, label) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function() {
        setCopied(label);
        setTimeout(function() { setCopied(null); }, 2000);
      });
    }
  };

  return React.createElement('div', {
    style: {
      position: 'relative', zIndex: 1,
      maxWidth: '720px', margin: '0 auto', padding: '40px 24px 80px',
    }
  },

    /* ===== Hero 区域 ===== */
    React.createElement('div', { style: { textAlign: 'center', marginBottom: '48px' } },
      React.createElement('div', { style: { display: 'inline-block', marginBottom: '16px' } },
        React.createElement(MorseDots, { text: '\u2219\u2219\u2219 \u2014\u2014\u2014 \u2219\u2219\u2219', style: { fontSize: '12px', letterSpacing: '6px', opacity: 0.5 } })
      ),
      React.createElement('h1', {
        style: {
          fontFamily: T.fontCJK, fontSize: 'clamp(34px, 5.5vw, 52px)', fontWeight: 700,
          color: T.ink, margin: '0 0 12px 0', letterSpacing: '-0.5px',
          lineHeight: 1.2,
        }
      }, '\u6280\u672F\u652F\u6301'),
      React.createElement('p', {
        style: {
          fontFamily: T.fontCJK, fontSize: '15px', color: T.inkMuted,
          lineHeight: 1.7, maxWidth: '480px', margin: '0 auto',
        }
      }, '\u65E0\u8BBA\u60A8\u9047\u5230\u4EFB\u4F55\u95EE\u9898\uFF0C\u6211\u4EEC\u7684\u56E2\u961F\u968F\u65F6\u4E3A\u60A8\u63D0\u4F9B\u5E2E\u52A9\u3002'),
    ),

    /* ===== 联系方式卡片 (液态玻璃) ===== */
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '48px' } },

      /* Email 卡片 */
      React.createElement(GlassCard, { depth: 'overlay', style: { textAlign: 'center', padding: '32px 20px' } },
        React.createElement('div', { style: {
          width: '52px', height: '52px', borderRadius: '16px', margin: '0 auto 16px',
          background: 'linear-gradient(135deg, ' + T.brass + ', ' + T.brassDark + ')',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(212,164,98,0.25)',
        } },
          React.createElement('svg', { width: '24', height: '24', viewBox: '0 0 24 24', fill: 'none', stroke: T.darkBg, strokeWidth: '2.2', strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('rect', { x: '2', y: '4', width: '20', height: '16', rx: '2' }),
            React.createElement('path', { d: 'M22 4L12 13 2 4' })
          )
        ),
        React.createElement('div', { style: { fontFamily: T.fontCJK, fontSize: '14px', color: T.inkMuted, marginBottom: '8px', letterSpacing: '0.3px' } }, '\u7535\u5B50\u90AE\u7BB1'),
        React.createElement('div', {
          style: {
            fontFamily: T.fontMono, fontSize: '13px', color: T.ink, fontWeight: 500,
            wordBreak: 'break-all', marginBottom: '12px',
            lineHeight: 1.5,
          }
        }, 'frankisajoker@gmail.com'),
        React.createElement('button', {
          onClick: function() { copyToClipboard('frankisajoker@gmail.com', 'email'); },
          style: {
            fontFamily: T.fontCJK, fontSize: '12px', letterSpacing: '0.3px',
            color: copied === 'email' ? T.signalGreen : T.brass,
            background: 'rgba(212,164,98,0.10)', border: '1px solid ' + T.brassDark,
            borderRadius: '24px', padding: '6px 18px', cursor: 'pointer',
            transition: 'all 0.25s ease',
          }
        }, copied === 'email' ? '\u2714 \u5DF2\u590D\u5236' : '\u590D\u5236\u5730\u5740'),
        React.createElement('a', {
          href: 'mailto:frankisajoker@gmail.com',
          style: {
            display: 'block', marginTop: '10px',
            fontFamily: T.fontCJK, fontSize: '13px', color: T.brass, textDecoration: 'none',
            fontWeight: 600, letterSpacing: '0.5px',
            transition: 'color 0.25s ease',
          }
        }, '\u6253\u5F00\u90AE\u7BB1\u5BA2\u6237\u7AEF \u2192')
      ),

      /* QQ 卡片 */
      React.createElement(GlassCard, { depth: 'overlay', style: { textAlign: 'center', padding: '32px 20px' } },
        React.createElement('div', { style: {
          width: '52px', height: '52px', borderRadius: '16px', margin: '0 auto 16px',
          background: 'linear-gradient(135deg, ' + T.brass + ', ' + T.brassDark + ')',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(212,164,98,0.25)',
        } },
          React.createElement('svg', { width: '24', height: '24', viewBox: '0 0 24 24', fill: 'none', stroke: T.darkBg, strokeWidth: '2.2', strokeLinecap: 'round', strokeLinejoin: 'round' },
            React.createElement('path', { d: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z' })
          )
        ),
        React.createElement('div', { style: { fontFamily: T.fontCJK, fontSize: '14px', color: T.inkMuted, marginBottom: '8px', letterSpacing: '0.3px' } }, 'QQ'),
        React.createElement('div', {
          style: {
            fontFamily: T.fontMono, fontSize: '18px', color: T.ink, fontWeight: 600,
            marginBottom: '12px', letterSpacing: '2px',
          }
        }, '850594374'),
        React.createElement('button', {
          onClick: function() { copyToClipboard('850594374', 'qq'); },
          style: {
            fontFamily: T.fontCJK, fontSize: '12px', letterSpacing: '0.3px',
            color: copied === 'qq' ? T.signalGreen : T.brass,
            background: 'rgba(212,164,98,0.10)', border: '1px solid ' + T.brassDark,
            borderRadius: '24px', padding: '6px 18px', cursor: 'pointer',
            transition: 'all 0.25s ease',
          }
        }, copied === 'qq' ? '\u2714 \u5DF2\u590D\u5236' : '\u590D\u5236\u53F7\u7801'),
        React.createElement('div', {
          style: {
            marginTop: '10px',
            fontFamily: T.fontCJK, fontSize: '12px', color: T.inkDim,
            letterSpacing: '0.3px',
          }
        }, '\u6DFB\u52A0\u597D\u53CB\u65F6\u8BF7\u5907\u6CE8\u201C\u4E91\u557E \u6280\u672F\u652F\u6301\u201D')
      )
    ),

    /* ===== 响应时间承诺 ===== */
    React.createElement(GlassCard, { style: { marginBottom: '48px', textAlign: 'center', padding: '28px 24px' } },
      React.createElement(MorseDots, { text: '\u2219\u2014 \u2219\u2219\u2219 \u2014\u2219', style: { fontSize: '11px', letterSpacing: '5px', opacity: 0.35 } }),
      React.createElement('p', {
        style: {
          fontFamily: T.fontCJK, fontSize: '15px', color: T.ink, fontWeight: 600,
          margin: '12px 0 0 0', letterSpacing: '0.5px', lineHeight: 1.6,
        }
      }, '\u5DE5\u4F5C\u65E5\u5185\uFF0C\u6211\u4EEC\u5C06\u5728 '),
      React.createElement('span', {
        style: {
          fontFamily: T.fontMono, fontSize: '22px', color: T.brass, fontWeight: 700,
          letterSpacing: '1px',
        }
      }, '2 \u5C0F\u65F6'),
      React.createElement('span', {
        style: {
          fontFamily: T.fontCJK, fontSize: '15px', color: T.ink, fontWeight: 600,
          letterSpacing: '0.5px', lineHeight: 1.6,
        }
      }, ' \u5185\u56DE\u590D\u60A8\u7684\u54A8\u8BE2\u3002\u5468\u672B\u53CA\u8282\u5047\u65E5\u53EF\u80FD\u7A0D\u6709\u5EF6\u8FDF\uFF0C\u611F\u8C22\u60A8\u7684\u7406\u89E3\u3002')
    ),

    /* ===== 分隔装饰 ===== */
    React.createElement('div', { style: { textAlign: 'center', marginBottom: '36px', opacity: 0.5 } },
      React.createElement('div', { style: {
        width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, ' + T.brassDark + ', transparent)',
        margin: '0 auto 12px',
      }}),
      React.createElement(MorseDots, { text: '\u2014\u2219\u2014\u2219\u2014 \u2219\u2219\u2219 \u2014\u2219\u2014\u2219\u2014', style: { fontSize: '10px', letterSpacing: '4px', opacity: 0.35 } }),
    ),

    /* ===== 常见问题 FAQ ===== */
    React.createElement('h2', {
      style: {
        fontFamily: T.fontCJK, fontSize: '22px', fontWeight: 700, color: T.ink,
        margin: '0 0 24px 0', letterSpacing: '-0.3px', textAlign: 'center',
      }
    }, '\u5E38\u89C1\u95EE\u9898'),

    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
      faqItems.map(function(item, idx) {
        var isOpen = openFaq === idx;
        return React.createElement(GlassCard, {
          key: idx,
          onClick: function() { setOpenFaq(isOpen ? null : idx); },
          style: {
            padding: '20px 24px',
            cursor: 'pointer',
          }
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' } },
            React.createElement('div', { style: { flex: 1 } },
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: isOpen ? '12px' : '0' } },
                React.createElement('span', {
                  style: {
                    fontFamily: T.fontMono, fontSize: '11px', color: T.brassDark,
                    opacity: 0.7, letterSpacing: '2px', flexShrink: 0,
                  }
                }, '0' + (idx + 1)),
                React.createElement('span', {
                  style: {
                    fontFamily: T.fontCJK, fontSize: '15px', color: isOpen ? T.brass : T.ink,
                    fontWeight: 600, letterSpacing: '0.3px', lineHeight: 1.5,
                    transition: 'color 0.25s ease',
                  }
                }, item.q)
              ),
              isOpen ? React.createElement('p', {
                style: {
                  fontFamily: T.fontCJK, fontSize: '14px', color: T.inkMuted,
                  lineHeight: 1.75, margin: 0, letterSpacing: '0.3px',
                  paddingLeft: '24px',
                  animation: 'fadeInDown 0.3s ease',
                }
              }, item.a) : null
            ),
            React.createElement('span', {
              style: {
                fontFamily: T.fontMono, fontSize: '14px', color: T.brass,
                transition: 'transform 0.25s ease',
                transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                flexShrink: 0, marginTop: '2px',
              }
            }, '+')
          )
        );
      })
    ),

    /* ===== 底部联系引导 ===== */
    React.createElement('div', { style: { textAlign: 'center', marginTop: '56px' } },
      React.createElement('div', { style: { opacity: 0.4, marginBottom: '20px' } },
        React.createElement(MorseDots, { text: '\u2219\u2219 \u2014\u2014 \u2219\u2219', style: { fontSize: '11px', letterSpacing: '5px' } })
      ),
      React.createElement('p', {
        style: {
          fontFamily: T.fontCJK, fontSize: '14px', color: T.inkDim,
          lineHeight: 1.7, maxWidth: '440px', margin: '0 auto 20px',
          letterSpacing: '0.3px',
        }
      }, '\u672A\u80FD\u627E\u5230\u60A8\u9700\u8981\u7684\u7B54\u6848\uFF1F\u76F4\u63A5\u901A\u8FC7\u4E0A\u65B9\u90AE\u7BB1\u6216 QQ \u8054\u7CFB\u6211\u4EEC\uFF0C\u56E2\u961F\u5C06\u4E3A\u60A8\u63D0\u4F9B\u4E13\u4E1A\u7684\u6280\u672F\u652F\u6301\u670D\u52A1\u3002'),
      React.createElement('a', {
        href: 'mailto:frankisajoker@gmail.com',
        style: {
          display: 'inline-block',
          fontFamily: T.fontCJK, fontSize: '14px', fontWeight: 600,
          color: T.darkBg, letterSpacing: '0.5px',
          background: 'linear-gradient(135deg, ' + T.brass + ', ' + T.brassDark + ')',
          borderRadius: '28px', padding: '12px 32px',
          textDecoration: 'none',
          boxShadow: '0 6px 24px rgba(212,164,98,0.30)',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        },
        onMouseEnter: function(e) { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(212,164,98,0.45)'; },
        onMouseLeave: function(e) { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(212,164,98,0.30)'; },
      }, '\u53D1\u9001\u90AE\u4EF6 \u2192')
    )
  );
}

function App() {
  return React.createElement('div', { style: { minHeight: '100vh', position: 'relative' } },
    React.createElement('style', null, [
      '@keyframes orbFloat1 { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(60px,-40px) scale(1.08); } 66% { transform: translate(-30px,20px) scale(0.95); } }',
      '@keyframes orbFloat2 { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(-40px,30px) scale(1.06); } 66% { transform: translate(50px,-20px) scale(0.94); } }',
      '@keyframes orbFloat3 { 0%,100% { transform: translate(-50%,-50%) scale(1); } 50% { transform: translate(-50%,-50%) scale(1.12); } }',
      '@keyframes fadeInDown { 0% { opacity:0; transform:translateY(-8px); } 100% { opacity:1; transform:translateY(0); } }',
      '* { margin:0; padding:0; box-sizing:border-box; }',
      'body { background:' + T.darkBg + '; }',
      '::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-track { background:' + T.darkBg + '; } ::-webkit-scrollbar-thumb { background:' + T.border + '; border-radius:3px; }',
    ].join('\n')),
    React.createElement(LiquidStage, null),
    React.createElement('header', {
      style: {
        position: 'sticky', top: 0, zIndex: 100,
        padding: '14px 24px',
        background: 'hsla(12, 28%, 7%, 0.75)',
        backdropFilter: 'blur(24px) saturate(1.8)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.8)',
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
      React.createElement('span', { style: { fontFamily: T.fontMono, fontSize: '10px', color: T.brassDark, letterSpacing: '2px', opacity: 0.6 } }, '\u2699 SUPPORT')
    ),
    React.createElement('main', { style: { position: 'relative' } },
      React.createElement(SupportPage, null)
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
