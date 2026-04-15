import './header.css'
export default function Header(){
    return(
        <header>
      <nav>
        <a href=""><img src="./images/Logo.svg" alt="" /></a>
        <ul>
          <li><a href="">About</a></li>
          <li><a href="">Features</a></li>
          <li><a href="">Pricing</a></li>
          <li><a href="">Testimonials</a></li>
          <li><a href="">Help</a></li>
        </ul>
        <div>
          <a href="/sahifa">Sing in</a>
          <button>Sing Up</button>
        </div>
      </nav>
      <div class="headertop">
        <button>Get Started</button>
        <img src="./images/Illustration 1.svg" alt="" />
      </div>
      <div class="headerbottom">
        <div class="hb1">
          <div><img src="./images/Group 1216.svg" alt="" /></div>
          <div>
            <h2>90+</h2>
            <p>Users</p>
          </div>
        </div>
        <div class="hb1">
          <div><img src="./images/Group 1215.svg" alt="" /></div>
          <div>
            <h2>30+</h2>
            <p>Locations</p>
          </div>
        </div>
        <div class="hb1">
          <div><img src="./images/Group 1217.svg" alt="" /></div>
          <div>
            <h2>50+</h2>
            <p>Servers</p>
          </div>
        </div>
      </div>
    </header>
    )
}