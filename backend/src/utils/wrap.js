module.exports = (f) => (q, r, n) => Promise.resolve(f(q, r, n)).catch(n);
