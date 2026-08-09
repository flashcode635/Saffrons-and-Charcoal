import {Mail} from "@/components/svg/mailIcon.jsx";
import {Phone} from "@/components/svg/phoneIcon.jsx";
import {Location} from "@/components/svg/location.jsx";

export default function Footer (){
    const size= "190px"
    const footerDetails =[
        {heading:"Quick Links", links:[{data:"Home",link:"/"},{data:"Menu",link:"/menu"},{data:"Cart", link:"/cart"}]},
        {heading: "Contact US",
            links: [
                {icon: Phone ,data:"91-20202-20202"},
                {icon: Mail, data:"info@crafters.corn"},
                {icon: Location, data:`C-1 imagic street`}
            ]
        }
    ]
    return(
        <>
            <div className="w-full bg-black px-6 py-10 flex items-center justify-center">
                <div className="mx-auto max-w-7xl flex flex-col lg:flex-row justify-between items-center gap-10">

                    {/* Logo Section */}
                    <div className="flex flex-col sm:flex-row  sm:justify-center sm:items-center gap-4 max-w-sm">
                        <img
                            src="/logo.png"
                            alt="Saffron & Charcoal"
                            loading="lazy"
                            style={{ width: size, height: size }}
                        />

                        <p className="text-white text-lg font-bold leading-relaxed tracking-wide">
                            Crafted Over Flame,
                            <br />
                            Finished with Passion.
                        </p>
                    </div>

                    {/* Footer Links */}
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 flex-1">

                        {footerDetails.map((item, index) => (
                            <div
                                key={index}
                                className="min-w-0"
                            >
                                <h2
                                    className="inline-block text-xl font-semibold text-orange-500 pb-1 border-b border-orange-500/40"
                                >
                                    {item.heading}
                                </h2>

                                <ul className="mt-4 space-y-3 text-white">
                                    {item.links.map((link, i) => (
                                        <li
                                            key={i}
                                            className="flex flex-wrap items-center gap-2"
                                        >
                                            {link.icon && (
                                                <link.icon className="text-orange-500 h-4 w-4 shrink-0" />
                                            )}

                                            <a
                                                href={link.link}
                                                className="hover:text-orange-400 transition-colors break-words"
                                            >
                                                {link.data}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </>
    )
}