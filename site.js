// Fades sections in as they scroll into view. Without this script, or with reduced motion, everything is simply visible.
(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add('in');
  }), { threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
})();
