
type Tag = HTMLImageElement

export const wsrv = (tag:Tag) => {
    const getImg = tag.querySelectorAll('img')

    Array.from(getImg).map(img => {
        console.log(img.src)
        let useImg = img.src.replace("https://", "https://wsrv.nl/?url=")
        useImg += "&output=webp&q=80"
        console.log(useImg)
        img.src = useImg
    })
    
}