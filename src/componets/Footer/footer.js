import './footer.css'
export default function Footer() {
    return (
        <footer>
            <div class="foot">
                <a href="/sahifa"><img src="./images/Logo.svg" alt="" /></a>
                <p>
                    <span>LaslesVPN</span> is a private virtual network that has unique features and
                    has high security.
                </p>
                <div className='footicon'>
                    <img src='./images/Facebook.svg' alt="Logo"></img>
                    <img src='./images/Twitter.svg' alt="Logo" ></img>
                    <img src='./images/Instagram.svg' alt="Logo" ></img>
                </div>
                <ul>
                    <li>Product</li>
                    <li>Download </li>
                    <li>Pricing</li>
                    <li>Locations</li>
                    <li>Server</li>
                    <li>Countries</li>
                    <li>Blog</li>
                </ul>
                <ul>
                    <li>Engage</li>
                    <li>LaslesVPN ? </li>
                    <li>FAQ</li>
                    <li>Tutorials</li>
                    <li>About Us</li>
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                </ul>
                <ul>
                    <li>Earn Money</li>
                    <li>Affiliate</li>
                    <li>Become Partner</li>
                </ul>
            </div>
        </footer>
    )
}
