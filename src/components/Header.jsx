export default function Header() {
  return (
    <header className="flex flex-col items-center pt-6 pb-5 px-4 text-center">
      <img
        src="/assets/sesi-logo.jpeg"
        alt="SESI Land Surveys logo"
        className="h-24 w-24 object-contain mb-3"
      />
      <h1 className="text-navy-600 font-extrabold text-xl leading-tight tracking-tight">
        SESI GREAT SURVEY PRIVATE LIMITED
      </h1>
      <p className="text-gray-500 text-sm mt-1">
        Perambalur · Daily Site Expense Report
      </p>
    </header>
  )
}
