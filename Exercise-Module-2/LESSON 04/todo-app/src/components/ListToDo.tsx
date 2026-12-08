function ListToDo() {
  return (
    <section id="todolist">
      <ul className="divide-y divide-gray-200">
        <li className="flex items-center gap-3 bg-white px-4 py-3">
          <span
            aria-hidden="true"
            className="flex size-5 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs text-white"
          >
            ✓
          </span>
          <span className="text-gray-400 line-through">
            Complete online JavaScript course
          </span>
        </li>
        <li className="flex items-center gap-3 bg-white px-4 py-3">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full border border-gray-300"
          />
          <span>Jog around the park 3x</span>
        </li>
        <li className="flex items-center gap-3 bg-white px-4 py-3">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full border border-gray-300"
          />
          <span>10 minutes meditation</span>
        </li>
        <li className="flex items-center gap-3 bg-white px-4 py-3">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full border border-gray-300"
          />
          <span>Read for 1 hour</span>
        </li>
        <li className="flex items-center gap-3 bg-white px-4 py-3">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full border border-gray-300"
          />
          <span>Pick up groceries</span>
        </li>
        <li className="flex items-center gap-3 bg-white px-4 py-3">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full border border-gray-300"
          />
          <span>Complete Todo App on Frontend Mentor</span>
        </li>
      </ul>
    </section>
  );
}

export default ListToDo;
