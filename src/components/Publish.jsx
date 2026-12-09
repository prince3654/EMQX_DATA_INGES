import { useState } from "react";
import api from "../api";

export default function Publish(){

    const [payload,setPayload]=useState("");

    const send=async()=>{

        await api.post(
            "/mqtt/publish",
            payload,
            {
                headers:{
                    "Content-Type":"application/json"
                }
            }
        );

        alert("Published");
    };

    return(

        <div>

            <h2>Publish</h2>

            <textarea

                rows={15}
                cols={70}

                value={payload}

                onChange={e=>setPayload(e.target.value)}

                placeholder={`Examples

Reset

OR

{
   "url":"https://....",
   "type":"bin"
}
`}

            />

            <br/>

            <button onClick={send} className="publish-btn">
                Publish
            </button>

        </div>

    );

}