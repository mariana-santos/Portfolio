import './style.css'
import { EMAIL, MAILTO } from "../../data/contact";

export default function Email(){
    return (
        <div className="fixed fixed-left">
            <a href={MAILTO}>
                {EMAIL}
            </a>
        </div>
    )
}