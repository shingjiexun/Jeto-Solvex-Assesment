export function fakeDom() {
  function element(tag) {
    return { tag, addEventListener(name, cb) { this[name] = cb; }, children: [], get textContent() { return this.text ?? ''; }, set textContent(value) { this.text = value; this.children = []; }, appendChild(child) { this.children.push(child); }, set innerHTML(value) { throw new Error('Unsafe HTML'); } };
  }
  const elements = Object.fromEntries(['upload','source','count','error','version','validation-count','daily-summary','visits','staff-filter','flagged-only','reset-filters','visible-count'].map(id => [id, element()]));
  Object.assign(elements.upload, { disabled: true, files: [], addEventListener(name, cb) { this[name] = cb; } });
  return { elements, document: { getElementById: id => elements[id], createElement: element } };
}
