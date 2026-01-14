import './style.css'
import {gallery} from "./component/gallery"
import {wsrv} from "./component/wsrv"

document.querySelector('#app').innerHTML = `
  <div>
    <div>
      <section>
        ${gallery()}
      </section>
      <div style="padding: 1rem 0">-------------------------------------</div>
      <section class="photo-test">
        <img src='https://picsum.photos/id/102/300/300' 
          alt="test"
        />
        <img src='https://picsum.photos/id/101/300/300' 
          alt="test"
        />
        <img src='https://picsum.photos/id/109/300/300' 
          alt="test"
        />
      </section>
    </div>
  </div>
`

const photoTest = document.querySelector(".photo-test")
wsrv(photoTest)
