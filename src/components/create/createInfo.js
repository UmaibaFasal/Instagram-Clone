import React from "react";
import './createInfo.css'
function createInfo(){
    return(
        <div className="main">
            <div className="sub1">
                <h3>New Post</h3>
                <button>Share</button>
            </div>
            <div className="sub2">
                <ul>
                    <li>Tag people</li>
                    <li>Add location</li>
                    <li>Add music</li>
                    <ul>
                        <li>Chaand Baaliyan</li>
                        <li>Dandelions</li>
                    </ul>
                    <li>Facebook</li>
                    <li>Twitter</li>
                    <li>Tumblr</li>
                    <li>Advanced settings</li>
                </ul>
            </div>
        </div>
    )
}
export default createInfo