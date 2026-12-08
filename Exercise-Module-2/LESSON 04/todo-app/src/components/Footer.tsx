function Footer() {
  return (
    <footer className="grid grid-cols-2 gap-3 border-t border-gray-200 px-4 py-3 text-sm text-muted-foreground sm:flex sm:items-center sm:justify-between">
      <p className="order-1 sm:order-1">5 items left</p>

      <nav
        aria-label="Filter tugas"
        className="order-3 col-span-2 flex justify-center gap-3 sm:order-2 sm:col-span-1"
      >
        <button type="button" className="text-violet-600">
          All
        </button>
        <button type="button">Active</button>
        <button type="button">Completed</button>
      </nav>

      <button type="button" className="order-2 justify-self-end sm:order-3">
        Clear Completed
      </button>
    </footer>
  );
}

export default Footer;
