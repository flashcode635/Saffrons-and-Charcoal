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
                {icon: Mail, data:"info@craftoverflame.corn"},
                {icon: Location, data:"flat no. 123, imagica street"}
            ]
        }
    ]
    return(
        <>
            <div className={`bg-black w-full h-fit px-15 flex justify-between items-center `}>
                <div className={`flex items-center justify-center`}>

                    <img style={{width: `${size}`, height: `${size}`}} alt={`Saffron & Charcoal`} loading="lazy" src={'../public/logo.png'}/>
                    <p className={`font-bold text-lg text-white font-sans` }>Crafted Over Flame,<br/> Finished with Passion.</p>
                </div>

                {
                    footerDetails.map(
                        (item, index)=>(
                            <div key={`footer-section-${index}`} className={`flex flex-col gap-1.5 md:gap-3 p-2 w-1/4 overflow-x-clip`}>
                                <h2 className={`text-orange-600 font-semibold text-xl 
                                 bg-gradient-to-r from-orange-600 to-transparent  bg-[length:100%_3px] bg-no-repeat bg-bottom max-w-fit`}
                                 >{item.heading}</h2>
                                <ul className={`text-white font-sans flex flex-col gap-2 pl-1 `}>
                                    {item.links.map((link, linkIndex)=>(
                                        <li key={`footer-link-${index}-${linkIndex}`} className={`flex gap-1 md:gap-2 items-center`}>
                                            {link.icon ?
                                            <link.icon className={"text-orange-600 size-4 items-center justify-center"}/> : <div className="w-1 h-auto"> </div> }
                                         <a href={link.link}> {link.data}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )
                    )

                }

            </div>
        </>
    )
}