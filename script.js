
/* Small JS only to move the CSS element — still CSS-only style for visuals.
   (No libraries required)
*/
const cursor = document.getElementById('cssCursor');

window.addEventListener('mousemove', e => {
  // position cursor element at mouse location
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

// add/remove hover class when hovering interactive elements
const hoverTargets = ['a', 'button', '.button', 'input', 'textarea'];
hoverTargets.forEach(sel => {
  document.querySelectorAll(sel).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
});