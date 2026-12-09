import { useState } from "react";
import api from "../api";

export default function Subscribe() {
    const [folder, setFolder] = useState("");
    const [deviceId, setDeviceId] = useState("");
    const [topic, setTopic] = useState("");
    const [message, setMessage] = useState("");

    const subscribe = async () => {
        try {
            const res = await api.post(
                `/mqtt/subscribe/${folder}/${deviceId}/${topic}`
            );
            setMessage(res.data);
        } catch (err) {
            setMessage(err.message);
        }
    };

    const unsubscribe = async () => {
        try {
            const res = await api.post(
                `/mqtt/unsubscribe/${folder}/${deviceId}/${topic}`
            );
            setMessage(res.data);
        } catch (err) {
            setMessage(err.message);
        }
    };

    const subscribe1 = async () => {
        try {
            const res = await api.post(
                `/mqtt/subscribe1/${folder}/${deviceId}`
            );
            setMessage(res.data);
        } catch (err) {
            setMessage(err.message);
        }
    };

    const unsubscribe1 = async () => {
        try {
            const res = await api.post(
                `/mqtt/unsubscribe1/${folder}/${deviceId}`
            );
            setMessage(res.data);
        } catch (err) {
            setMessage(err.message);
        }
    };

    return (
        <div >
            <h2>Subscription Manager</h2>

            <input
                placeholder="Folder"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
            />

            <input
                placeholder="Device ID"
                value={deviceId}
                onChange={(e) => setDeviceId(e.target.value)}
            />

            <input
                placeholder="Topic (Optional for Subscribe1)"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
            />

            <div style={{ marginTop: "15px" }}>
                <button className="subscribe-btn" onClick={subscribe}>
                    Subscribe
                </button>

                <button className="unsubscribe-btn" onClick={unsubscribe}>
                    Unsubscribe
                </button>
            </div>

            <div style={{ marginTop: "15px" }}>
                <button className="subscribe-btn" onClick={subscribe1}>
                    Subscribe (Folder + Device)
                </button>

                <button className="unsubscribe-btn" onClick={unsubscribe1}>
                    Unsubscribe (Folder + Device)
                </button>
            </div>

            {message && (
                <div
                    style={{
                        marginTop: "20px",
                        background: "#1e293b",
                        padding: "12px",
                        borderRadius: "8px",
                    }}
                >
                    {message}
                </div>
            )}
        </div>
    );
}