// import React from "react";
// import ReactDOM from "react-dom/client";
const App = () => {
            return (
            <div>
                 <h1>
                    hellow React 
                </h1>
                <button>submit</button>
            </div>);
        };
const rootNode = document.getElementById('root');
const root  = ReactDOM.createRoot(rootNode);
root.render(<App />);