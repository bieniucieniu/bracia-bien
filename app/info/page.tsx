import { playfair } from "@/lib/fonts"
import { email, phone } from "@/lib/contact"
import { cn } from "@/lib/utils"
import { AnimateContentMain } from "@/components/MainLayout/Animation"

const rows: { id: string; label: string; value: string; href?: string }[] = [
  { id: "name", label: "Nazwa firmy", value: "BRACIA BIEŃ SPÓŁKA JAWNA" },
  {
    id: "adres",
    label: "Adres firmy",
    value: "UL. STAWISZYŃSKA 125, 62-800 KALISZ",
    href: "https://maps.app.goo.gl/GACveQX2KHgVhpbPA",
  },
  { id: "tel", label: "Numer telefonu", value: phone.name, href: phone.href },
  { id: "mail", label: "Adres email", value: email.name, href: email.href },
  { id: "nip", label: "NIP", value: "6182146467" },
  { id: "regon", label: "Numer REGON", value: "302762354" },
  { id: "krs", label: "Numer KRS", value: "0000514148" },
]

export default function Info() {
  return (
    <AnimateContentMain className="flex flex-col lg:flex-row gap-20 justify-center items-center py-8">
      <div className="px-4">
        <h1 className={cn(playfair.className, "font-bold text-6xl mb-10")}>
          Kontakt
        </h1>
        <ul className="flex flex-col gap-4">
          {rows.map(({ id, label, value, href }) => (
            <li key={id} className="flex flex-col">
              <label className="text-muted-foreground text-sm" htmlFor={id}>
                {label}
              </label>
              {href ? (
                <a
                  id={id}
                  href={href}
                  target="_blank"
                  className="hover:underline"
                >
                  {value}
                </a>
              ) : (
                <p id={id}>{value}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
      <iframe
        className="w-full p-6 rounded-lg md:p-0 md:w-[600px]"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d531.7855185953554!2d18.090270058012734!3d51.781739966495984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ac5101b3da60d%3A0x501f9365fc7a3711!2sBracia%20Bie%C5%84%20hurtownia%20bielizny!5e0!3m2!1sen!2spl!4v1700738202950!5m2!1sen!2spl"
        width="600"
        height="450"
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </AnimateContentMain>
  )
}
