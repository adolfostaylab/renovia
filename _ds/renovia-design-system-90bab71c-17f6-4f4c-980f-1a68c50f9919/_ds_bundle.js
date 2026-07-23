/* @ds-bundle: {"format":4,"namespace":"RenoviaDesignSystem_90bab7","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"StatCard","sourcePath":"components/data/StatCard.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"2ede560ddafc","components/core/Button.jsx":"d2e093a9e7ff","components/core/Card.jsx":"ef9a9f523029","components/core/Icon.jsx":"a091e9bb5e1c","components/core/IconButton.jsx":"d5dadaaa52a9","components/core/Tag.jsx":"972ee3bf245c","components/data/StatCard.jsx":"dca69be4c4f6","components/feedback/Dialog.jsx":"1514c827579b","components/feedback/Toast.jsx":"ea4e4f209e08","components/feedback/Tooltip.jsx":"ccb6aebf27d5","components/forms/Checkbox.jsx":"b6564c3358e1","components/forms/Input.jsx":"1b6a460b7eaa","components/forms/Radio.jsx":"a39ff91bdd17","components/forms/Select.jsx":"374090e297ee","components/forms/Switch.jsx":"bd19cf1b27c0","components/navigation/Tabs.jsx":"955d570b4ca5","ui_kits/platform/AssetDetailScreen.jsx":"7df452c43a92","ui_kits/platform/DashboardScreen.jsx":"f161ee0f2aa6","ui_kits/platform/InventoryScreen.jsx":"e748740e227a","ui_kits/platform/Sidebar.jsx":"75327389c0e3","ui_kits/platform/TopBar.jsx":"63c906a49387","ui_kits/platform/data.js":"f7c3457c36b6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RenoviaDesignSystem_90bab7 = window.RenoviaDesignSystem_90bab7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Badge — small status pill. Semantic tones map to the status palette. */
const tones = {
  neutral: {
    bg: 'var(--sand-200)',
    fg: 'var(--ink-700)'
  },
  brand: {
    bg: 'var(--pine-50)',
    fg: 'var(--pine-600)'
  },
  accent: {
    bg: 'var(--brass-100)',
    fg: 'var(--brass-600)'
  },
  success: {
    bg: 'var(--success-100)',
    fg: 'var(--success-500)'
  },
  warning: {
    bg: 'var(--warning-100)',
    fg: 'var(--brass-600)'
  },
  danger: {
    bg: 'var(--danger-100)',
    fg: 'var(--danger-500)'
  },
  info: {
    bg: 'var(--info-100)',
    fg: 'var(--info-500)'
  }
};
function Badge({
  tone = 'neutral',
  dot = false,
  children,
  style,
  ...rest
}) {
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 600,
      letterSpacing: '0.03em',
      textTransform: 'uppercase',
      padding: '3px 9px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: t.fg
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Button interaction states via a tiny CSS injection (once). */
const _css = `
.rv-btn{font-family:var(--font-sans);font-weight:var(--weight-semibold);display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2);border:1px solid transparent;cursor:pointer;white-space:nowrap;transition:background var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out);text-decoration:none;}
.rv-btn:active{transform:translateY(1px);}
.rv-btn:disabled,.rv-btn[aria-disabled=true]{opacity:.5;cursor:not-allowed;transform:none;}
.rv-btn--sm{height:34px;padding:0 14px;font-size:var(--text-sm);border-radius:var(--radius-sm);}
.rv-btn--md{height:42px;padding:0 20px;font-size:var(--text-sm);border-radius:var(--radius-md);}
.rv-btn--lg{height:52px;padding:0 28px;font-size:var(--text-md);border-radius:var(--radius-md);}
.rv-btn--primary{background:var(--brand-primary);color:var(--sand-50);}
.rv-btn--primary:hover:not(:disabled){background:var(--brand-primary-hover);}
.rv-btn--accent{background:var(--brand-accent);color:var(--ink-900);}
.rv-btn--accent:hover:not(:disabled){background:var(--brand-accent-hover);color:var(--sand-50);}
.rv-btn--secondary{background:var(--surface-card);color:var(--text-primary);border-color:var(--border-default);box-shadow:var(--shadow-xs);}
.rv-btn--secondary:hover:not(:disabled){border-color:var(--border-strong);background:var(--sand-50);}
.rv-btn--ghost{background:transparent;color:var(--text-brand);}
.rv-btn--ghost:hover:not(:disabled){background:var(--surface-tint);}
.rv-btn--danger{background:var(--danger-500);color:var(--sand-50);}
.rv-btn--danger:hover:not(:disabled){background:#8f3427;}
`;
let _injected = false;
function useButtonCSS() {
  if (typeof document !== 'undefined' && !_injected) {
    const s = document.createElement('style');
    s.id = 'rv-btn-css';
    s.textContent = _css;
    if (!document.getElementById('rv-btn-css')) document.head.appendChild(s);
    _injected = true;
  }
}
function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  style,
  as,
  href,
  ...rest
}) {
  useButtonCSS();
  const Tag = as || (href ? 'a' : 'button');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `rv-btn rv-btn--${size} rv-btn--${variant} ${className}`,
    href: href,
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Card — the primary surface container. Warm white, soft warm shadow,
   restrained radius. `elevated` lifts it; `tint` uses the pine wash;
   `inset` for sunken sand panels. */
const surfaces = {
  card: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    boxShadow: 'var(--shadow-sm)'
  },
  elevated: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    boxShadow: 'var(--shadow-lg)'
  },
  tint: {
    background: 'var(--surface-tint)',
    border: '1px solid var(--pine-100)'
  },
  inset: {
    background: 'var(--surface-sunken)',
    border: '1px solid var(--border-subtle)'
  },
  outline: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-default)'
  }
};
function Card({
  variant = 'card',
  padding = 24,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: 'var(--radius-lg)',
      padding,
      ...surfaces[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Icon — renders a Lucide glyph via CSS mask so it inherits currentColor.
   Lucide (https://lucide.dev) is the chosen icon set: 1.5px stroke, rounded
   joins — matches Renovia's restrained, architectural feel. */
function Icon({
  name,
  size = 20,
  strokeWidth,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = `https://cdn.jsdelivr.net/npm/lucide-static@0.462.0/icons/${name}.svg`;
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": name,
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      flex: '0 0 auto',
      backgroundColor: color,
      WebkitMaskImage: `url(${url})`,
      maskImage: `url(${url})`,
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* IconButton — square, icon-only action. Uses the same visual language
   as Button but sized for a single glyph. */
const sizes = {
  sm: 34,
  md: 42,
  lg: 52
};
const glyph = {
  sm: 18,
  md: 20,
  lg: 22
};
function IconButton({
  icon,
  variant = 'secondary',
  size = 'md',
  label,
  style,
  ...rest
}) {
  const dim = sizes[size];
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: dim,
    height: dim,
    cursor: 'pointer',
    flex: '0 0 auto',
    borderRadius: 'var(--radius-md)',
    border: '1px solid transparent',
    transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)'
  };
  const variants = {
    primary: {
      background: 'var(--brand-primary)',
      color: 'var(--sand-50)'
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-default)',
      boxShadow: 'var(--shadow-xs)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: glyph[size]
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Tag — removable/selectable label, softer & squarer than Badge.
   Used for categories, filters (e.g. asset type, condition grade). */
function Tag({
  children,
  onRemove,
  icon,
  selected = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 500,
      padding: '4px 10px',
      borderRadius: 'var(--radius-sm)',
      background: selected ? 'var(--pine-500)' : 'var(--surface-card)',
      color: selected ? 'var(--sand-50)' : 'var(--text-secondary)',
      border: `1px solid ${selected ? 'var(--pine-500)' : 'var(--border-default)'}`,
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 13
  }), children, onRemove && /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    "aria-label": "Remove",
    style: {
      display: 'inline-flex',
      border: 0,
      background: 'none',
      padding: 0,
      cursor: 'pointer',
      color: 'inherit',
      opacity: 0.6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* StatCard — a KPI tile for dashboards. Renovia-specific but generic
   enough to reuse: label, big mono value, delta with direction. */
function StatCard({
  label,
  value,
  unit,
  delta,
  deltaDirection,
  icon,
  footnote,
  style,
  ...rest
}) {
  const up = deltaDirection === 'up';
  const deltaColor = deltaDirection ? up ? 'var(--success-500)' : 'var(--danger-500)' : 'var(--text-muted)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)',
      fontWeight: 500
    }
  }, label), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--pine-300)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontVariantNumeric: 'tabular-nums',
      fontSize: 'var(--text-2xl)',
      fontWeight: 600,
      color: 'var(--text-primary)',
      letterSpacing: '-0.02em'
    }
  }, value), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)',
      fontWeight: 500
    }
  }, unit)), (delta || footnote) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, delta && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 3,
      color: deltaColor,
      fontSize: 'var(--text-xs)',
      fontWeight: 600
    }
  }, deltaDirection && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: up ? 'trending-up' : 'trending-down',
    size: 14
  }), delta), footnote && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, footnote)));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Dialog — centered modal over a warm scrim. Uncontrolled close via
   overlay/Esc; pass `open` + `onClose` to control. */
function Dialog({
  open = true,
  onClose,
  title,
  description,
  children,
  footer,
  width = 480,
  style,
  ...rest
}) {
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(28,26,22,0.45)',
      backdropFilter: 'blur(2px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      zIndex: 1000
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-modal": "true",
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-xl)',
      border: '1px solid var(--border-subtle)',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 24px 0',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-xl)',
      fontWeight: 600
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 6,
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)'
    }
  }, description)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      border: 0,
      background: 'none',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      display: 'inline-flex',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 24px 24px'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 24px',
      background: 'var(--surface-sunken)',
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Toast — inline notification card. Compose in a fixed stack yourself,
   or drop one anywhere. Tones share the status palette. */
const tones = {
  success: {
    icon: 'check-circle-2',
    fg: 'var(--success-500)'
  },
  info: {
    icon: 'info',
    fg: 'var(--info-500)'
  },
  warning: {
    icon: 'alert-triangle',
    fg: 'var(--brass-600)'
  },
  danger: {
    icon: 'alert-circle',
    fg: 'var(--danger-500)'
  }
};
function Toast({
  tone = 'success',
  title,
  message,
  onClose,
  style,
  ...rest
}) {
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      width: 360,
      maxWidth: '100%',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      padding: 14,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.fg,
      display: 'inline-flex',
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      border: 0,
      background: 'none',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/* Tooltip — hover/focus label. Wraps a single child; `content` is the text. */
function Tooltip({
  content,
  side = 'top',
  children,
  style
}) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%) translateY(-8px)'
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%) translateY(8px)'
    },
    left: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%) translateX(-8px)'
    },
    right: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%) translateX(8px)'
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false)
  }, children, show && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      ...pos[side],
      whiteSpace: 'nowrap',
      zIndex: 500,
      background: 'var(--ink-900)',
      color: 'var(--sand-50)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 500,
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-md)',
      pointerEvents: 'none',
      ...style
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Checkbox — custom box with pine fill when checked. Controlled or not. */
function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : internal;
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(!on);
    onChange && onChange(!on, e);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    style: {
      width: 20,
      height: 20,
      flex: '0 0 auto',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-xs)',
      border: `1.5px solid ${on ? 'var(--pine-500)' : 'var(--border-strong)'}`,
      background: on ? 'var(--pine-500)' : 'var(--surface-card)',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "var(--sand-50)"
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Input — labeled text field with optional icon, hint and error. */
function Input({
  label,
  hint,
  error,
  icon,
  prefix,
  id,
  style,
  containerStyle,
  ...rest
}) {
  const inputId = id || `rv-in-${Math.random().toString(36).slice(2, 8)}`;
  const borderColor = error ? 'var(--danger-500)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 12,
      display: 'inline-flex',
      color: 'var(--text-muted)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  })), prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 12,
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-sm)'
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    style: {
      width: '100%',
      height: 42,
      boxSizing: 'border-box',
      padding: icon || prefix ? '0 14px 0 38px' : '0 14px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      background: 'var(--surface-card)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      outline: 'none',
      transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
      ...style
    },
    onFocus: e => {
      if (!error) {
        e.target.style.borderColor = 'var(--pine-500)';
        e.target.style.boxShadow = '0 0 0 3px var(--focus-ring)';
      }
    },
    onBlur: e => {
      e.target.style.borderColor = borderColor;
      e.target.style.boxShadow = 'none';
    }
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: error ? 'var(--danger-500)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Radio — single radio control (compose several with the same `name`). */
function Radio({
  label,
  checked,
  defaultChecked,
  onChange,
  name,
  value,
  disabled,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : internal;
  const select = e => {
    if (disabled) return;
    if (!isControlled) setInternal(true);
    onChange && onChange(value, e);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: select,
    role: "radio",
    "aria-checked": on,
    style: {
      width: 20,
      height: 20,
      flex: '0 0 auto',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      border: `1.5px solid ${on ? 'var(--pine-500)' : 'var(--border-strong)'}`,
      background: 'var(--surface-card)',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, on && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--pine-500)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Select — styled native select with chevron. */
function Select({
  label,
  hint,
  id,
  children,
  style,
  containerStyle,
  ...rest
}) {
  const selId = id || `rv-sel-${Math.random().toString(36).slice(2, 8)}`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    style: {
      width: '100%',
      height: 42,
      boxSizing: 'border-box',
      padding: '0 38px 0 14px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)',
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: 'pointer',
      outline: 'none',
      ...style
    }
  }, rest), children), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none',
      color: 'var(--text-muted)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18
  }))), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Switch — on/off toggle, pine when active. */
function Switch({
  checked,
  defaultChecked,
  onChange,
  disabled,
  label,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : internal;
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(!on);
    onChange && onChange(!on, e);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    role: "switch",
    "aria-checked": on,
    style: {
      width: 40,
      height: 24,
      flex: '0 0 auto',
      borderRadius: 'var(--radius-pill)',
      padding: 3,
      boxSizing: 'border-box',
      background: on ? 'var(--pine-500)' : 'var(--sand-300)',
      transition: 'background var(--dur-base) var(--ease-out)',
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: 'var(--surface-card)',
      boxShadow: 'var(--shadow-sm)',
      transform: on ? 'translateX(16px)' : 'translateX(0)',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Tabs — underline-style tab bar. Controlled via `value`/`onChange` or
   self-managed with `defaultValue`. `items` = [{value,label,icon?}]. */

function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const pick = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--border-default)',
      ...style
    }
  }, rest), items.map(it => {
    const on = it.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => pick(it.value),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-sm)',
        fontWeight: 600,
        color: on ? 'var(--text-brand)' : 'var(--text-secondary)',
        padding: '10px 14px',
        marginBottom: -1,
        borderBottom: `2px solid ${on ? 'var(--pine-500)' : 'transparent'}`,
        transition: 'color var(--dur-fast) var(--ease-out)'
      }
    }, it.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 16
    }), it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/AssetDetailScreen.jsx
try { (() => {
/* Asset detail — single-asset valuation & listing view */
function RvAssetDetail({
  asset,
  onBack,
  onPublish
}) {
  const {
    Card,
    Badge,
    Button,
    Tag,
    Icon,
    Input,
    Select,
    StatCard
  } = window.RenoviaDesignSystem_90bab7;
  const a = asset || window.RV_ASSETS[0];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: 'none',
      border: 0,
      cursor: 'pointer',
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      fontWeight: 500,
      alignSelf: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Back to inventory"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border-subtle)',
      boxShadow: 'var(--shadow-sm)',
      aspectRatio: '4/3',
      background: 'var(--surface-sunken)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: a.img,
    alt: a.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 8
    }
  }, [a.img, '../../assets/img/warehouse-inventory.png', '../../assets/img/warehouse-walkthrough.png'].map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 72,
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      border: i === 0 ? '2px solid var(--pine-500)' : '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: window.RV_STATUS_TONE[a.status],
    dot: true
  }, window.RV_STATUS_LABEL[a.status]), /*#__PURE__*/React.createElement(Badge, {
    tone: "brand"
  }, "Grade ", a.grade), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, a.sku)), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 30,
      fontWeight: 600,
      lineHeight: 1.1,
      color: 'var(--text-primary)'
    }
  }, a.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    icon: "armchair"
  }, a.cat), /*#__PURE__*/React.createElement(Tag, {
    icon: "warehouse"
  }, a.wh, " warehouse"))), /*#__PURE__*/React.createElement(Card, {
    variant: "inset",
    padding: 18
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)',
      fontWeight: 500
    }
  }, "Suggested price"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 26,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "$", a.price), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--success-500)',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  }), "AI valuation")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)',
      fontWeight: 500
    }
  }, "Original book value"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 26,
      fontWeight: 600,
      color: 'var(--text-secondary)'
    }
  }, "$", Math.round(a.price * 2.4)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, "Recovery ", Math.round(100 / 2.4), "%")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "List price",
    prefix: "$",
    defaultValue: a.price
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 150
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Channel"
  }, /*#__PURE__*/React.createElement("option", null, "Marketplace"), /*#__PURE__*/React.createElement("option", null, "Direct buyer"), /*#__PURE__*/React.createElement("option", null, "Auction lot")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: onPublish
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "upload",
    size: 16
  }), "Publish listing"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pencil",
    size: 16
  }), "Edit details"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "printer",
    size: 16
  }), "Print QR tag")))));
}
window.RvAssetDetail = RvAssetDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/AssetDetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/DashboardScreen.jsx
try { (() => {
/* Dashboard — revenue overview */
function RvDashboard({
  onOpenAsset
}) {
  const {
    StatCard,
    Card,
    Badge,
    Icon,
    Button
  } = window.RenoviaDesignSystem_90bab7;
  const bars = [{
    m: 'Feb',
    v: 38
  }, {
    m: 'Mar',
    v: 46
  }, {
    m: 'Apr',
    v: 41
  }, {
    m: 'May',
    v: 58
  }, {
    m: 'Jun',
    v: 67
  }, {
    m: 'Jul',
    v: 82
  }];
  const max = 90;
  const activity = [{
    icon: 'dollar-sign',
    t: 'Accent chair sold',
    d: 'RNV-002362 · $165 recovered',
    c: 'var(--success-500)'
  }, {
    icon: 'tag',
    t: '6 assets listed to marketplace',
    d: 'Bogotá — Zona Franca',
    c: 'var(--pine-500)'
  }, {
    icon: 'scan-line',
    t: '12 items catalogued',
    d: 'via mobile scan',
    c: 'var(--brass-600)'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Recovered revenue (YTD)",
    value: "$482K",
    delta: "+18%",
    deltaDirection: "up",
    icon: "dollar-sign",
    footnote: "vs. last year"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Assets catalogued",
    value: "1,204",
    delta: "+96",
    deltaDirection: "up",
    icon: "package",
    footnote: "this month"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Active listings",
    value: "318",
    delta: "+24",
    deltaDirection: "up",
    icon: "tag",
    footnote: "on marketplace"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Idle FF&E value",
    value: "$61K",
    delta: "-12%",
    deltaDirection: "down",
    icon: "warehouse",
    footnote: "target: lower"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 24
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-secondary)',
      fontWeight: 500
    }
  }, "Monthly recovered revenue"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 30,
      fontWeight: 600,
      color: 'var(--text-primary)',
      letterSpacing: '-0.02em',
      marginTop: 4
    }
  }, "$82,140")), /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "+22% MoM")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 18,
      height: 150,
      paddingTop: 8
    }
  }, bars.map((b, i) => /*#__PURE__*/React.createElement("div", {
    key: b.m,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 46,
      height: `${b.v / max * 140}px`,
      background: i === bars.length - 1 ? 'var(--brass-500)' : 'var(--pine-500)',
      borderRadius: '6px 6px 0 0'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, b.m))))), /*#__PURE__*/React.createElement(Card, {
    padding: 24
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      marginBottom: 16
    }
  }, "Recent activity"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, activity.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      flex: '0 0 auto',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-sunken)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: a.c
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.icon,
    size: 17
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, a.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)'
    }
  }, a.d))))))), /*#__PURE__*/React.createElement(Card, {
    variant: "tint",
    padding: 24
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20,
      fontWeight: 600,
      color: 'var(--pine-700)'
    }
  }, "92 idle assets are ready to monetize"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--pine-600)',
      marginTop: 4
    }
  }, "Estimated recovery value ", /*#__PURE__*/React.createElement("b", null, "$18,400"), " across your Bogot\xE1 warehouse. Publish them in one batch.")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onOpenAsset && onOpenAsset(window.RV_ASSETS[0])
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 16
  }), "Review opportunities"))));
}
window.RvDashboard = RvDashboard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/DashboardScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/InventoryScreen.jsx
try { (() => {
/* Inventory — filterable asset catalog grid */
function RvInventory({
  onOpenAsset
}) {
  const {
    Card,
    Badge,
    Tag,
    Input,
    Select,
    Icon
  } = window.RenoviaDesignSystem_90bab7;
  const [cat, setCat] = React.useState('All');
  const cats = ['All', 'Seating', 'Casegoods', 'Bedding', 'Lighting'];
  const assets = window.RV_ASSETS.filter(a => cat === 'All' || a.cat === cat);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-end',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 280
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Search",
    icon: "search",
    placeholder: "SKU, name\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 190
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Warehouse"
  }, /*#__PURE__*/React.createElement("option", null, "All warehouses"), /*#__PURE__*/React.createElement("option", null, "Bogot\xE1 \u2014 Zona Franca"), /*#__PURE__*/React.createElement("option", null, "Cartagena \u2014 Bocagrande"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, cats.map(c => /*#__PURE__*/React.createElement(Tag, {
    key: c,
    selected: c === cat,
    onClick: () => setCat(c),
    style: {
      cursor: 'pointer'
    }
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16
    }
  }, assets.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.sku,
    onClick: () => onOpenAsset(a),
    style: {
      cursor: 'pointer',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden',
      transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      e.currentTarget.style.transform = 'none';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 150,
      background: 'var(--surface-sunken)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: a.img,
    alt: a.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 10,
      left: 10
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: window.RV_STATUS_TONE[a.status],
    dot: true
  }, window.RV_STATUS_LABEL[a.status]))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-muted)',
      marginBottom: 4
    }
  }, a.sku), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)',
      lineHeight: 1.3,
      minHeight: 36
    }
  }, a.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontVariantNumeric: 'tabular-nums',
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "$", a.price), /*#__PURE__*/React.createElement(Badge, {
    tone: "brand"
  }, "Grade ", a.grade)))))));
}
window.RvInventory = RvInventory;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/InventoryScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/Sidebar.jsx
try { (() => {
/* Renovia Platform — left navigation sidebar */
function RvSidebar({
  active,
  onNavigate
}) {
  const {
    Icon,
    Badge
  } = window.RenoviaDesignSystem_90bab7;
  const nav = [{
    id: 'dashboard',
    label: 'Overview',
    icon: 'layout-dashboard'
  }, {
    id: 'inventory',
    label: 'Inventory',
    icon: 'package'
  }, {
    id: 'listings',
    label: 'Listings',
    icon: 'tag'
  }, {
    id: 'revenue',
    label: 'Revenue',
    icon: 'trending-up'
  }, {
    id: 'logistics',
    label: 'Logistics',
    icon: 'truck'
  }];
  const item = n => {
    const on = active === n.id;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => onNavigate(n.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        textAlign: 'left',
        padding: '10px 12px',
        border: 0,
        cursor: 'pointer',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-sm)',
        fontWeight: on ? 600 : 500,
        color: on ? 'var(--sand-50)' : 'var(--text-onDark-muted)',
        background: on ? 'rgba(255,255,255,0.10)' : 'transparent',
        transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)'
      },
      onMouseEnter: e => {
        if (!on) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
      },
      onMouseLeave: e => {
        if (!on) e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 19,
      color: on ? 'var(--brass-300)' : 'var(--text-onDark-muted)'
    }), n.label);
  };
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 'var(--sidebar-w)',
      flex: '0 0 auto',
      background: 'var(--pine-700)',
      display: 'flex',
      flexDirection: 'column',
      padding: 16,
      gap: 4,
      height: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 12px 18px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      fontWeight: 600,
      color: 'var(--sand-50)',
      letterSpacing: '-0.01em'
    }
  }, "Renovia", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--brass-500)'
    }
  }, "."))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-onDark-muted)',
      padding: '4px 12px 8px',
      opacity: 0.7
    }
  }, "Workspace"), nav.map(item), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate('settings'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      padding: '10px 12px',
      border: 0,
      cursor: 'pointer',
      borderRadius: 'var(--radius-md)',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      color: 'var(--text-onDark-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 19,
    color: "var(--text-onDark-muted)"
  }), "Settings"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px',
      marginTop: 4,
      borderTop: '1px solid rgba(255,255,255,0.10)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: '50%',
      background: 'var(--brass-500)',
      color: 'var(--pine-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 14
    }
  }, "HZ"), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--sand-50)'
    }
  }, "Hotel Z\xF3calo"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-onDark-muted)'
    }
  }, "Bogot\xE1 \xB7 Admin")))));
}
window.RvSidebar = RvSidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/TopBar.jsx
try { (() => {
/* Renovia Platform — top bar with title, search & actions */
function RvTopBar({
  title,
  subtitle,
  onScan
}) {
  const {
    Icon,
    Button,
    IconButton
  } = window.RenoviaDesignSystem_90bab7;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      padding: '18px 32px',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-accent)',
      marginBottom: 3
    }
  }, subtitle), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      width: 260
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 12,
      color: 'var(--text-muted)',
      display: 'inline-flex',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 17
  })), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search assets, SKUs\u2026",
    style: {
      width: '100%',
      height: 40,
      boxSizing: 'border-box',
      padding: '0 12px 0 36px',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      outline: 'none'
    }
  })), /*#__PURE__*/React.createElement(IconButton, {
    icon: "bell",
    label: "Notifications",
    variant: "ghost"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: onScan
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "scan-line",
    size: 16
  }), "Scan asset"));
}
window.RvTopBar = RvTopBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/TopBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/data.js
try { (() => {
/* Shared mock data for the Renovia Platform kit */
window.RV_ASSETS = [{
  sku: 'RNV-002347',
  name: 'Lounge armchair — oak frame',
  cat: 'Seating',
  grade: 'A',
  price: 340,
  status: 'listed',
  img: '../../assets/img/app-cataloging.png',
  wh: 'Bogotá'
}, {
  sku: 'RNV-002348',
  name: 'Nightstand — walnut, 2-drawer',
  cat: 'Casegoods',
  grade: 'A',
  price: 190,
  status: 'listed',
  img: '../../assets/img/room-to-warehouse.png',
  wh: 'Bogotá'
}, {
  sku: 'RNV-002351',
  name: 'King mattress — pillow-top',
  cat: 'Bedding',
  grade: 'B',
  price: 260,
  status: 'pending',
  img: '../../assets/img/warehouse-inventory.png',
  wh: 'Cartagena'
}, {
  sku: 'RNV-002353',
  name: 'Accent chair — linen upholstery',
  cat: 'Seating',
  grade: 'A',
  price: 300,
  status: 'listed',
  img: '../../assets/img/warehouse-walkthrough.png',
  wh: 'Bogotá'
}, {
  sku: 'RNV-002356',
  name: 'Table lamp — brushed nickel',
  cat: 'Lighting',
  grade: 'B',
  price: 55,
  status: 'draft',
  img: '../../assets/img/warehouse-wide.png',
  wh: 'Cartagena'
}, {
  sku: 'RNV-002360',
  name: 'Writing desk — dark wood',
  cat: 'Casegoods',
  grade: 'A',
  price: 275,
  status: 'listed',
  img: '../../assets/img/logistics-dock.png',
  wh: 'Bogotá'
}, {
  sku: 'RNV-002362',
  name: 'Bench — upholstered, end-of-bed',
  cat: 'Seating',
  grade: 'A',
  price: 165,
  status: 'sold',
  img: '../../assets/img/room-to-warehouse.png',
  wh: 'Bogotá'
}, {
  sku: 'RNV-002365',
  name: 'Dresser — 6-drawer, espresso',
  cat: 'Casegoods',
  grade: 'B',
  price: 320,
  status: 'pending',
  img: '../../assets/img/warehouse-inventory.png',
  wh: 'Cartagena'
}];
window.RV_STATUS_TONE = {
  listed: 'success',
  pending: 'warning',
  draft: 'neutral',
  sold: 'info'
};
window.RV_STATUS_LABEL = {
  listed: 'Listed',
  pending: 'Pending',
  draft: 'Draft',
  sold: 'Sold'
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
