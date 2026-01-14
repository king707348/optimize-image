import {Info} from "../types/index"

export const Images = (info:Info) => {
    const {photo_number, width, height, alt} = info

    return `
        <img src='https://picsum.photos/id/${photo_number}/${width}/${height}' 
            alt="${alt}"
        />
    `
}