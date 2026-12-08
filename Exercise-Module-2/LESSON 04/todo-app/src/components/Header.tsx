import mountainImage from "../assets/mountains.jpg"

function Header() {
  return (
    <header
      className="min-h-[300px] bg-cover bg-center py-8"
      style={{
        backgroundImage: `linear-gradient(rgba(124, 58, 237, 0.55), rgba(124, 58, 237, 0.55)), url(${mountainImage})`,
      }}
    >
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-4">
        <h1 className="text-4xl font-bold tracking-[8px] text-white">TODO</h1>
        <button type="button" aria-label="Ganti tema" className="text-2xl text-white">
          ☾
        </button>
      </div>
    </header>
  )
}

export default Header