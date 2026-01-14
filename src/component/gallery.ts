import {Images} from "./image.ts"

export const gallery = () => {
  const count:number = 3
  let db:string = ""

  for(let i=0; i < count; i++){
    db += Images(
      {
        photo_number: Math.floor(Math.random()*100),
        width: 300,
        height: 300,
        alt: `test`
      }
    )
  }

  return db
}