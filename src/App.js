import Subscribe from "./components/Subscribe";
import Publish from "./components/Publish";

import "./App.css";

function App() {
    return (
        <div className="container">

            <h1>MQTT Dashboard</h1>

            <div className="row">

                <div className="col card">
                    <Subscribe />
                </div>

                <div className="col card">
                    <Publish />
                </div>

            </div>

        </div>
    );
}

export default App;