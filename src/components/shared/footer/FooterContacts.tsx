import {
    ADDRESS,
    ADDRESS_URL,
    CONTACT_PHONE,
    CVR,
    EMAIL,
} from "@/constants/constants";
import { contactsPhoneRegex } from "@/regex/regex";

const labelClass =
    "block text-[11px] uppercase tracking-[0.12em] text-white/45 mb-1";
const valueLinkClass =
    "text-[14px] lg:text-[15px] leading-[140%] text-white transition-colors duration-300 hover:text-beige";

/** Company details as a tidy list: clickable phone, e-mail and address. */
export default function FooterContacts() {
    return (
        <address className="not-italic grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-4 w-full">
            <div>
                <span className={labelClass}>Telefon</span>
                <a href={`tel:${CONTACT_PHONE}`} className={valueLinkClass}>
                    {CONTACT_PHONE.replace(
                        contactsPhoneRegex,
                        "+45 $1 $2 $3 $4"
                    )}
                </a>
            </div>
            <div className="col-span-2 lg:col-span-1">
                <span className={labelClass}>E-mail</span>
                <a
                    href={`mailto:${EMAIL}`}
                    className={`${valueLinkClass} break-words`}
                >
                    {EMAIL}
                </a>
            </div>
            <div className="col-span-2 lg:col-span-1">
                <span className={labelClass}>Adresse</span>
                <a
                    href={ADDRESS_URL}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className={valueLinkClass}
                >
                    {ADDRESS}
                </a>
            </div>
            <div className="row-start-1 col-start-2 lg:row-auto lg:col-auto">
                <span className={labelClass}>CVR</span>
                <span className="text-[14px] lg:text-[15px] leading-[140%] text-white">
                    {CVR}
                </span>
            </div>
        </address>
    );
}
