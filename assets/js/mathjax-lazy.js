/* MathJax config for long pages: typeset only the math near the viewport, plus shared macros. */
window.MathJax = {
  loader: { load: ['ui/lazy'] },
  tex: {
    macros: {
      dd: '\\mathrm{d}',
      vu: '\\mathbf{u}',
      vq: '\\mathbf{q}',
      vn: '\\mathbf{n}',
      vI: '\\mathbf{I}',
      sig: '\\boldsymbol{\\sigma}',
      eps: '\\boldsymbol{\\varepsilon}'
    }
  },
  options: { lazyMargin: '600px' }
};
