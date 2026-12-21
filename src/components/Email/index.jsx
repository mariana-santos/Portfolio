import './style.css'
import { EMAIL, COMPOSE_URL } from "../../data/contact";

export default function Email(){
    return (
        <div className="fixed fixed-left">
            <a href={COMPOSE_URL} target="_blank" rel="noopener noreferrer">
                {EMAIL}
            </a>
        </div>
    )
}