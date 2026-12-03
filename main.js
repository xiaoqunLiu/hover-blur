const { Plugin, setIcon } = require('obsidian');

const CLS = 'hover-blur-on';

module.exports = class HoverBlur extends Plugin {
  onload() {
    this.hidden = false;

    this.ribbon = this.addRibbonIcon('eye', 'Hide content', () => this.toggle());

    this.addCommand({
      id: 'toggle',
      name: 'Toggle blur',
      callback: () => this.toggle(),
    });

    // Keep pop-out windows in sync with the main window.
    this.registerEvent(
      this.app.workspace.on('window-open', (win) => {
        win.doc.body.classList.toggle(CLS, this.hidden);
      })
    );
  }

  onunload() {
    this.hidden = false;
    this.apply();
  }

  toggle() {
    this.hidden = !this.hidden;
    this.apply();
    setIcon(this.ribbon, this.hidden ? 'eye-off' : 'eye');
    this.ribbon.setAttribute('aria-label', this.hidden ? 'Show content' : 'Hide content');
  }

  apply() {
    const docs = new Set([document]);
    this.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    docs.forEach((doc) => doc.body.classList.toggle(CLS, this.hidden));
  }
};
