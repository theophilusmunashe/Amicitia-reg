import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full py-8 px-4 mt-16 border-t border-white/20">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-white text-lg drop-shadow-lg">
          This workshop is brought to you by{" "}
          <span className="font-semibold">Amicitia</span> and{" "}
          <Link
            href="https://www.tunyafrika.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-300 hover:text-purple-200 underline transition-colors duration-300 font-semibold"
          >
            Tunyafrika
          </Link>
        </p>
      </div>
    </footer>
  )
}
