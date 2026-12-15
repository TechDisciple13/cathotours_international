import { Link } from 'react-router-dom'

export default function CtaBanner({ title, text, button, to }: { title: string; text: string; button: string; to: string }) {
  return (
    <section className="bg-brand-green text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-10 md:py-8 xl:px-20">
        <div>
          <h2 className="text-base font-semibold md:text-xl">{title}</h2>
          <p className="mt-1 max-w-xl text-xs md:text-sm">{text}</p>
        </div>
        <Link to={to} className="self-start rounded-full bg-brand-orange px-7 py-3 text-[13px] font-medium hover:brightness-90 md:self-auto">{button}</Link>
      </div>
    </section>
  )
}
