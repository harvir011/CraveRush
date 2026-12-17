import React from 'react';

function runInlineCode(element, code, event) {
  if (!code) return;
  const result = Function('event', code).call(element, event);
  if (result === false) event.preventDefault();
}

function findActionElement(target, attribute, boundary) {
  const element = target.closest?.(`[${attribute}]`);
  return element && boundary.contains(element) ? element : null;
}

export function PageShell({ children }) {
  function handleClick(event) {
    const element = findActionElement(event.target, 'data-inline-click', event.currentTarget);
    if (element) runInlineCode(element, element.dataset.inlineClick, event);
  }

  function handleSubmit(event) {
    const element = findActionElement(event.target, 'data-inline-submit', event.currentTarget);
    if (element) runInlineCode(element, element.dataset.inlineSubmit, event);
  }

  function handleError(event) {
    const element = findActionElement(event.target, 'data-inline-error', event.currentTarget);
    if (element) runInlineCode(element, element.dataset.inlineError, event);
  }

  return (
    <div className="page-shell" onClick={handleClick} onSubmit={handleSubmit} onErrorCapture={handleError}>
      {children}
    </div>
  );
}
