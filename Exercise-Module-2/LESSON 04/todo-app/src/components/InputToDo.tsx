import { Input as ShadcnInput } from "@/components/ui/input";

function InputToDo() {
  return (
    <section id="todoinput">
      <form
        className="flex items-center gap-3 rounded-lg bg-white px-4 py-2 shadow"
        
      >
        <span
          aria-hidden="true"
          className="size-5 shrink-0 rounded-full border border-gray-300"
        />
        <label htmlFor="todo-title" className="sr-only">
          Tugas baru
        </label>
        <ShadcnInput
          id="todo-title"
          type="text"
          placeholder="Create a new todo..."
          className="border-0 shadow-none focus-visible:ring-0"
        />
      </form>
    </section>
  );
}


export default InputToDo;