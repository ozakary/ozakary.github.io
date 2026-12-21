/* Small renderer for the page templates of this site.
   Templates use {{holes}}, <sc-for>, <sc-if> and <dc-import>, and each page or
   component has a logic class with renderVals(). Rendering is done with Preact. */
(function () {
  'use strict';
  var P = window.preact, h = P.h, Fragment = P.Fragment;
  var ONE = /^\{\{\s*([^{}]+?)\s*\}\}$/;
  var ANY = /\{\{\s*([^{}]+?)\s*\}\}/g;
  var classes = {};

  function look(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function text(s, scope) {
    return s.replace(ANY, function (_, p) { var v = look(p, scope); return v == null ? '' : String(v); });
  }
  function value(s, scope) {
    var m = ONE.exec(s);
    return m ? look(m[1], scope) : (s.indexOf('{{') < 0 ? s : text(s, scope));
  }

  /* Turn a template element into a plain tree once. */
  function compile(node) {
    var out = [];
    node.childNodes.forEach(function (c) {
      if (c.nodeType === 3) { out.push({ t: c.data }); return; }
      if (c.nodeType !== 1) return;
      var attrs = [];
      for (var i = 0; i < c.attributes.length; i++) {
        var a = c.attributes[i];
        if (a.name.indexOf('hint-') === 0) continue;
        attrs.push([a.name, a.value]);
      }
      var tag = c.localName;
      out.push({ tag: tag, attrs: attrs, kids: compile(tag === 'template' ? c.content : c) });
    });
    return out;
  }
  function attr(n, name) { for (var i = 0; i < n.attrs.length; i++) if (n.attrs[i][0] === name) return n.attrs[i][1]; return null; }

  function build(list, scope, out) {
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (n.t !== undefined) { out.push(n.t.indexOf('{{') < 0 ? n.t : text(n.t, scope)); continue; }
      if (n.tag === 'sc-for') {
        var arr = value(attr(n, 'list'), scope) || [], as = attr(n, 'as') || 'item';
        for (var k = 0; k < arr.length; k++) {
          var s = Object.create(scope); s[as] = arr[k];
          out.push(h(Fragment, { key: k }, build(n.kids, s, [])));
        }
        continue;
      }
      if (n.tag === 'sc-if') { if (value(attr(n, 'value'), scope)) build(n.kids, scope, out); continue; }
      if (n.tag === 'dc-import') { var C = classes[attr(n, 'name')]; if (C) out.push(h(C, C.__props)); continue; }
      var props = {};
      for (var j = 0; j < n.attrs.length; j++) {
        var name = n.attrs[j][0], v = value(n.attrs[j][1], scope);
        if (name.slice(0, 2) === 'on') {
          if (typeof v !== 'function') continue;
          if (name === 'onchange' && n.tag === 'input') name = 'oninput';
        }
        props[name] = v;
      }
      // Links that leave the site open in a new tab
      if (n.tag === 'a' && typeof props.href === 'string' && /^https?:\/\//.test(props.href) && props.href.indexOf(location.origin) !== 0 && !props.target) {
        props.target = '_blank'; props.rel = 'noopener';
      }
      out.push(h(n.tag, props, build(n.kids, scope, [])));
    }
    return out;
  }

  class DCLogic extends P.Component {
    render() {
      var vals = this.renderVals ? this.renderVals() : {};
      var scope = Object.assign(Object.create(Object.assign({}, this.props, this.state)), vals);
      return h(Fragment, null, build(this.constructor.__tpl, scope, []));
    }
  }

  function def(name, props, factory) {
    var Logic = factory ? factory(DCLogic) : DCLogic;
    var C = class extends Logic {};
    var el = document.getElementById('tpl-' + name);
    C.__tpl = compile(el.content);
    var clean = {};
    Object.keys(props || {}).forEach(function (k) {
      if (k.charAt(0) === '$') return;
      var v = props[k];
      clean[k] = (v && typeof v === 'object' && 'default' in v) ? v['default'] : v;
    });
    C.__props = clean;
    classes[name] = C;
  }
  function mount(name, el) {
    var C = classes[name];
    P.render(h(C, C.__props), el);
    // On phones the nav row scrolls: show the current page link
    var cur = el.querySelector('header nav a[style*="border-bottom"]');
    if (cur && cur.parentNode.scrollWidth > cur.parentNode.clientWidth) cur.parentNode.scrollLeft = cur.offsetLeft - 20;
    if (location.hash) {
      setTimeout(function () {
        var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (t) t.scrollIntoView();
      }, 60);
    }
  }
  window.DC = { def: def, mount: mount };
})();
